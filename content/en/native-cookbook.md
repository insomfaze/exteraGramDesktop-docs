# exteraHook C++ recipes

Ready-made patterns for plugins that work with client objects directly. Each recipe uses functions present
in the symbol index of Release build 1.0.12+. In newer builds check them with `native_requirements`
([compatibility](./native-safety.md#compatibility-with-client-versions)).

## 1. A session that outlives the hook

Get the current session and keep it until the account signs out:

```python
from extera import native

class Plugin(BasePlugin):
    native_requirements = ("Core::App", "Core::Application::activeAccount", "Main::Account::session")

    def session(self):
        if getattr(self, "_session", None) is None or not self._session.alive:
            app = native.call("Core::App")
            account = native.call("Core::Application::activeAccount", app)
            self._session = native.call("Main::Account::session", account).keep()
        return self._session
```

`Main::Session` derives from `base::has_weak_ptr`, so `keep()` knows when it is deleted. Checking `alive`
before use is all you need.

## 2. Walking a large collection without leaking handles

```python
def pinned_names(session):
    names = []
    with native.scope():
        data = session["_data"]                                   # Data::Session*
        for key in native.call("Data::Session::pinnedChatsOrder/1", data, None):
            peer = key.peer()                                     # Dialogs::Key::peer
            names.append(peer.name() if peer else "")
    return names                                                  # strings only
```

Hundreds of handles (keys, peers) are created inside `scope()`, and all of them are closed at the end of
the block. Only plain values leave it.

## 3. An overload that survives renumbering

The overload number (`/1`) depends on the build. Pin the function by signature or decorated name and take
its actual name from the report:

```python
from extera import compat

PINNED = compat.method("Data::Session::pinnedChatsOrder",
    symbol="?pinnedChatsOrder@Session@Data@@QEBAAEBV?$vector@VKey@Dialogs@@V?$allocator@VKey@Dialogs@@@std@@@std@@PEAVFolder@2@@Z")

class Plugin(BasePlugin):
    native_requirements = (PINNED,)

    def on_plugin_load(self):
        self.pinned = self.native_report.resolve(PINNED)          # "Data::Session::pinnedChatsOrder/1"
```

The decorated name comes from `compat.fingerprint("Data::Session::pinnedChatsOrder/1")` or from
`native.methods(...)[i].decorated`.

## 4. A hook that saves data for later work

Hook objects expire with the hook, so copy values and keep live objects with `keep()`:

```python
from extera import hooks, native, ui

APPLY = native.find_method("HistoryItem::applyEdition")

def on_edit(call):
    item = call.args[0]
    before = native.call("HistoryItem::originalText", item)      # dict: a plain value
    history = item["_history"].keep()                            # History: has_weak_ptr
    result = call.original(*call.args)

    def later():
        if history.alive:                                         # the chat may have been closed and unloaded
            print("edited in", history["peer"].name(), "was:", before["text"])
    ui.run(later)
    return result

hooks.hook(APPLY).intercept(on_edit)
```

## 5. A menu item whose callback lives in the client

A Python function in a `std::function` parameter becomes a client callback. The client can call it at any
time, so take the values inside the hook:

```python
FILL = native.find_method("HistoryView::FillContextMenuItems")

def add_item(call):
    menu, _list, request, _ = call.args
    item = request["item"]
    if item is None:
        return
    text = native.call("HistoryItem::originalText", item)["text"]     # a copy, not an object
    native.call("Ui::PopupMenu::addAction", menu, "Raw text", lambda: ui.alert("Raw text", text), None, None)

hooks.hook(FILL).after(add_item)
```

After the plugin unloads, the callback does nothing, even if the menu is still open. To insert an item at a
specific place in a menu, use [extera.menus](./menus.md).

## 6. A client object created by the plugin

The pattern (the class name is illustrative: find a suitable constructor with `native.constructors(cls)`):

```python
with native.new("Some::Helper", 5) as helper:   # a temporary object
    value = helper.compute()
# the object is already deleted here
```

If the object is handed to the client (a widget with a parent), transfer ownership:

```python
widget = native.new("Some::Widget", parent)
widget.release()         # Qt deletes it together with parent
```

The constructor is called with the exact number of arguments: C++ default arguments are not visible in the
index, pass them explicitly.

Ownership rules: [Memory ownership](./memory-ownership.md#plugin-objects-nativenew).

## 7. Safely experimenting with an unfamiliar function

Calling a function with an unsuitable argument may access invalid memory. The client does not crash, but
the plugin is stopped:

```python
try:
    native.call("Some::risky", obj)
except native.NativeFault as error:
    log(str(error))      # the plugin is already stopped; restarting the client is recommended
```

For exploring, a separate test plugin is more convenient than your main one. What isolation covers and what
it does not: [Faults and compatibility](./native-safety.md#fault-isolation).

## 8. Types for the IDE

```python
from extera import stubs
stubs.write(["Main::Session", "Data::Session", "History", "HistoryItem", "PeerData", "UserData"])
```

And in the plugin code:

```python
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from extera_native_types import HistoryItem

def on_edit(call):
    item: "HistoryItem" = call.args[0]
```

Details: [IDE autocompletion](./native-stubs.md).

## 9. Checking a plugin before a client update

```
python tools/check_hook_compat.py %APPDATA%\exteraGram\exterahook\<old>.exterahook-index ^
    %APPDATA%\exteraGram\exterahook\<new>.exterahook-index my_plugin.plugin
```

The script shows which functions used by the plugin have changed and returns code `1` if the plugin needs
fixing.
