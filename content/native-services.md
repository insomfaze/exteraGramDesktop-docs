# Нативные сервисы

Данные клиента, меню, события, файлы и ссылки. Новые плагины могут использовать также
`extera.client` из [Platform SDK](./platform-sdk.md): там типизированные ID и наблюдение за обновлениями.

## Данные клиента

Все функции `desktop_client` асинхронные: результат приходит в колбэк `(value, error)` в UI-потоке.
Возвращаемый объект можно отменить (`.cancel()`): результат тогда не придёт, но уже начатое действие
не откатится.

```python
from desktop_client import get_peer, get_message

get_peer(peer_id, lambda peer, error: self.log(peer["name"] if peer else error), account=0)
```

| Функция | Результат |
|---|---|
| `get_accounts(fn)` | Список аккаунтов |
| `get_account(fn, account=...)` | Данные аккаунта |
| `get_peer(peer_id, fn, account=...)` | `peer_id`, `name`, `username`, `input_peer` (готовый TL InputPeer) |
| `get_message(peer_id, message_id, fn, account=...)` | `peer_id`, `message_id`, `text`, `has_media` |
| `open_chat(peer_id, fn, account=...)` | Открыть чат в окне этого аккаунта |
| `edit_message(...)` | См. [Аккаунты и сообщения](./client.md#редактирование) |

Данные берутся из того, что клиент уже загрузил. Если чата или сообщения нет, придёт ошибка
`PEER_NOT_LOADED` или `MESSAGE_NOT_LOADED`; загрузить их можно через [MTProto](./mtproto.md).

`DesktopClient(account)` привязывает эти функции к аккаунту и добавляет `get_me`, `get_contacts`,
`resolve_username`, `get_history(peer_id, fn, limit=50, offset_id=0)`, `send_request`, `cancel_request`.
Функции с Android-именами (`get_messages_controller`, `get_contacts_controller`,
`get_connections_manager`, `get_user_config`, `get_messages_storage`, `get_account_instance`) возвращают
этот же `DesktopClient`, а не контроллеры Android.

## Пункты меню

```python
from base_plugin import MenuItemData, MenuItemType

def on_plugin_load(self):
    self.menu_id = self.add_menu_item(MenuItemData(
        MenuItemType.MESSAGE_CONTEXT_MENU, "Показать ID",
        on_click=lambda ctx: self.log(ctx["message_id"]),
        condition=lambda ctx: ctx["message_id"] > 0))
```

| Тип | Где появляется |
|---|---|
| `MESSAGE_CONTEXT_MENU` | Контекстное меню сообщения |
| `CHAT_ACTION_MENU` | Меню чата (три точки) |
| `PROFILE_ACTION_MENU` | Меню профиля |
| `DRAWER_MENU`, `MAIN_MENU` | Главное боковое меню |

- `ctx` содержит `account`, `peer_id`, `message_id`; в главном меню ID равны 0.
- `condition` решает, показывать ли пункт. Больший `priority` — выше в списке.
- `remove_menu_item(id)` убирает пункт, выгрузка убирает все. Уже открытое главное меню нужно
  переоткрыть, чтобы увидеть изменения.
- Иконки, подписи под пунктом и долгое нажатие не поддерживаются.

Пункты в произвольных местах меню клиента — в [extera.menus](./menus.md).

## События

```python
from client_utils import get_notification_center

center = get_notification_center(account)
center.addObserver(lambda event, account, args: self.log(args[0]), "updateNewMessage")
```

- Событие — имя конструктора Telegram API (`updateNewMessage`, `updateDeleteMessages`) или `updates`
  для контейнера. `args` содержит один полный объект обновления.
- Наблюдатель — функция `(event, account, args)` или объект с методом `didReceivedNotification`.
- `removeObserver(observer, event)` отписывает. При выгрузке плагина отписка автоматическая.
- `postNotificationName(event, *args)` отправляет своё событие.
- Каждый аккаунт получает только свои события.

## Открытие файлов

Плагин может обрабатывать нажатие на файл с определённым расширением в чате:

```python
from file_utils import FilesController

def on_plugin_load(self):
    self.file_secret = self.add_file_hook(FilesController.FileInfo(
        "txt", lambda args: self.log(args.file.read_text(encoding="utf-8"))))
```

- В колбэк приходит `args.file` (`pathlib.Path`) и `args.message` (`account`, `peer_id`, `message_id`).
- Если файл ещё не скачан, клиент начнёт скачивание; после загрузки на файл нужно нажать ещё раз.
- `remove_file_hook(ext, secret)` снимает обработчик. Расширения `plugin` и `eaf` заняты клиентом.

## Ссылки tg://

```python
from base_plugin import IntentHookType
from intents import IntentsManager

def on_plugin_load(self):
    self.add_intent_hook(IntentsManager.HandlerInfo(
        self.on_link, scheme="tg", host="myplugin", path="/item/{id}"), IntentHookType.BEFORE)

def on_link(self, url, scheme, host, path, query_args, id):
    self.log(f"item {id}")
    return True  # ссылка обработана, клиент её не открывает
```

- `BEFORE` вызывается до обработки ссылки клиентом: `True` значит «обработано». `AFTER` — после.
- Колбэк получает именованные параметры `url`, `scheme`, `host`, `path`, `query_args` и параметры
  из шаблона пути (`{id}`). Меньший `priority` вызывается раньше.
- Работает для ссылок `tg://` и внутренних ссылок клиента, не для обычных `http(s)`. При
  заблокированном паролем клиенте хуки не вызываются.
- `remove_intent_hook(handle)` снимает обработчик, выгрузка снимает все.

## Диалоги и уведомления

Текстовые диалоги, списки выбора и прогресс — в [Настройки и интерфейс](./settings-and-ui.md#диалоги).
