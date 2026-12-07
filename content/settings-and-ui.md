# Настройки и интерфейс

## Страница настроек

Метод `create_settings()` возвращает список элементов. У плагина в **Настройки → exteraGram → Plugins**
появляется шестерёнка, она открывает отдельную страницу настроек, как в exteraGram для Android.

```python
from base_plugin import BasePlugin
from ui.settings import Header, Switch, Selector, Input, Text, Divider

class Example(BasePlugin):
    def create_settings(self):
        return [
            Header("Основное"),
            Switch("enabled", "Включить", True, subtext="Обрабатывать сообщения", on_change=self.changed),
            Selector("language", "Язык", 0, ["Русский", "English"]),
            Input("prefix", "Префикс", ".example", "Префикс команд"),
            Divider("Префикс ставится перед командой, например .example hello"),
            Text("Сбросить статистику", red=True, on_click=lambda view: self.reset()),
        ]

    def changed(self, value):
        self.log(f"Enabled: {value}")
```

| Элемент | Как выглядит | Значение |
|---|---|---|
| `Header(text)` | Заголовок блока. Предыдущий блок закрывается разделителем | — |
| `Switch(key, text, default, subtext=None, on_change=None)` | Строка с переключателем, `subtext` — серая подпись под ней | `bool` |
| `Selector(key, text, default, items, on_change=None)` | Строка с выбранным вариантом справа, по нажатию — окно выбора | индекс варианта с нуля |
| `Input(key, text, default="", subtext=None, on_change=None)` | Строка со значением справа, по нажатию — окно ввода | `str` |
| `EditText(key, hint, default="", on_change=None)` | Как `Input` | `str` |
| `Text(text, subtext=None, accent=False, red=False, on_click=None)` | Кнопка. `accent` — цвет ссылки, `red` — красный для опасных действий | — |
| `Divider(text=None)` | Разделитель блоков. С `text` — серый поясняющий текст | — |

- Значение сохраняется сразу после изменения, затем вызывается `on_change(value)`.
- `on_click` получает `None` (на Android туда приходит View).
- Страница перестраивается, если плагин выключили, перезагрузили или удалили, пока она открыта.
- Не поддерживаются: `Custom`, `SimpleSettingFactory`, вложенные страницы (`create_sub_fragment`), иконки,
  долгое нажатие, маски и многострочный `EditText`.

### Открыть страницу из кода

> Появится в следующей версии SDK (после 1.13). Проверка: `get_capabilities().get("plugin_settings_page")`.

Чтобы открыть эту же страницу из своего пункта меню или команды, не рисуйте отдельное окно с настройками:

```python
from base_plugin import MenuItemData, MenuItemType

def on_plugin_load(self):
    self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Настройки", lambda context: self.open_settings()))
```

- `self.open_settings()` открывает страницу текущего плагина.
- `extera.ui.open_plugin_settings(plugin_id=None)` делает то же для любого загруженного плагина; без `plugin_id` берётся плагин, из которого идёт вызов.
- Страница открывается в активном окне сразу после возврата из вызова. Без вошедшего аккаунта ничего не открывается.
- Неизвестный `plugin_id` — `KeyError`, выключенный плагин — `RuntimeError`.

## Хранение значений

```python
self.get_setting("key", default=None)
self.set_setting("key", value)
self.export_settings()                 # копия всех настроек плагина, dict
self.import_settings(settings)
```

- Значения должны быть JSON-совместимыми: строки, числа, `bool`, списки, словари.
- Хранятся в `plugin_settings.json` в папке плагинов, а не в архиве плагина.
- `set_setting` из кода не вызывает `on_change`.
- Если записать файл не удалось, в памяти остаётся прежнее значение, а ошибка пишется в лог. Для важных
  данных лучше подходит `extera.storage.Document` с ревизиями ([Platform SDK](./platform-sdk.md#хранилище-документов)).

## UI-поток

```python
from android_utils import run_on_ui_thread, copy_to_clipboard

task = run_on_ui_thread(lambda: self.log("в UI-потоке"), delay=250)  # миллисекунды
task.cancel()
copy_to_clipboard("Текст")
```

Вызов асинхронный. При выгрузке плагина отложенные вызовы отменяются сами.

## Уведомления

```python
from ui.bulletin import BulletinHelper

BulletinHelper.show_info("Готово")
BulletinHelper.show_with_button("Файл удалён", None, "Открыть папку", lambda: self.open_folder())
BulletinHelper.show_undo("Сообщение скрыто", on_undo=self.restore, on_action=self.commit)
```

- `show_info`, `show_error`, `show_success`, `show_simple`, `show_two_line` показывают обычное
  всплывающее уведомление клиента.
- `show_copied_to_clipboard`, `show_link_copied`, `show_file_saved_to_gallery` только показывают
  уведомление, сами ничего не копируют и не сохраняют.
- `show_with_button(text, icon, button_text, on_click, duration=...)` добавляет кнопку действия.
  `show_undo` показывает «Отменить»: нажатие вызывает `on_undo`, иначе через 5 секунд вызывается
  `on_action`. Если плагин выгрузили раньше, `on_action` не вызовется: не сохраняйте данные только в нём.
- Параметры иконок Android игнорируются.

## Диалоги

```python
from ui.alert import AlertDialogBuilder

(AlertDialogBuilder()
 .set_title("Удалить?")
 .set_message("Действие нельзя отменить.")
 .set_positive_button("Удалить", lambda dialog, which: self.delete())
 .set_negative_button("Отмена")
 .show())
```

- Кнопки: `set_positive_button`, `set_negative_button`, `set_neutral_button` (коды `-1`, `-2`, `-3`).
  Есть `set_on_dismiss_listener`, `set_on_cancel_listener`, `show()`, `dismiss()`.
- Список выбора: `set_items(items, listener)`, колбэк `(builder, index)`.
- Прогресс: `AlertDialogBuilder(progress_style=ALERT_TYPE_SPINNER)` или `ALERT_TYPE_LINE_PROGRESS`
  (константы из `ui.alert`), затем `set_progress(0..100)`.
- `set_cancelable(False)` и `set_canceled_on_touch_outside(False)` запрещают закрытие.
- Колбэки вызываются в UI-потоке. `dismiss()` закрывает окно асинхронно.

Для своих окон с переключателями, полями и кнопками есть панели `extera.ui.Panel`
([Namespace extera](./extensibility.md#нативные-диалоговые-панели)), а для встраивания элементов в экраны
клиента — [extera.widgets](./native-ui.md).
