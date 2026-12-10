# API reference

Every public class and function of the SDK, by module. The topic pages explain how to use them; this page lists exact signatures. **Notes** marks definitions that behave differently from exteraGram for Android.

## android_utils

### `android_utils.log`

```python
log(msg)
```

### `android_utils.run_on_ui_thread`

```python
run_on_ui_thread(fn, delay=0)
```

### `android_utils.copy_to_clipboard`

```python
copy_to_clipboard(text)
```

### `android_utils.OnClickListener`

```python
class OnClickListener
```

**Notes.** Takes a plain Python function.

### `android_utils.OnClickListener.__init__`

```python
__init__(self, fn)
```

**Notes.** Takes a plain Python function.

### `android_utils.OnClickListener.onClick`

```python
onClick(self, view)
```

**Notes.** Takes a plain Python function.

### `android_utils.OnLongClickListener`

```python
class OnLongClickListener
```

**Notes.** Takes a plain Python function.

### `android_utils.OnLongClickListener.__init__`

```python
__init__(self, fn)
```

**Notes.** Takes a plain Python function.

### `android_utils.OnLongClickListener.onLongClick`

```python
onLongClick(self, view)
```

**Notes.** Takes a plain Python function.

### `android_utils.R`

```python
class R
```

**Notes.** Takes a plain Python function.

### `android_utils.R.__init__`

```python
__init__(self, fn)
```

**Notes.** Takes a plain Python function.

### `android_utils.R.run`

```python
run(self)
```

**Notes.** Takes a plain Python function.

## base_plugin

### `base_plugin.PluginError`

```python
class PluginError
```

### `base_plugin.PluginError.__init__`

```python
__init__(self, message, plugin_id=None)
```

### `base_plugin.IntentHookType`

```python
class IntentHookType
```

Fields:

```python
BEFORE = 0
AFTER = 1
```

### `base_plugin.HookParams`

```python
class HookParams
```

### `base_plugin.HookStrategy`

```python
class HookStrategy
```

Fields:

```python
CANCEL = 0
MODIFY = 1
DEFAULT = 2
MODIFY_FINAL = 3
```

### `base_plugin.HookResult`

```python
class HookResult
```

**Notes.** Formats and limits: [Hooks and lifecycle](./hooks.md).

Fields:

```python
strategy
data
request
response
update
updates
error
params
```

### `base_plugin.HookResult.__init__`

```python
__init__(self, strategy=HookStrategy.DEFAULT, data=None, *, request=None, response=None, update=None, updates=None, error=None, params=None)
```

**Notes.** Formats and limits: [Hooks and lifecycle](./hooks.md).

### `base_plugin.AppEvent`

```python
class AppEvent
```

Fields:

```python
START = 0
STOP = 1
PAUSE = 2
RESUME = 3
```

### `base_plugin.MenuItemType`

```python
class MenuItemType
```

**Notes.** The visibility condition is a Python function. No icons or long press.

Fields:

```python
MESSAGE_CONTEXT_MENU = 0
DRAWER_MENU = 1
MAIN_MENU = 2
CHAT_ACTION_MENU = 3
PROFILE_ACTION_MENU = 4
```

### `base_plugin.MenuItemData`

```python
class MenuItemData
```

**Notes.** The visibility condition is a Python function. No icons or long press.

Fields:

```python
type
text
item_id
icon
subtext
priority
on_click
condition
on_long_click
```

### `base_plugin.MenuItemData.__init__`

```python
__init__(self, menu_type, text, on_click, item_id=None, icon=None, subtext=None, condition=None, priority=0, on_long_click=None)
```

**Notes.** The visibility condition is a Python function. No icons or long press.

### `base_plugin.PluginMetadata`

```python
class PluginMetadata
```

Fields:

```python
id
name
description
author
version
icon
min_version
requirements
```

### `base_plugin.PluginMetadata.__init__`

```python
__init__(self, **kwargs)
```

### `base_plugin.SwitchSetting`

```python
class SwitchSetting
```

Fields:

```python
type_name = 'switch'
```

### `base_plugin.SwitchSetting.__init__`

```python
__init__(self, key, title, description='', default=False)
```

### `base_plugin.InputSetting`

```python
class InputSetting
```

Fields:

```python
type_name = 'input'
```

### `base_plugin.InputSetting.__init__`

```python
__init__(self, key, title, description='', default='', placeholder='')
```

### `base_plugin.SelectorSetting`

```python
class SelectorSetting
```

Fields:

```python
type_name = 'selector'
```

### `base_plugin.SelectorSetting.__init__`

```python
__init__(self, key, title, options, description='', default=0)
```

### `base_plugin.TextSetting`

```python
class TextSetting
```

Fields:

```python
type_name = 'text'
```

### `base_plugin.TextSetting.__init__`

```python
__init__(self, title, description='')
```

### `base_plugin.HeaderSetting`

```python
class HeaderSetting
```

Fields:

```python
type_name = 'header'
```

### `base_plugin.HeaderSetting.__init__`

```python
__init__(self, title)
```

### `base_plugin.DividerSetting`

```python
class DividerSetting
```

Fields:

```python
type_name = 'divider'
```

### `base_plugin.DividerSetting.__init__`

```python
__init__(self)
```

### `base_plugin.MethodHook`

```python
class MethodHook
```

**Notes.** Used with `hook_method`: `before`/`after` functions or a subclass with `before_hooked_method`/`after_hooked_method(param)`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.MethodHook.__init__`

```python
__init__(self, before=None, after=None)
```

**Notes.** Used with `hook_method`: `before`/`after` functions or a subclass with `before_hooked_method`/`after_hooked_method(param)`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.MethodHook.before_hooked_method`

```python
before_hooked_method(self, param)
```

**Notes.** Used with `hook_method`: `before`/`after` functions or a subclass with `before_hooked_method`/`after_hooked_method(param)`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.MethodHook.after_hooked_method`

```python
after_hooked_method(self, param)
```

**Notes.** Used with `hook_method`: `before`/`after` functions or a subclass with `before_hooked_method`/`after_hooked_method(param)`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.MethodReplacement`

```python
class MethodReplacement
```

**Notes.** Used with `hook_method`: a replacement function or a subclass with `replace_hooked_method(param)`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.MethodReplacement.__init__`

```python
__init__(self, replacement=None)
```

**Notes.** Used with `hook_method`: a replacement function or a subclass with `replace_hooked_method(param)`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.MethodReplacement.replace_hooked_method`

```python
replace_hooked_method(self, param)
```

**Notes.** Used with `hook_method`: a replacement function or a subclass with `replace_hooked_method(param)`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.BasePlugin`

```python
class BasePlugin
```

**Notes.** Formats and limits: [Hooks and lifecycle](./hooks.md).

### `base_plugin.BasePlugin.__init__`

```python
__init__(self)
```

### `base_plugin.BasePlugin.on_plugin_load`

```python
on_plugin_load(self)
```

### `base_plugin.BasePlugin.on_plugin_unload`

```python
on_plugin_unload(self)
```

### `base_plugin.BasePlugin.register_cleanup`

```python
register_cleanup(self, fn)
```

### `base_plugin.BasePlugin.create_settings`

```python
create_settings(self)
```

### `base_plugin.BasePlugin.get_setting`

```python
get_setting(self, key, default=None)
```

### `base_plugin.BasePlugin.set_setting`

```python
set_setting(self, key, value, reload_settings=False)
```

### `base_plugin.BasePlugin.open_settings`

```python
open_settings(self)
```

### `base_plugin.BasePlugin.export_settings`

```python
export_settings(self)
```

### `base_plugin.BasePlugin.import_settings`

```python
import_settings(self, settings, reload_settings=True)
```

### `base_plugin.BasePlugin.pre_request_hook`

```python
pre_request_hook(self, name, account, request)
```

**Notes.** Requests and responses are dicts or `tl` objects. See [MTProto](./mtproto.md).

### `base_plugin.BasePlugin.post_request_hook`

```python
post_request_hook(self, name, account, response, error)
```

**Notes.** Requests and responses are dicts or `tl` objects. See [MTProto](./mtproto.md).

### `base_plugin.BasePlugin.on_update_hook`

```python
on_update_hook(self, name, account, update)
```

**Notes.** Formats and limits: [Hooks and lifecycle](./hooks.md).

### `base_plugin.BasePlugin.on_updates_hook`

```python
on_updates_hook(self, account, updates)
```

**Notes.** Requests and responses are dicts or `tl` objects. See [MTProto](./mtproto.md).

### `base_plugin.BasePlugin.on_send_message_hook`

```python
on_send_message_hook(self, account, params)
```

### `base_plugin.BasePlugin.add_on_send_message_hook`

```python
add_on_send_message_hook(self, priority=0)
```

**Notes.** Formats and limits: [Hooks and lifecycle](./hooks.md).

### `base_plugin.BasePlugin.add_hook`

```python
add_hook(self, name, match_substring=False, priority=0)
```

**Notes.** Requests and responses are dicts or `tl` objects. See [MTProto](./mtproto.md).

### `base_plugin.BasePlugin.remove_hook`

```python
remove_hook(self, name)
```

**Notes.** Requests and responses are dicts or `tl` objects. See [MTProto](./mtproto.md).

### `base_plugin.BasePlugin.hook_method`

```python
hook_method(self, method_or_constructor, xposed_hook=None, priority=None, *, before=None, after=None, before_filters=None, after_filters=None)
```

**Notes.** The target is a client function name or `native:*` from `extera.native.find_method`. See [exteraHook C++](./hook-engine.md).

### `base_plugin.BasePlugin.unhook_method`

```python
unhook_method(self, unhook)
```

### `base_plugin.BasePlugin.on_app_event`

```python
on_app_event(self, event)
```

### `base_plugin.BasePlugin.add_menu_item`

```python
add_menu_item(self, menu_item_data)
```

### `base_plugin.BasePlugin.remove_menu_item`

```python
remove_menu_item(self, item_id)
```

### `base_plugin.BasePlugin.add_file_hook`

```python
add_file_hook(self, file_info)
```

### `base_plugin.BasePlugin.remove_file_hook`

```python
remove_file_hook(self, ext, secret)
```

### `base_plugin.BasePlugin.add_intent_hook`

```python
add_intent_hook(self, info, type)
```

### `base_plugin.BasePlugin.remove_intent_hook`

```python
remove_intent_hook(self, handler_id)
```

### `base_plugin.BasePlugin.client`

```python
client(self, account=None)
```

### `base_plugin.BasePlugin.log`

```python
log(self, msg)
```

### `base_plugin.BasePlugin.logger`

```python
logger(self)
logger(self, value)
```

Decorators: `@property`, `@logger.setter`.

## client_utils

### `client_utils.STAGE_QUEUE`

```python
STAGE_QUEUE = 'stageQueue'
```

### `client_utils.GLOBAL_QUEUE`

```python
GLOBAL_QUEUE = 'globalQueue'
```

### `client_utils.CACHE_CLEAR_QUEUE`

```python
CACHE_CLEAR_QUEUE = 'cacheClearQueue'
```

### `client_utils.SEARCH_QUEUE`

```python
SEARCH_QUEUE = 'searchQueue'
```

### `client_utils.PHONE_BOOK_QUEUE`

```python
PHONE_BOOK_QUEUE = 'phoneBookQueue'
```

### `client_utils.THEME_QUEUE`

```python
THEME_QUEUE = 'themeQueue'
```

### `client_utils.EXTERNAL_NETWORK_QUEUE`

```python
EXTERNAL_NETWORK_QUEUE = 'externalNetworkQueue'
```

### `client_utils.PLUGINS_QUEUE`

```python
PLUGINS_QUEUE = 'pluginsQueue'
```

### `client_utils.get_queue_by_name`

```python
get_queue_by_name(queue_name)
```

### `client_utils.run_on_queue`

```python
run_on_queue(fn, queue_name=PLUGINS_QUEUE, delay=0)
```

### `client_utils.RequestCallback`

```python
class RequestCallback
```

**Notes.** Takes a plain Python function.

### `client_utils.RequestCallback.__init__`

```python
__init__(self, fn, account=None)
```

**Notes.** Takes a plain Python function.

### `client_utils.RequestCallback.run`

```python
run(self, response, error)
```

**Notes.** Takes a plain Python function.

### `client_utils.NotificationCenterDelegate`

```python
class NotificationCenterDelegate
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.NotificationCenterDelegate.__init__`

```python
__init__(self)
```

### `client_utils.NotificationCenterDelegate.didReceivedNotification`

```python
didReceivedNotification(self, id, account, args)
```

### `client_utils.get_selected_account`

```python
get_selected_account()
```

### `client_utils.get_hook_account`

```python
get_hook_account()
```

### `client_utils.account_scope`

```python
account_scope(account)
```

Decorators: `@contextlib.contextmanager`.

### `client_utils.send_request`

```python
send_request(request, fn, *, account=None)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.send_text`

```python
send_text(peer, text, *, account=None, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.send_photo`

```python
send_photo(peer, file_path, caption='', high_quality=False, *, account=None, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.send_document`

```python
send_document(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.send_video`

```python
send_video(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.send_audio`

```python
send_audio(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.send_message`

```python
send_message(params, parse_mode=None, *, account=None)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.edit_message`

```python
edit_message(message_obj, text=None, file_path=None, with_spoiler=False, *, account=None, parse_mode=None, **kwargs)
```

**Notes.** A message is a dict; a media edit reports being queued, not delivered. See [Native services](./native-services.md).

### `client_utils.get_messages_controller`

```python
get_messages_controller(account=None)
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.get_contacts_controller`

```python
get_contacts_controller(account=None)
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.get_connections_manager`

```python
get_connections_manager(account=None)
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.get_notification_center`

```python
get_notification_center(account=None)
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.get_user_config`

```python
get_user_config(account=None)
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.AccountClient`

```python
class AccountClient
```

Fields:

```python
account
```

### `client_utils.AccountClient.__init__`

```python
__init__(self, account)
```

### `client_utils.AccountClient.send_request`

```python
send_request(self, request, fn)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.AccountClient.send_text`

```python
send_text(self, peer, text, *, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.AccountClient.send_photo`

```python
send_photo(self, peer, file_path, caption='', high_quality=False, *, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.AccountClient.send_document`

```python
send_document(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.AccountClient.send_video`

```python
send_video(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.AccountClient.send_audio`

```python
send_audio(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.AccountClient.send_message`

```python
send_message(self, params, parse_mode=None)
```

**Notes.** The recipient is a `peer_id` the client already knows. See [Accounts and messages](./client.md).

### `client_utils.AccountClient.edit_message`

```python
edit_message(self, message_obj, text=None, file_path=None, with_spoiler=False, *, parse_mode=None, **kwargs)
```

**Notes.** A message is a dict; a media edit reports being queued, not delivered. See [Native services](./native-services.md).

### `client_utils.AccountClient.get_account_instance`

```python
get_account_instance(self)
```

**Notes.** Bound to an account; results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.AccountClient.get_messages_storage`

```python
get_messages_storage(self)
```

**Notes.** Bound to an account; results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.AccountClient.get_messages_controller`

```python
get_messages_controller(self)
```

**Notes.** Bound to an account; results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.AccountClient.get_contacts_controller`

```python
get_contacts_controller(self)
```

**Notes.** Bound to an account; results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.AccountClient.get_connections_manager`

```python
get_connections_manager(self)
```

**Notes.** Bound to an account; results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.AccountClient.get_notification_center`

```python
get_notification_center(self)
```

**Notes.** Bound to an account; results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.AccountClient.get_user_config`

```python
get_user_config(self)
```

**Notes.** Bound to an account; results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.get_client`

```python
get_client(account=None)
```

### `client_utils.get_account_instance`

```python
get_account_instance(account=None)
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

### `client_utils.get_messages_storage`

```python
get_messages_storage(account=None)
```

**Notes.** Results arrive in a callback. See [Native services](./native-services.md).

## desktop_api

### `desktop_api.UnsupportedAPIError`

```python
class UnsupportedAPIError
```

### `desktop_api.require_bridge`

```python
require_bridge()
```

### `desktop_api.unsupported`

```python
unsupported(name)
```

### `desktop_api.get_capabilities`

```python
get_capabilities()
```

## desktop_client

### `desktop_client.query`

```python
query(operation, parameters, fn, *, account=None)
```

### `desktop_client.get_accounts`

```python
get_accounts(fn)
```

### `desktop_client.get_account`

```python
get_account(fn, *, account=None)
```

### `desktop_client.get_peer`

```python
get_peer(peer_id, fn, *, account=None)
```

### `desktop_client.get_message`

```python
get_message(peer_id, message_id, fn, *, account=None)
```

### `desktop_client.open_chat`

```python
open_chat(peer_id, fn=lambda *_: None, *, account=None)
```

### `desktop_client.edit_message`

```python
edit_message(message, text=None, file_path=None, with_spoiler=False, *, account=None, parse_mode=None, callback=lambda *_: None)
```

### `desktop_client.DesktopClient`

```python
class DesktopClient
```

Fields:

```python
sendRequest = send_request
cancelRequest = cancel_request
```

### `desktop_client.DesktopClient.__init__`

```python
__init__(self, account=None)
```

### `desktop_client.DesktopClient.get_account`

```python
get_account(self, fn)
```

### `desktop_client.DesktopClient.get_peer`

```python
get_peer(self, peer_id, fn)
```

### `desktop_client.DesktopClient.get_message`

```python
get_message(self, peer_id, message_id, fn)
```

### `desktop_client.DesktopClient.open_chat`

```python
open_chat(self, peer_id, fn=lambda *_: None)
```

### `desktop_client.DesktopClient.send_request`

```python
send_request(self, request, fn)
```

### `desktop_client.DesktopClient.cancel_request`

```python
cancel_request(self, token, notify_server=True)
```

### `desktop_client.DesktopClient.edit_message`

```python
edit_message(self, message, text=None, file_path=None, with_spoiler=False, **options)
```

### `desktop_client.DesktopClient.get_me`

```python
get_me(self, fn)
```

### `desktop_client.DesktopClient.get_contacts`

```python
get_contacts(self, fn, hash=0)
```

### `desktop_client.DesktopClient.resolve_username`

```python
resolve_username(self, username, fn)
```

### `desktop_client.DesktopClient.get_history`

```python
get_history(self, peer_id, fn, *, limit=50, offset_id=0)
```

### `desktop_client.DesktopClient.getCurrentTime`

```python
getCurrentTime(self)
```

### `desktop_client.DesktopClient.getCurrentTimeMillis`

```python
getCurrentTimeMillis(self)
```

### `desktop_client.DesktopClient.getMessagesController`

```python
getMessagesController(self)
```

### `desktop_client.DesktopClient.getContactsController`

```python
getContactsController(self)
```

### `desktop_client.DesktopClient.getConnectionsManager`

```python
getConnectionsManager(self)
```

### `desktop_client.DesktopClient.getUserConfig`

```python
getUserConfig(self)
```

### `desktop_client.DesktopClient.getMessagesStorage`

```python
getMessagesStorage(self)
```

### `desktop_client.DesktopClient.getNotificationCenter`

```python
getNotificationCenter(self)
```

## extera.client

### `extera.client.Peer`

```python
class Peer
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
kind: str
id: int
```

### `extera.client.Peer.native_id`

```python
native_id(self)
```

Decorators: `@property`.

### `extera.client.Peer.telegram_id`

```python
telegram_id(self)
```

Decorators: `@property`.

### `extera.client.Peer.from_native`

```python
from_native(cls, value)
```

Decorators: `@classmethod`.

### `extera.client.Peer.from_telegram`

```python
from_telegram(cls, value)
```

Decorators: `@classmethod`.

### `extera.client.Message`

```python
class Message
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
id: int
peer: object
sender: object
date: int
text: str
outgoing: bool
has_media: bool
service: bool
```

### `extera.client.Message.from_tl`

```python
from_tl(cls, value, *, fallback_peer=None)
```

Decorators: `@classmethod`.

### `extera.client.Update`

```python
class Update
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
account: int
kind: str
constructor: str
peer: object = None
message: object = None
message_ids: tuple = ()
```

### `extera.client.Update.data`

```python
data(self)
```

Decorators: `@property`.

### `extera.client.Subscription`

```python
class Subscription
```

Fields:

```python
cancel = close
```

### `extera.client.Subscription.__init__`

```python
__init__(self, account, callback, kinds, peer)
```

### `extera.client.Subscription.active`

```python
active(self)
```

Decorators: `@property`.

### `extera.client.Subscription.close`

```python
close(self)
```

### `extera.client.Client`

```python
class Client
```

### `extera.client.Client.__init__`

```python
__init__(self, account)
```

### `extera.client.Client.observe`

```python
observe(self, callback, *, kinds=(), peer=None)
```

### `extera.client.Client.request`

```python
request(self, request, callback)
```

### `extera.client.Client.account_info`

```python
account_info(self, callback)
```

### `extera.client.Client.me`

```python
me(self, callback)
```

### `extera.client.Client.contacts`

```python
contacts(self, callback)
```

### `extera.client.Client.resolve`

```python
resolve(self, username, callback)
```

### `extera.client.Client.peer`

```python
peer(self, peer, callback)
```

### `extera.client.Client.message`

```python
message(self, peer, message_id, callback)
```

### `extera.client.Client.open_chat`

```python
open_chat(self, peer, callback=lambda *_: None)
```

### `extera.client.Client.history`

```python
history(self, peer, callback, *, limit=50, offset_id=0)
```

### `extera.client.Client.send_text`

```python
send_text(self, peer, text, **options)
```

### `extera.client.Client.send_file`

```python
send_file(self, peer, path, caption='', **options)
```

### `extera.client.accounts`

```python
accounts(callback)
```

## extera.commands

### `extera.commands.register`

```python
register(name, callback, *, description='')
```

### `extera.commands.execute`

```python
execute(name, *args, **kwargs)
```

### `extera.commands.list_commands`

```python
list_commands()
```

## extera.compat

### `extera.compat.OK`

```python
OK = 'ok'
```

### `extera.compat.MISSING`

```python
MISSING = 'missing'
```

### `extera.compat.SIGNATURE_CHANGED`

```python
SIGNATURE_CHANGED = 'signature_changed'
```

### `extera.compat.RENUMBERED`

```python
RENUMBERED = 'renumbered'
```

### `extera.compat.UNSUPPORTED`

```python
UNSUPPORTED = 'unsupported'
```

### `extera.compat.UNKNOWN`

```python
UNKNOWN = 'unknown'
```

### `extera.compat.IncompatibleClientError`

```python
class IncompatibleClientError
```

### `extera.compat.IncompatibleClientError.__init__`

```python
__init__(self, report)
```

### `extera.compat.Requirement`

```python
class Requirement
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
kind: str
name: str
signature: str = None
symbol: str = None
member: str = None
type: str = None
optional: bool = False
```

### `extera.compat.Requirement.label`

```python
label(self)
```

Decorators: `@property`.

### `extera.compat.method`

```python
method(name, signature=None, *, symbol=None, optional=False)
```

### `extera.compat.field`

```python
field(cls, name, type=None, *, optional=False)
```

### `extera.compat.cls`

```python
cls(name, *, optional=False)
```

### `extera.compat.Item`

```python
class Item
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
requirement: Requirement
status: str
detail: str = ''
found: tuple = ()
resolved: str = None
```

### `extera.compat.Item.ok`

```python
ok(self)
```

Decorators: `@property`.

### `extera.compat.Report`

```python
class Report
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
items: tuple
index: str = ''
```

### `extera.compat.Report.ok`

```python
ok(self)
```

Decorators: `@property`.

### `extera.compat.Report.failed`

```python
failed(self)
```

Decorators: `@property`.

### `extera.compat.Report.resolve`

```python
resolve(self, requirement)
```

### `extera.compat.Report.text`

```python
text(self)
```

### `extera.compat.check`

```python
check(*requirements)
```

### `extera.compat.require`

```python
require(*requirements)
```

### `extera.compat.fingerprint`

```python
fingerprint(*names)
```

## extera.compose

### `extera.compose.Context`

```python
class Context
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
account: int
peer_id: int
text: str
selection_start: int
selection_end: int
has_formatting: bool
```

### `extera.compose.Context.replace_text`

```python
replace_text(self, text, callback=None, *, discard_formatting=False)
```

### `extera.compose.DraftEdit`

```python
class DraftEdit
```

Fields:

```python
close = cancel
```

### `extera.compose.DraftEdit.__init__`

```python
__init__(self, lease, text, callback, account)
```

### `extera.compose.DraftEdit.cancel`

```python
cancel(self)
```

### `extera.compose.register`

```python
register(name, title, callback, *, condition=None, priority=0)
```

## extera.events

### `extera.events.Delivery`

```python
class Delivery
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
delivered: int
errors: tuple
```

### `extera.events.subscribe`

```python
subscribe(name, callback, *, priority=0, once=False)
```

### `extera.events.emit`

```python
emit(name, payload=None)
```

### `extera.events.list_subscriptions`

```python
list_subscriptions()
```

## extera.extensions

### `extera.extensions.Extension`

```python
class Extension
```

Fields:

```python
id
name
version
unload = close
```

### `extera.extensions.Extension.__init__`

```python
__init__(self, info)
```

### `extera.extensions.Extension.call`

```python
call(self, function, **arguments)
```

### `extera.extensions.Extension.close`

```python
close(self)
```

### `extera.extensions.load`

```python
load(filename)
```

### `extera.extensions.loaded`

```python
loaded()
```

## extera.graphics

### `extera.graphics.MAGIC`

```python
MAGIC = b'EXGD'
```

### `extera.graphics.FORMAT_VERSION`

```python
FORMAT_VERSION = 1
```

### `extera.graphics.BLEND_MODES`

```python
BLEND_MODES = ('normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color_dodge', 'color_burn', 'hard_light', 'soft_light', 'difference', 'exclusion', 'plus', 'source', 'source_in', 'source_out', 'source_atop', 'destination_over', 'destination_in', 'destination_out', 'destination_atop', 'xor', 'clear')
```

### `extera.graphics.CURSORS`

```python
CURSORS = ('default', 'pointer', 'text', 'crosshair', 'move', 'resize_h', 'resize_v', 'forbidden', 'grab', 'grabbing', 'wait', 'resize_fdiag', 'resize_bdiag', 'none')
```

### `extera.graphics.rgba`

```python
rgba(r, g, b, a=1.0)
```

### `extera.graphics.hsla`

```python
hsla(h, s, l, a=1.0)
```

### `extera.graphics.color`

```python
color(value)
```

### `extera.graphics.LinearGradient`

```python
class LinearGradient
```

### `extera.graphics.LinearGradient.__init__`

```python
__init__(self, x1, y1, x2, y2, stops, spread='pad')
```

### `extera.graphics.RadialGradient`

```python
class RadialGradient
```

### `extera.graphics.RadialGradient.__init__`

```python
__init__(self, cx, cy, r, stops, focal=None, spread='pad')
```

### `extera.graphics.ConicGradient`

```python
class ConicGradient
```

### `extera.graphics.ConicGradient.__init__`

```python
__init__(self, cx, cy, stops, angle=0.0)
```

### `extera.graphics.Pattern`

```python
class Pattern
```

### `extera.graphics.Pattern.__init__`

```python
__init__(self, source, transform=(1, 0, 0, 1, 0, 0))
```

### `extera.graphics.Path`

```python
class Path
```

### `extera.graphics.DrawList`

```python
class DrawList
```

Fields:

```python
reset_transform = set_transform
```

### `extera.graphics.DrawList.__init__`

```python
__init__(self)
```

### `extera.graphics.DrawList.reset`

```python
reset(self)
```

### `extera.graphics.DrawList.to_bytes`

```python
to_bytes(self)
```

### `extera.graphics.DrawList.extend`

```python
extend(self, other)
```

### `extera.graphics.DrawList.save`

```python
save(self)
```

### `extera.graphics.DrawList.restore`

```python
restore(self)
```

### `extera.graphics.DrawList.translate`

```python
translate(self, x, y)
```

### `extera.graphics.DrawList.scale`

```python
scale(self, sx, sy=None)
```

### `extera.graphics.DrawList.rotate`

```python
rotate(self, degrees, cx=None, cy=None)
```

### `extera.graphics.DrawList.transform`

```python
transform(self, a, b, c, d, e, f)
```

### `extera.graphics.DrawList.set_transform`

```python
set_transform(self, a=1, b=0, c=0, d=1, e=0, f=0)
```

### `extera.graphics.DrawList.opacity`

```python
opacity(self, alpha)
```

### `extera.graphics.DrawList.blend`

```python
blend(self, mode)
```

### `extera.graphics.DrawList.clip_rect`

```python
clip_rect(self, x, y, w, h)
```

### `extera.graphics.DrawList.clip_path`

```python
clip_path(self, path=None)
```

### `extera.graphics.DrawList.antialias`

```python
antialias(self, on=True)
```

### `extera.graphics.DrawList.smoothing`

```python
smoothing(self, on=True)
```

### `extera.graphics.DrawList.fill`

```python
fill(self, style)
```

### `extera.graphics.DrawList.stroke`

```python
stroke(self, style, width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None)
```

### `extera.graphics.DrawList.stroke_style`

```python
stroke_style(self, width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None)
```

### `extera.graphics.DrawList.no_fill`

```python
no_fill(self)
```

### `extera.graphics.DrawList.no_stroke`

```python
no_stroke(self)
```

### `extera.graphics.DrawList.font`

```python
font(self, font)
```

### `extera.graphics.DrawList.fill_rule`

```python
fill_rule(self, rule)
```

### `extera.graphics.DrawList.line`

```python
line(self, x1, y1, x2, y2, color=_KEEP, width=None)
```

### `extera.graphics.DrawList.rect`

```python
rect(self, x, y, w, h, radius=0, fill=_KEEP, stroke=_KEEP, width=None, ry=None)
```

### `extera.graphics.DrawList.ellipse`

```python
ellipse(self, cx, cy, rx, ry, fill=_KEEP, stroke=_KEEP, width=None)
```

### `extera.graphics.DrawList.circle`

```python
circle(self, cx, cy, r, fill=_KEEP, stroke=_KEEP, width=None)
```

### `extera.graphics.DrawList.arc`

```python
arc(self, cx, cy, r, start, sweep, mode='open', fill=_KEEP, stroke=_KEEP, width=None, ry=None)
```

### `extera.graphics.DrawList.polygon`

```python
polygon(self, points, fill=_KEEP, stroke=_KEEP, width=None)
```

### `extera.graphics.DrawList.polyline`

```python
polyline(self, points, color=_KEEP, width=None)
```

### `extera.graphics.DrawList.bezier`

```python
bezier(self, x0, y0, c1x, c1y, c2x, c2y, x, y, color=_KEEP, width=None)
```

### `extera.graphics.DrawList.quad_bezier`

```python
quad_bezier(self, x0, y0, cx, cy, x, y, color=_KEEP, width=None)
```

### `extera.graphics.DrawList.begin_path`

```python
begin_path(self)
```

### `extera.graphics.DrawList.add_path`

```python
add_path(self, path)
```

### `extera.graphics.DrawList.fill_path`

```python
fill_path(self, path=None, fill=_KEEP, rule=None)
```

### `extera.graphics.DrawList.stroke_path`

```python
stroke_path(self, path=None, color=_KEEP, width=None)
```

### `extera.graphics.DrawList.text`

```python
text(self, text, x, y, font=None, align='left', baseline='alphabetic', color=_KEEP)
```

### `extera.graphics.DrawList.text_box`

```python
text_box(self, text, x, y, w, h, font=None, align='left', valign='top', wrap='word', color=_KEEP)
```

### `extera.graphics.DrawList.image`

```python
image(self, image, x, y, w=None, h=None, src=None)
```

### `extera.graphics.DrawList.svg`

```python
svg(self, svg, x, y, w=None, h=None)
```

### `extera.graphics.DrawList.layer`

```python
layer(self, layer, x, y, w=None, h=None)
```

### `extera.graphics.DrawList.clear`

```python
clear(self, color_value='transparent')
```

### `extera.graphics.DrawList.hit_rect`

```python
hit_rect(self, target, x, y, w, h, cursor='default')
```

### `extera.graphics.DrawList.hit_path`

```python
hit_path(self, target, path=None, cursor='default')
```

### `extera.graphics.DrawList.hit_circle`

```python
hit_circle(self, target, cx, cy, r, cursor='default')
```

### `extera.graphics.TextMetrics`

```python
class TextMetrics
```

Fields:

```python
width = property(lambda self: self[0])
height = property(lambda self: self[1])
ascent = property(lambda self: self[2])
descent = property(lambda self: self[3])
line_height = property(lambda self: self[4])
lines = property(lambda self: self[5])
bounds = property(lambda self: self[6])
```

### `extera.graphics.Font`

```python
class Font
```

Fields:

```python
family
size
ascent
descent
line_height
x_height
cap_height
```

### `extera.graphics.Font.__init__`

```python
__init__(self, family=None, size=14, weight=400, italic=False, underline=False, strike=False, letter_spacing=None, path=None, data=None)
```

### `extera.graphics.Font.measure`

```python
measure(self, text, max_width=None)
```

### `extera.graphics.Font.width`

```python
width(self, text)
```

### `extera.graphics.Font.elide`

```python
elide(self, text, width, mode='right')
```

### `extera.graphics.Font.offsets`

```python
offsets(self, text)
```

### `extera.graphics.Image`

```python
class Image
```

Fields:

```python
width
height
pixel_width
pixel_height
```

### `extera.graphics.Image.__init__`

```python
__init__(self, _info=None, _owner_id=None)
```

### `extera.graphics.Image.load`

```python
load(cls, path)
```

Decorators: `@classmethod`.

### `extera.graphics.Image.from_bytes`

```python
from_bytes(cls, data)
```

Decorators: `@classmethod`.

### `extera.graphics.Image.from_rgba`

```python
from_rgba(cls, width, height, data)
```

Decorators: `@classmethod`.

### `extera.graphics.Svg`

```python
class Svg
```

Fields:

```python
width
height
```

### `extera.graphics.Svg.__init__`

```python
__init__(self, data=None, path=None)
```

### `extera.graphics.Layer`

```python
class Layer
```

Fields:

```python
width
height
dpr
pixel_width
pixel_height
```

### `extera.graphics.Layer.__init__`

```python
__init__(self, width, height, dpr=1.0)
```

### `extera.graphics.Layer.draw`

```python
draw(self, commands, clear=True)
```

### `extera.graphics.Layer.read`

```python
read(self, format='png')
```

### `extera.graphics.Layer.snapshot`

```python
snapshot(self)
```

### `extera.graphics.Frame`

```python
class Frame
```

Fields:

```python
surface
view
width
height
dpr
dt
time
index
draw
```

### `extera.graphics.Frame.__init__`

```python
__init__(self, surface, view, width, height, dpr, dt, index)
```

### `extera.graphics.Event`

```python
class Event
```

Fields:

```python
type
view
surface
```

### `extera.graphics.Event.__init__`

```python
__init__(self, surface, view, data)
```

### `extera.graphics.Event.get`

```python
get(self, name, default=None)
```

### `extera.graphics.Event.as_dict`

```python
as_dict(self)
```

### `extera.graphics.View`

```python
class View
```

Fields:

```python
id
surface
kind
x
y
width
height
dpr
visible
closed
```

### `extera.graphics.View.__init__`

```python
__init__(self, surface, view_id, kind, rect=None)
```

### `extera.graphics.View.show`

```python
show(self)
```

### `extera.graphics.View.hide`

```python
hide(self)
```

### `extera.graphics.View.close`

```python
close(self)
```

### `extera.graphics.View.move`

```python
move(self, x, y)
```

### `extera.graphics.View.resize`

```python
resize(self, width, height)
```

### `extera.graphics.View.set_rect`

```python
set_rect(self, x, y, width, height)
```

### `extera.graphics.View.fill_parent`

```python
fill_parent(self)
```

### `extera.graphics.View.set_opacity`

```python
set_opacity(self, opacity)
```

### `extera.graphics.View.set_input`

```python
set_input(self, mode)
```

### `extera.graphics.View.set_cursor`

```python
set_cursor(self, cursor)
```

### `extera.graphics.View.set_focusable`

```python
set_focusable(self, focusable)
```

### `extera.graphics.View.set_title`

```python
set_title(self, title)
```

### `extera.graphics.View.set_on_top`

```python
set_on_top(self, on_top)
```

### `extera.graphics.View.set_resizable`

```python
set_resizable(self, resizable)
```

### `extera.graphics.View.raise_`

```python
raise_(self)
```

### `extera.graphics.View.lower`

```python
lower(self)
```

### `extera.graphics.View.focus`

```python
focus(self)
```

### `extera.graphics.View.start_move`

```python
start_move(self)
```

### `extera.graphics.View.start_resize`

```python
start_resize(self, edges)
```

### `extera.graphics.View.minimize`

```python
minimize(self)
```

### `extera.graphics.View.toggle_maximized`

```python
toggle_maximized(self)
```

### `extera.graphics.View.request_frame`

```python
request_frame(self)
```

### `extera.graphics.View.submit`

```python
submit(self, draw_list)
```

### `extera.graphics.Surface`

```python
class Surface
```

Fields:

```python
invalidate = request_frame
```

### `extera.graphics.Surface.__init__`

```python
__init__(self, fps=None, on_render=None, on_event=None, auto_redraw=True)
```

### `extera.graphics.Surface.closed`

```python
closed(self)
```

Decorators: `@property`.

### `extera.graphics.Surface.views`

```python
views(self)
```

Decorators: `@property`.

### `extera.graphics.Surface.fps`

```python
fps(self)
fps(self, value)
```

Decorators: `@property`, `@fps.setter`.

### `extera.graphics.Surface.on_render`

```python
on_render(self)
on_render(self, callback)
```

Decorators: `@property`, `@on_render.setter`.

### `extera.graphics.Surface.resume`

```python
resume(self)
```

### `extera.graphics.Surface.on`

```python
on(self, event_type, handler=None)
```

### `extera.graphics.Surface.request_frame`

```python
request_frame(self)
```

### `extera.graphics.Surface.submit`

```python
submit(self, draw_list)
```

### `extera.graphics.Surface.window`

```python
window(self, width, height, title='', x=None, y=None, frameless=False, translucent=False, on_top=False, tool=False, resizable=True, input='all', focusable=True, opacity=1.0, visible=True, activate=True, min_size=None, cursor='default')
```

### `extera.graphics.Surface.overlay`

```python
overlay(self, target=None, input='none', rect=None, focusable=False, opacity=1.0, cursor='default')
```

### `extera.graphics.Surface.embed`

```python
embed(self, parent, x, y, width, height, input='all', focusable=False, opacity=1.0, cursor='default')
```

### `extera.graphics.Surface.close`

```python
close(self)
```

### `extera.graphics.window`

```python
window(width, height, title='', fps=None, on_render=None, on_event=None, **options)
```

### `extera.graphics.overlay`

```python
overlay(target=None, fps=None, on_render=None, on_event=None, **options)
```

### `extera.graphics.embed`

```python
embed(parent, x, y, width, height, fps=None, on_render=None, on_event=None, **options)
```

### `extera.graphics.theme`

```python
theme()
```

### `extera.graphics.screens`

```python
screens()
```

### `extera.graphics.stats`

```python
stats()
```

### `extera.graphics.validate`

```python
validate(draw_list)
```

### `extera.graphics.owned`

```python
owned(plugin_id)
```

## extera.graphics_kit

### `extera.graphics_kit.clamp`

```python
clamp(value, low, high)
```

### `extera.graphics_kit.lerp`

```python
lerp(a, b, t)
```

### `extera.graphics_kit.lerp_color`

```python
lerp_color(a, b, t)
```

### `extera.graphics_kit.linear`

```python
linear(t)
```

### `extera.graphics_kit.ease_in_quad`

```python
ease_in_quad(t)
```

### `extera.graphics_kit.ease_out_quad`

```python
ease_out_quad(t)
```

### `extera.graphics_kit.ease_in_out_quad`

```python
ease_in_out_quad(t)
```

### `extera.graphics_kit.ease_in_cubic`

```python
ease_in_cubic(t)
```

### `extera.graphics_kit.ease_out_cubic`

```python
ease_out_cubic(t)
```

### `extera.graphics_kit.ease_in_out_cubic`

```python
ease_in_out_cubic(t)
```

### `extera.graphics_kit.ease_out_back`

```python
ease_out_back(t)
```

### `extera.graphics_kit.ease_out_elastic`

```python
ease_out_elastic(t)
```

### `extera.graphics_kit.spring`

```python
spring(position, velocity, target, dt, stiffness=170.0, damping=26.0)
```

### `extera.graphics_kit.Tween`

```python
class Tween
```

### `extera.graphics_kit.Tween.__init__`

```python
__init__(self, value=0.0, duration=0.2, easing=ease_out_cubic)
```

### `extera.graphics_kit.Tween.done`

```python
done(self)
```

Decorators: `@property`.

### `extera.graphics_kit.Tween.target`

```python
target(self, value)
```

### `extera.graphics_kit.Tween.set`

```python
set(self, value)
```

### `extera.graphics_kit.Tween.step`

```python
step(self, dt)
```

### `extera.graphics_kit.Pointer`

```python
class Pointer
```

### `extera.graphics_kit.Pointer.__init__`

```python
__init__(self, drag_threshold=3.0)
```

### `extera.graphics_kit.Pointer.feed`

```python
feed(self, event)
```

### `extera.graphics_kit.Pointer.consumed`

```python
consumed(self, event)
```

## extera.hooks

### `extera.hooks.ISOLATE`

```python
ISOLATE = 'isolate'
```

### `extera.hooks.PROPAGATE`

```python
PROPAGATE = 'propagate'
```

### `extera.hooks.HookError`

```python
class HookError
```

### `extera.hooks.UnknownTargetError`

```python
class UnknownTargetError
```

### `extera.hooks.RepeatedOriginalError`

```python
class RepeatedOriginalError
```

### `extera.hooks.ExpiredChainError`

```python
class ExpiredChainError
```

### `extera.hooks.TargetInfo`

```python
class TargetInfo
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
name: str
origin: str
repeatable: bool
description: str
signature: tuple = ()
result: str = ''
thread: str = 'caller'
version: int = 1
editable_arguments: tuple = ()
```

### `extera.hooks.Call`

```python
class Call
```

### `extera.hooks.Call.__init__`

```python
__init__(self, chain)
```

### `extera.hooks.Call.return_early`

```python
return_early(self, value)
```

### `extera.hooks.Call.throw_early`

```python
throw_early(self, error)
```

### `extera.hooks.Call.set_result`

```python
set_result(self, value)
```

### `extera.hooks.Call.set_throwable`

```python
set_throwable(self, error)
```

### `extera.hooks.Chain`

```python
class Chain
```

### `extera.hooks.Chain.__init__`

```python
__init__(self, frame, entries, index, args)
```

### `extera.hooks.Chain.proceed`

```python
proceed(self, *args)
```

### `extera.hooks.Chain.proceed_with`

```python
proceed_with(self, args)
```

### `extera.hooks.Chain.original`

```python
original(self, *args)
```

### `extera.hooks.Chain.original_with`

```python
original_with(self, args)
```

### `extera.hooks.Chain.throw_to_caller`

```python
throw_to_caller(self, error)
```

### `extera.hooks.Target`

```python
class Target
```

Fields:

```python
cancel = close
```

### `extera.hooks.Target.__init__`

```python
__init__(self, name, generation, repeatable, description, registration=None)
```

### `extera.hooks.Target.active`

```python
active(self)
```

Decorators: `@property`.

### `extera.hooks.Target.call`

```python
call(self, *args)
```

### `extera.hooks.Target.close`

```python
close(self)
```

### `extera.hooks.define`

```python
define(name, original, *, repeatable=False, description='')
```

### `extera.hooks.target`

```python
target(name)
```

### `extera.hooks.targets`

```python
targets()
```

### `extera.hooks.diagnostics`

```python
diagnostics()
```

### `extera.hooks.HookHandle`

```python
class HookHandle
```

Fields:

```python
close = unhook
cancel = unhook
```

### `extera.hooks.HookHandle.__init__`

```python
__init__(self, target, registration, priority)
```

### `extera.hooks.HookHandle.active`

```python
active(self)
```

Decorators: `@property`.

### `extera.hooks.HookHandle.unhook`

```python
unhook(self)
```

### `extera.hooks.HookBuilder`

```python
class HookBuilder
```

### `extera.hooks.HookBuilder.__init__`

```python
__init__(self, target)
```

### `extera.hooks.HookBuilder.priority`

```python
priority(self, value)
```

### `extera.hooks.HookBuilder.error_policy`

```python
error_policy(self, value)
```

### `extera.hooks.HookBuilder.intercept`

```python
intercept(self, callback)
```

### `extera.hooks.HookBuilder.before`

```python
before(self, callback)
```

### `extera.hooks.HookBuilder.after`

```python
after(self, callback)
```

### `extera.hooks.HookBuilder.method`

```python
method(self, *, before=None, after=None)
```

### `extera.hooks.HookBuilder.replace`

```python
replace(self, callback)
```

### `extera.hooks.hook`

```python
hook(name)
```

### `extera.hooks.invoke_original`

```python
invoke_original(*args)
```

## extera.inspector

### `extera.inspector.SCOPE`

```python
SCOPE = '__plugin_inspector__'
```

### `extera.inspector.summary`

```python
summary(info)
```

### `extera.inspector.report`

```python
report(plugin_id)
```

### `extera.inspector.open`

```python
open()
```

### `extera.inspector.details`

```python
details(plugin_id)
```

## extera.memory

### `extera.memory.read`

```python
read(address, size)
```

### `extera.memory.write`

```python
write(address, data)
```

### `extera.memory.read_value`

```python
read_value(address, kind)
```

### `extera.memory.write_value`

```python
write_value(address, kind, value)
```

### `extera.memory.read_cstring`

```python
read_cstring(address, limit=4096, encoding='utf-8')
```

### `extera.memory.read_utf16`

```python
read_utf16(address, limit=4096)
```

### `extera.memory.query`

```python
query(address)
```

### `extera.memory.modules`

```python
modules()
```

### `extera.memory.main_module`

```python
main_module()
```

### `extera.memory.module`

```python
module(name)
```

### `extera.memory.find`

```python
find(pattern, *, module=None, base=None, size=None, limit=64)
```

### `extera.memory.symbol`

```python
symbol(name)
```

### `extera.memory.address_of`

```python
address_of(handle)
```

### `extera.memory.object`

```python
object(address, type_name)
```

## extera.menus

### `extera.menus.ANCHORS`

```python
ANCHORS = ('reply', 'edit', 'pin', 'copy_text', 'copy_link', 'forward', 'delete', 'select', 'report')
```

### `extera.menus.insert`

```python
insert(menu, text, callback, *, icon='', before=None, after=None, index=None, at=None)
```

## extera.native

### `extera.native.PREFIX`

```python
PREFIX = 'native:'
```

### `extera.native.NativeFault`

```python
class NativeFault
```

### `extera.native.faults`

```python
faults()
```

### `extera.native.NativeMethod`

```python
class NativeMethod
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
name: str
hook_name: str
symbol: str
family: str
signature: str
arguments: tuple
result: str
thread: str
description: str
installed: bool
origin: str = 'declared'
receiver: bool = False
supported: bool = True
reason: str = ''
intercepted: int = 0
passed_through: int = 0
```

### `extera.native.Opaque`

```python
class Opaque
```

Fields:

```python
type
```

### `extera.native.Opaque.__init__`

```python
__init__(self, type_name, token)
```

### `extera.native.Opaque.alive`

```python
alive(self)
```

Decorators: `@property`.

### `extera.native.Opaque.kept`

```python
kept(self)
```

Decorators: `@property`.

### `extera.native.Opaque.owned`

```python
owned(self)
```

Decorators: `@property`.

### `extera.native.Opaque.keep`

```python
keep(self)
```

### `extera.native.Opaque.delete`

```python
delete(self)
```

### `extera.native.Opaque.release`

```python
release(self)
```

### `extera.native.Opaque.fields`

```python
fields(self)
```

### `extera.native.Opaque.get`

```python
get(self, field)
```

### `extera.native.Opaque.set`

```python
set(self, field, value)
```

### `extera.native.Opaque.cast`

```python
cast(self, class_name)
```

### `extera.native.Opaque.call`

```python
call(self, method, *args)
```

### `extera.native.scope`

```python
class scope
```

### `extera.native.scope.__init__`

```python
__init__(self)
```

### `extera.native.stats`

```python
stats()
```

### `extera.native.Ref`

```python
class Ref
```

Fields:

```python
type
```

### `extera.native.Ref.__init__`

```python
__init__(self, value=None)
```

### `extera.native.Ref.value`

```python
value(self)
value(self, value)
```

Decorators: `@property`, `@value.setter`.

### `extera.native.Ref.bound`

```python
bound(self)
```

Decorators: `@property`.

### `extera.native.constructors`

```python
constructors(cls)
```

### `extera.native.new`

```python
new(cls, *args, signature=None, auto_delete=True)
```

### `extera.native.delete`

```python
delete(obj)
```

### `extera.native.release`

```python
release(obj)
```

### `extera.native.NativeFunction`

```python
class NativeFunction
```

Fields:

```python
signature
```

### `extera.native.NativeFunction.__init__`

```python
__init__(self, capsule, signature)
```

### `extera.native.layout`

```python
layout(class_name)
```

### `extera.native.methods`

```python
methods(pattern='*', *, include_index=True)
```

### `extera.native.index_status`

```python
index_status()
```

### `extera.native.call`

```python
call(method, *args)
```

### `extera.native.find_method`

```python
find_method(name, signature=None)
```

## extera.pages

### `extera.pages.Page`

```python
class Page
```

### `extera.pages.Page.__init__`

```python
__init__(self, title, components=())
```

### `extera.pages.Page.container`

```python
container(self)
```

Decorators: `@property`.

### `extera.pages.open`

```python
open(title, components=())
```

### `extera.pages.MessagePage`

```python
class MessagePage
```

### `extera.pages.MessagePage.__init__`

```python
__init__(self, peer, messages, *, title='', empty='', searchable=False, avatars=None, names=None, header=(), footer=(), on_action=None, userpic=True)
```

### `extera.pages.MessagePage.container`

```python
container(self)
```

Decorators: `@property`.

### `extera.pages.MessagePage.header_container`

```python
header_container(self)
```

Decorators: `@property`.

### `extera.pages.MessagePage.footer_container`

```python
footer_container(self)
```

Decorators: `@property`.

### `extera.pages.messages`

```python
messages(peer, messages, *, title='', empty='', searchable=False, avatars=None, names=None, header=(), footer=(), on_action=None, userpic=True)
```

## extera.panels

### `extera.panels.Component`

```python
class Component
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
id: str
type: str
text: str
value: object = None
enabled: bool = True
callback: object = None
```

### `extera.panels.Text`

```python
Text(id, text)
```

### `extera.panels.Heading`

```python
Heading(id, text)
```

### `extera.panels.Button`

```python
Button(id, text, on_click, *, enabled=True)
```

### `extera.panels.Toggle`

```python
Toggle(id, text, value=False, on_change=None, *, enabled=True)
```

### `extera.panels.Input`

```python
Input(id, label, value='', on_change=None, *, enabled=True)
```

### `extera.panels.Divider`

```python
Divider(id)
```

### `extera.panels.Field`

```python
Field(id, label, value='', on_click=None, *, enabled=True)
```

### `extera.panels.Detail`

```python
Detail(id, text, subtitle='')
```

### `extera.panels.Action`

```python
Action(id, text, on_click, *, danger=False, enabled=True)
```

### `extera.panels.Panel`

```python
class Panel
```

### `extera.panels.Panel.__init__`

```python
__init__(self, title, components)
```

### `extera.panels.Panel.closed`

```python
closed(self)
```

Decorators: `@property`.

### `extera.panels.Panel.open`

```python
open(self)
```

### `extera.panels.Panel.patch`

```python
patch(self, changes)
```

### `extera.panels.Panel.bind`

```python
bind(self, store, render)
```

### `extera.panels.Panel.own`

```python
own(self, resource)
```

### `extera.panels.Panel.close`

```python
close(self)
```

## extera.profiles

### `extera.profiles.Context`

```python
class Context
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
account: int
peer_id: int
telegram_id: int
peer_type: str
name: str
username: str
is_self: bool
```

### `extera.profiles.Row`

```python
class Row
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
label: str
value: str = ''
on_click: object = None
```

### `extera.profiles.Section`

```python
class Section
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
title: str
rows: tuple
```

### `extera.profiles.refresh`

```python
refresh()
```

### `extera.profiles.ProfileRegistration`

```python
class ProfileRegistration
```

Fields:

```python
cancel = close
```

### `extera.profiles.ProfileRegistration.__init__`

```python
__init__(self, registration)
```

### `extera.profiles.ProfileRegistration.active`

```python
active(self)
```

Decorators: `@property`.

### `extera.profiles.ProfileRegistration.close`

```python
close(self)
```

### `extera.profiles.register`

```python
register(name, provider, *, priority=0)
```

## extera.qt

### `extera.qt.Attachment`

```python
class Attachment
```

Fields:

```python
disconnect = close
```

### `extera.qt.Attachment.__init__`

```python
__init__(self, attachment_id)
```

### `extera.qt.Attachment.close`

```python
close(self)
```

### `extera.qt.Painter`

```python
class Painter
```

### `extera.qt.Painter.__init__`

```python
__init__(self, width, height)
```

### `extera.qt.Painter.rect`

```python
rect(self, x, y, w, h, *, fill=None, stroke=None, stroke_width=1.0, radius=0.0)
```

### `extera.qt.Painter.rounded_rect`

```python
rounded_rect(self, x, y, w, h, *, radius=6.0, fill=None, stroke=None, stroke_width=1.0)
```

### `extera.qt.Painter.ellipse`

```python
ellipse(self, x, y, w, h, *, fill=None, stroke=None, stroke_width=1.0)
```

### `extera.qt.Painter.line`

```python
line(self, x1, y1, x2, y2, *, color='#000000', width=1.0)
```

### `extera.qt.Painter.text`

```python
text(self, x, y, w, h, text, *, color='#000000', size=13, bold=False, align='left')
```

### `extera.qt.Painter.image`

```python
image(self, x, y, w, h, data)
```

### `extera.qt.Painter.opacity`

```python
opacity(self, value)
```

### `extera.qt.Object`

```python
class Object
```

### `extera.qt.Object.__init__`

```python
__init__(self, object_id)
```

### `extera.qt.Object.alive`

```python
alive(self)
```

Decorators: `@property`.

### `extera.qt.Object.info`

```python
info(self)
```

### `extera.qt.Object.class_name`

```python
class_name(self)
```

Decorators: `@property`.

### `extera.qt.Object.object_name`

```python
object_name(self)
```

Decorators: `@property`.

### `extera.qt.Object.inherits`

```python
inherits(self, class_name)
```

### `extera.qt.Object.native_classes`

```python
native_classes(self)
```

Decorators: `@property`.

### `extera.qt.Object.native_class`

```python
native_class(self)
```

Decorators: `@property`.

### `extera.qt.Object.to_native`

```python
to_native(self)
```

### `extera.qt.Object.parent`

```python
parent(self)
```

### `extera.qt.Object.children`

```python
children(self)
```

### `extera.qt.Object.find_children`

```python
find_children(self, class_name='', object_name='')
```

### `extera.qt.Object.properties`

```python
properties(self)
```

### `extera.qt.Object.get`

```python
get(self, name)
```

### `extera.qt.Object.set`

```python
set(self, name, value)
```

### `extera.qt.Object.methods`

```python
methods(self)
```

### `extera.qt.Object.invoke`

```python
invoke(self, method, *args)
```

### `extera.qt.Object.connect`

```python
connect(self, signal, callback)
```

### `extera.qt.Object.filter`

```python
filter(self, events, callback)
```

### `extera.qt.Object.overlay`

```python
overlay(self, paint, *, interactive=False)
```

### `extera.qt.Object.update`

```python
update(self)
```

### `extera.qt.Object.set_layout`

```python
set_layout(self, layout)
```

### `extera.qt.Object.add`

```python
add(self, item, stretch=0)
```

### `extera.qt.Object.delete`

```python
delete(self)
```

### `extera.qt.on_widget`

```python
on_widget(class_name, callback)
```

### `extera.qt.find`

```python
find(class_name='', object_name='', *, scope='all')
```

### `extera.qt.top_level`

```python
top_level()
```

### `extera.qt.active_window`

```python
active_window()
```

### `extera.qt.focus_widget`

```python
focus_widget()
```

### `extera.qt.create`

```python
create(class_name, parent=None, **properties)
```

### `extera.qt.layout`

```python
layout(kind='vbox')
```

### `extera.qt.text_width`

```python
text_width(text, size=13, bold=False)
```

### `extera.qt.from_native`

```python
from_native(handle)
```

## extera.services

### `extera.services.provide`

```python
provide(name, callback, *, description='')
```

### `extera.services.call`

```python
call(name, *args, **kwargs)
```

### `extera.services.available`

```python
available(name)
```

### `extera.services.list_services`

```python
list_services()
```

## extera.state

### `extera.state.Snapshot`

```python
class Snapshot
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
version: int
value: object
```

### `extera.state.Subscription`

```python
class Subscription
```

Fields:

```python
cancel = close
```

### `extera.state.Subscription.__init__`

```python
__init__(self, store, token, callback)
```

### `extera.state.Subscription.close`

```python
close(self)
```

### `extera.state.Store`

```python
class Store
```

### `extera.state.Store.__init__`

```python
__init__(self, initial)
```

### `extera.state.Store.get`

```python
get(self)
```

### `extera.state.Store.set`

```python
set(self, value, *, expected_version=None)
```

### `extera.state.Store.subscribe`

```python
subscribe(self, callback, *, immediate=True)
```

## extera.storage

### `extera.storage.StorageError`

```python
class StorageError
```

### `extera.storage.ConflictError`

```python
class ConflictError
```

### `extera.storage.Snapshot`

```python
class Snapshot
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
revision: int
value: object
```

### `extera.storage.Document`

```python
class Document
```

### `extera.storage.Document.__init__`

```python
__init__(self, name, *, account_id=None)
```

### `extera.storage.Document.read`

```python
read(self, default=None)
```

### `extera.storage.Document.write`

```python
write(self, value, *, expected_revision=None)
```

### `extera.storage.Document.update`

```python
update(self, transform, *, default=None)
```

## extera.stubs

### `extera.stubs.identifier`

```python
identifier(cls)
```

### `extera.stubs.parse_signature`

```python
parse_signature(signature)
```

### `extera.stubs.python_type`

```python
python_type(cpp, known=())
```

### `extera.stubs.class_stub`

```python
class_stub(cls, known=())
```

### `extera.stubs.generate`

```python
generate(classes)
```

### `extera.stubs.default_directory`

```python
default_directory()
```

### `extera.stubs.write`

```python
write(classes, path=None)
```

## extera.text

### `extera.text.KIND`

```python
KIND = 'text.decorations'
```

### `extera.text.MAX_PER_TEXT`

```python
MAX_PER_TEXT = 256
```

### `extera.text.SHAPES`

```python
SHAPES = ('rounded', 'circle', 'square')
```

### `extera.text.parse_color`

```python
parse_color(value)
```

### `extera.text.Swatch`

```python
class Swatch
```

Decorators: `@dataclass(frozen=True)`.

Fields:

```python
position: int
color: str
shape: str = 'rounded'
border: bool = True
data: str = None
```

### `extera.text.decorate`

```python
decorate(name, decorator, *, priority=0, trigger=None, on_click=None)
```

### `extera.text.refresh`

```python
refresh()
```

## extera.ui

### `extera.ui.run`

```python
run(callback, delay_ms=0)
```

### `extera.ui.command_palette`

```python
command_palette(*, title='Plugin commands', prefix='')
```

### `extera.ui.open_plugin_settings`

```python
open_plugin_settings(plugin_id=None)
```

### `extera.ui.alert`

```python
alert(title, message)
```

## extera.widgets

### `extera.widgets.CONTAINERS`

```python
CONTAINERS = ('main_menu', 'settings/main', 'settings/exteragram', 'profile')
```

### `extera.widgets.ANCHORS`

```python
ANCHORS = ('main_menu/my_profile', 'main_menu/new_group', 'main_menu/new_channel', 'main_menu/contacts', 'main_menu/calls', 'main_menu/saved_messages', 'main_menu/wallet', 'main_menu/settings', 'main_menu/night_mode', 'settings/exteragram/general', 'settings/exteragram/appearance', 'settings/exteragram/chats', 'settings/exteragram/plugins', 'settings/exteragram/check_updates', 'profile/plugin_sections')
```

### `extera.widgets.Toggle`

```python
class Toggle
```

Fields:

```python
type = 'toggle'
```

### `extera.widgets.Toggle.__init__`

```python
__init__(self, id, text, *, value=False, icon=None, on_change=None, style='default', visible=True, enabled=True)
```

### `extera.widgets.Button`

```python
class Button
```

Fields:

```python
type = 'button'
```

### `extera.widgets.Button.__init__`

```python
__init__(self, id, text, *, on_click=None, icon=None, label=None, style='default', visible=True, enabled=True)
```

### `extera.widgets.IconButton`

```python
class IconButton
```

Fields:

```python
type = 'icon_button'
```

### `extera.widgets.IconButton.__init__`

```python
__init__(self, id, icon, *, text='', on_click=None, align='left', visible=True, enabled=True)
```

### `extera.widgets.Label`

```python
class Label
```

Fields:

```python
type = 'label'
```

### `extera.widgets.Label.__init__`

```python
__init__(self, id, text, *, visible=True)
```

### `extera.widgets.Header`

```python
class Header
```

Fields:

```python
type = 'header'
```

### `extera.widgets.Header.__init__`

```python
__init__(self, id, text, *, visible=True)
```

### `extera.widgets.Divider`

```python
class Divider
```

Fields:

```python
type = 'divider'
```

### `extera.widgets.Divider.__init__`

```python
__init__(self, id, *, visible=True)
```

### `extera.widgets.Slider`

```python
class Slider
```

Fields:

```python
type = 'slider'
```

### `extera.widgets.Slider.__init__`

```python
__init__(self, id, text, *, min=0, max=100, step=1, value=None, format='{}', on_change=None, visible=True, enabled=True)
```

### `extera.widgets.Selector`

```python
class Selector
```

Fields:

```python
type = 'selector'
```

### `extera.widgets.Selector.__init__`

```python
__init__(self, id, text, options, *, value=0, icon=None, title=None, on_change=None, visible=True, enabled=True)
```

### `extera.widgets.Canvas`

```python
class Canvas
```

Fields:

```python
type = 'canvas'
```

### `extera.widgets.Canvas.__init__`

```python
__init__(self, id, surface, height, *, visible=True)
```

### `extera.widgets.Injection`

```python
class Injection
```

Fields:

```python
remove = close
```

### `extera.widgets.Injection.__init__`

```python
__init__(self, injection_id, owner, components)
```

### `extera.widgets.Injection.closed`

```python
closed(self)
```

Decorators: `@property`.

### `extera.widgets.Injection.component`

```python
component(self, component_id)
```

### `extera.widgets.Injection.value`

```python
value(self, component_id)
```

### `extera.widgets.Injection.update`

```python
update(self, component_id, **fields)
```

### `extera.widgets.Injection.close`

```python
close(self)
```

### `extera.widgets.inject`

```python
inject(container, components, *, after=None, before=None, index=None, at=None, flavor='settings')
```

### `extera.widgets.containers`

```python
containers()
```

### `extera.widgets.icons`

```python
icons()
```

### `extera.widgets.injections`

```python
injections()
```

### `extera.widgets.owned`

```python
owned(plugin_id)
```

## extera_utils.get_caller

### `extera_utils.get_caller.ELYX_PLUGIN_NAMESPACE`

```python
ELYX_PLUGIN_NAMESPACE = 'ElyxPlugins'
```

### `extera_utils.get_caller.get_plugin_id`

```python
get_plugin_id(fn=None)
```

## extera_utils.lifecycle

### `extera_utils.lifecycle.PluginScope`

```python
class PluginScope
```

### `extera_utils.lifecycle.PluginScope.__init__`

```python
__init__(self, plugin_id)
```

### `extera_utils.lifecycle.PluginScope.close`

```python
close(self)
```

### `extera_utils.lifecycle.PluginScope.register_cleanup`

```python
register_cleanup(self, cleanup)
```

### `extera_utils.lifecycle.ManagedCallback`

```python
class ManagedCallback
```

### `extera_utils.lifecycle.ManagedCallback.__init__`

```python
__init__(self, fn, scope=None, once=False, allow_stopped=False, cleanup_task=False)
```

### `extera_utils.lifecycle.ManagedCallback.cancelled`

```python
cancelled(self)
```

Decorators: `@property`.

### `extera_utils.lifecycle.ManagedCallback.set_cancel`

```python
set_cancel(self, cancel)
```

### `extera_utils.lifecycle.ManagedCallback.cancel`

```python
cancel(self)
```

### `extera_utils.lifecycle.begin`

```python
begin(plugin_id)
```

### `extera_utils.lifecycle.stop`

```python
stop(plugin_id)
```

### `extera_utils.lifecycle.stop_all`

```python
stop_all()
```

### `extera_utils.lifecycle.capture_scope`

```python
capture_scope(fn=None)
```

### `extera_utils.lifecycle.bind`

```python
bind(fn, *, once=False)
```

### `extera_utils.lifecycle.plugin_context`

```python
plugin_context(plugin_id)
```

Decorators: `@contextlib.contextmanager`.

### `extera_utils.lifecycle.cleanup_context`

```python
cleanup_context(scope)
```

Decorators: `@contextlib.contextmanager`.

### `extera_utils.lifecycle.bind_task`

```python
bind_task(fn, *, once=False, scope=None)
```

### `extera_utils.lifecycle.bind_request`

```python
bind_request(fn)
```

## extera_utils.metadata_parser

### `extera_utils.metadata_parser.MAX_SOURCE_BYTES`

```python
MAX_SOURCE_BYTES = 64 * 1024 * 1024
```

### `extera_utils.metadata_parser.MAX_STATEMENT_CHARS`

```python
MAX_STATEMENT_CHARS = 64 * 1024
```

### `extera_utils.metadata_parser.ALLOWED_KEYS`

```python
ALLOWED_KEYS = {'__id__', '__name__', '__description__', '__author__', '__version__', '__icon__', '__min_version__', '__requirements__', '__app_version__', '__sdk_version__', '__category__'}
```

### `extera_utils.metadata_parser.get_metadata`

```python
get_metadata(file_path)
```

## extera_utils.profiling

### `extera_utils.profiling.SLOW_MS`

```python
SLOW_MS = 50.0
```

### `extera_utils.profiling.measure`

```python
measure(plugin_id, label)
```

### `extera_utils.profiling.label_of`

```python
label_of(fn)
```

### `extera_utils.profiling.record_error`

```python
record_error(plugin_id, label, error, trace=None)
```

### `extera_utils.profiling.plugins`

```python
plugins()
```

### `extera_utils.profiling.snapshot`

```python
snapshot(plugin_id)
```

### `extera_utils.profiling.reset`

```python
reset(plugin_id=None)
```

### `extera_utils.profiling.report`

```python
report(plugin_id)
```

## extera_utils.text_formatting

### `extera_utils.text_formatting.BOLD_DELIM`

```python
BOLD_DELIM = '*'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.ITALIC_DELIM`

```python
ITALIC_DELIM = '_'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.UNDERLINE_DELIM`

```python
UNDERLINE_DELIM = '__'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.STRIKE_DELIM`

```python
STRIKE_DELIM = '~'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.SPOILER_DELIM`

```python
SPOILER_DELIM = '||'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.CODE_DELIM`

```python
CODE_DELIM = '`'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.PRE_DELIM`

```python
PRE_DELIM = '```'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.BLOCKQUOTE_DELIM`

```python
BLOCKQUOTE_DELIM = '>'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.BLOCKQUOTE_EXPANDABLE_DELIM`

```python
BLOCKQUOTE_EXPANDABLE_DELIM = '**>'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.BLOCKQUOTE_EXPANDABLE_END_DELIM`

```python
BLOCKQUOTE_EXPANDABLE_END_DELIM = '||'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.MARKDOWN_RE`

```python
MARKDOWN_RE = re.compile('({d})|(!?)\\[(.+?)]\\((.+?)\\)'.format(d='|'.join([''.join(i) for i in [[f'\\{j}' for j in i] for i in [PRE_DELIM, CODE_DELIM, STRIKE_DELIM, UNDERLINE_DELIM, ITALIC_DELIM, BOLD_DELIM, SPOILER_DELIM]]])))
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.OPENING_TAG`

```python
OPENING_TAG = '<{}>'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.CLOSING_TAG`

```python
CLOSING_TAG = '</{}>'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.URL_MARKUP`

```python
URL_MARKUP = '<a href="{}">{}</a>'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.EMOJI_MARKUP`

```python
EMOJI_MARKUP = '<emoji id={}>{}</emoji>'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.FIXED_WIDTH_DELIMS`

```python
FIXED_WIDTH_DELIMS = [CODE_DELIM, PRE_DELIM]
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.MARKDOWN_ESCAPABLE_CHARS`

```python
MARKDOWN_ESCAPABLE_CHARS = '\\_*[]()~`|>!'
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.ESCAPED_MARKDOWN_RE`

```python
ESCAPED_MARKDOWN_RE = re.compile('\\\\([{}])'.format(re.escape(MARKDOWN_ESCAPABLE_CHARS)))
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.add_surrogates`

```python
add_surrogates(text: str) -> str
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.remove_surrogates`

```python
remove_surrogates(text: str) -> str
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.TLEntityType`

```python
class TLEntityType
```

**Notes.** Formatting entities are Python dicts.

Fields:

```python
CODE = 'code'
PRE = 'pre'
STRIKETHROUGH = 'strikethrough'
TEXT_LINK = 'text_link'
BOLD = 'bold'
ITALIC = 'italic'
UNDERLINE = 'underline'
SPOILER = 'spoiler'
CUSTOM_EMOJI = 'custom_emoji'
BLOCKQUOTE = 'blockquote'
```

### `extera_utils.text_formatting.TLEntityType.from_`

```python
from_(cls, entity)
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@classmethod`.

### `extera_utils.text_formatting.RawEntity`

```python
class RawEntity
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@dataclass`.

Fields:

```python
type: TLEntityType
offset: int
length: int
language: Optional[str] = None
url: Optional[str] = None
document_id: Optional[int] = None
collapsed: Optional[bool] = None
```

### `extera_utils.text_formatting.RawEntity.TLRPC_ENTITIES_MAP`

```python
TLRPC_ENTITIES_MAP(self)
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@property`.

### `extera_utils.text_formatting.RawEntity.to_tlrpc_object`

```python
to_tlrpc_object(self)
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.Parser`

```python
class Parser
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.Parser.__init__`

```python
__init__(self)
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.Parser.handle_starttag`

```python
handle_starttag(self, tag, attrs)
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.Parser.handle_data`

```python
handle_data(self, data)
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.Parser.handle_endtag`

```python
handle_endtag(self, tag)
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.HTML`

```python
class HTML
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.HTML.parse`

```python
parse(text: str) -> dict
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@staticmethod`.

### `extera_utils.text_formatting.HTML.unparse`

```python
unparse(text: str, entities: list) -> str
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@staticmethod`.

### `extera_utils.text_formatting.replace_once`

```python
replace_once(source: str, old: str, new: str, start: int)
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.Markdown`

```python
class Markdown
```

**Notes.** Formatting entities are Python dicts.

### `extera_utils.text_formatting.Markdown.protect_escaped_chars`

```python
protect_escaped_chars(text: str) -> Tuple[str, Dict[str, str]]
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.restore_escaped_chars`

```python
restore_escaped_chars(text: str, escaped_chars: Dict[str, str]) -> str
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.escape_and_create_quotes`

```python
escape_and_create_quotes(text: str, strict: bool)
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.parse`

```python
parse(cls, text: str, strict: bool=False)
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@classmethod`.

### `extera_utils.text_formatting.Markdown.unparse`

```python
unparse(text: str, entities: list)
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@staticmethod`.

### `extera_utils.text_formatting.parse_text`

```python
parse_text(text: str, parse_mode: Optional[str]='HTML', is_caption: bool=False) -> Dict[str, Any]
```

**Notes.** Formatting entities are Python dicts.

## file_utils

### `file_utils.get_plugins_dir`

```python
get_plugins_dir()
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.get_cache_dir`

```python
get_cache_dir()
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.get_files_dir`

```python
get_files_dir()
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.get_images_dir`

```python
get_images_dir()
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.get_videos_dir`

```python
get_videos_dir()
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.get_audios_dir`

```python
get_audios_dir()
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.get_documents_dir`

```python
get_documents_dir()
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.read_file`

```python
read_file(file_path)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.read_file_bytes`

```python
read_file_bytes(file_path)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.write_file`

```python
write_file(file_path, content)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.write_file_bytes`

```python
write_file_bytes(file_path, content)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.delete_file`

```python
delete_file(file_path)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.ensure_dir_exists`

```python
ensure_dir_exists(dir_path)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.list_dir`

```python
list_dir(path, recursive=False, include_files=True, include_dirs=False, extensions=None)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.staticproperty`

```python
class staticproperty
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.staticproperty.__init__`

```python
__init__(self, function)
```

**Notes.** Read and write errors are raised as exceptions.

### `file_utils.FilesController`

```python
class FilesController
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

Fields:

```python
SUPPORT_ICONS = False
DIRECT_FILE_ICONS = False
```

### `file_utils.FilesController.Place`

```python
class Place
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

Fields:

```python
UNKNOWN = 1
ChatActivity = 2
FilteredSearchView = 3
SharedMediaLayout = 4
SearchDownloadsContainer = 5
ChannelAdminLogActivity = 6
```

### `file_utils.FilesController.FileInfo`

```python
class FileInfo
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

Decorators: `@dataclass`.

Fields:

```python
ext: str
on_click: object
whitelist_places: list = field(default_factory=list, kw_only=True)
blacklist_places: list = field(default_factory=list, kw_only=True)
get_icon: object = None
```

### `file_utils.FilesController.OnClickArgs`

```python
class OnClickArgs
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

Decorators: `@dataclass`.

Fields:

```python
place: object
file: Path
file_name: str
message: dict
activity: object = None
parent_fragment: object = None
```

### `file_utils.FilesController.ExtensionAlreadyRegistered`

```python
class ExtensionAlreadyRegistered
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

### `file_utils.FilesController.ExtensionAlreadyRegistered.__init__`

```python
__init__(self, ext)
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

### `file_utils.FilesController.ExtensionNotRegistered`

```python
class ExtensionNotRegistered
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

### `file_utils.FilesController.ExtensionNotRegistered.__init__`

```python
__init__(self, ext)
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

### `file_utils.FilesController.SecretInvalid`

```python
class SecretInvalid
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

### `file_utils.FilesController.SecretInvalid.__init__`

```python
__init__(self, ext, secret=None)
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

### `file_utils.FilesController.register`

```python
register(cls, file_info)
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

Decorators: `@classmethod`.

### `file_utils.FilesController.unregister`

```python
unregister(cls, ext, secret)
```

**Notes.** The file path is a `pathlib.Path`. See [Native services](./native-services.md).

Decorators: `@classmethod`.

## intents

### `intents.IntentsManager`

```python
class IntentsManager
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

### `intents.IntentsManager.HandlerInfo`

```python
class HandlerInfo
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

Decorators: `@dataclass`.

Fields:

```python
callback: object
scheme: str = None
host: str = None
path: str = None
required_path_args_names: object = None
priority: int = 0
action: str = None
whitelist_flags: object = None
blacklist_flags: object = None
type: str = None
categories: object = None
```

### `intents.IntentsManager.HandlerHandle`

```python
class HandlerHandle
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

Decorators: `@dataclass`.

Fields:

```python
handler_id: str
```

### `intents.IntentsManager.HandlerHandle.unhandle`

```python
unhandle(self)
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

### `intents.IntentsManager.HandlerNotRegistered`

```python
class HandlerNotRegistered
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

### `intents.IntentsManager.HandlerNotRegistered.__init__`

```python
__init__(self, handler_id)
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

### `intents.IntentsManager.parse`

```python
parse(url)
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

Decorators: `@staticmethod`.

### `intents.IntentsManager.new_global_before_handler`

```python
new_global_before_handler(cls, info)
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

Decorators: `@classmethod`.

### `intents.IntentsManager.new_global_after_handler`

```python
new_global_after_handler(cls, info)
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

Decorators: `@classmethod`.

### `intents.IntentsManager.unhandle`

```python
unhandle(cls, handler_id)
```

**Notes.** Intercepts `tg://` and internal links before and after they open.

Decorators: `@classmethod`.

## local_pins

### `local_pins.LocalPinsHandle`

```python
class LocalPinsHandle
```

### `local_pins.LocalPinsHandle.__init__`

```python
__init__(self, plugin, limit=1000)
```

### `local_pins.LocalPinsHandle.set_limit`

```python
set_limit(self, limit)
```

### `local_pins.LocalPinsHandle.close`

```python
close(self)
```

### `local_pins.enable`

```python
enable(plugin, limit=1000)
```

## log_utils

### `log_utils.LogLevel`

```python
class LogLevel
```

Fields:

```python
VERBOSE = 2
DEBUG = 3
INFO = 4
WARNING = 5
ERROR = 6
OFF = 100
```

### `log_utils.LogRecord`

```python
class LogRecord
```

### `log_utils.LogRecord.__init__`

```python
__init__(self, level, tag, message, location=None, tb=None, created=None)
```

### `log_utils.LogRecord.text`

```python
text(self)
```

### `log_utils.Logger`

```python
class Logger
```

### `log_utils.Logger.__init__`

```python
__init__(self, tag, *, show_location=True)
```

### `log_utils.Logger.tag`

```python
tag(self)
```

Decorators: `@property`.

### `log_utils.Logger.level`

```python
level(self)
level(self, value)
```

Decorators: `@property`, `@level.setter`.

### `log_utils.Logger.effective_level`

```python
effective_level(self)
```

Decorators: `@property`.

### `log_utils.Logger.is_enabled_for`

```python
is_enabled_for(self, level)
```

### `log_utils.Logger.child`

```python
child(self, name)
```

### `log_utils.Logger.log`

```python
log(self, level, msg, *args, exc_info=None, stacklevel=1)
```

### `log_utils.Logger.verbose`

```python
verbose(self, msg, *args, **kwargs)
```

### `log_utils.Logger.debug`

```python
debug(self, msg, *args, **kwargs)
```

### `log_utils.Logger.info`

```python
info(self, msg, *args, **kwargs)
```

### `log_utils.Logger.warning`

```python
warning(self, msg, *args, **kwargs)
```

### `log_utils.Logger.error`

```python
error(self, msg, *args, **kwargs)
```

### `log_utils.Logger.exception`

```python
exception(self, msg, *args, stacklevel=1)
```

### `log_utils.Logger.dump`

```python
dump(self, obj, label=None, *, level=LogLevel.DEBUG, depth=2, max_items=20, stacklevel=1)
```

### `log_utils.Logger.timed`

```python
timed(self, label, level=LogLevel.DEBUG)
```

Decorators: `@contextlib.contextmanager`.

### `log_utils.Logger.add_handler`

```python
add_handler(self, handler)
```

### `log_utils.Logger.remove_handler`

```python
remove_handler(self, handler)
```

### `log_utils.get_logger`

```python
get_logger(name=None)
```

### `log_utils.dump`

```python
dump(obj, depth=2, max_items=20)
```

## markdown_utils

### `markdown_utils.TLRPC_ENTITIES_MAP`

```python
TLRPC_ENTITIES_MAP = {TLEntityType.CODE: TLRPC.TL_messageEntityCode, TLEntityType.PRE: TLRPC.TL_messageEntityPre, TLEntityType.STRIKETHROUGH: TLRPC.TL_messageEntityStrike, TLEntityType.TEXT_LINK: TLRPC.TL_messageEntityTextUrl, TLEntityType.BOLD: TLRPC.TL_messageEntityBold, TLEntityType.ITALIC: TLRPC.TL_messageEntityItalic, TLEntityType.UNDERLINE: TLRPC.TL_messageEntityUnderline, TLEntityType.SPOILER: TLRPC.TL_messageEntitySpoiler, TLEntityType.CUSTOM_EMOJI: TLRPC.TL_messageEntityCustomEmoji}
```

**Notes.** Formatting entities are Python dicts.

### `markdown_utils.TLEntityType`

```python
class TLEntityType
```

**Notes.** Formatting entities are Python dicts.

Fields:

```python
CODE = 'code'
PRE = 'pre'
STRIKETHROUGH = 'strikethrough'
TEXT_LINK = 'text_link'
BOLD = 'bold'
ITALIC = 'italic'
UNDERLINE = 'underline'
SPOILER = 'spoiler'
CUSTOM_EMOJI = 'custom_emoji'
```

### `markdown_utils.RawEntity`

```python
class RawEntity
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@dataclass`.

Fields:

```python
type: TLEntityType
offset: int
length: int
language: Optional[str] = None
url: Optional[str] = None
document_id: Optional[int] = None
```

### `markdown_utils.RawEntity.to_tlrpc_object`

```python
to_tlrpc_object(self)
```

**Notes.** Formatting entities are Python dicts.

### `markdown_utils.ParsedMessage`

```python
class ParsedMessage
```

**Notes.** Formatting entities are Python dicts.

Decorators: `@dataclass`.

Fields:

```python
text: str
entities: Tuple[RawEntity, ...]
```

### `markdown_utils.count_chars_until`

```python
count_chars_until(string: str, stop_chars: str, start_index: int=0) -> int
```

**Notes.** Formatting entities are Python dicts.

### `markdown_utils.to_utf16_len`

```python
to_utf16_len(s: str) -> int
```

**Notes.** Formatting entities are Python dicts.

### `markdown_utils.parse_markdown`

```python
parse_markdown(markdown: str) -> ParsedMessage
```

**Notes.** Formatting entities are Python dicts.

## menu_utils

### `menu_utils.add`

```python
add(plugin, item)
```

### `menu_utils.remove`

```python
remove(plugin, item_id=None)
```

## notification_utils

### `notification_utils.NotificationCenter`

```python
class NotificationCenter
```

### `notification_utils.NotificationCenter.__init__`

```python
__init__(self, account)
```

### `notification_utils.NotificationCenter.addObserver`

```python
addObserver(self, observer, event)
```

### `notification_utils.NotificationCenter.removeObserver`

```python
removeObserver(self, observer, event)
```

### `notification_utils.NotificationCenter.postNotificationName`

```python
postNotificationName(self, event, *args)
```

## plugin_settings

### `plugin_settings.init`

```python
init(plugins_dir_path, all_shared_prefs=None)
```

### `plugin_settings.get_setting`

```python
get_setting(plugin_id, key, default=None)
```

### `plugin_settings.set_setting`

```python
set_setting(plugin_id, key, value)
```

### `plugin_settings.clear_settings`

```python
clear_settings(plugin_id)
```

### `plugin_settings.get_all_settings`

```python
get_all_settings(plugin_id)
```

### `plugin_settings.set_all_settings`

```python
set_all_settings(plugin_id, settings)
```

## request_utils

### `request_utils.RPCError`

```python
class RPCError
```

### `request_utils.RPCError.__init__`

```python
__init__(self, code, text, description='')
```

### `request_utils.add_hook`

```python
add_hook(plugin, name, match_substring=False, priority=0)
```

### `request_utils.remove_hook`

```python
remove_hook(plugin, name)
```

### `request_utils.remove_all`

```python
remove_all(plugin)
```

### `request_utils.send_request`

```python
send_request(request, fn, account)
```

### `request_utils.cancel_request`

```python
cancel_request(token)
```

## tl

### `tl.MAX_SIZE`

```python
MAX_SIZE = 16 * 1024 * 1024
```

### `tl.MAX_VECTOR`

```python
MAX_VECTOR = 1000000
```

### `tl.MAX_DEPTH`

```python
MAX_DEPTH = 128
```

### `tl.TLObject`

```python
class TLObject
```

### `tl.TLObject.serialize`

```python
serialize(self)
```

### `tl.object`

```python
object(name, /, **fields)
```

### `tl.dumps`

```python
dumps(value)
```

### `tl.loads`

```python
loads(data, result_type='Object')
```

### `tl.request_type`

```python
request_type(request)
```

## ui.alert

### `ui.alert.ALERT_TYPE_MESSAGE`

```python
ALERT_TYPE_MESSAGE = 0
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.ALERT_TYPE_SPINNER`

```python
ALERT_TYPE_SPINNER = 1
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.ALERT_TYPE_LINE_PROGRESS`

```python
ALERT_TYPE_LINE_PROGRESS = 2
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.BUTTON_POSITIVE`

```python
BUTTON_POSITIVE = -1
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.BUTTON_NEGATIVE`

```python
BUTTON_NEGATIVE = -2
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.BUTTON_NEUTRAL`

```python
BUTTON_NEUTRAL = -3
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder`

```python
class AlertDialogBuilder
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.__init__`

```python
__init__(self, context=None, progress_style=ALERT_TYPE_MESSAGE, resources_provider=None)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_title`

```python
set_title(self, title)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_message`

```python
set_message(self, message)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_positive_button`

```python
set_positive_button(self, text, listener=None)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_negative_button`

```python
set_negative_button(self, text, listener=None)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_neutral_button`

```python
set_neutral_button(self, text, listener=None)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_on_dismiss_listener`

```python
set_on_dismiss_listener(self, listener=None)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_on_cancel_listener`

```python
set_on_cancel_listener(self, listener=None)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.create`

```python
create(self)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.get_dialog`

```python
get_dialog(self)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.show`

```python
show(self)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.dismiss`

```python
dismiss(self)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_items`

```python
set_items(self, items, listener=None, icons=None)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_progress`

```python
set_progress(self, progress)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_cancelable`

```python
set_cancelable(self, cancelable)
```

**Notes.** A native client dialog; the callback receives its builder.

### `ui.alert.AlertDialogBuilder.set_canceled_on_touch_outside`

```python
set_canceled_on_touch_outside(self, cancel)
```

**Notes.** A native client dialog; the callback receives its builder.

## ui.bulletin

### `ui.bulletin.DURATION_SHORT`

```python
DURATION_SHORT = 1500
```

**Notes.** Shown as a client toast. Icons are not supported.

### `ui.bulletin.DURATION_LONG`

```python
DURATION_LONG = 2750
```

**Notes.** Shown as a client toast. Icons are not supported.

### `ui.bulletin.DURATION_PROLONG`

```python
DURATION_PROLONG = 5000
```

**Notes.** Shown as a client toast. Icons are not supported.

### `ui.bulletin.BulletinHelper`

```python
class BulletinHelper
```

**Notes.** Shown as a client toast. Icons are not supported.

### `ui.bulletin.BulletinHelper.show_info`

```python
show_info(cls, message, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_error`

```python
show_error(cls, message, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_success`

```python
show_success(cls, message, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_simple`

```python
show_simple(cls, text, icon_res_id=None, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_two_line`

```python
show_two_line(cls, title, subtitle, icon_res_id=None, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_copied_to_clipboard`

```python
show_copied_to_clipboard(cls, message=None, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_link_copied`

```python
show_link_copied(cls, is_private_link_info=False, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_file_saved_to_gallery`

```python
show_file_saved_to_gallery(cls, is_video=False, amount=1, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_file_saved_to_downloads`

```python
show_file_saved_to_downloads(cls, file_type_enum_name='UNKNOWN', amount=1, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_with_button`

```python
show_with_button(cls, text, icon_res_id, button_text, on_click, fragment=None, duration=DURATION_PROLONG)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_undo`

```python
show_undo(cls, text, on_undo, on_action=None, subtitle=None, fragment=None)
```

**Notes.** Shown as a client toast. Icons are not supported.

Decorators: `@classmethod`.

## ui.settings

### `ui.settings.Switch`

```python
class Switch
```

**Notes.** No icons, long press or nested pages. See [Settings and interface](./settings-and-ui.md).

Decorators: `@dataclass`.

Fields:

```python
key: str
text: str
default: bool
subtext: str = None
icon: str = None
on_change: Callable[[bool], None] = field(default=None, compare=False, repr=False)
type: str = field(default='switch', init=False)
on_long_click: Callable[[View], None] = field(default=None, compare=False, repr=False)
link_alias: str = None
```

### `ui.settings.Selector`

```python
class Selector
```

**Notes.** No icons, long press or nested pages. See [Settings and interface](./settings-and-ui.md).

Decorators: `@dataclass`.

Fields:

```python
key: str
text: str
default: int
items: List[str]
icon: str = None
on_change: Callable[[int], None] = field(default=None, compare=False, repr=False)
type: str = field(default='selector', init=False)
on_long_click: Callable[[View], None] = field(default=None, compare=False, repr=False)
link_alias: str = None
```

### `ui.settings.Input`

```python
class Input
```

**Notes.** No icons, long press or nested pages. See [Settings and interface](./settings-and-ui.md).

Decorators: `@dataclass`.

Fields:

```python
key: str
text: str
default: str = ''
subtext: str = None
icon: str = None
on_change: Callable[[str], None] = field(default=None, compare=False, repr=False)
type: str = field(default='input', init=False)
on_long_click: Callable[[View], None] = field(default=None, compare=False, repr=False)
link_alias: str = None
```

### `ui.settings.Text`

```python
class Text
```

**Notes.** No icons, long press or nested pages. See [Settings and interface](./settings-and-ui.md).

Decorators: `@dataclass`.

Fields:

```python
text: str
subtext: str = None
icon: str = None
accent: bool = False
red: bool = False
on_click: Callable[[View], None] = field(default=None, compare=False, repr=False)
create_sub_fragment: Callable[[], List[Any]] = field(default=None, compare=False, repr=False)
type: str = field(default='text', init=False)
on_long_click: Callable[[View], None] = field(default=None, compare=False, repr=False)
link_alias: str = None
```

### `ui.settings.Header`

```python
class Header
```

**Notes.** No icons, long press or nested pages. See [Settings and interface](./settings-and-ui.md).

Decorators: `@dataclass`.

Fields:

```python
text: str
type: str = field(default='header', init=False)
```

### `ui.settings.Divider`

```python
class Divider
```

**Notes.** No icons, long press or nested pages. See [Settings and interface](./settings-and-ui.md).

Decorators: `@dataclass`.

Fields:

```python
text: str = None
type: str = field(default='divider', init=False)
```

### `ui.settings.EditText`

```python
class EditText
```

**Notes.** No icons, long press or nested pages. See [Settings and interface](./settings-and-ui.md).

Decorators: `@dataclass`.

Fields:

```python
key: str
hint: str
default: str = ''
multiline: bool = False
max_length: int = 256
mask: str = None
on_change: Callable[[str], None] = field(default=None, compare=False, repr=False)
type: str = field(default='edit_text', init=False)
```

## update_utils

### `update_utils.register`

```python
register(plugin)
```

### `update_utils.unregister`

```python
unregister(plugin)
```
