# Your first plugin

This page builds a plugin from scratch: what goes into the archive, how to write the code, how to install,
debug and publish it to the catalog.

## What you need

- exteraGram Desktop for Windows. Python 3.11 is built into the client, you do not need to install it.
- Any code editor. For SDK autocompletion in an IDE see [IDE autocompletion](./native-stubs.md).
- Python 3.11 on your computer is only handy to pack the archive with the command below. Any archiver
  works too.

## What a plugin consists of

A plugin is a ZIP archive with the `.plugin` extension. Two files are required at the root of the archive:

```text
my_plugin.plugin
├── metainfo.json   plugin description
├── main.py         code
└── icon.png        icon (optional)
```

Other files can sit next to them or in folders: Python modules, images, data. The plugin loads them
relative to its own folder.

### metainfo.json

```json
{
  "id": "my_plugin",
  "name": "My Plugin",
  "description": "Replaces .hello with a greeting",
  "author": "Your name",
  "version": "1.0.0",
  "icon": "icon.png",
  "platform": "desktop",
  "requirements": []
}
```

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Permanent identifier: Latin letters, digits and `_`. The client and the catalog recognize the plugin by it, so do not change it between versions |
| `name` | yes | Name in the plugin list and in the catalog |
| `version` | no | A version like `1.0.0`. Required for the catalog and must grow with every submission |
| `description` | no | What the plugin does. Shown in the install window and in the catalog |
| `author` | no | Author name |
| `icon` | no | Path to the icon inside the archive: a square PNG, JPEG or SVG up to 512 KB |
| `platform` | no | `desktop`. The installer rejects plugins marked `android` |
| `requirements` | no | A list of pip packages. Only shown to the user, the client does not install them |

### main.py

`main.py` contains one class derived from `BasePlugin`. The client finds it, creates it and calls its
methods.

```python
from base_plugin import BasePlugin, HookResult, HookStrategy


class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        # The plugin is enabled: prepare data, add menu items and so on.
        self.log("Loaded")

    def on_plugin_unload(self):
        # The plugin is being disabled or removed. The client removes hooks, menus and timers itself.
        self.log("Unloaded")

    def on_send_message_hook(self, account, params):
        # Called before every outgoing message.
        if params.get("text", "").strip() == ".hello":
            return HookResult(HookStrategy.MODIFY, {"text": "Hello!"})
        return HookResult()
```

This plugin replaces the outgoing message `.hello` with "Hello!":

- the client calls `on_send_message_hook()` by itself if the class has it: no registration needed;
- the method looks at the text and, if it is `.hello`, returns a changed one;
- `HookResult()` without arguments means "change nothing".

Other hooks and what they receive: [Hooks and lifecycle](./hooks.md).

## Plugin settings

If the plugin needs settings, return them from `create_settings()`. A gear appears next to the plugin in
the list; it opens the settings page.

```python
from base_plugin import BasePlugin, HookResult, HookStrategy
from ui.settings import Header, Input, Switch


class MyPlugin(BasePlugin):
    def create_settings(self):
        return [
            Header("Greeting"),
            Switch("enabled", "Replace .hello", True),
            Input("greeting", "Text", "Hello!"),
        ]

    def on_send_message_hook(self, account, params):
        if not self.get_setting("enabled", True):
            return HookResult()
        if params.get("text", "").strip() == ".hello":
            return HookResult(HookStrategy.MODIFY, {"text": self.get_setting("greeting", "Hello!")})
        return HookResult()
```

Values are saved automatically; read them with `self.get_setting(key, default)`. All elements are
described in [Settings and interface](./settings-and-ui.md).

## Packing

From the folder with `main.py` and `metainfo.json`:

```powershell
python -m zipfile -c my_plugin.plugin main.py metainfo.json icon.png
```

An archiver works too: archive the **files**, not the folder containing them, and rename `.zip` to
`.plugin`. If `metainfo.json` ends up inside a folder, the client will not accept the plugin.

## Installing

Three ways:

- **Settings → exteraGram → Plugins → Install from file…** and pick the file;
- double-click a `.plugin` in Explorer;
- tap a `.plugin` sent to a chat.

The install window opens: name, version, author, source (**Trusted source** or **Unknown source**) and
the result of the code check: what the plugin gets access to. The "Enable after installation" checkbox
enables the plugin right away.

Plugins for exteraGram Android do not install this way: their environment is different (Java,
Android View). They need to be adapted for Desktop.

## Debugging

- `self.log("...")` writes to the client log with the plugin ID.
- **[Plugin Inspector](./plugin-inspector.md)** (Settings → exteraGram → Plugins → Plugin Inspector)
  shows errors with tracebacks and slow callbacks, and supports **hot reload**: when you save the plugin
  files, it reloads by itself. This is much faster than repacking the archive every time.
- An error in a hook does not crash the client: the error goes to the log and the action continues as
  usual.

To update a plugin you installed by hand, install the new version over it: the client replaces the files.

## What next

- [Accounts and messages](./client.md): sending and editing messages, files.
- [Settings and interface](./settings-and-ui.md): dialogs, toasts, menu items.
- [MTProto](./mtproto.md): any Telegram API request.
- [exteraHook C++](./hook-engine.md): changing the behavior of the client itself.
- [Publishing to the catalog](./publishing.md): how to publish a plugin so people can install it in one
  click.
