# Native services

Client data, menus, events, files and links. New plugins can also use `extera.client` from the
[Platform SDK](./platform-sdk.md): it has typed IDs and update observers.

## Client data

All `desktop_client` functions are asynchronous: the result arrives in a `(value, error)` callback on the
UI thread. The returned object can be cancelled (`.cancel()`): the result will not arrive, but an action
that has already started is not undone.

```python
from desktop_client import get_peer, get_message

get_peer(peer_id, lambda peer, error: self.log(peer["name"] if peer else error), account=0)
```

| Function | Result |
|---|---|
| `get_accounts(fn)` | List of accounts |
| `get_account(fn, account=...)` | Account data |
| `get_peer(peer_id, fn, account=...)` | `peer_id`, `name`, `username`, `input_peer` (a ready TL InputPeer) |
| `get_message(peer_id, message_id, fn, account=...)` | `peer_id`, `message_id`, `text`, `has_media` |
| `open_chat(peer_id, fn, account=...)` | Open the chat in this account's window |
| `edit_message(...)` | See [Accounts and messages](./client.md#editing) |

Data comes from what the client has already loaded. If a chat or message is not loaded, the error is
`PEER_NOT_LOADED` or `MESSAGE_NOT_LOADED`; load them through [MTProto](./mtproto.md).

`DesktopClient(account)` binds these functions to an account and adds `get_me`, `get_contacts`,
`resolve_username`, `get_history(peer_id, fn, limit=50, offset_id=0)`, `send_request`, `cancel_request`.
Functions with Android names (`get_messages_controller`, `get_contacts_controller`,
`get_connections_manager`, `get_user_config`, `get_messages_storage`, `get_account_instance`) return
the same `DesktopClient`, not Android controllers.

## Menu items

```python
from base_plugin import MenuItemData, MenuItemType

def on_plugin_load(self):
    self.menu_id = self.add_menu_item(MenuItemData(
        MenuItemType.MESSAGE_CONTEXT_MENU, "Show ID",
        on_click=lambda ctx: self.log(ctx["message_id"]),
        condition=lambda ctx: ctx["message_id"] > 0))
```

| Type | Where it appears |
|---|---|
| `MESSAGE_CONTEXT_MENU` | Message context menu |
| `CHAT_ACTION_MENU` | Chat menu (three dots) |
| `PROFILE_ACTION_MENU` | Profile menu |
| `DRAWER_MENU`, `MAIN_MENU` | Main side menu |

- `ctx` contains `account`, `peer_id`, `message_id`; in the main menu the IDs are 0.
- `condition` decides whether to show the item. A higher `priority` puts it higher in the list.
- `remove_menu_item(id)` removes an item; unloading removes all. An already open main menu has to be
  reopened to show changes.
- Icons, captions under an item and long press are not supported.

For items in arbitrary places of client menus see [extera.menus](./menus.md).

## Events

```python
from client_utils import get_notification_center

center = get_notification_center(account)
center.addObserver(lambda event, account, args: self.log(args[0]), "updateNewMessage")
```

- An event is a Telegram API constructor name (`updateNewMessage`, `updateDeleteMessages`) or `updates`
  for the container. `args` holds one full update object.
- An observer is a function `(event, account, args)` or an object with a `didReceivedNotification`
  method.
- `removeObserver(observer, event)` unsubscribes. Unsubscribing is automatic when the plugin unloads.
- `postNotificationName(event, *args)` posts your own event.
- Each account gets only its own events.

## Opening files

A plugin can handle a tap on a file with a certain extension in a chat:

```python
from file_utils import FilesController

def on_plugin_load(self):
    self.file_secret = self.add_file_hook(FilesController.FileInfo(
        "txt", lambda args: self.log(args.file.read_text(encoding="utf-8"))))
```

- The callback receives `args.file` (`pathlib.Path`) and `args.message` (`account`, `peer_id`,
  `message_id`).
- If the file is not downloaded yet, the client starts downloading it; after that, tap the file again.
- `remove_file_hook(ext, secret)` removes the handler. The `plugin` and `eaf` extensions are taken by the
  client.

## tg:// links

```python
from base_plugin import IntentHookType
from intents import IntentsManager

def on_plugin_load(self):
    self.add_intent_hook(IntentsManager.HandlerInfo(
        self.on_link, scheme="tg", host="myplugin", path="/item/{id}"), IntentHookType.BEFORE)

def on_link(self, url, scheme, host, path, query_args, id):
    self.log(f"item {id}")
    return True  # the link is handled, the client does not open it
```

- `BEFORE` is called before the client handles the link: `True` means "handled". `AFTER` runs after.
- The callback receives the named parameters `url`, `scheme`, `host`, `path`, `query_args` and the
  parameters from the path template (`{id}`). A lower `priority` is called earlier.
- Works for `tg://` links and internal client links, not for regular `http(s)`. When the client is locked
  with a passcode, the hooks are not called.
- `remove_intent_hook(handle)` removes the handler; unloading removes all.

## Dialogs and notifications

Text dialogs, choice lists and progress: [Settings and interface](./settings-and-ui.md#dialogs).
