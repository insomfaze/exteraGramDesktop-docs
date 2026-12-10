# What's new in SDK 1.15

SDK 1.15 is a major exteraHook C++ update. Client objects can now be kept safely, plugin objects are deleted
automatically, a bad native call no longer crashes the client, and compatibility with a new build is checked
before hooks are installed. There are now stubs of the SDK and client classes for IDEs.

Plugins for 1.14 work unchanged, except for one thing: objects from `native.new` are now deleted when the
plugin lets go of the last reference to them (see below how to keep the old behavior).

```python
import extera

caps = extera.get_capabilities()
caps["native_lifetime"]         # automatic deletion of native.new objects, native.scope()
caps["native_kept_handles"]     # Opaque.keep()
caps["native_fault_isolation"]  # NativeFault instead of a client crash
caps["native_compat_checks"]    # extera.compat, native_requirements
caps["native_stubs"]            # extera.stubs
```

## Object lifetime

Details: [Memory ownership](./memory-ownership.md).

- **`obj.keep()`**: a handle that is valid while the object exists in the client, not until the end of the
  hook. Works for classes with a `QObject` or `base::has_weak_ptr` base: sessions, accounts, chat history,
  widgets. When the client deletes the object, the handle expires by itself, without a crash.
- **Automatic deletion of `native.new`**: the object is deleted when Python has no references to it left;
  `with native.new(...) as obj:` deletes it at the end of the block. `auto_delete=False` restores the old
  behavior (until `delete()` or plugin unload).
- **`native.scope()`** closes all handles created inside the block, for loops over large collections.
- **`obj.owned`, `obj.kept`, `obj.delete()`, `obj.release()`** on the objects themselves.
- **`native.stats()`**: counters of handles, objects and faults; also shown in Plugin Inspector.

## Methods as attributes

`session.chat(id)` instead of `session.call("chat", id)`: member functions of a class and its bases are
called as regular Python methods. Fields are still read with `obj["field"]`.

## Fault isolation

Details: [Faults and compatibility](./native-safety.md#fault-isolation).

A native plugin call that ends with a memory access violation, division by zero or stack overflow no longer
crashes the client. The plugin gets `native.NativeFault` and is stopped for the rest of the session, and the
user sees a notification. Protected: `native.call`, object methods, `native.new` and `delete`, client
callbacks, originals in hooks and Qt methods from `extera.qt`.

## Compatibility with client versions

Details: [Faults and compatibility](./native-safety.md#compatibility-with-client-versions).

- **`native_requirements`** on the plugin class: the SDK checks functions, fields and classes before
  `on_plugin_load` and does not load the plugin if something is missing, instead of installing a hook in
  the wrong place.
- **`extera.compat`**: `method`, `field`, `cls`, `check`, `require`, `fingerprint`. A function can be
  pinned by signature or MSVC decorated name, and its overload number in this build is available through
  `report.resolve(...)`.
- **`tools/check_hook_compat.py`** compares the indexes of two builds for the names a plugin uses.

## IDE stubs

Details: [IDE autocompletion](./native-stubs.md).

- **`tools/generate_sdk_stubs.py`**: `.pyi` stubs of the whole SDK; ready ones are in `sdk-stubs/`.
- **`extera.stubs.write([...])`**: stubs of client classes from the running build: typed methods, fields as
  `Literal`, inheritance.

## Examples

- [exteraHook C++ recipes](./native-cookbook.md): a session for the whole run, walking collections,
  overloads that survive renumbering, deferred work from a hook, callbacks, plugin objects.

## For authors of 1.14 plugins

- If a plugin creates an object with `native.new` and gives the client a pointer to it without handing
  over ownership, call `release()` or create the object with `auto_delete=False`. Otherwise the object is
  deleted when Python lets go of it.
- Storing hook objects in attributes is still not allowed: use `keep()`.
