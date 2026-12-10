# Memory ownership and lifetime of native objects

exteraHook C++ gives a Python plugin client objects: `this` in a hook, results of `native.call`, fields,
collection elements. In C++ the client manages the lifetime of these objects. If a plugin touches an object
that has already been deleted, the client crashes. That is why the SDK never hands out raw addresses: the
plugin gets **handles** (`Opaque`), and the engine decides whether they can still be used.

This page explains how long each handle lives, who owns the memory and how to safely keep objects longer
than one call.

## In short

| Where the object comes from | How long it is valid | Who owns the memory |
|---------------|----------------------|---------------------|
| An argument or result in a hook | until the hook call ends | the client |
| A `native.call` result outside a hook | until the next event loop pass | the client |
| A `native.call` result inside `with native.scope():` | until the end of the block | the client |
| `obj.keep()` | while the object exists in the client | the client |
| A field or collection element | as long as the object or collection it was read from | the client |
| `native.new(...)` | while the plugin holds a reference (or until `delete` / `with`) | **the plugin** |
| `native.new(...)` after `release()` or passing into `std::unique_ptr` | until the next event loop pass | the client |

A handle can be checked at any time: `obj.alive` tells whether it can be used, `obj.kept` whether it comes
from `keep()`, `obj.owned` whether the plugin owns the object.

## Borrowed handles

Almost every object a plugin sees is **borrowed**: the client owns it, and the handle is valid for a
limited time.

```python
def on_open(call):
    session = call.args[0]          # valid while this hook runs
    print(session.uniqueId())

hooks.hook(target).after(on_open)
```

- In a hook all objects expire when the hook returns. This includes objects obtained inside the hook
  through `native.call`, fields or collections.
- Outside a hook, `native.call` results live until the next pass of the client's event loop: while the
  current Python code and everything it calls synchronously runs.
- An expired handle never points to someone else's memory. Any access to it (`obj["field"]`,
  `obj.method()`, passing it to `native.call`) raises `TypeError: Native object expired`.

Do not store a borrowed handle in a plugin attribute to use it in the next hook or from a timer: by then
it has expired. Use `keep()` or copy the values you need.

### Copy values, not objects

The simplest and most reliable way is to read what you need right away:

```python
def remember(call):
    item = call.args[0]
    self.saved = {
        "text": native.call("HistoryItem::originalText", item)["text"],
        "date": native.call("HistoryItem::date", item),
        "peer": item["_history"]["peer"]["id"],
    }
```

Numbers, strings, `bytes`, value classes (`QSize`, `TextWithEntities`, ...) and collections of them are
plain Python values without an expiry.

### Many objects in a loop: native.scope()

Outside a hook every `native.call` creates handles that live until the next event loop pass. A loop over a
thousand messages creates thousands of handles, released only later. `native.scope()` ends them right at
the end of the block:

```python
with native.scope():
    for key in native.call("Data::Session::pinnedChatsOrder/1", data, None):
        peer = key.peer()
        names.append(peer.name() if peer else "")
# key and peer are no longer valid here; names is a plain list of strings
```

Blocks can be nested. They close in reverse order; `with` does that for you. `keep()` and plugin objects
from `native.new` are not affected by `scope()`.

## Long-lived handles: keep()

`obj.keep()` returns a new handle to the same object that is valid **while the object exists in the
client**, not until the end of the hook:

```python
class Plugin(BasePlugin):
    def on_plugin_load(self):
        app = native.call("Core::App")
        account = native.call("Core::Application::activeAccount", app)
        self.session = native.call("Main::Account::session", account).keep()

    def later(self):
        if self.session.alive:
            print(self.session.uniqueId())
        else:
            ...  # the account signed out: get the session again
```

- The engine must know when the object is deleted. So `keep()` works for classes that have `QObject`
  (widgets, windows, menus) or `base::has_weak_ptr` (sessions, accounts, chats, history, window controllers
  and much more) among their bases. Bases come from the type registry, which needs the Release index.
- For other classes `keep()` raises `RuntimeError`: their deletion cannot be tracked. Save the values you
  need, or keep the owning object and get the object you need from it again.
- When the client deletes the object, the handle expires by itself: `alive` becomes `False`, access raises
  `TypeError`. Nothing crashes.
- A `keep()` handle is forgotten when Python frees it (the last reference is gone) or when the plugin
  unloads. This does not affect the client object itself: `keep()` does not extend its life.
- Calling `keep()` again on such a handle returns the same handle.
- Like any object, the handle can be used only on the UI thread.

## Plugin objects: native.new

`native.new(cls, *args)` creates an object of a client class in the plugin's memory. The **plugin owns**
such an object, and the SDK deletes it by itself:

```python
widget = native.new("Ui::SomeWidget", parent, "text")    # the plugin owns the object
del widget                                               # last reference: destructor and freeing memory

with native.new("Data::Something", 5) as tmp:            # deleted at the end of the block
    tmp.configure(1)

keep_me = native.new("Data::Something", 6, auto_delete=False)  # lives until delete() or unloading
native.delete(keep_me)
```

- By default (`auto_delete=True`) the object is deleted when Python has no references to its handle left.
  Deletion always happens on the UI thread: if the garbage collector ran on another thread, it is deferred.
- `with native.new(...) as obj:` deletes the object at the end of the block, even on an exception.
- `obj.delete()` / `native.delete(obj)` deletes immediately. The handle is invalid afterwards.
- `auto_delete=False`: the object lives until `delete()` or until the plugin unloads, even if Python has
  forgotten it.
- Everything the plugin still owns is deleted when it unloads.

### Handing ownership to the client

If the object must live in the client, the plugin gives it away, and the SDK no longer deletes it:

- `obj.release()` / `native.release(obj)`: from now on the client owns the object, for example a widget
  that got a parent (Qt deletes it together with the parent). The handle is valid until the next event loop
  pass; after that use `keep()` or nothing.
- Passing it to a `std::unique_ptr<T>` parameter (`native.call("X::adopt", obj)`) does the same
  automatically.

**The main rule.** If the client remembers a pointer to a plugin object (`T*`, not `std::unique_ptr`),
call `release()` and make sure something in the client will delete it. Otherwise Python's garbage collector
deletes the object while the client is still using it, and the client crashes.

| Situation | What to do |
|----------|------------|
| A temporary object for the duration of a call | `with native.new(...) as obj:` |
| The plugin needs the object for a long time | keep a reference in a plugin attribute |
| The client takes the object through `std::unique_ptr` | just pass it, the SDK hands over ownership |
| The client keeps a raw pointer and a Qt parent deletes it | `release()` after setting the parent |
| The client keeps a raw pointer and never deletes it | `auto_delete=False` and `delete()` in `on_plugin_unload` |

## Values and collections

- Value classes and collections are copied into Python entirely: they are plain values without an expiry.
- If a collection element is a class without a codec, it arrives as a handle to the object **inside** the
  collection. The engine keeps a copy of the collection while such handles live, that is until the end of
  the hook or the event loop pass. `keep()` works for them only if the class is tracked (`QObject`,
  `has_weak_ptr`).
- An object field (`session["_data"]`) is a handle to an object at an address inside its parent. It lives
  like the parent handle, and for a `keep()` handle while the parent is alive.

## Callbacks

A Python function passed to a `std::function` parameter becomes a client callback. The client can keep it
as long as it wants and call it later, including from other threads. When the plugin unloads, the callback
is detached from Python: further calls return default values and do not run plugin code.
A `NativeFunction` (a client callback that came into Python) is a copy of the `std::function` owned by
Python.

## References (Ref)

A `Ref` received in a hook is bound to the caller's variable and is valid until the hook ends. A `Ref`
created by the plugin (`Ref(0)` for an out parameter) is a plain Python object.

## Diagnostics

```python
native.stats()
# {"handles": 12, "kept": 1, "owned": 0, "persistent": 0, "storage": 0, "faults": 0}
```

- `handles` are all valid handles, `kept` are from `keep()`, `owned` are plugin objects from `native.new`,
  `storage` are copies of collections and results that keep element handles alive.
- Growing `handles` outside hooks usually means a long loop without `native.scope()`. Growing `kept` means
  the plugin keeps handles in a list and never lets them go.
- [Plugin Inspector](./plugin-inspector.md) shows these counters in the plugin section.

## Threads

All operations with objects happen on the UI thread. A call from another thread raises an error. Callbacks
the client calls on another thread receive values but must not touch client objects: pass the work to the
UI thread with `extera.ui.run` or `run_on_main_thread`.
