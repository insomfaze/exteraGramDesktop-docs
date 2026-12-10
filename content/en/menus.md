# Menu items: extera.menus

`extera.menus.insert` adds an item with an icon to any native popup menu of the client, at the place you
choose. The plugin gets the menu from a hook on the function that fills it: for example,
`HistoryView::FillContextMenuItems` for the message menu.

```python
from extera import hooks, menus, native

FILL_MENU = ("HistoryView::FillContextMenuItems",
             "void(gsl::not_null<Ui::PopupMenu*>,gsl::not_null<HistoryView::ListWidget*>,"
             "const HistoryView::ContextMenuRequest&,bool)")

def on_menu(call):
    menu, _list, request, _ = call.args
    item = request["item"]
    if item is None:
        return
    message_id = item["id"]            # copy values while the hook runs
    menus.insert(menu, "History", lambda: open_history(message_id),
                 icon="edits_history", before="forward")

hooks.hook(native.find_method(*FILL_MENU)).after(on_menu)
```

| Parameter | Meaning |
|----------|----------|
| `before=` / `after=` | an anchor: `reply`, `edit`, `pin`, `copy_text`, `copy_link`, `forward`, `delete`, `select`, `report` (independent of the client language) or the exact item text |
| `index=` | position among the items |
| `at=` | `"start"` or `"end"` (end by default) |
| `icon=` | an icon name from `extera.widgets.icons()`, `""` for no icon |

If the anchor is not in the menu, the item is added at the end. The callback runs on the UI thread when the
item is selected.

Native hook objects (the menu, the message, its chat) live only while the hook runs. Take everything the
callback needs (ids, texts) inside the hook, not in the callback itself.

For simple items in the message, chat, profile and main menus without hooks see
[Native services](./native-services.md#menu-items).
