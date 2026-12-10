# Native call safety: faults and compatibility

A plugin using exteraHook C++ calls client functions directly. Two things can go wrong:

- **a call with unsuitable data**: an object in the wrong state, a null pointer where the client does not
  expect one. In C++ this is an access to invalid memory, and without protection it crashes the whole
  client;
- **a different client build**: after an update a function was renamed, its signature or overload number
  changed, a class got different fields.

SDK 1.15 handles both: a fault is isolated and stops only the guilty plugin, and an incompatibility is
detected before any hooks are installed.

## Fault isolation

Every native call a plugin makes runs under Windows structured exception handling:

- `native.call(...)` and object methods (`session.chat(id)`, `obj.call(...)`);
- `native.new` and `native.delete` (constructor and destructor);
- calling a `NativeFunction` (a client callback);
- the original in a hook (`chain.original(...)`, `call.original(...)`): the plugin may have passed changed
  arguments to it;
- Qt methods through `extera.qt` (`obj.invoke(...)`).

If such a call ends with a hardware exception (memory access violation, division by zero, illegal
instruction, stack overflow), the engine aborts it and returns to Python:

```python
from extera import native

try:
    native.call("Some::function", obj)
except native.NativeFault as error:
    print(error)   # "Some::function: native call: access violation reading 0x10 at exteraGram.exe+0x21dc1a4"
```

- `NativeFault` derives from `RuntimeError`. The text has the operation, the fault type, the accessed
  address and the location in the module (`module+offset`). The offset and the build's symbol index lead
  to the function.
- The plugin that made the call is **stopped** for the rest of the session: the SDK unloads it, the user
  sees a notification, and the plugin list shows the reason. It can be enabled again with its switch.
- The fault is visible in [Plugin Inspector](./plugin-inspector.md) and in `native.faults()`; the total
  fault counter is `native.stats()["faults"]`.
- A fault in the original inside a hook aborts the original, and the intercepted function returns 0 to its
  caller (`0`, `false`, a null pointer for numbers, `bool` and pointers). For functions returning an object
  by value (`QString`, classes) no such result is built, and the client's calling code may crash by
  itself: isolation is not guaranteed in that case.

### Why the plugin is stopped

Isolation is not recovery. The aborted client code may have left its state half-changed: an unfinished
container, a held lock. Destructors of aborted client functions are not guaranteed to run. Therefore:

- the plugin that caused the fault is stopped so that it does not repeat it in a loop;
- restarting the client after a fault is recommended, as the notification says;
- catching `NativeFault` and carrying on as if nothing happened is not possible: the plugin is already
  stopped.

### What is not isolated

- Faults later, already in client code: for example, a plugin returned a wrong object from a hook and the
  client crashed when it used it. The engine checks result types, but not their meaning.
- A plugin object from `native.new` that the client keeps by raw pointer and that the garbage collector
  deleted (see [Memory ownership](./memory-ownership.md#handing-ownership-to-the-client)).
- Faults on client threads that the plugin did not call directly.
- C++ errors (`throw`) do not become `NativeFault`: they arrive as a regular `RuntimeError` with the
  exception text.
- Direct memory access through [extera.memory](./memory-api.md) is protected separately: an invalid
  address gives `ValueError` or `OSError` there, and the plugin is not stopped.

## Compatibility with client versions

Each client build has its own symbol index. Between versions a function can be renamed, removed, change its
signature or the order of overloads (`"name/1"` can become `"name/2"`), and a class can get different
fields. A hook on a name from an old version may not find its target or, worse, intercept another overload.

### Plugin requirements

The plugin describes what it needs, and the SDK checks it before `on_plugin_load`:

```python
from base_plugin import BasePlugin
from extera import compat, hooks, native

ONLINE = compat.method("Data::OnlineText", "QString(gsl::not_null<UserData*>,int)")

class Plugin(BasePlugin):
    native_requirements = (
        ONLINE,
        compat.method("HistoryItem::originalText"),
        compat.method("Main::Session::uniqueId", optional=True),
        compat.field("PeerData", "_nameWords"),
        compat.cls("Data::Session"),
    )

    def on_plugin_load(self):
        # The overload with the expected signature, even if its number differs in this build.
        name = self.native_report.resolve(ONLINE)
        hooks.hook(native.find_method(name)).after(self.decorate)
```

- If a required requirement is not met, the plugin does not load: `IncompatibleClientError` with a clear
  text ("Data::OnlineText (required): signature_changed — expected ..., found ..."). No hook is installed on
  a wrong function.
- `optional=True`: the requirement is checked and shown in the report but does not block loading.
- `self.native_report` is the check report; `report.resolve(requirement)` gives the exact function name in
  this build.
- If this build's index is still downloading, the check returns `unknown` and does not block loading: the
  hooks themselves refuse to work with unknown functions.

### Kinds of requirements

| Requirement | What is checked |
|------------|-----------------|
| `compat.method(name)` | a function with this name is in the index and can be hooked and called |
| `compat.method(name, signature)` | an overload with this signature exists (as in `native.methods()`) |
| `compat.method(name, symbol=...)` | a function with this MSVC decorated name exists: the exact signature, including constness and calling convention |
| `compat.field(cls, name, type=None)` | the class has the field; with `type`, of that kind (`"i4"`, `"cQString"`, `"pUserData"`) |
| `compat.cls(name)` | the class is in the type registry |

A string `"Data::X"` instead of `compat.method(...)` is the same as `compat.method("Data::X")`.

Fields and classes are checked against the type registry, which is in the Release build index. In a Debug
build such checks return `unknown`.

### Statuses

| Status | Meaning |
|--------|----------|
| `ok` | everything is in place |
| `missing` | no function, class or field with this name |
| `signature_changed` | the function exists, but no overload matches the expected signature |
| `renumbered` | a numbered name (`"name/1"`) now means another overload; the right one is in `resolved` |
| `unsupported` | the function exists but cannot be hooked: merged with another by the linker or forbidden by the host |
| `unknown` | the index or type registry of this build is unavailable |

### Checking without loading

```python
report = compat.check("Data::OnlineText", compat.field("PeerData", "_nameWords"))
report.ok            # all required requirements are met
report.failed        # unmet required ones
print(report.text())
compat.require(...)  # the same, but raises IncompatibleClientError
```

### Build fingerprint

`compat.fingerprint("Data::OnlineText", ...)` returns the signatures and decorated names of the functions in
the current build. Save it together with your plugin release: `compat.method(name, symbol=...)` with that
name pins exactly the function the plugin was written for.

### Comparing two builds

`tools/check_hook_compat.py` compares the indexes of two builds for the names a plugin uses:

```
python tools/check_hook_compat.py old.exterahook-index new.exterahook-index my_plugin/
```

The script finds in the plugin sources (a folder, a `.py` or a `.plugin` archive) all strings that are
function names from the old index (`"Data::OnlineText"`, `"native:Data::X/1"`) or fields
(`"PeerData::_nameWords"`), and compares them by MSVC decorated name, that is by the exact signature:

| Result | Meaning |
|-----------|----------|
| `unchanged` | the same function under the same name |
| `renumbered` | the overload number changed; the new one is shown |
| `changed` | the function exists, but with another signature |
| `removed` | the function is gone |
| `folded` | in the new build the function is merged with another |
| `moved` | the field is at a new offset (the type registry accounts for this by itself) |

The exit code is `1` if something needs attention. Methods called as attributes (`session.chat(...)`) cannot
be found in the text: pass them with `--names`. Indexes of published builds are in
`%APPDATA%\exteraGram\exterahook\`, the index of a local build is next to `exteraGram.exe`.
