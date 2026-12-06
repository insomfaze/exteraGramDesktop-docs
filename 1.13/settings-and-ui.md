---
title: "Настройки и интерфейс"
nav_order: 7
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Настройки и интерфейс

## Стандартные настройки

Верните список из `create_settings()`. В Plugins рядом с папкой появляется кнопка настроек.
Доступны старые Desktop-классы из `base_plugin` и совместимые Android-типы из `ui.settings`.

```python
from base_plugin import BasePlugin
from ui.settings import Header, Switch, Selector, Input, Text, Divider

class Example(BasePlugin):
    def create_settings(self):
        return [
            Header("Example"),
            Switch("enabled", "Enabled", True, on_change=self.changed),
            Selector("language", "Language", 0, ["Русский", "English"]),
            Input("prefix", "Prefix", ".example", "Command prefix"),
            Divider(),
            Text("Show information", on_click=lambda view: self.log("Clicked")),
        ]

    def changed(self, value):
        self.log(f"Enabled: {value}")
```

Настройки плагина открываются отдельной страницей в Settings → exteraGram → Plugins (иконка шестерёнки),
так же, как PluginSettingsActivity в exteraGram Android.

| Android-класс | Desktop-отображение |
|---|---|
| `Header(text)` | Заголовок секции; блок перед ним закрывается разделителем |
| `Switch(key, text, default, subtext=None, …)` | Строка с переключателем справа, `subtext` — серая подпись под ней |
| `Selector(key, text, default, items, …)` | Строка с текущим вариантом справа; по нажатию — окно выбора. Значение — индекс с нуля |
| `Input(key, text, default="", subtext=None, …)` | Строка с текущим значением справа; по нажатию — окно ввода |
| `Text(text, subtext=None, accent=False, red=False, …)` | Строка-кнопка, если задан `on_click`. `accent` — цвет ссылки, `red` — красный (опасное действие) |
| `Divider(text=None)` | Разделитель блоков; с `text` — серый поясняющий текст |
| `EditText(key, hint, default="", …)` | Как `Input`: строка со значением и окно ввода; расширенные режимы не реализованы |

`on_change` вызывается при изменении на странице настроек. `Text.on_click` получает `None` вместо Android View.
`set_setting` из кода не вызывает `on_change` повторно. Страница перестраивается при выключении, перезагрузке
и удалении плагина; `reload_settings` принимается для совместимости, но сам по себе страницу не перестраивает.

Не реализованы `Custom`, `SimpleSettingFactory`, Android widgets/UItem, drawable/icons,
long-click, `create_sub_fragment`, маски и multiline/max_length EditText.
Часть метаданных стандартных dataclass принимается, но не отображается. Эти типы помечены
«с отличиями», а не полной совместимостью.

## Хранение

```python
self.get_setting("key", default=None)
self.set_setting("key", value, reload_settings=False)
self.export_settings()                      # dict, копия
self.import_settings(settings, reload_settings=True)
```

Значения должны быть JSON-совместимыми. Файл — `plugin_settings.json` внутри каталога
`file_utils.get_plugins_dir()`, а не внутри архива плагина. Запись использует временный файл и `os.replace`.
При ошибке записи SDK возвращает предыдущее состояние в памяти и пишет лог; отдельного результата успеха
у `set_setting` сейчас нет. Не используйте это хранилище как подтверждённую транзакцию для критичных данных.
`plugin_settings.init(path, all_shared_prefs=None)` и `clear_settings(plugin_id)` доступны отдельно;
`all_shared_prefs` на Desktop не используется. В приложении инициализацию выполняет host.

## Поток интерфейса

```python
from android_utils import run_on_ui_thread, copy_to_clipboard

callback = run_on_ui_thread(lambda: self.log("UI callback"), delay=250)
callback.cancel()
copy_to_clipboard("Text")
```

Задержка — миллисекунды. Вызовы асинхронные. Отмена запрещает выполнение Python callback,
но не обязана немедленно удалять Qt timer. Callback, привязанный к lifecycle плагина, отменяется при выгрузке.
`OnClickListener`, `OnLongClickListener` и `R` — Python adapters для callable; это не Java interfaces.

## Уведомления

`BulletinHelper.show_info`, `show_error`, `show_success`, `show_simple`, `show_two_line`
выводят текст через нативный toast. `fragment` и Android icon resource не переносятся.
`show_copied_to_clipboard`, `show_link_copied`, `show_file_saved_to_gallery/downloads`
только показывают уведомление: они сами не копируют и не сохраняют файлы.
`show_with_button` и `show_undo` подключены к native action toast; таймаут Undo — 5 секунд.

## Текстовые диалоги

```python
from ui.alert import AlertDialogBuilder

(AlertDialogBuilder()
 .set_title("Example")
 .set_message("Continue?")
 .set_positive_button("Yes", lambda dialog, which: self.log("Accepted"))
 .set_negative_button("No")
 .show())
```

Поддержаны title/message, positive/negative/neutral buttons, dismiss/cancel listeners, `show`, `dismiss`.
Коды кнопок: `-1`, `-2`, `-3`. `create()` и `get_dialog()` возвращают Python builder, не Qt/Java widget.
Dialog callback выполняется в UI-потоке, привязан к lifecycle. При потере/отсутствии окна приложения
показ может не состояться. `dismiss()` ставит закрытие в очередь; это не синхронное ожидание закрытия.

Дополнительно поддержаны `set_items`, spinner/line progress, `set_progress(0..100)`,
`set_cancelable` и `set_canceled_on_touch_outside`; см. [native-services.md](native-services.md).
Android View, themed drawables, blur, кнопка Back и Android button objects не реализованы. Соответствующие методы вызывают `UnsupportedAPIError`.
