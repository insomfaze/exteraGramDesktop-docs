---
title: "extera.widgets"
nav_order: 13
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# extera.widgets: нативные компоненты в интерфейсе клиента

`extera.widgets` вставляет настоящие компоненты Telegram Desktop (lib_ui) в экраны клиента: главное
меню, разделы настроек, страницу exteraGram и профили. Это не имитация на обычных Qt-виджетах:
используются те же `SettingsButton`, переключатели, слайдеры, разделители и подписи, что и в самом
клиенте, с теми же стилями. Поэтому компоненты сами подстраиваются под светлую, тёмную и любую
пользовательскую тему.

Требуется SDK 1.13: `extera.get_capabilities()["native_ui_components"]`.

## Быстрый пример: переключатель под Night Mode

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

Строка появляется сразу под Night Mode и возвращается каждый раз, когда меню открывается заново.
Когда плагин выключают, удаляют или перезагружают, строка исчезает. Отдельная очистка в
`on_plugin_unload` не нужна.

## Как это работает

- **Контейнер.** Вертикальный список строк клиента со стабильным id, например `main_menu`,
  `settings/main` или `profile`. Клиент регистрирует его каждый раз, когда строит экран.
- **Якорь.** Конкретная строка контейнера со стабильным id, например `main_menu/night_mode`.
  Id не зависят от языка интерфейса.
- **Внедрение (`Injection`).** Один вызов `inject()`: 1–64 компонента, которые вставляются подряд в
  указанную позицию. Внедрение живёт, пока плагин его не закроет или пока сам плагин не выгрузится.
  Если экран пересоздаётся (меню открыли снова, перешли в раздел настроек, открыли другой профиль),
  компоненты появляются в нём заново с текущим состоянием.
- **Одно внедрение — несколько экземпляров.** Например, `profile` может быть открыт в основном окне
  и в боковой панели одновременно. `update()` меняет все экземпляры, а callback получает `context`
  того экрана, где произошло нажатие.

## Контейнеры

| id | Где | Стиль |
|----|-----|-------|
| `main_menu` | Боковое главное меню | строки меню |
| `settings/main` | Главная страница настроек | строки настроек |
| `settings/<раздел>` | Разделы настроек со своими id для поиска (`settings/chat`, `settings/advanced`, `settings/privacy`, `settings/notifications`, …) | строки настроек |
| `settings/exteragram` | Settings → exteraGram | строки настроек |
| `profile` | Профиль пользователя, группы или канала (в том числе в боковой панели) | строки настроек |

`context` в callback содержит `container`. В профиле добавляются `account` (индекс аккаунта),
`peer_id`, `telegram_id` (в формате Bot API) и `peer_type` (`user`, `group`, `supergroup`,
`channel`).

`widgets.containers()` показывает, какие контейнеры есть на экране сейчас и какие якоря в них
найдены. Его нужно вызывать в UI-потоке:

```python
from extera import ui, widgets

ui.run(lambda: print(widgets.containers()))
# [{"id": "main_menu", "flavor": "menu", "rows": 14, "anchors": ["main_menu/calls", ...]}, ...]
```

## Якоря

| id | Строка |
|----|--------|
| `main_menu/my_profile` | My Profile |
| `main_menu/new_group`, `main_menu/new_channel` | New Group, New Channel |
| `main_menu/contacts`, `main_menu/calls`, `main_menu/saved_messages` | Contacts, Calls, Saved Messages |
| `main_menu/wallet` | Wallet (если показан) |
| `main_menu/settings` | Settings |
| `main_menu/night_mode` | Night Mode |
| `settings/exteragram/general`, `appearance`, `chats`, `plugins` | категории страницы exteraGram |
| `settings/exteragram/check_updates` | Check for updates |
| `settings/<id поиска>` | любая строка настроек, которую находит поиск: `settings/main/language`, `settings/main/power`, … |
| `profile/plugin_sections` | после разделов профиля, добавленных через `extera.profiles` |

Если указать якорь без контейнера (`container=None`), внедрение появится в любом контейнере, где
найдётся этот якорь.

## Позиция

Передаётся ровно один из аргументов:

| Аргумент | Куда |
|----------|------|
| `after="<якорь>"` | сразу после строки-якоря. Если там уже есть строки других плагинов, новые встают после них |
| `before="<якорь>"` | прямо перед строкой-якорем |
| `index=n` | перед n-й собственной строкой клиента (строки плагинов не считаются) |
| `at="start"` | в начало, после уже внедрённых в начало строк |
| `at="end"` | в конец (по умолчанию) |

Если якоря в контейнере нет (например, Wallet скрыт), внедрение там не показывается и ошибки нет.

## Компоненты

У всех компонентов есть `id` — 1–64 символа из `A-Z a-z 0-9 _ . : / -`, уникальный внутри одного
внедрения. Тексты — до 1024 символов. Флаги `visible` и `enabled` есть у всех компонентов, кроме
`Label`, `Header` и `Divider`: у них только `visible`.

### Toggle

```python
widgets.Toggle(id, text, *, value=False, icon=None, on_change=None,
               style="default", visible=True, enabled=True)
```

Строка с нативным переключателем. Сигнатура callback: `on_change(value: bool, context: dict)`.
`style="attention"` окрашивает текст в цвет предупреждения из текущей темы.

### Button

```python
widgets.Button(id, text, *, on_click=None, icon=None, label=None,
               style="default", visible=True, enabled=True)
```

Строка-кнопка. `label` — серое значение справа. Сигнатура callback: `on_click(context: dict)`.

### IconButton

```python
widgets.IconButton(id, icon, *, text="", on_click=None, align="left",
                   visible=True, enabled=True)
```

Круглая кнопка только с иконкой. `text` — имя для экранного диктора, `align` — `left`, `center` или
`right`. Сигнатура callback: `on_click(context: dict)`.

### Label, Header, Divider

```python
widgets.Label(id, text, *, visible=True)     # пояснение, как под группами настроек
widgets.Header(id, text, *, visible=True)    # заголовок раздела цветом акцента
widgets.Divider(id, *, visible=True)         # линия в меню, разрыв между разделами в настройках
```

### Slider

```python
widgets.Slider(id, text, *, min=0, max=100, step=1, value=None, format="{}",
               on_change=None, visible=True, enabled=True)
```

Заголовок и нативный слайдер со значением справа. В `format` `{}` заменяется числом, например
`"{} %"`. `(max - min)` должно делиться на `step`, всего не больше 1001 значения. Пока ползунок
двигают, обновляется только подпись. `on_change(value: int, context: dict)` вызывается, когда его
отпускают.

### Selector

```python
widgets.Selector(id, text, options, *, value=0, icon=None, title=None,
                 on_change=None, visible=True, enabled=True)
```

Строка с выбранным вариантом справа. По нажатию открывается нативное окно выбора. `options` — 1–64
строки, `value` — индекс, `title` — заголовок окна (по умолчанию `text`). Сигнатура callback:
`on_change(index: int, context: dict)`.

### Canvas

```python
widgets.Canvas(id, surface, height, *, visible=True)
```

Строка во всю ширину высотой `height` (1–4000), в которой показывается поверхность
[extera.graphics](graphics.md). Каждый экземпляр контейнера становится отдельным видом этой
поверхности.

### Иконки

`icon` — имя иконки из набора клиента: `settings`, `night_mode`, `profile`, `user`, `groups`,
`channel`, `phone`, `saved_messages`, `bot`, `bot_commands`, `lock`, `mute`, `unmute`,
`notifications`, `pin`, `unpin`, `faq`, `info`, `download`, `edit`, `delete`, `copy`, `link`,
`search`, `add`, `remove`, `archive`, `stats`, `premium`, `palette`, `customize`, `emoji`,
`restore`, `translate`, `schedule`, `silent`, `stealth`, `block`, `report`, `leave`, `manage`,
`admin`, `reply`, `forward`, `discussion`, `chats`, `timer`, `spoiler`, `boosts`, `chat_bubble`.
Тот же список возвращает `widgets.icons()` (UI-поток). Иконки рисуются цветами текущей темы.

## inject() и Injection

```python
widgets.inject(container, components, *, after=None, before=None, index=None, at=None,
               flavor="settings") -> Injection
```

- `container`: id контейнера; `None`, чтобы взять контейнер якоря; или `extera.qt.Object` с
  `Ui::VerticalLayout` клиента. Для Qt-объекта `flavor` (`menu`, `settings`, `profile`) выбирает
  стили. Такое внедрение привязано к конкретному объекту и после его пересоздания не
  восстанавливается.
- `components`: один компонент или список.
- Вызывать внутри жизненного цикла плагина (`on_plugin_load`, callbacks). Можно из любого потока:
  вставка выполняется в UI-потоке.

Методы `Injection`:

| Метод | Что делает |
|-------|-----------|
| `update(component_id, **fields)` | меняет `text`, `label`, `icon`, `visible`, `enabled`, `value`, `options` во всех экземплярах; `on_change` при этом не вызывается |
| `value(component_id)` | последнее известное значение (bool, int или индекс) |
| `component(component_id)` | объект компонента, его поля отражают текущее состояние |
| `close()` / `remove()` | убирает компоненты отовсюду; повторный вызов безопасен. Также работает как context manager |
| `closed` | `True` после `close()` или выгрузки плагина |

Неверные данные (`update("t", value="yes")`, неизвестный компонент, лишнее поле) сразу вызывают
`TypeError`, `ValueError` или `KeyError` в Python, до обращения к клиенту.

## Пример: блок в настройках и кнопка в профиле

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

## Потоки, время жизни и ошибки

- Все виджеты создаются, меняются и удаляются только в UI-потоке. Вызовы из других потоков ставятся
  в очередь UI-потока.
- Callbacks вызываются в UI-потоке в контексте плагина. Исключение в callback записывается в лог и
  в Plugin Inspector, но не ломает клиент. Долгие операции выносите в фоновый поток.
- Строки принадлежат контейнеру клиента и удаляются вместе с ним. Подписки и callbacks живут не
  дольше строк. После `close()` или выгрузки плагина нажатия на ещё не удалённые строки
  игнорируются.
- При выгрузке, удалении и hot reload клиент сразу убирает все строки плагина. После перезагрузки
  плагин внедряет их заново из `on_plugin_load`.
- Ошибки, обнаруженные уже в клиенте (например, Qt-объект удалён до вставки), записываются в лог как
  `extera.widgets (<plugin>): …`.
- Ограничения: до 256 внедрений одновременно на все плагины, до 64 компонентов в одном внедрении,
  описание внедрения до 64 КиБ.

## Диагностика

Plugin Inspector показывает в карточке плагина раздел **Native UI**: внедрения, их контейнер,
позицию, компоненты и число экранов, где они сейчас показаны. Это же есть в текстовом отчёте.
Программно данные доступны так:

```python
from extera import ui, widgets

ui.run(lambda: print(widgets.injections()))   # все внедрения всех плагинов, UI-поток
print(widgets.owned("my_plugin"))              # Injection-объекты одного плагина, любой поток
```

## Совместимость

Старые API остаются: `add_menu_item`, `extera.profiles`, `extera.compose` и `extera.qt` работают
как раньше. `extera.widgets` дополняет их: эти API добавляют пункты в отведённые клиентом места, а
`extera.widgets` вставляет полноценные компоненты рядом с любой строкой, у которой есть якорь.
