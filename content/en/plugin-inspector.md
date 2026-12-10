# Plugin Inspector, profiling and hot reload

**Settings → exteraGram → Plugins → Plugin Inspector.** A native panel with all installed plugins. A plugin
row in the list shows:

- state: running, disabled or `error: …` with the load error text;
- call count and total time;
- slow calls and errors;
- whether the plugin has native access and whether hot reload is on.

The plugin card:

- **Callbacks by time**: the ten most expensive callbacks with call count, average and maximum time, slow
  calls (≥ 50 ms on the UI thread) and errors;
- **Recent errors**: the latest errors (type, where, message). Full tracebacks go into the report;
- **Registrations**: hooks (`extera.hooks`, including `native:*`), the number of live lifecycle resources
  (bound callbacks and cleanups: subscriptions, panels, timers, hooks), native access and loaded DLL
  extensions;
- **Native UI**: components embedded with `extera.widgets` and where they are;
- **Graphics**: `extera.graphics` surfaces and their views;
- the plugin folder;
- actions:
  - **Hot reload when files change**: watch the plugin files;
  - **Reload now**: reload right now;
  - **Copy report**: copy a text report with tracebacks;
  - **Reset statistics**: reset the statistics;
  - **Revoke native access**: the plugin restarts, DLLs are unloaded, the Memory API refuses at once.

## How time is measured

Time is measured in the SDK, not in the plugin. Every callback the SDK calls on behalf of a plugin goes
through `lifecycle.plugin_context` or a lifecycle-bound callback. That includes:

- hooks and events;
- menu items and panels;
- text decorations;
- Qt signals and event filters;
- request/update/send hooks;
- timers and `ui.run`;
- `on_plugin_load`.

So the plugin does nothing to get into the profile.

- Only the outermost measurement of a plugin counts: nested SDK layers do not double the time.
- The callback name:
  - for bound callbacks, the plugin's own `module.function`;
  - for others, the SDK function that called the plugin code (for example `menu_utils._click`,
    `extera.hooks._invoke_entry`).
- An error thrown from a callback is saved with its traceback even if the SDK catches it later (for
  example, isolation in a hook chain). The last 20 errors of a plugin are kept.
- Only callback names, durations and tracebacks are recorded. Arguments, message texts and account data are
  not saved.
- Statistics live until the client restarts and survive plugin reloads.
- The time of native `native:*` hooks is included in the Python callback time. `extera.native` separately
  counts intercepted and passed-through (not on the UI thread) calls.

From plugin code:

```python
from extera import diagnostics
diagnostics.snapshot("my_plugin")   # calls, time_ms, slow, errors, callbacks[...], recent_errors[...]
print(diagnostics.report("my_plugin"))
with diagnostics.measure("my_plugin", "my_plugin.expensive_step"):
    ...                             # your own section (counted unless nested in another plugin measurement)
```

## Hot reload

The switch in the card turns on watching the files of the **installed copy** of the plugin: `*.py`
(including subfolders) and `metainfo.json` in `<plugins>/<id>/`. After a save the client waits 400 ms for
the editor to finish writing and reloads the plugin:

1. `on_plugin_unload` and cleanup of all lifecycle resources;
2. removing the plugin's main module and all modules imported from its folder from `sys.modules`;
3. loading the current code again.

Without step 2 the plugin's helper modules would stay old. `sys.path` no longer grows with reloads.

- Watching works until the client restarts and only for enabled plugins.
- Editors that save by replacing the file are supported: the list of watched files is rebuilt after each
  reload.
- Changes to `metainfo.json` (name, version) apply on the next client start; the code reloads right away.
- A reload from the button or from inside the plugin (`plugin_reload`) happens on the next event loop turn,
  not inside a running callback.

## Example

Three actions in the main menu: a slow one, one with an error and a fast one. After a few clicks you can see
how they show up in the inspector (Settings → exteraGram → Plugins → Plugin Inspector).

```python
import time
from base_plugin import BasePlugin, MenuItemData, MenuItemType
from ui.bulletin import BulletinHelper

GREETING = "Plugin loaded"

class InspectorDemo(BasePlugin):
    def on_plugin_load(self):
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Slow action",
                                        lambda context: time.sleep(0.12)))
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Action with an error",
                                        lambda context: self.fail()))
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Fast action",
                                        lambda context: None))
        BulletinHelper.show_info(GREETING)

    def fail(self):
        raise RuntimeError("Deliberate error")
```

For hot reload, turn on the switch in the plugin card and change `GREETING` in the installed
`<plugins>/<id>/main.py`: after you save, the plugin restarts and shows the new text.
