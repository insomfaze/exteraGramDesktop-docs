# The extera namespace

The new Desktop APIs live in the `import extera` package. Android-style modules (`base_plugin`,
`client_utils` and others) keep working. This page covers the core for plugin interaction (services,
commands, events, shared state), plus panel windows and profile sections.

`extera.get_capabilities()` shows which features the current client has.

## Modules

| Module | Functions | What for |
|---|---|---|
| `extera.services` | `provide`, `call`, `available`, `list_services` | A plugin provides a function, other plugins call it. A service has one owner; a second `provide` with the same name is an error |
| `extera.commands` | `register`, `execute`, `list_commands` | Named actions that can be run from the command palette. They send nothing to chats by themselves |
| `extera.events` | `subscribe`, `emit`, `list_subscriptions` | Events between plugins: priorities, one-shot subscriptions, each subscriber gets its own copy of the data |
| `extera.state` | `Store.get/set/subscribe` | A shared value with a version number and a version check on write |
| `extera.ui` | `run`, `command_palette`, `alert`, `Panel` | UI thread work, the command palette, windows |

## Registration and its lifetime

Services, commands and subscriptions can be registered only while the plugin is loaded, usually in
`on_plugin_load`. Each registration returns a `Registration` with `close()` (or `cancel()`) and an
`active` property, and it can be used with `with`.

- On unload, failed load or reload of the plugin, all its registrations are removed automatically.
- A service of an unloaded plugin does not silently pass to another plugin with the same name.
- Start names with the plugin ID so they do not clash with others: `my_plugin.format_message`.

```python
import extera
from base_plugin import BasePlugin, MenuItemData, MenuItemType

class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        extera.services.provide("my_plugin.format", lambda text: text.upper())
        extera.commands.register("my_plugin.hello", self.hello,
                                 description="Show a greeting")
        self.add_menu_item(MenuItemData(
            MenuItemType.MAIN_MENU, "Plugin commands",
            lambda context: extera.ui.command_palette(prefix="my_plugin.")))

    def hello(self):
        extera.ui.alert("extera", extera.services.call("my_plugin.format", "Hello"))
```

Another plugin can call this service the same way: `extera.services.call("my_plugin.format", "text")`.
To check that the service exists: `extera.services.available("my_plugin.format")`.

## Threads and errors

Services, commands, events and Store observers are called synchronously on the caller's thread.
`extera.ui.run(callback)` moves work to the UI thread; such a call is cancelled when the plugin unloads.
Move network, disk and long computations to `client_utils` queues, not to the UI thread.

- **Services and commands** pass exceptions to the caller.
- **`events.emit`** delivers the event to every subscriber even if one fails, and returns
  `Delivery(delivered, errors)`; `errors` holds the owner, type and text of each error.
- Subscribers with a higher priority get the event earlier; equal priorities go in subscription order.
- A one-shot subscription (`once`) fires exactly once, even with a nested or concurrent `emit`.
- A subscription removed during delivery is not called if delivery has not reached it yet. A callback that
  is already running is not interrupted.

**Store** keeps a copy of the value and returns a copy. `set(value, expected_version=n)` returns `False`
if someone wrote first (the version did not match). With concurrent writes notifications may arrive
interleaved, so compare `Snapshot.version`. If an observer with `immediate=True` fails on subscribe, the
subscription is removed.

**The command palette** shows up to 1000 commands (narrow the list with `prefix`). A command runs only on
click; a command of an unloaded plugin does not pass to a new plugin with the same name.

This is not a sandbox: plugins are trusted Python code inside the client process.

## Panel windows

`extera.ui.Panel(title, components).open()` opens a native window styled by the current client theme.

```python
import extera
from extera.ui import Panel, Heading, Toggle, Input, Button, Divider, Field

panel = Panel("My plugin", [
    Heading("head", "Settings"),
    Toggle("enabled", "Enabled", value=True, on_change=lambda value: print(value)),
    Input("name", "Name", value="exteraGram"),
    Divider("sep"),
    Field("count", "Messages", "0"),
    Button("save", "Save", on_click=lambda: panel.close()),
])
panel.open()
panel.patch({"count": {"value": "12"}})
```

| Component | What it is |
|---|---|
| `Text(id, text)` | Plain text |
| `Heading(id, text)` | A heading |
| `Button(id, text, on_click)` | A full-width button; `on_click()` without arguments |
| `Toggle(id, text, value=False, on_change=None)` | A switch; `on_change(new_value)` |
| `Input(id, label, value="", on_change=None)` | An input field with a label; `on_change(text)` |
| `Divider(id)` | A divider between sections |
| `Field(id, label, value="", on_click=None)` | A row: label on the left, value on the right. Not clickable without `on_click` |
| `Detail(id, text, subtitle="")` | Two lines: the main text and a gray one below |
| `Action(id, text, on_click, danger=False)` | A flat full-width button; `danger=True` makes it red |

- `panel.patch({id: {...}})` changes `text` of Text, Heading, Field, Detail, Action; `value` of Toggle,
  Input, Field, Detail; `enabled` of any component. The whole set of changes is validated before it is
  applied. A change from code does not call `on_change`.
- `panel.bind(store, render)` subscribes the panel to a Store: on every change the result of
  `render(snapshot)` is applied as a `patch`.
- `panel.own(resource)` closes `resource` together with the panel (subscriptions, hooks, timers).
- When the user closes the window or the plugin unloads, the panel's handlers and subscriptions are
  disconnected. A closed panel cannot be opened again: create a new one.

Limits: up to 128 components, up to 64 KiB per schema or `patch`. IDs are unique, up to 128 characters, and
do not start with `$`. Components cannot be added or removed in an open panel.

For your own pages in the main window use [extera.pages](./pages.md); to embed into client screens use
[extera.widgets](./native-ui.md).

## Profile sections

`extera.profiles.register(name, provider, priority=0)` adds a plugin section to the profile of a user,
group or channel.

```python
import extera
from extera.profiles import Section, Row

def provider(context):
    if context.peer_type != "user":
        return None                                  # do not show the section
    return Section("My plugin", (
        Row("ID", str(context.telegram_id)),
        Row("Show ID", on_click=lambda ctx: extera.ui.alert("ID", str(ctx.telegram_id))),
    ))

extera.profiles.register("my_plugin.profile", provider)
```

- `provider(context)` returns `Section(title, rows)` or `None` to hide the section.
- `Row(label, value="", on_click=None)`: without `on_click` it is an information row (value on top, label
  below, like standard profile rows); with `on_click` it is an action button.
- `on_click(context)` receives the same profile snapshot the row was created for.

`context` is immutable:

| Field | Meaning |
|---|---|
| `account` | Desktop account index |
| `peer_id` | internal Desktop PeerId |
| `telegram_id` | regular Telegram / Bot API ID |
| `peer_type` | `user`, `group`, `supergroup` or `channel` |
| `name`, `username` | name and username without `@` |
| `is_self` | this is your own profile |

- Sections go after the main profile information, before shared media, in both the regular and the side
  profile. Forum topics and Saved Messages are not supported.
- Open profiles update on registration, closing and unloading. `extera.profiles.refresh()` rebuilds them
  manually (for example, after the plugin settings change). Changes of Telegram data do not call the
  provider by themselves.
- Up to 32 providers (by priority), up to 32 rows per section, up to 64 KiB of JSON. An error of one
  provider does not hide the others.
- Providers and actions run on the UI thread: move network and long operations to a queue. An old action is
  not called after the profile is rebuilt or the plugin unloads.
