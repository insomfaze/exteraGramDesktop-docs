# Пункты меню: extera.menus

`extera.menus.insert` добавляет пункт в любое нативное всплывающее меню клиента в нужное место,
с иконкой. Меню плагин получает из хука функции, которая его заполняет: например,
`HistoryView::FillContextMenuItems` для меню сообщения.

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
    message_id = item["id"]            # копируем значения, пока хук выполняется
    menus.insert(menu, "History", lambda: open_history(message_id),
                 icon="edits_history", before="forward")

hooks.hook(native.find_method(*FILL_MENU)).after(on_menu)
```

| Параметр | Значение |
|----------|----------|
| `before=` / `after=` | якорь: `reply`, `edit`, `pin`, `copy_text`, `copy_link`, `forward`, `delete`, `select`, `report` (не зависят от языка клиента) или точный текст пункта |
| `index=` | позиция среди пунктов |
| `at=` | `"start"` или `"end"` (по умолчанию в конец) |
| `icon=` | имя иконки из `extera.widgets.icons()`, `""` — без иконки |

Если якоря в меню нет, пункт добавляется в конец. Колбэк вызывается в UI-потоке при выборе пункта.

Нативные объекты хука (меню, сообщение, его чат) живут только пока хук выполняется. Всё, что нужно
колбэку (id, тексты), берите внутри хука, а не в самом колбэке.

Простые пункты в меню сообщения, чата, профиля и главном меню без хуков — в [Нативные сервисы](./native-services.md#пункты-меню).
