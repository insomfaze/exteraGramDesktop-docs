# Native extensions: plugin DLLs with a stable C ABI (extera.extensions)

A plugin can ship its own Windows x64 DLL and call it from Python. The DLL talks to the client only through
the versioned C header `tools/exterahook_cpp/sdk/extera_native_extension.h`. It does not need the client's
internal C++ classes, so the DLL can be built with any x64 compiler: MSVC, clang or MinGW, in C or C++.

```python
from extera import extensions

ext = extensions.load("my_extension.dll")   # only a bare file name from the plugin folder
print(ext.name, ext.version)
print(ext.call("add", a=2, b=3))             # arguments and the result are passed as JSON
ext.close()                                   # optional: unloaded together with the plugin
```

## User consent (trusted mode)

- The first `extensions.load` call raises `PermissionError`, and the client shows a window:
  "*Plugin* wants to load the native extension *file.dll*…". The "Allow native access" button remembers
  the consent for this plugin id and restarts the plugin, after which loading succeeds.
- The same consent gives the plugin [memory access](./memory-api.md). Consents are stored in
  `<plugins>/native_trusted.json`. When a plugin is removed, its consent is forgotten, so a reinstalled
  plugin asks again.
- Plugins from the [catalog](./publishing.md#trusted-source) get this access without the window: their code
  has been reviewed.
- Within one client session the window is shown at most once per plugin. So a plugin that repeats the
  request in a loop cannot flood the user with windows. If the user declines, the client asks again after a
  restart. After "Revoke native access" in Plugin Inspector or removing the plugin, the window appears on
  the next request.
- **This is not a sandbox.** The DLL runs in the client process with full access to it and to the account.
  User consent protects against *accidental* loading of native code, but it is not a security boundary: a
  Python plugin could always load a DLL through the built-in `ctypes`. Allow native code only for plugins
  you trust.

## What the client checks on load

- The file has the `.dll` extension and lies directly in this plugin's folder: the canonical path and the
  absence of symlinks are checked; subfolders and paths are forbidden. A plugin cannot load another
  plugin's DLL.
- `LoadLibraryExW(... LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR | LOAD_LIBRARY_SEARCH_SYSTEM32)`: dependencies are
  searched only next to the DLL and in System32, not in PATH or the client folder.
- The DLL exports `int extera_extension_init(const ExteraHostApi*, ExteraExtensionInfo*)` and returns
  `EXTERA_OK`. In `info` it states the same **major** ABI (`EXTERA_NATIVE_ABI_VERSION`, currently 1), as
  well as the name and the `size` of the structure. On any mismatch loading is rejected: hooks installed
  inside init are removed, the DLL is freed, and the plugin gets a clear error ("built for native ABI 99,
  the client provides 1").
- Compatibility: new fields are added at the end of structures, and each side reads only the fields that
  fit into the other side's `size`.

## Client services (`ExteraHostApi`, ABI 1)

| Function | Thread | What it does |
|---|---|---|
| `log(host, level, text)` | any | Writes to the client log (0 info, 1 warning, 2 error) |
| `find_function(host, name, &address)` | UI | The address of a client function from the symbol index (`"Data::Session::chat"`, overload `"X/1"`). Functions whose body the linker merged with another (ICF) are rejected with `EXTERA_ERROR_CONFLICT` |
| `install_hook(host, target, replacement, &original, &hook)` | UI | Redirects a **client** function to a DLL function; `original` receives the callable original. The patch is written while all other threads are suspended outside the rewritten bytes. If that is impossible right now, it returns `EXTERA_ERROR_BUSY`. Hooking the same function again gives `EXTERA_ERROR_CONFLICT`. Targets outside the client module are rejected |
| `remove_hook(host, hook)` | UI | Removes the hook; `EXTERA_ERROR_BUSY` while the hook code is running |
| `post_ui(host, callback, context)` | any | Runs `callback` on the UI thread later. If the extension has been unloaded by then, the call is cancelled |
| `register_function(host, name, fn, context)` | UI | Makes `fn` callable from Python as `ext.call(name, **kwargs)`; the arguments arrive as a JSON string |
| `alloc_string(host, text)` | any | Allocates a result string that the client frees later |

The `client_version` and `build_identity` fields (GUID:age:timestamp:size of the current build's PDB) let
the DLL know which binary it is looking at before installing hooks by address.

**The extension itself is responsible for the replacement function's signature.** It cannot be verified for
a C ABI. If you need checked argument codecs (QString, handles, object fields), use
`extera.hooks`/`extera.native` from Python: there every signature is checked against the symbol index.

## Unloading

1. The Python plugin unloads (disable, restart, removal) → `ext_unload_owner`, or `ext.close()` by hand.
2. The client removes the extension's functions and its hooks. A hook whose code is running right now is
   removed on the next attempt.
3. `info.unload(context)` is called.
4. `FreeLibrary` runs later, in the UI event loop, and only if no thread is executing DLL code or holding an
   address of its code on its stack (a conservative scan of all thread stacks while they are suspended).
   Otherwise the client retries every 50 ms. A false positive only delays unloading and never frees code
   that is in use.

Before removing a plugin folder, the client unloads its extensions synchronously so that the DLL is not
locked.

## Example

A pure C DLL registers a function that the plugin calls from Python. Arguments and the result are JSON
strings; the result is allocated with the client's `alloc_string`.

```c
#include "extera_native_extension.h"
#include <stdio.h>

static const ExteraHostApi *Host;

static char *Info(void *context, const char *json) {
    char result[256];
    snprintf(result, sizeof(result), "{\"client\": \"%s\", \"abi\": %u}",
        Host->client_version, Host->abi_version);
    return Host->alloc_string(Host->host, result);
}

__declspec(dllexport) int extera_extension_init(const ExteraHostApi *host, ExteraExtensionInfo *info) {
    if (host->abi_version != EXTERA_NATIVE_ABI_VERSION || host->size < sizeof(ExteraHostApi))
        return EXTERA_ERROR_UNSUPPORTED;
    Host = host;
    host->register_function(host->host, "info", Info, NULL);
    info->abi_version = EXTERA_NATIVE_ABI_VERSION;
    info->size = sizeof(ExteraExtensionInfo);
    info->name = "My extension";
    info->version = "1.0.0";
    return EXTERA_OK;
}
```

The DLL goes into the plugin folder next to `main.py`:

```python
import extera
from extera import extensions
from base_plugin import BasePlugin, MenuItemData, MenuItemType

class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        self.extension = None
        try:
            self.extension = extensions.load("my_extension.dll")
        except PermissionError:
            pass  # the client asks for permission and restarts the plugin after consent
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Native info",
                                        lambda context: self.show()))

    def show(self):
        if self.extension:
            info = self.extension.call("info")          # {"client": "1.0.10", "abi": 1}
            extera.ui.alert("Native", "Client %s, ABI %s" % (info["client"], info["abi"]))
```

## Limitations

- Windows x64 and DLLs only. Hot reload of the DLL itself without restarting the plugin is not supported.
- C ABI hooks work with function addresses; there are no Qt/C++ type checks at this level (see above).
- Android plugins with DEX/Java cannot be run with this mechanism.
- The [catalog](./publishing.md#plugins-with-dlls) accepts a plugin with a DLL only together with its
  sources: the catalog team builds the DLL.
