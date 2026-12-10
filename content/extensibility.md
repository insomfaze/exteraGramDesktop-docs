# Namespace extera

Новые API Desktop собраны в пакете `import extera`. Модули в стиле Android (`base_plugin`,
`client_utils` и другие) продолжают работать. На этой странице — ядро для взаимодействия плагинов
(сервисы, команды, события, общее состояние), а также окна-панели и секции в профиле.

Какие возможности есть в текущем клиенте, показывает `extera.get_capabilities()`.

## Модули

| Модуль | Функции | Для чего |
|---|---|---|
| `extera.services` | `provide`, `call`, `available`, `list_services` | Плагин даёт функцию, другие плагины её вызывают. У сервиса один владелец; второй `provide` с тем же именем — ошибка |
| `extera.commands` | `register`, `execute`, `list_commands` | Именованные действия, которые можно вызвать из палитры команд. Сами в чат ничего не отправляют |
| `extera.events` | `subscribe`, `emit`, `list_subscriptions` | События между плагинами: приоритеты, одноразовые подписки, каждый подписчик получает свою копию данных |
| `extera.state` | `Store.get/set/subscribe` | Общее значение с номером версии и проверкой версии при записи |
| `extera.ui` | `run`, `command_palette`, `alert`, `Panel` | Работа в UI-потоке, палитра команд, окна |

## Регистрация и её время жизни

Регистрировать сервисы, команды и подписки можно, только пока плагин загружен, обычно в
`on_plugin_load`. Каждая регистрация возвращает `Registration` с `close()` (или `cancel()`), свойством
`active`, и её можно использовать в `with`.

- При выгрузке, неудачной загрузке или перезагрузке плагина все его регистрации снимаются сами.
- Сервис выгруженного плагина не переходит молча к другому плагину с тем же именем.
- Начинайте имена с ID плагина, чтобы не пересечься с другими: `my_plugin.format_message`.

```python
import extera
from base_plugin import BasePlugin, MenuItemData, MenuItemType

class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        extera.services.provide("my_plugin.format", lambda text: text.upper())
        extera.commands.register("my_plugin.hello", self.hello,
                                 description="Показать приветствие")
        self.add_menu_item(MenuItemData(
            MenuItemType.MAIN_MENU, "Команды плагинов",
            lambda context: extera.ui.command_palette(prefix="my_plugin.")))

    def hello(self):
        extera.ui.alert("extera", extera.services.call("my_plugin.format", "Привет"))
```

Другой плагин может вызвать этот сервис так же: `extera.services.call("my_plugin.format", "текст")`.
Проверить, что сервис есть: `extera.services.available("my_plugin.format")`.

## Потоки и ошибки

Сервисы, команды, события и наблюдатели Store вызываются синхронно, в потоке того, кто их вызвал.
`extera.ui.run(callback)` переносит работу в UI-поток; при выгрузке плагина такой вызов отменяется.
Сеть, диск и долгие вычисления выносите в очереди `client_utils`, а не в UI-поток.

- **Сервис и команда** передают исключение вызывающему.
- **`events.emit`** доставляет событие всем подписчикам, даже если кто-то упал, и возвращает
  `Delivery(delivered, errors)`; в `errors` — владелец, тип и текст каждой ошибки.
- Подписчики с бо́льшим приоритетом получают событие раньше, при равенстве — в порядке подписки.
- Одноразовая подписка (`once`) срабатывает ровно один раз, даже при вложенном или одновременном `emit`.
- Подписка, снятая во время доставки, не вызывается, если до неё ещё не дошли. Уже работающий колбэк не
  прерывается.

**Store** хранит копию значения и выдаёт копию. `set(value, expected_version=n)` возвращает `False`,
если кто-то успел записать раньше (версия не совпала). При одновременных записях уведомления могут
прийти вперемешку, поэтому сравнивайте `Snapshot.version`. Если наблюдатель с `immediate=True` упал
при подписке, подписка удаляется.

**Палитра команд** показывает до 1000 команд (сужайте список через `prefix`). Команда выполняется только
по нажатию; команда выгруженного плагина не переходит к новому плагину с тем же именем.

Это не песочница: плагины — доверенный Python-код в процессе клиента.

## Окна-панели

`extera.ui.Panel(title, components).open()` открывает нативное окно в стиле текущей темы клиента.

```python
import extera
from extera.ui import Panel, Heading, Toggle, Input, Button, Divider, Field

panel = Panel("Мой плагин", [
    Heading("head", "Настройки"),
    Toggle("enabled", "Включено", value=True, on_change=lambda value: print(value)),
    Input("name", "Имя", value="exteraGram"),
    Divider("sep"),
    Field("count", "Сообщений", "0"),
    Button("save", "Сохранить", on_click=lambda: panel.close()),
])
panel.open()
panel.patch({"count": {"value": "12"}})
```

| Компонент | Что это |
|---|---|
| `Text(id, text)` | Обычный текст |
| `Heading(id, text)` | Заголовок |
| `Button(id, text, on_click)` | Кнопка на всю ширину; `on_click()` без аргументов |
| `Toggle(id, text, value=False, on_change=None)` | Переключатель; `on_change(новое_значение)` |
| `Input(id, label, value="", on_change=None)` | Поле ввода с подписью; `on_change(текст)` |
| `Divider(id)` | Разделитель между секциями |
| `Field(id, label, value="", on_click=None)` | Строка: подпись слева, значение справа. Без `on_click` не нажимается |
| `Detail(id, text, subtitle="")` | Две строки: основной текст и серый под ним |
| `Action(id, text, on_click, danger=False)` | Плоская кнопка на всю ширину; `danger=True` — красная |

- `panel.patch({id: {...}})` меняет `text` у Text, Heading, Field, Detail, Action; `value` у Toggle,
  Input, Field, Detail; `enabled` у любого компонента. Весь набор изменений проверяется до применения.
  Изменение из кода не вызывает `on_change`.
- `panel.bind(store, render)` подписывает панель на Store: при каждом изменении результат
  `render(snapshot)` применяется как `patch`.
- `panel.own(resource)` закрывает `resource` вместе с панелью (подписки, хуки, таймеры).
- Когда пользователь закрыл окно или плагин выгрузился, обработчики и подписки панели отключаются.
  Закрытую панель нельзя открыть снова: создайте новую.

Ограничения: до 128 компонентов, до 64 КиБ на схему или `patch`. ID уникальны, до 128 символов, не
начинаются с `$`. Добавлять и удалять компоненты в открытой панели нельзя.

Для своих страниц в главном окне есть [extera.pages](./pages.md), для встраивания в экраны клиента —
[extera.widgets](./native-ui.md).

## Секции профиля

`extera.profiles.register(name, provider, priority=0)` добавляет плагину секцию в профиль пользователя,
группы или канала.

```python
import extera
from extera.profiles import Section, Row

def provider(context):
    if context.peer_type != "user":
        return None                                  # секцию не показывать
    return Section("Мой плагин", (
        Row("ID", str(context.telegram_id)),
        Row("Показать ID", on_click=lambda ctx: extera.ui.alert("ID", str(ctx.telegram_id))),
    ))

extera.profiles.register("my_plugin.profile", provider)
```

- `provider(context)` возвращает `Section(title, rows)` или `None`, чтобы не показывать секцию.
- `Row(label, value="", on_click=None)`: без `on_click` это информационная строка (значение сверху,
  подпись снизу, как у стандартных строк профиля), с `on_click` — кнопка действия.
- `on_click(context)` получает тот же снимок профиля, для которого была создана строка.

`context` неизменяемый:

| Поле | Значение |
|---|---|
| `account` | индекс аккаунта Desktop |
| `peer_id` | внутренний PeerId Desktop |
| `telegram_id` | обычный ID Telegram / Bot API |
| `peer_type` | `user`, `group`, `supergroup` или `channel` |
| `name`, `username` | имя и username без `@` |
| `is_self` | это свой профиль |

- Секции стоят после основной информации профиля, перед общими медиа, в обычном и боковом профиле.
  Темы форумов и «Избранное» не поддерживаются.
- Открытые профили обновляются при регистрации, закрытии и выгрузке. `extera.profiles.refresh()`
  перестраивает их вручную (например, после смены настроек плагина). Изменения данных Telegram сами
  провайдер не вызывают.
- До 32 провайдеров (по приоритету), до 32 строк в секции, до 64 КиБ JSON. Ошибка одного провайдера не
  скрывает остальные.
- Провайдеры и действия работают в UI-потоке: сеть и долгие операции выносите в очередь. Старое действие
  после перестройки профиля или выгрузки плагина не вызывается.
