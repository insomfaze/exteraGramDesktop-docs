# extera.widgets: native components in the client interface

`extera.widgets` inserts real Telegram Desktop components (lib_ui) into client screens: the main menu,
settings sections, the exteraGram page and profiles. This is not an imitation with plain Qt widgets: the
same `SettingsButton`, switches, sliders, dividers and labels as in the client itself are used, with the
same styles. So the components adapt to light, dark and any custom theme by themselves.

To check availability: `extera.get_capabilities()["native_ui_components"]`.

## Quick example: a switch under Night Mode

```python
from extera import widgets
from base_plugin import BasePlugin


class Demo(BasePlugin):
    def on_plugin_load(self):
        enabled = bool(self.get_setting("demo_mode", False))
        self.menu = widgets.inject(
            "main_menu",
            widgets.Toggle("demo_mode", "Demo mode", value=enabled, icon="stealth",
                           on_change=self.toggled),
            after="main_menu/night_mode")

    def toggled(self, value, context):
        self.set_setting("demo_mode", value)
        self.menu.update("demo_mode", text="Demo mode: on" if value else "Demo mode")
```

The row appears right under Night Mode and comes back every time the menu is opened again. When the plugin
is disabled, removed or reloaded, the row disappears. No separate cleanup in `on_plugin_unload` is needed.

## How it works

- **Container.** A vertical list of client rows with a stable id, for example `main_menu`,
  `settings/main` or `profile`. The client registers it every time it builds the screen.
- **Anchor.** A specific row of a container with a stable id, for example `main_menu/night_mode`. Ids do
  not depend on the interface language.
- **Injection (`Injection`).** One `inject()` call: 1–64 components inserted in a row at the given
  position. An injection lives until the plugin closes it or until the plugin itself unloads. If the
  screen is recreated (the menu is opened again, a settings section is entered, another profile is
  opened), the components appear in it again with their current state.
- **One injection, several instances.** For example, `profile` can be open in the main window and in the
  side panel at the same time. `update()` changes all instances, and a callback receives the `context` of
  the screen where the click happened.

## Containers

| id | Where | Style |
|----|-----|-------|
| `main_menu` | The main side menu | menu rows |
| `settings/main` | The main settings page | settings rows |
| `settings/<section>` | Settings sections with their own search ids (`settings/chat`, `settings/advanced`, `settings/privacy`, `settings/notifications`, …) | settings rows |
| `settings/exteragram` | Settings → exteraGram | settings rows |
| `profile` | The profile of a user, group or channel (including the side panel) | settings rows |

`context` in a callback contains `container`. In a profile it also has `account` (account index),
`peer_id`, `telegram_id` (in Bot API format) and `peer_type` (`user`, `group`, `supergroup`, `channel`).

`widgets.containers()` shows which containers are on screen right now and which anchors were found in
them. Call it on the UI thread:

```python
from extera import ui, widgets

ui.run(lambda: print(widgets.containers()))
# [{"id": "main_menu", "flavor": "menu", "rows": 14, "anchors": ["main_menu/calls", ...]}, ...]
```

## Anchors

| id | Row |
|----|--------|
| `main_menu/my_profile` | My Profile |
| `main_menu/new_group`, `main_menu/new_channel` | New Group, New Channel |
| `main_menu/contacts`, `main_menu/calls`, `main_menu/saved_messages` | Contacts, Calls, Saved Messages |
| `main_menu/wallet` | Wallet (if shown) |
| `main_menu/settings` | Settings |
| `main_menu/night_mode` | Night Mode |
| `settings/exteragram/general`, `appearance`, `chats`, `plugins` | categories of the exteraGram page |
| `settings/exteragram/check_updates` | Check for updates |
| `settings/<search id>` | any settings row found by the settings search: `settings/main/language`, `settings/main/power`, … |
| `profile/plugin_sections` | after the profile sections added with `extera.profiles` |

If you give an anchor without a container (`container=None`), the injection appears in any container where
the anchor is found.

## Position

Pass exactly one of these arguments:

| Argument | Where |
|----------|------|
| `after="<anchor>"` | right after the anchor row. If rows of other plugins are already there, new ones go after them |
| `before="<anchor>"` | right before the anchor row |
| `index=n` | before the n-th row of the client itself (plugin rows are not counted) |
| `at="start"` | at the start, after rows already injected at the start |
| `at="end"` | at the end (default) |

If the anchor is not in the container (for example, Wallet is hidden), the injection is not shown there and
there is no error.

## Components

Every component has an `id` of 1–64 characters from `A-Z a-z 0-9 _ . : / -`, unique within one injection.
Texts are up to 1024 characters. All components have `visible` and `enabled` flags, except `Label`,
`Header` and `Divider`, which have only `visible`.

### Toggle

```python
widgets.Toggle(id, text, *, value=False, icon=None, on_change=None,
               style="default", visible=True, enabled=True)
```

A row with a native switch. Callback signature: `on_change(value: bool, context: dict)`.
`style="attention"` colors the text with the warning color of the current theme.

### Button

```python
widgets.Button(id, text, *, on_click=None, icon=None, label=None,
               style="default", visible=True, enabled=True)
```

A button row. `label` is a gray value on the right. Callback signature: `on_click(context: dict)`.

### IconButton

```python
widgets.IconButton(id, icon, *, text="", on_click=None, align="left",
                   visible=True, enabled=True)
```

A round button with only an icon. `text` is the name for screen readers, `align` is `left`, `center` or
`right`. Callback signature: `on_click(context: dict)`.

### Label, Header, Divider

```python
widgets.Label(id, text, *, visible=True)     # an explanation, like under settings groups
widgets.Header(id, text, *, visible=True)    # a section title in the accent color
widgets.Divider(id, *, visible=True)         # a line in menus, a gap between sections in settings
```

### Slider

```python
widgets.Slider(id, text, *, min=0, max=100, step=1, value=None, format="{}",
               on_change=None, visible=True, enabled=True)
```

A title and a native slider with the value on the right. In `format`, `{}` is replaced with the number,
for example `"{} %"`. `(max - min)` must be divisible by `step`, at most 1001 values in total. While the
handle is being dragged, only the label updates. `on_change(value: int, context: dict)` is called when it
is released.

### Selector

```python
widgets.Selector(id, text, options, *, value=0, icon=None, title=None,
                 on_change=None, visible=True, enabled=True)
```

A row with the selected option on the right. Clicking opens a native choice window. `options` is 1–64
strings, `value` is an index, `title` is the window title (`text` by default). Callback signature:
`on_change(index: int, context: dict)`.

### Canvas

```python
widgets.Canvas(id, surface, height, *, visible=True)
```

A full-width row of height `height` (1–4000) showing an [extera.graphics](./graphics.md) surface. Each
container instance becomes a separate view of that surface.

### Icons

`icon` is the name of an icon from the client set: `settings`, `night_mode`, `profile`, `user`, `groups`,
`channel`, `phone`, `saved_messages`, `bot`, `bot_commands`, `lock`, `mute`, `unmute`, `notifications`,
`pin`, `unpin`, `faq`, `info`, `download`, `edit`, `delete`, `copy`, `link`, `search`, `add`, `remove`,
`archive`, `stats`, `premium`, `palette`, `customize`, `emoji`, `restore`, `translate`, `schedule`,
`silent`, `stealth`, `block`, `report`, `leave`, `manage`, `admin`, `reply`, `forward`, `discussion`,
`chats`, `timer`, `spoiler`, `boosts`, `chat_bubble`. `widgets.icons()` returns the same list (UI thread).
Icons are drawn with the colors of the current theme.

## inject() and Injection

```python
widgets.inject(container, components, *, after=None, before=None, index=None, at=None,
               flavor="settings") -> Injection
```

- `container`: a container id; `None` to take the anchor's container; or an `extera.qt.Object` with a
  client `Ui::VerticalLayout`. For a Qt object `flavor` (`menu`, `settings`, `profile`) picks the styles.
  Such an injection is bound to that exact object and is not restored after it is recreated.
- `components`: one component or a list.
- Call it within the plugin lifecycle (`on_plugin_load`, callbacks). Any thread works: the insertion
  happens on the UI thread.

`Injection` methods:

| Method | What it does |
|-------|-----------|
| `update(component_id, **fields)` | changes `text`, `label`, `icon`, `visible`, `enabled`, `value`, `options` in all instances; `on_change` is not called |
| `value(component_id)` | the last known value (bool, int or index) |
| `component(component_id)` | the component object; its fields reflect the current state |
| `close()` / `remove()` | removes the components everywhere; calling it again is safe. Also works as a context manager |
| `closed` | `True` after `close()` or plugin unload |

Invalid data (`update("t", value="yes")`, an unknown component, an extra field) raises `TypeError`,
`ValueError` or `KeyError` in Python right away, before the client is touched.

## Example: a settings block and a profile button

```python
from extera import widgets
from base_plugin import BasePlugin
from ui.bulletin import BulletinHelper


class Example(BasePlugin):
    def on_plugin_load(self):
        self.block = widgets.inject(
            "settings/exteragram",
            [
                widgets.Divider("gap"),
                widgets.Header("title", "My plugin"),
                widgets.Toggle("enabled", "Enabled", value=True, on_change=self.switch),
                widgets.Slider("volume", "Volume", min=0, max=100, step=10, value=50, format="{} %",
                               on_change=lambda value, context: self.set_setting("volume", value)),
                widgets.Selector("mode", "Mode", ["Fast", "Balanced", "Careful"], value=1, icon="manage",
                                 on_change=lambda index, context: self.set_setting("mode", index)),
                widgets.Label("hint", "Changes apply immediately."),
            ],
            after="settings/exteragram/check_updates")
        widgets.inject(
            "profile",
            widgets.Button("copy_id", "Show ID", icon="info",
                           on_click=lambda context: BulletinHelper.show_info(context["telegram_id"])),
            at="end")

    def switch(self, value, context):
        for row in ("volume", "mode"):
            self.block.update(row, enabled=value)
```

## Threads, lifetime and errors

- All widgets are created, changed and removed only on the UI thread. Calls from other threads are queued
  to the UI thread.
- Callbacks are called on the UI thread in the plugin's context. An exception in a callback goes to the log
  and to Plugin Inspector but does not break the client. Move long operations to a background thread.
- Rows belong to the client container and are removed together with it. Subscriptions and callbacks live
  no longer than the rows. After `close()` or plugin unload, clicks on rows that are not removed yet are
  ignored.
- On unload, removal and hot reload the client removes all of the plugin's rows at once. After a reload
  the plugin injects them again from `on_plugin_load`.
- Errors found in the client (for example, a Qt object deleted before insertion) are logged as
  `extera.widgets (<plugin>): …`.
- Limits: up to 256 injections at a time across all plugins, up to 64 components per injection, an
  injection description up to 64 KiB.

## Diagnostics

Plugin Inspector shows a **Native UI** section in the plugin card: injections, their container, position,
components and the number of screens where they are shown now. The same is in the text report.
Programmatically:

```python
from extera import ui, widgets

ui.run(lambda: print(widgets.injections()))   # all injections of all plugins, UI thread
print(widgets.owned("my_plugin"))              # Injection objects of one plugin, any thread
```

## Compatibility

The older APIs remain: `add_menu_item`, `extera.profiles`, `extera.compose` and `extera.qt` work as
before. `extera.widgets` complements them: those APIs add items to places the client reserves, while
`extera.widgets` inserts full components next to any row that has an anchor.
