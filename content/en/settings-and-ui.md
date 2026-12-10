# Settings and interface

## Settings page

`create_settings()` returns a list of elements. A gear appears next to the plugin in
**Settings → exteraGram → Plugins**; it opens a separate settings page, as in exteraGram for Android.

```python
from base_plugin import BasePlugin
from ui.settings import Header, Switch, Selector, Input, Text, Divider

class Example(BasePlugin):
    def create_settings(self):
        return [
            Header("General"),
            Switch("enabled", "Enable", True, subtext="Process messages", on_change=self.changed),
            Selector("language", "Language", 0, ["Русский", "English"]),
            Input("prefix", "Prefix", ".example", "Command prefix"),
            Divider("The prefix goes before a command, for example .example hello"),
            Text("Reset statistics", red=True, on_click=lambda view: self.reset()),
        ]

    def changed(self, value):
        self.log(f"Enabled: {value}")
```

| Element | Looks like | Value |
|---|---|---|
| `Header(text)` | Block title. The previous block is closed with a divider | — |
| `Switch(key, text, default, subtext=None, on_change=None)` | A row with a switch; `subtext` is a gray caption below it | `bool` |
| `Selector(key, text, default, items, on_change=None)` | A row with the selected option on the right; tapping opens a choice dialog | zero-based option index |
| `Input(key, text, default="", subtext=None, on_change=None)` | A row with the value on the right; tapping opens an input dialog | `str` |
| `EditText(key, hint, default="", on_change=None)` | Same as `Input` | `str` |
| `Text(text, subtext=None, accent=False, red=False, on_click=None)` | A button. `accent` is the link color, `red` is red for dangerous actions | — |
| `Divider(text=None)` | A divider between blocks. With `text`, a gray explanatory text | — |

- A value is saved right after it changes, then `on_change(value)` is called.
- `on_click` receives `None` (on Android it gets a View).
- The page is rebuilt if the plugin is disabled, reloaded or removed while it is open.
- Not supported: `Custom`, `SimpleSettingFactory`, nested pages (`create_sub_fragment`), icons, long
  press, input masks and multiline `EditText`.

### Opening the page from code

To open the same page from your own menu item or command, do not draw a separate settings window:

```python
from base_plugin import MenuItemData, MenuItemType

def on_plugin_load(self):
    self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Settings", lambda context: self.open_settings()))
```

- `self.open_settings()` opens the page of the current plugin.
- `extera.ui.open_plugin_settings(plugin_id=None)` does the same for any loaded plugin; without
  `plugin_id` it uses the calling plugin.
- The page opens in the active window right after the call returns. Nothing opens if no account is
  signed in.
- An unknown `plugin_id` raises `KeyError`, a disabled plugin raises `RuntimeError`.

## Storing values

```python
self.get_setting("key", default=None)
self.set_setting("key", value)
self.export_settings()                 # a copy of all plugin settings, dict
self.import_settings(settings)
```

- Values must be JSON-compatible: strings, numbers, `bool`, lists, dicts.
- They are stored in `plugin_settings.json` in the plugins folder, not in the plugin archive.
- `set_setting` from code does not call `on_change`.
- If the file cannot be written, the old value stays in memory and the error goes to the log. For
  important data `extera.storage.Document` with revisions is a better fit
  ([Platform SDK](./platform-sdk.md#document-storage)).

## UI thread

```python
from android_utils import run_on_ui_thread, copy_to_clipboard

task = run_on_ui_thread(lambda: self.log("on the UI thread"), delay=250)  # milliseconds
task.cancel()
copy_to_clipboard("Text")
```

The call is asynchronous. Delayed calls are cancelled automatically when the plugin is unloaded.

## Notifications

```python
from ui.bulletin import BulletinHelper

BulletinHelper.show_info("Done")
BulletinHelper.show_with_button("File deleted", None, "Open folder", lambda: self.open_folder())
BulletinHelper.show_undo("Message hidden", on_undo=self.restore, on_action=self.commit)
```

- `show_info`, `show_error`, `show_success`, `show_simple`, `show_two_line` show a regular client toast.
- `show_copied_to_clipboard`, `show_link_copied`, `show_file_saved_to_gallery` only show the toast;
  they do not copy or save anything.
- `show_with_button(text, icon, button_text, on_click, duration=...)` adds an action button.
  `show_undo` shows "Undo": tapping it calls `on_undo`, otherwise `on_action` is called after 5 seconds.
  If the plugin is unloaded earlier, `on_action` is not called: do not save data only there.
- Android icon parameters are ignored.

## Dialogs

```python
from ui.alert import AlertDialogBuilder

(AlertDialogBuilder()
 .set_title("Delete?")
 .set_message("This cannot be undone.")
 .set_positive_button("Delete", lambda dialog, which: self.delete())
 .set_negative_button("Cancel")
 .show())
```

- Buttons: `set_positive_button`, `set_negative_button`, `set_neutral_button` (codes `-1`, `-2`, `-3`).
  There are also `set_on_dismiss_listener`, `set_on_cancel_listener`, `show()`, `dismiss()`.
- Choice list: `set_items(items, listener)`, callback `(builder, index)`.
- Progress: `AlertDialogBuilder(progress_style=ALERT_TYPE_SPINNER)` or `ALERT_TYPE_LINE_PROGRESS`
  (constants from `ui.alert`), then `set_progress(0..100)`.
- `set_cancelable(False)` and `set_canceled_on_touch_outside(False)` prevent closing.
- Callbacks run on the UI thread. `dismiss()` closes the window asynchronously.

For your own windows with switches, fields and buttons use `extera.ui.Panel` panels
([The extera namespace](./extensibility.md#panel-windows)); to embed elements into client screens
use [extera.widgets](./native-ui.md).
