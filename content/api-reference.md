# Полный справочник Desktop SDK


**Наличие имени не означает работу Android-функции.** Статус указан у каждого определения. Общая модель и примеры — на [главной странице](./). Значения констант/enum определены в связанных исходниках.

## android_utils

### `android_utils.log`

```python
log(msg)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `android_utils.run_on_ui_thread`

```python
run_on_ui_thread(fn, delay=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `android_utils.copy_to_clipboard`

```python
copy_to_clipboard(text)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `android_utils.OnClickListener`

```python
class OnClickListener
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.OnClickListener.__init__`

```python
__init__(self, fn)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.OnClickListener.onClick`

```python
onClick(self, view)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.OnLongClickListener`

```python
class OnLongClickListener
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.OnLongClickListener.__init__`

```python
__init__(self, fn)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.OnLongClickListener.onLongClick`

```python
onLongClick(self, view)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.R`

```python
class R
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.R.__init__`

```python
__init__(self, fn)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `android_utils.R.run`

```python
run(self)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

## base_plugin

### `base_plugin.PluginError`

```python
class PluginError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.PluginError.__init__`

```python
__init__(self, message, plugin_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.IntentHookType`

```python
class IntentHookType
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
BEFORE = 0
AFTER = 1
```

### `base_plugin.HookParams`

```python
class HookParams
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.HookStrategy`

```python
class HookStrategy
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API.

Поля:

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

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API.

### `base_plugin.AppEvent`

```python
class AppEvent
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**С отличиями.** Рабочие нативные меню; callable condition вместо Android MVEL, без Android drawable и long-click.

Поля:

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

**С отличиями.** Рабочие нативные меню; callable condition вместо Android MVEL, без Android drawable и long-click.

Поля:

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

**С отличиями.** Рабочие нативные меню; callable condition вместо Android MVEL, без Android drawable и long-click.

### `base_plugin.PluginMetadata`

```python
class PluginMetadata
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.SwitchSetting`

```python
class SwitchSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type_name = 'switch'
```

### `base_plugin.SwitchSetting.__init__`

```python
__init__(self, key, title, description='', default=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.InputSetting`

```python
class InputSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type_name = 'input'
```

### `base_plugin.InputSetting.__init__`

```python
__init__(self, key, title, description='', default='', placeholder='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.SelectorSetting`

```python
class SelectorSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type_name = 'selector'
```

### `base_plugin.SelectorSetting.__init__`

```python
__init__(self, key, title, options, description='', default=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.TextSetting`

```python
class TextSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type_name = 'text'
```

### `base_plugin.TextSetting.__init__`

```python
__init__(self, title, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.HeaderSetting`

```python
class HeaderSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type_name = 'header'
```

### `base_plugin.HeaderSetting.__init__`

```python
__init__(self, title)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.DividerSetting`

```python
class DividerSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type_name = 'divider'
```

### `base_plugin.DividerSetting.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.MethodHook`

```python
class MethodHook
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook.

### `base_plugin.MethodHook.__init__`

```python
__init__(self, before=None, after=None)
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook.

### `base_plugin.MethodHook.before_hooked_method`

```python
before_hooked_method(self, param)
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook.

### `base_plugin.MethodHook.after_hooked_method`

```python
after_hooked_method(self, param)
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook.

### `base_plugin.MethodReplacement`

```python
class MethodReplacement
```

**С отличиями.** Работает в Desktop hook_method: replacement(call) или Android-подкласс replace_hooked_method(MethodHookParam); это не Java XC_MethodReplacement.

### `base_plugin.MethodReplacement.__init__`

```python
__init__(self, replacement=None)
```

**С отличиями.** Работает в Desktop hook_method: replacement(call) или Android-подкласс replace_hooked_method(MethodHookParam); это не Java XC_MethodReplacement.

### `base_plugin.MethodReplacement.replace_hooked_method`

```python
replace_hooked_method(self, param)
```

**С отличиями.** Работает в Desktop hook_method: replacement(call) или Android-подкласс replace_hooked_method(MethodHookParam); это не Java XC_MethodReplacement.

### `base_plugin.BasePlugin`

```python
class BasePlugin
```

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API.

### `base_plugin.BasePlugin.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.on_plugin_load`

```python
on_plugin_load(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.on_plugin_unload`

```python
on_plugin_unload(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.register_cleanup`

```python
register_cleanup(self, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.create_settings`

```python
create_settings(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.get_setting`

```python
get_setting(self, key, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.set_setting`

```python
set_setting(self, key, value, reload_settings=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.open_settings`

```python
open_settings(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.export_settings`

```python
export_settings(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.import_settings`

```python
import_settings(self, settings, reload_settings=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.pre_request_hook`

```python
pre_request_hook(self, name, account, request)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md.

### `base_plugin.BasePlugin.post_request_hook`

```python
post_request_hook(self, name, account, response, error)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md.

### `base_plugin.BasePlugin.on_update_hook`

```python
on_update_hook(self, name, account, update)
```

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API.

### `base_plugin.BasePlugin.on_updates_hook`

```python
on_updates_hook(self, account, updates)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md.

### `base_plugin.BasePlugin.on_send_message_hook`

```python
on_send_message_hook(self, account, params)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.add_on_send_message_hook`

```python
add_on_send_message_hook(self, priority=0)
```

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API.

### `base_plugin.BasePlugin.add_hook`

```python
add_hook(self, name, match_substring=False, priority=0)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md.

### `base_plugin.BasePlugin.remove_hook`

```python
remove_hook(self, name)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md.

### `base_plugin.BasePlugin.hook_method`

```python
hook_method(self, method_or_constructor, xposed_hook=None, priority=None, *, before=None, after=None, before_filters=None, after_filters=None)
```

**С отличиями.** Desktop Target/name, в т.ч. native:* (extera.native.find_method), + before/after, MethodHook или MethodReplacement; Java reflection, XC_MethodHook и Java filters не поддержаны. См. hook-engine.md.

### `base_plugin.BasePlugin.unhook_method`

```python
unhook_method(self, unhook)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.on_app_event`

```python
on_app_event(self, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.add_menu_item`

```python
add_menu_item(self, menu_item_data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.remove_menu_item`

```python
remove_menu_item(self, item_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.add_file_hook`

```python
add_file_hook(self, file_info)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.remove_file_hook`

```python
remove_file_hook(self, ext, secret)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.add_intent_hook`

```python
add_intent_hook(self, info, type)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.remove_intent_hook`

```python
remove_intent_hook(self, handler_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.client`

```python
client(self, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.log`

```python
log(self, msg)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `base_plugin.BasePlugin.logger`

```python
logger(self)
logger(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`, `@logger.setter`.

## client_utils

### `client_utils.STAGE_QUEUE`

```python
STAGE_QUEUE = 'stageQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.GLOBAL_QUEUE`

```python
GLOBAL_QUEUE = 'globalQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.CACHE_CLEAR_QUEUE`

```python
CACHE_CLEAR_QUEUE = 'cacheClearQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.SEARCH_QUEUE`

```python
SEARCH_QUEUE = 'searchQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.PHONE_BOOK_QUEUE`

```python
PHONE_BOOK_QUEUE = 'phoneBookQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.THEME_QUEUE`

```python
THEME_QUEUE = 'themeQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.EXTERNAL_NETWORK_QUEUE`

```python
EXTERNAL_NETWORK_QUEUE = 'externalNetworkQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.PLUGINS_QUEUE`

```python
PLUGINS_QUEUE = 'pluginsQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.get_queue_by_name`

```python
get_queue_by_name(queue_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.run_on_queue`

```python
run_on_queue(fn, queue_name=PLUGINS_QUEUE, delay=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.RequestCallback`

```python
class RequestCallback
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `client_utils.RequestCallback.__init__`

```python
__init__(self, fn, account=None)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `client_utils.RequestCallback.run`

```python
run(self, response, error)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy.

### `client_utils.NotificationCenterDelegate`

```python
class NotificationCenterDelegate
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.NotificationCenterDelegate.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.NotificationCenterDelegate.didReceivedNotification`

```python
didReceivedNotification(self, id, account, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.get_selected_account`

```python
get_selected_account()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.get_hook_account`

```python
get_hook_account()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.account_scope`

```python
account_scope(account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@contextlib.contextmanager`.

### `client_utils.send_request`

```python
send_request(request, fn, *, account=None)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.send_text`

```python
send_text(peer, text, *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.send_photo`

```python
send_photo(peer, file_path, caption='', high_quality=False, *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.send_document`

```python
send_document(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.send_video`

```python
send_video(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.send_audio`

```python
send_audio(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.send_message`

```python
send_message(params, parse_mode=None, *, account=None)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.edit_message`

```python
edit_message(message_obj, text=None, file_path=None, with_spoiler=False, *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Desktop message dict, loaded message, native text/media edit; media callback = queued. См. native-services.md.

### `client_utils.get_messages_controller`

```python
get_messages_controller(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.get_contacts_controller`

```python
get_contacts_controller(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.get_connections_manager`

```python
get_connections_manager(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.get_notification_center`

```python
get_notification_center(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.get_user_config`

```python
get_user_config(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.AccountClient`

```python
class AccountClient
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
account
```

### `client_utils.AccountClient.__init__`

```python
__init__(self, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.AccountClient.send_request`

```python
send_request(self, request, fn)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.AccountClient.send_text`

```python
send_text(self, peer, text, *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.AccountClient.send_photo`

```python
send_photo(self, peer, file_path, caption='', high_quality=False, *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.AccountClient.send_document`

```python
send_document(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.AccountClient.send_video`

```python
send_video(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.AccountClient.send_audio`

```python
send_audio(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.AccountClient.send_message`

```python
send_message(self, params, parse_mode=None)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md.

### `client_utils.AccountClient.edit_message`

```python
edit_message(self, message_obj, text=None, file_path=None, with_spoiler=False, *, parse_mode=None, **kwargs)
```

**С отличиями.** Desktop message dict, loaded message, native text/media edit; media callback = queued. См. native-services.md.

### `client_utils.AccountClient.get_account_instance`

```python
get_account_instance(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.AccountClient.get_messages_storage`

```python
get_messages_storage(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.AccountClient.get_messages_controller`

```python
get_messages_controller(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.AccountClient.get_contacts_controller`

```python
get_contacts_controller(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.AccountClient.get_connections_manager`

```python
get_connections_manager(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.AccountClient.get_notification_center`

```python
get_notification_center(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.AccountClient.get_user_config`

```python
get_user_config(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.get_client`

```python
get_client(account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `client_utils.get_account_instance`

```python
get_account_instance(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

### `client_utils.get_messages_storage`

```python
get_messages_storage(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md.

## desktop_api

### `desktop_api.UnsupportedAPIError`

```python
class UnsupportedAPIError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_api.require_bridge`

```python
require_bridge()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_api.unsupported`

```python
unsupported(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_api.get_capabilities`

```python
get_capabilities()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## desktop_client

### `desktop_client.query`

```python
query(operation, parameters, fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.get_accounts`

```python
get_accounts(fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.get_account`

```python
get_account(fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.get_peer`

```python
get_peer(peer_id, fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.get_message`

```python
get_message(peer_id, message_id, fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.open_chat`

```python
open_chat(peer_id, fn=lambda *_: None, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.edit_message`

```python
edit_message(message, text=None, file_path=None, with_spoiler=False, *, account=None, parse_mode=None, callback=lambda *_: None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient`

```python
class DesktopClient
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
sendRequest = send_request
cancelRequest = cancel_request
```

### `desktop_client.DesktopClient.__init__`

```python
__init__(self, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.get_account`

```python
get_account(self, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.get_peer`

```python
get_peer(self, peer_id, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.get_message`

```python
get_message(self, peer_id, message_id, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.open_chat`

```python
open_chat(self, peer_id, fn=lambda *_: None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.send_request`

```python
send_request(self, request, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.cancel_request`

```python
cancel_request(self, token, notify_server=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.edit_message`

```python
edit_message(self, message, text=None, file_path=None, with_spoiler=False, **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.get_me`

```python
get_me(self, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.get_contacts`

```python
get_contacts(self, fn, hash=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.resolve_username`

```python
resolve_username(self, username, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.get_history`

```python
get_history(self, peer_id, fn, *, limit=50, offset_id=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getCurrentTime`

```python
getCurrentTime(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getCurrentTimeMillis`

```python
getCurrentTimeMillis(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getMessagesController`

```python
getMessagesController(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getContactsController`

```python
getContactsController(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getConnectionsManager`

```python
getConnectionsManager(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getUserConfig`

```python
getUserConfig(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getMessagesStorage`

```python
getMessagesStorage(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `desktop_client.DesktopClient.getNotificationCenter`

```python
getNotificationCenter(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.client

### `extera.client.Peer`

```python
class Peer
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

```python
kind: str
id: int
```

### `extera.client.Peer.native_id`

```python
native_id(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.client.Peer.telegram_id`

```python
telegram_id(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.client.Peer.from_native`

```python
from_native(cls, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@classmethod`.

### `extera.client.Peer.from_telegram`

```python
from_telegram(cls, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@classmethod`.

### `extera.client.Message`

```python
class Message
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@classmethod`.

### `extera.client.Update`

```python
class Update
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.client.Subscription`

```python
class Subscription
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
cancel = close
```

### `extera.client.Subscription.__init__`

```python
__init__(self, account, callback, kinds, peer)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Subscription.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.client.Subscription.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client`

```python
class Client
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.__init__`

```python
__init__(self, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.observe`

```python
observe(self, callback, *, kinds=(), peer=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.request`

```python
request(self, request, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.account_info`

```python
account_info(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.me`

```python
me(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.contacts`

```python
contacts(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.resolve`

```python
resolve(self, username, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.peer`

```python
peer(self, peer, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.message`

```python
message(self, peer, message_id, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.open_chat`

```python
open_chat(self, peer, callback=lambda *_: None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.history`

```python
history(self, peer, callback, *, limit=50, offset_id=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.send_text`

```python
send_text(self, peer, text, **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.Client.send_file`

```python
send_file(self, peer, path, caption='', **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.client.accounts`

```python
accounts(callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.commands

### `extera.commands.register`

```python
register(name, callback, *, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.commands.execute`

```python
execute(name, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.commands.list_commands`

```python
list_commands()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.compat

### `extera.compat.OK`

```python
OK = 'ok'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.MISSING`

```python
MISSING = 'missing'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.SIGNATURE_CHANGED`

```python
SIGNATURE_CHANGED = 'signature_changed'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.RENUMBERED`

```python
RENUMBERED = 'renumbered'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.UNSUPPORTED`

```python
UNSUPPORTED = 'unsupported'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.UNKNOWN`

```python
UNKNOWN = 'unknown'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.IncompatibleClientError`

```python
class IncompatibleClientError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.IncompatibleClientError.__init__`

```python
__init__(self, report)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.Requirement`

```python
class Requirement
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.compat.method`

```python
method(name, signature=None, *, symbol=None, optional=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.field`

```python
field(cls, name, type=None, *, optional=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.cls`

```python
cls(name, *, optional=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.Item`

```python
class Item
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.compat.Report`

```python
class Report
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

```python
items: tuple
index: str = ''
```

### `extera.compat.Report.ok`

```python
ok(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.compat.Report.failed`

```python
failed(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.compat.Report.resolve`

```python
resolve(self, requirement)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.Report.text`

```python
text(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.check`

```python
check(*requirements)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.require`

```python
require(*requirements)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compat.fingerprint`

```python
fingerprint(*names)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.compose

### `extera.compose.Context`

```python
class Context
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compose.DraftEdit`

```python
class DraftEdit
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
close = cancel
```

### `extera.compose.DraftEdit.__init__`

```python
__init__(self, lease, text, callback, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compose.DraftEdit.cancel`

```python
cancel(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.compose.register`

```python
register(name, title, callback, *, condition=None, priority=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.events

### `extera.events.Delivery`

```python
class Delivery
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

```python
delivered: int
errors: tuple
```

### `extera.events.subscribe`

```python
subscribe(name, callback, *, priority=0, once=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.events.emit`

```python
emit(name, payload=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.events.list_subscriptions`

```python
list_subscriptions()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.extensions

### `extera.extensions.Extension`

```python
class Extension
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.extensions.Extension.call`

```python
call(self, function, **arguments)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.extensions.Extension.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.extensions.load`

```python
load(filename)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.extensions.loaded`

```python
loaded()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.graphics

### `extera.graphics.MAGIC`

```python
MAGIC = b'EXGD'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.FORMAT_VERSION`

```python
FORMAT_VERSION = 1
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.BLEND_MODES`

```python
BLEND_MODES = ('normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color_dodge', 'color_burn', 'hard_light', 'soft_light', 'difference', 'exclusion', 'plus', 'source', 'source_in', 'source_out', 'source_atop', 'destination_over', 'destination_in', 'destination_out', 'destination_atop', 'xor', 'clear')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.CURSORS`

```python
CURSORS = ('default', 'pointer', 'text', 'crosshair', 'move', 'resize_h', 'resize_v', 'forbidden', 'grab', 'grabbing', 'wait', 'resize_fdiag', 'resize_bdiag', 'none')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.rgba`

```python
rgba(r, g, b, a=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.hsla`

```python
hsla(h, s, l, a=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.color`

```python
color(value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.LinearGradient`

```python
class LinearGradient
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.LinearGradient.__init__`

```python
__init__(self, x1, y1, x2, y2, stops, spread='pad')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.RadialGradient`

```python
class RadialGradient
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.RadialGradient.__init__`

```python
__init__(self, cx, cy, r, stops, focal=None, spread='pad')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.ConicGradient`

```python
class ConicGradient
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.ConicGradient.__init__`

```python
__init__(self, cx, cy, stops, angle=0.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Pattern`

```python
class Pattern
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Pattern.__init__`

```python
__init__(self, source, transform=(1, 0, 0, 1, 0, 0))
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Path`

```python
class Path
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList`

```python
class DrawList
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
reset_transform = set_transform
```

### `extera.graphics.DrawList.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.reset`

```python
reset(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.to_bytes`

```python
to_bytes(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.extend`

```python
extend(self, other)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.save`

```python
save(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.restore`

```python
restore(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.translate`

```python
translate(self, x, y)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.scale`

```python
scale(self, sx, sy=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.rotate`

```python
rotate(self, degrees, cx=None, cy=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.transform`

```python
transform(self, a, b, c, d, e, f)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.set_transform`

```python
set_transform(self, a=1, b=0, c=0, d=1, e=0, f=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.opacity`

```python
opacity(self, alpha)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.blend`

```python
blend(self, mode)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.clip_rect`

```python
clip_rect(self, x, y, w, h)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.clip_path`

```python
clip_path(self, path=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.antialias`

```python
antialias(self, on=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.smoothing`

```python
smoothing(self, on=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.fill`

```python
fill(self, style)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.stroke`

```python
stroke(self, style, width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.stroke_style`

```python
stroke_style(self, width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.no_fill`

```python
no_fill(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.no_stroke`

```python
no_stroke(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.font`

```python
font(self, font)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.fill_rule`

```python
fill_rule(self, rule)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.line`

```python
line(self, x1, y1, x2, y2, color=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.rect`

```python
rect(self, x, y, w, h, radius=0, fill=_KEEP, stroke=_KEEP, width=None, ry=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.ellipse`

```python
ellipse(self, cx, cy, rx, ry, fill=_KEEP, stroke=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.circle`

```python
circle(self, cx, cy, r, fill=_KEEP, stroke=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.arc`

```python
arc(self, cx, cy, r, start, sweep, mode='open', fill=_KEEP, stroke=_KEEP, width=None, ry=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.polygon`

```python
polygon(self, points, fill=_KEEP, stroke=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.polyline`

```python
polyline(self, points, color=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.bezier`

```python
bezier(self, x0, y0, c1x, c1y, c2x, c2y, x, y, color=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.quad_bezier`

```python
quad_bezier(self, x0, y0, cx, cy, x, y, color=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.begin_path`

```python
begin_path(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.add_path`

```python
add_path(self, path)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.fill_path`

```python
fill_path(self, path=None, fill=_KEEP, rule=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.stroke_path`

```python
stroke_path(self, path=None, color=_KEEP, width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.text`

```python
text(self, text, x, y, font=None, align='left', baseline='alphabetic', color=_KEEP)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.text_box`

```python
text_box(self, text, x, y, w, h, font=None, align='left', valign='top', wrap='word', color=_KEEP)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.image`

```python
image(self, image, x, y, w=None, h=None, src=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.svg`

```python
svg(self, svg, x, y, w=None, h=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.layer`

```python
layer(self, layer, x, y, w=None, h=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.clear`

```python
clear(self, color_value='transparent')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.hit_rect`

```python
hit_rect(self, target, x, y, w, h, cursor='default')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.hit_path`

```python
hit_path(self, target, path=None, cursor='default')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.DrawList.hit_circle`

```python
hit_circle(self, target, cx, cy, r, cursor='default')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.TextMetrics`

```python
class TextMetrics
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Font.measure`

```python
measure(self, text, max_width=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Font.width`

```python
width(self, text)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Font.elide`

```python
elide(self, text, width, mode='right')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Font.offsets`

```python
offsets(self, text)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Image`

```python
class Image
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Image.load`

```python
load(cls, path)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@classmethod`.

### `extera.graphics.Image.from_bytes`

```python
from_bytes(cls, data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@classmethod`.

### `extera.graphics.Image.from_rgba`

```python
from_rgba(cls, width, height, data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@classmethod`.

### `extera.graphics.Svg`

```python
class Svg
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
width
height
```

### `extera.graphics.Svg.__init__`

```python
__init__(self, data=None, path=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Layer`

```python
class Layer
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Layer.draw`

```python
draw(self, commands, clear=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Layer.read`

```python
read(self, format='png')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Layer.snapshot`

```python
snapshot(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Frame`

```python
class Frame
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Event`

```python
class Event
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type
view
surface
```

### `extera.graphics.Event.__init__`

```python
__init__(self, surface, view, data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Event.get`

```python
get(self, name, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Event.as_dict`

```python
as_dict(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View`

```python
class View
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.show`

```python
show(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.hide`

```python
hide(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.move`

```python
move(self, x, y)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.resize`

```python
resize(self, width, height)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_rect`

```python
set_rect(self, x, y, width, height)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.fill_parent`

```python
fill_parent(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_opacity`

```python
set_opacity(self, opacity)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_input`

```python
set_input(self, mode)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_cursor`

```python
set_cursor(self, cursor)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_focusable`

```python
set_focusable(self, focusable)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_title`

```python
set_title(self, title)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_on_top`

```python
set_on_top(self, on_top)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.set_resizable`

```python
set_resizable(self, resizable)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.raise_`

```python
raise_(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.lower`

```python
lower(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.focus`

```python
focus(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.start_move`

```python
start_move(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.start_resize`

```python
start_resize(self, edges)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.minimize`

```python
minimize(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.toggle_maximized`

```python
toggle_maximized(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.request_frame`

```python
request_frame(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.View.submit`

```python
submit(self, draw_list)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface`

```python
class Surface
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
invalidate = request_frame
```

### `extera.graphics.Surface.__init__`

```python
__init__(self, fps=None, on_render=None, on_event=None, auto_redraw=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.closed`

```python
closed(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.graphics.Surface.views`

```python
views(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.graphics.Surface.fps`

```python
fps(self)
fps(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`, `@fps.setter`.

### `extera.graphics.Surface.on_render`

```python
on_render(self)
on_render(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`, `@on_render.setter`.

### `extera.graphics.Surface.resume`

```python
resume(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.on`

```python
on(self, event_type, handler=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.request_frame`

```python
request_frame(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.submit`

```python
submit(self, draw_list)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.window`

```python
window(self, width, height, title='', x=None, y=None, frameless=False, translucent=False, on_top=False, tool=False, resizable=True, input='all', focusable=True, opacity=1.0, visible=True, activate=True, min_size=None, cursor='default')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.overlay`

```python
overlay(self, target=None, input='none', rect=None, focusable=False, opacity=1.0, cursor='default')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.embed`

```python
embed(self, parent, x, y, width, height, input='all', focusable=False, opacity=1.0, cursor='default')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.Surface.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.window`

```python
window(width, height, title='', fps=None, on_render=None, on_event=None, **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.overlay`

```python
overlay(target=None, fps=None, on_render=None, on_event=None, **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.embed`

```python
embed(parent, x, y, width, height, fps=None, on_render=None, on_event=None, **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.theme`

```python
theme()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.screens`

```python
screens()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.stats`

```python
stats()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.validate`

```python
validate(draw_list)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics.owned`

```python
owned(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.graphics_kit

### `extera.graphics_kit.clamp`

```python
clamp(value, low, high)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.lerp`

```python
lerp(a, b, t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.lerp_color`

```python
lerp_color(a, b, t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.linear`

```python
linear(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_in_quad`

```python
ease_in_quad(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_out_quad`

```python
ease_out_quad(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_in_out_quad`

```python
ease_in_out_quad(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_in_cubic`

```python
ease_in_cubic(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_out_cubic`

```python
ease_out_cubic(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_in_out_cubic`

```python
ease_in_out_cubic(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_out_back`

```python
ease_out_back(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.ease_out_elastic`

```python
ease_out_elastic(t)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.spring`

```python
spring(position, velocity, target, dt, stiffness=170.0, damping=26.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Tween`

```python
class Tween
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Tween.__init__`

```python
__init__(self, value=0.0, duration=0.2, easing=ease_out_cubic)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Tween.done`

```python
done(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.graphics_kit.Tween.target`

```python
target(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Tween.set`

```python
set(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Tween.step`

```python
step(self, dt)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Pointer`

```python
class Pointer
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Pointer.__init__`

```python
__init__(self, drag_threshold=3.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Pointer.feed`

```python
feed(self, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.graphics_kit.Pointer.consumed`

```python
consumed(self, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.hooks

### `extera.hooks.ISOLATE`

```python
ISOLATE = 'isolate'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.PROPAGATE`

```python
PROPAGATE = 'propagate'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookError`

```python
class HookError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.UnknownTargetError`

```python
class UnknownTargetError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.RepeatedOriginalError`

```python
class RepeatedOriginalError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.ExpiredChainError`

```python
class ExpiredChainError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.TargetInfo`

```python
class TargetInfo
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Call.__init__`

```python
__init__(self, chain)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Call.return_early`

```python
return_early(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Call.throw_early`

```python
throw_early(self, error)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Call.set_result`

```python
set_result(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Call.set_throwable`

```python
set_throwable(self, error)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Chain`

```python
class Chain
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Chain.__init__`

```python
__init__(self, frame, entries, index, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Chain.proceed`

```python
proceed(self, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Chain.proceed_with`

```python
proceed_with(self, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Chain.original`

```python
original(self, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Chain.original_with`

```python
original_with(self, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Chain.throw_to_caller`

```python
throw_to_caller(self, error)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Target`

```python
class Target
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
cancel = close
```

### `extera.hooks.Target.__init__`

```python
__init__(self, name, generation, repeatable, description, registration=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Target.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.hooks.Target.call`

```python
call(self, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.Target.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.define`

```python
define(name, original, *, repeatable=False, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.target`

```python
target(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.targets`

```python
targets()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.diagnostics`

```python
diagnostics()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookHandle`

```python
class HookHandle
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
close = unhook
cancel = unhook
```

### `extera.hooks.HookHandle.__init__`

```python
__init__(self, target, registration, priority)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookHandle.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.hooks.HookHandle.unhook`

```python
unhook(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder`

```python
class HookBuilder
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.__init__`

```python
__init__(self, target)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.priority`

```python
priority(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.error_policy`

```python
error_policy(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.intercept`

```python
intercept(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.before`

```python
before(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.after`

```python
after(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.method`

```python
method(self, *, before=None, after=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.HookBuilder.replace`

```python
replace(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.hook`

```python
hook(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.hooks.invoke_original`

```python
invoke_original(*args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.inspector

### `extera.inspector.SCOPE`

```python
SCOPE = '__plugin_inspector__'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.inspector.summary`

```python
summary(info)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.inspector.report`

```python
report(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.inspector.open`

```python
open()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.inspector.details`

```python
details(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.memory

### `extera.memory.read`

```python
read(address, size)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.write`

```python
write(address, data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.read_value`

```python
read_value(address, kind)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.write_value`

```python
write_value(address, kind, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.read_cstring`

```python
read_cstring(address, limit=4096, encoding='utf-8')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.read_utf16`

```python
read_utf16(address, limit=4096)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.query`

```python
query(address)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.modules`

```python
modules()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.main_module`

```python
main_module()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.module`

```python
module(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.find`

```python
find(pattern, *, module=None, base=None, size=None, limit=64)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.symbol`

```python
symbol(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.address_of`

```python
address_of(handle)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.memory.object`

```python
object(address, type_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.menus

### `extera.menus.ANCHORS`

```python
ANCHORS = ('reply', 'edit', 'pin', 'copy_text', 'copy_link', 'forward', 'delete', 'select', 'report')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.menus.insert`

```python
insert(menu, text, callback, *, icon='', before=None, after=None, index=None, at=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.native

### `extera.native.PREFIX`

```python
PREFIX = 'native:'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.NativeFault`

```python
class NativeFault
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.faults`

```python
faults()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.NativeMethod`

```python
class NativeMethod
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type
```

### `extera.native.Opaque.__init__`

```python
__init__(self, type_name, token)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.alive`

```python
alive(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.native.Opaque.kept`

```python
kept(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.native.Opaque.owned`

```python
owned(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.native.Opaque.keep`

```python
keep(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.delete`

```python
delete(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.release`

```python
release(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.fields`

```python
fields(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.get`

```python
get(self, field)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.set`

```python
set(self, field, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.cast`

```python
cast(self, class_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Opaque.call`

```python
call(self, method, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.scope`

```python
class scope
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.scope.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.stats`

```python
stats()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Ref`

```python
class Ref
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type
```

### `extera.native.Ref.__init__`

```python
__init__(self, value=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.Ref.value`

```python
value(self)
value(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`, `@value.setter`.

### `extera.native.Ref.bound`

```python
bound(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.native.constructors`

```python
constructors(cls)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.new`

```python
new(cls, *args, signature=None, auto_delete=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.delete`

```python
delete(obj)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.release`

```python
release(obj)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.NativeFunction`

```python
class NativeFunction
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
signature
```

### `extera.native.NativeFunction.__init__`

```python
__init__(self, capsule, signature)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.layout`

```python
layout(class_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.methods`

```python
methods(pattern='*', *, include_index=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.index_status`

```python
index_status()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.call`

```python
call(method, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.native.find_method`

```python
find_method(name, signature=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.pages

### `extera.pages.Page`

```python
class Page
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.pages.Page.__init__`

```python
__init__(self, title, components=())
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.pages.Page.container`

```python
container(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.pages.open`

```python
open(title, components=())
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.pages.MessagePage`

```python
class MessagePage
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.pages.MessagePage.__init__`

```python
__init__(self, peer, messages, *, title='', empty='', searchable=False, avatars=None, names=None, header=(), footer=(), on_action=None, userpic=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.pages.MessagePage.container`

```python
container(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.pages.MessagePage.header_container`

```python
header_container(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.pages.MessagePage.footer_container`

```python
footer_container(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.pages.messages`

```python
messages(peer, messages, *, title='', empty='', searchable=False, avatars=None, names=None, header=(), footer=(), on_action=None, userpic=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.panels

### `extera.panels.Component`

```python
class Component
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Heading`

```python
Heading(id, text)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Button`

```python
Button(id, text, on_click, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Toggle`

```python
Toggle(id, text, value=False, on_change=None, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Input`

```python
Input(id, label, value='', on_change=None, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Divider`

```python
Divider(id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Field`

```python
Field(id, label, value='', on_click=None, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Detail`

```python
Detail(id, text, subtitle='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Action`

```python
Action(id, text, on_click, *, danger=False, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Panel`

```python
class Panel
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Panel.__init__`

```python
__init__(self, title, components)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Panel.closed`

```python
closed(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.panels.Panel.open`

```python
open(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Panel.patch`

```python
patch(self, changes)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Panel.bind`

```python
bind(self, store, render)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Panel.own`

```python
own(self, resource)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.panels.Panel.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.profiles

### `extera.profiles.Context`

```python
class Context
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

```python
label: str
value: str = ''
on_click: object = None
```

### `extera.profiles.Section`

```python
class Section
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

```python
title: str
rows: tuple
```

### `extera.profiles.refresh`

```python
refresh()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.profiles.ProfileRegistration`

```python
class ProfileRegistration
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
cancel = close
```

### `extera.profiles.ProfileRegistration.__init__`

```python
__init__(self, registration)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.profiles.ProfileRegistration.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.profiles.ProfileRegistration.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.profiles.register`

```python
register(name, provider, *, priority=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.qt

### `extera.qt.Attachment`

```python
class Attachment
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
disconnect = close
```

### `extera.qt.Attachment.__init__`

```python
__init__(self, attachment_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Attachment.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter`

```python
class Painter
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.__init__`

```python
__init__(self, width, height)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.rect`

```python
rect(self, x, y, w, h, *, fill=None, stroke=None, stroke_width=1.0, radius=0.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.rounded_rect`

```python
rounded_rect(self, x, y, w, h, *, radius=6.0, fill=None, stroke=None, stroke_width=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.ellipse`

```python
ellipse(self, x, y, w, h, *, fill=None, stroke=None, stroke_width=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.line`

```python
line(self, x1, y1, x2, y2, *, color='#000000', width=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.text`

```python
text(self, x, y, w, h, text, *, color='#000000', size=13, bold=False, align='left')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.image`

```python
image(self, x, y, w, h, data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Painter.opacity`

```python
opacity(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object`

```python
class Object
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.__init__`

```python
__init__(self, object_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.alive`

```python
alive(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.qt.Object.info`

```python
info(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.class_name`

```python
class_name(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.qt.Object.object_name`

```python
object_name(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.qt.Object.inherits`

```python
inherits(self, class_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.native_classes`

```python
native_classes(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.qt.Object.native_class`

```python
native_class(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.qt.Object.to_native`

```python
to_native(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.parent`

```python
parent(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.children`

```python
children(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.find_children`

```python
find_children(self, class_name='', object_name='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.properties`

```python
properties(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.get`

```python
get(self, name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.set`

```python
set(self, name, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.methods`

```python
methods(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.invoke`

```python
invoke(self, method, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.connect`

```python
connect(self, signal, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.filter`

```python
filter(self, events, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.overlay`

```python
overlay(self, paint, *, interactive=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.update`

```python
update(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.set_layout`

```python
set_layout(self, layout)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.add`

```python
add(self, item, stretch=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.Object.delete`

```python
delete(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.on_widget`

```python
on_widget(class_name, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.find`

```python
find(class_name='', object_name='', *, scope='all')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.top_level`

```python
top_level()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.active_window`

```python
active_window()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.focus_widget`

```python
focus_widget()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.create`

```python
create(class_name, parent=None, **properties)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.layout`

```python
layout(kind='vbox')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.text_width`

```python
text_width(text, size=13, bold=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.qt.from_native`

```python
from_native(handle)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.services

### `extera.services.provide`

```python
provide(name, callback, *, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.services.call`

```python
call(name, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.services.available`

```python
available(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.services.list_services`

```python
list_services()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.state

### `extera.state.Snapshot`

```python
class Snapshot
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

```python
version: int
value: object
```

### `extera.state.Subscription`

```python
class Subscription
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
cancel = close
```

### `extera.state.Subscription.__init__`

```python
__init__(self, store, token, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.state.Subscription.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.state.Store`

```python
class Store
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.state.Store.__init__`

```python
__init__(self, initial)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.state.Store.get`

```python
get(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.state.Store.set`

```python
set(self, value, *, expected_version=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.state.Store.subscribe`

```python
subscribe(self, callback, *, immediate=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.storage

### `extera.storage.StorageError`

```python
class StorageError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.storage.ConflictError`

```python
class ConflictError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.storage.Snapshot`

```python
class Snapshot
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

```python
revision: int
value: object
```

### `extera.storage.Document`

```python
class Document
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.storage.Document.__init__`

```python
__init__(self, name, *, account_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.storage.Document.read`

```python
read(self, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.storage.Document.write`

```python
write(self, value, *, expected_revision=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.storage.Document.update`

```python
update(self, transform, *, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.stubs

### `extera.stubs.identifier`

```python
identifier(cls)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.stubs.parse_signature`

```python
parse_signature(signature)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.stubs.python_type`

```python
python_type(cpp, known=())
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.stubs.class_stub`

```python
class_stub(cls, known=())
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.stubs.generate`

```python
generate(classes)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.stubs.default_directory`

```python
default_directory()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.stubs.write`

```python
write(classes, path=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.text

### `extera.text.KIND`

```python
KIND = 'text.decorations'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.text.MAX_PER_TEXT`

```python
MAX_PER_TEXT = 256
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.text.SHAPES`

```python
SHAPES = ('rounded', 'circle', 'square')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.text.parse_color`

```python
parse_color(value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.text.Swatch`

```python
class Swatch
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@dataclass(frozen=True)`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.text.refresh`

```python
refresh()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.ui

### `extera.ui.run`

```python
run(callback, delay_ms=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.ui.command_palette`

```python
command_palette(*, title='Plugin commands', prefix='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.ui.open_plugin_settings`

```python
open_plugin_settings(plugin_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.ui.alert`

```python
alert(title, message)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera.widgets

### `extera.widgets.CONTAINERS`

```python
CONTAINERS = ('main_menu', 'settings/main', 'settings/exteragram', 'profile')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.ANCHORS`

```python
ANCHORS = ('main_menu/my_profile', 'main_menu/new_group', 'main_menu/new_channel', 'main_menu/contacts', 'main_menu/calls', 'main_menu/saved_messages', 'main_menu/wallet', 'main_menu/settings', 'main_menu/night_mode', 'settings/exteragram/general', 'settings/exteragram/appearance', 'settings/exteragram/chats', 'settings/exteragram/plugins', 'settings/exteragram/check_updates', 'profile/plugin_sections')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Toggle`

```python
class Toggle
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'toggle'
```

### `extera.widgets.Toggle.__init__`

```python
__init__(self, id, text, *, value=False, icon=None, on_change=None, style='default', visible=True, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Button`

```python
class Button
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'button'
```

### `extera.widgets.Button.__init__`

```python
__init__(self, id, text, *, on_click=None, icon=None, label=None, style='default', visible=True, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.IconButton`

```python
class IconButton
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'icon_button'
```

### `extera.widgets.IconButton.__init__`

```python
__init__(self, id, icon, *, text='', on_click=None, align='left', visible=True, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Label`

```python
class Label
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'label'
```

### `extera.widgets.Label.__init__`

```python
__init__(self, id, text, *, visible=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Header`

```python
class Header
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'header'
```

### `extera.widgets.Header.__init__`

```python
__init__(self, id, text, *, visible=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Divider`

```python
class Divider
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'divider'
```

### `extera.widgets.Divider.__init__`

```python
__init__(self, id, *, visible=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Slider`

```python
class Slider
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'slider'
```

### `extera.widgets.Slider.__init__`

```python
__init__(self, id, text, *, min=0, max=100, step=1, value=None, format='{}', on_change=None, visible=True, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Selector`

```python
class Selector
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'selector'
```

### `extera.widgets.Selector.__init__`

```python
__init__(self, id, text, options, *, value=0, icon=None, title=None, on_change=None, visible=True, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Canvas`

```python
class Canvas
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
type = 'canvas'
```

### `extera.widgets.Canvas.__init__`

```python
__init__(self, id, surface, height, *, visible=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Injection`

```python
class Injection
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

```python
remove = close
```

### `extera.widgets.Injection.__init__`

```python
__init__(self, injection_id, owner, components)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Injection.closed`

```python
closed(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera.widgets.Injection.component`

```python
component(self, component_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Injection.value`

```python
value(self, component_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Injection.update`

```python
update(self, component_id, **fields)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.Injection.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.inject`

```python
inject(container, components, *, after=None, before=None, index=None, at=None, flavor='settings')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.containers`

```python
containers()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.icons`

```python
icons()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.injections`

```python
injections()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera.widgets.owned`

```python
owned(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera_utils.get_caller

### `extera_utils.get_caller.ELYX_PLUGIN_NAMESPACE`

```python
ELYX_PLUGIN_NAMESPACE = 'ElyxPlugins'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.get_caller.get_plugin_id`

```python
get_plugin_id(fn=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera_utils.lifecycle

### `extera_utils.lifecycle.PluginScope`

```python
class PluginScope
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.PluginScope.__init__`

```python
__init__(self, plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.PluginScope.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.PluginScope.register_cleanup`

```python
register_cleanup(self, cleanup)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.ManagedCallback`

```python
class ManagedCallback
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.ManagedCallback.__init__`

```python
__init__(self, fn, scope=None, once=False, allow_stopped=False, cleanup_task=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.ManagedCallback.cancelled`

```python
cancelled(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `extera_utils.lifecycle.ManagedCallback.set_cancel`

```python
set_cancel(self, cancel)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.ManagedCallback.cancel`

```python
cancel(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.begin`

```python
begin(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.stop`

```python
stop(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.stop_all`

```python
stop_all()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.capture_scope`

```python
capture_scope(fn=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.bind`

```python
bind(fn, *, once=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.plugin_context`

```python
plugin_context(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@contextlib.contextmanager`.

### `extera_utils.lifecycle.cleanup_context`

```python
cleanup_context(scope)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@contextlib.contextmanager`.

### `extera_utils.lifecycle.bind_task`

```python
bind_task(fn, *, once=False, scope=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.lifecycle.bind_request`

```python
bind_request(fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera_utils.metadata_parser

### `extera_utils.metadata_parser.MAX_SOURCE_BYTES`

```python
MAX_SOURCE_BYTES = 64 * 1024 * 1024
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.metadata_parser.MAX_STATEMENT_CHARS`

```python
MAX_STATEMENT_CHARS = 64 * 1024
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.metadata_parser.ALLOWED_KEYS`

```python
ALLOWED_KEYS = {'__id__', '__name__', '__description__', '__author__', '__version__', '__icon__', '__min_version__', '__requirements__', '__app_version__', '__sdk_version__', '__category__'}
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.metadata_parser.get_metadata`

```python
get_metadata(file_path)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera_utils.profiling

### `extera_utils.profiling.SLOW_MS`

```python
SLOW_MS = 50.0
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.profiling.measure`

```python
measure(plugin_id, label)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.profiling.label_of`

```python
label_of(fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.profiling.record_error`

```python
record_error(plugin_id, label, error, trace=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.profiling.plugins`

```python
plugins()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.profiling.snapshot`

```python
snapshot(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.profiling.reset`

```python
reset(plugin_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `extera_utils.profiling.report`

```python
report(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## extera_utils.text_formatting

### `extera_utils.text_formatting.BOLD_DELIM`

```python
BOLD_DELIM = '*'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.ITALIC_DELIM`

```python
ITALIC_DELIM = '_'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.UNDERLINE_DELIM`

```python
UNDERLINE_DELIM = '__'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.STRIKE_DELIM`

```python
STRIKE_DELIM = '~'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.SPOILER_DELIM`

```python
SPOILER_DELIM = '||'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.CODE_DELIM`

```python
CODE_DELIM = '`'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.PRE_DELIM`

```python
PRE_DELIM = '```'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.BLOCKQUOTE_DELIM`

```python
BLOCKQUOTE_DELIM = '>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.BLOCKQUOTE_EXPANDABLE_DELIM`

```python
BLOCKQUOTE_EXPANDABLE_DELIM = '**>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.BLOCKQUOTE_EXPANDABLE_END_DELIM`

```python
BLOCKQUOTE_EXPANDABLE_END_DELIM = '||'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.MARKDOWN_RE`

```python
MARKDOWN_RE = re.compile('({d})|(!?)\\[(.+?)]\\((.+?)\\)'.format(d='|'.join([''.join(i) for i in [[f'\\{j}' for j in i] for i in [PRE_DELIM, CODE_DELIM, STRIKE_DELIM, UNDERLINE_DELIM, ITALIC_DELIM, BOLD_DELIM, SPOILER_DELIM]]])))
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.OPENING_TAG`

```python
OPENING_TAG = '<{}>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.CLOSING_TAG`

```python
CLOSING_TAG = '</{}>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.URL_MARKUP`

```python
URL_MARKUP = '<a href="{}">{}</a>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.EMOJI_MARKUP`

```python
EMOJI_MARKUP = '<emoji id={}>{}</emoji>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.FIXED_WIDTH_DELIMS`

```python
FIXED_WIDTH_DELIMS = [CODE_DELIM, PRE_DELIM]
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.MARKDOWN_ESCAPABLE_CHARS`

```python
MARKDOWN_ESCAPABLE_CHARS = '\\_*[]()~`|>!'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.ESCAPED_MARKDOWN_RE`

```python
ESCAPED_MARKDOWN_RE = re.compile('\\\\([{}])'.format(re.escape(MARKDOWN_ESCAPABLE_CHARS)))
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.add_surrogates`

```python
add_surrogates(text: str) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.remove_surrogates`

```python
remove_surrogates(text: str) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.TLEntityType`

```python
class TLEntityType
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Поля:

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@classmethod`.

### `extera_utils.text_formatting.RawEntity`

```python
class RawEntity
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@property`.

### `extera_utils.text_formatting.RawEntity.to_tlrpc_object`

```python
to_tlrpc_object(self)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.Parser`

```python
class Parser
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.Parser.__init__`

```python
__init__(self)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.Parser.handle_starttag`

```python
handle_starttag(self, tag, attrs)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.Parser.handle_data`

```python
handle_data(self, data)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.Parser.handle_endtag`

```python
handle_endtag(self, tag)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.HTML`

```python
class HTML
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.HTML.parse`

```python
parse(text: str) -> dict
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.HTML.unparse`

```python
unparse(text: str, entities: list) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.replace_once`

```python
replace_once(source: str, old: str, new: str, start: int)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.Markdown`

```python
class Markdown
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `extera_utils.text_formatting.Markdown.protect_escaped_chars`

```python
protect_escaped_chars(text: str) -> Tuple[str, Dict[str, str]]
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.restore_escaped_chars`

```python
restore_escaped_chars(text: str, escaped_chars: Dict[str, str]) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.escape_and_create_quotes`

```python
escape_and_create_quotes(text: str, strict: bool)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.parse`

```python
parse(cls, text: str, strict: bool=False)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@classmethod`.

### `extera_utils.text_formatting.Markdown.unparse`

```python
unparse(text: str, entities: list)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.parse_text`

```python
parse_text(text: str, parse_mode: Optional[str]='HTML', is_caption: bool=False) -> Dict[str, Any]
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

## file_utils

### `file_utils.get_plugins_dir`

```python
get_plugins_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.get_cache_dir`

```python
get_cache_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.get_files_dir`

```python
get_files_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.get_images_dir`

```python
get_images_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.get_videos_dir`

```python
get_videos_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.get_audios_dir`

```python
get_audios_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.get_documents_dir`

```python
get_documents_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.read_file`

```python
read_file(file_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.read_file_bytes`

```python
read_file_bytes(file_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.write_file`

```python
write_file(file_path, content)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.write_file_bytes`

```python
write_file_bytes(file_path, content)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.delete_file`

```python
delete_file(file_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.ensure_dir_exists`

```python
ensure_dir_exists(dir_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.list_dir`

```python
list_dir(path, recursive=False, include_files=True, include_dirs=False, extensions=None)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.staticproperty`

```python
class staticproperty
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.staticproperty.__init__`

```python
__init__(self, function)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются.

### `file_utils.FilesController`

```python
class FilesController
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

Поля:

```python
SUPPORT_ICONS = False
DIRECT_FILE_ICONS = False
```

### `file_utils.FilesController.Place`

```python
class Place
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

Поля:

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

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

### `file_utils.FilesController.ExtensionAlreadyRegistered.__init__`

```python
__init__(self, ext)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

### `file_utils.FilesController.ExtensionNotRegistered`

```python
class ExtensionNotRegistered
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

### `file_utils.FilesController.ExtensionNotRegistered.__init__`

```python
__init__(self, ext)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

### `file_utils.FilesController.SecretInvalid`

```python
class SecretInvalid
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

### `file_utils.FilesController.SecretInvalid.__init__`

```python
__init__(self, ext, secret=None)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

### `file_utils.FilesController.register`

```python
register(cls, file_info)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

Декораторы: `@classmethod`.

### `file_utils.FilesController.unregister`

```python
unregister(cls, ext, secret)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters.

Декораторы: `@classmethod`.

## intents

### `intents.IntentsManager`

```python
class IntentsManager
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

### `intents.IntentsManager.HandlerInfo`

```python
class HandlerInfo
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

Декораторы: `@dataclass`.

Поля:

```python
handler_id: str
```

### `intents.IntentsManager.HandlerHandle.unhandle`

```python
unhandle(self)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

### `intents.IntentsManager.HandlerNotRegistered`

```python
class HandlerNotRegistered
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

### `intents.IntentsManager.HandlerNotRegistered.__init__`

```python
__init__(self, handler_id)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

### `intents.IntentsManager.parse`

```python
parse(url)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

Декораторы: `@staticmethod`.

### `intents.IntentsManager.new_global_before_handler`

```python
new_global_before_handler(cls, info)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

Декораторы: `@classmethod`.

### `intents.IntentsManager.new_global_after_handler`

```python
new_global_after_handler(cls, info)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

Декораторы: `@classmethod`.

### `intents.IntentsManager.unhandle`

```python
unhandle(cls, handler_id)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны.

Декораторы: `@classmethod`.

## local_pins

### `local_pins.LocalPinsHandle`

```python
class LocalPinsHandle
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `local_pins.LocalPinsHandle.__init__`

```python
__init__(self, plugin, limit=1000)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `local_pins.LocalPinsHandle.set_limit`

```python
set_limit(self, limit)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `local_pins.LocalPinsHandle.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `local_pins.enable`

```python
enable(plugin, limit=1000)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## log_utils

### `log_utils.LogLevel`

```python
class LogLevel
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.LogRecord.__init__`

```python
__init__(self, level, tag, message, location=None, tb=None, created=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.LogRecord.text`

```python
text(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger`

```python
class Logger
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.__init__`

```python
__init__(self, tag, *, show_location=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.tag`

```python
tag(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `log_utils.Logger.level`

```python
level(self)
level(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`, `@level.setter`.

### `log_utils.Logger.effective_level`

```python
effective_level(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@property`.

### `log_utils.Logger.is_enabled_for`

```python
is_enabled_for(self, level)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.child`

```python
child(self, name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.log`

```python
log(self, level, msg, *args, exc_info=None, stacklevel=1)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.verbose`

```python
verbose(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.debug`

```python
debug(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.info`

```python
info(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.warning`

```python
warning(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.error`

```python
error(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.exception`

```python
exception(self, msg, *args, stacklevel=1)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.dump`

```python
dump(self, obj, label=None, *, level=LogLevel.DEBUG, depth=2, max_items=20, stacklevel=1)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.timed`

```python
timed(self, label, level=LogLevel.DEBUG)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

Декораторы: `@contextlib.contextmanager`.

### `log_utils.Logger.add_handler`

```python
add_handler(self, handler)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.Logger.remove_handler`

```python
remove_handler(self, handler)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.get_logger`

```python
get_logger(name=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `log_utils.dump`

```python
dump(obj, depth=2, max_items=20)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## markdown_utils

### `markdown_utils.TLRPC_ENTITIES_MAP`

```python
TLRPC_ENTITIES_MAP = {TLEntityType.CODE: TLRPC.TL_messageEntityCode, TLEntityType.PRE: TLRPC.TL_messageEntityPre, TLEntityType.STRIKETHROUGH: TLRPC.TL_messageEntityStrike, TLEntityType.TEXT_LINK: TLRPC.TL_messageEntityTextUrl, TLEntityType.BOLD: TLRPC.TL_messageEntityBold, TLEntityType.ITALIC: TLRPC.TL_messageEntityItalic, TLEntityType.UNDERLINE: TLRPC.TL_messageEntityUnderline, TLEntityType.SPOILER: TLRPC.TL_messageEntitySpoiler, TLEntityType.CUSTOM_EMOJI: TLRPC.TL_messageEntityCustomEmoji}
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `markdown_utils.TLEntityType`

```python
class TLEntityType
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Поля:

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `markdown_utils.ParsedMessage`

```python
class ParsedMessage
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

Декораторы: `@dataclass`.

Поля:

```python
text: str
entities: Tuple[RawEntity, ...]
```

### `markdown_utils.count_chars_until`

```python
count_chars_until(string: str, stop_chars: str, start_index: int=0) -> int
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `markdown_utils.to_utf16_len`

```python
to_utf16_len(s: str) -> int
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

### `markdown_utils.parse_markdown`

```python
parse_markdown(markdown: str) -> ParsedMessage
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами.

## menu_utils

### `menu_utils.add`

```python
add(plugin, item)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `menu_utils.remove`

```python
remove(plugin, item_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## notification_utils

### `notification_utils.NotificationCenter`

```python
class NotificationCenter
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `notification_utils.NotificationCenter.__init__`

```python
__init__(self, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `notification_utils.NotificationCenter.addObserver`

```python
addObserver(self, observer, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `notification_utils.NotificationCenter.removeObserver`

```python
removeObserver(self, observer, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `notification_utils.NotificationCenter.postNotificationName`

```python
postNotificationName(self, event, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## plugin_settings

### `plugin_settings.init`

```python
init(plugins_dir_path, all_shared_prefs=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `plugin_settings.get_setting`

```python
get_setting(plugin_id, key, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `plugin_settings.set_setting`

```python
set_setting(plugin_id, key, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `plugin_settings.clear_settings`

```python
clear_settings(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `plugin_settings.get_all_settings`

```python
get_all_settings(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `plugin_settings.set_all_settings`

```python
set_all_settings(plugin_id, settings)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## request_utils

### `request_utils.RPCError`

```python
class RPCError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `request_utils.RPCError.__init__`

```python
__init__(self, code, text, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `request_utils.add_hook`

```python
add_hook(plugin, name, match_substring=False, priority=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `request_utils.remove_hook`

```python
remove_hook(plugin, name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `request_utils.remove_all`

```python
remove_all(plugin)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `request_utils.send_request`

```python
send_request(request, fn, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `request_utils.cancel_request`

```python
cancel_request(token)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## tl

### `tl.MAX_SIZE`

```python
MAX_SIZE = 16 * 1024 * 1024
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.MAX_VECTOR`

```python
MAX_VECTOR = 1000000
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.MAX_DEPTH`

```python
MAX_DEPTH = 128
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.TLObject`

```python
class TLObject
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.TLObject.serialize`

```python
serialize(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.object`

```python
object(name, /, **fields)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.dumps`

```python
dumps(value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.loads`

```python
loads(data, result_type='Object')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `tl.request_type`

```python
request_type(request)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

## ui.alert

### `ui.alert.ALERT_TYPE_MESSAGE`

```python
ALERT_TYPE_MESSAGE = 0
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.ALERT_TYPE_SPINNER`

```python
ALERT_TYPE_SPINNER = 1
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.ALERT_TYPE_LINE_PROGRESS`

```python
ALERT_TYPE_LINE_PROGRESS = 2
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.BUTTON_POSITIVE`

```python
BUTTON_POSITIVE = -1
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.BUTTON_NEGATIVE`

```python
BUTTON_NEGATIVE = -2
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.BUTTON_NEUTRAL`

```python
BUTTON_NEUTRAL = -3
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder`

```python
class AlertDialogBuilder
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.__init__`

```python
__init__(self, context=None, progress_style=ALERT_TYPE_MESSAGE, resources_provider=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_title`

```python
set_title(self, title)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_message`

```python
set_message(self, message)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_positive_button`

```python
set_positive_button(self, text, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_negative_button`

```python
set_negative_button(self, text, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_neutral_button`

```python
set_neutral_button(self, text, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_on_dismiss_listener`

```python
set_on_dismiss_listener(self, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_on_cancel_listener`

```python
set_on_cancel_listener(self, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.create`

```python
create(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.get_dialog`

```python
get_dialog(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.show`

```python
show(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.dismiss`

```python
dismiss(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_items`

```python
set_items(self, items, listener=None, icons=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_progress`

```python
set_progress(self, progress)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_cancelable`

```python
set_cancelable(self, cancelable)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

### `ui.alert.AlertDialogBuilder.set_canceled_on_touch_outside`

```python
set_canceled_on_touch_outside(self, cancel)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog.

## ui.bulletin

### `ui.bulletin.DURATION_SHORT`

```python
DURATION_SHORT = 1500
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

### `ui.bulletin.DURATION_LONG`

```python
DURATION_LONG = 2750
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

### `ui.bulletin.DURATION_PROLONG`

```python
DURATION_PROLONG = 5000
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

### `ui.bulletin.BulletinHelper`

```python
class BulletinHelper
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

### `ui.bulletin.BulletinHelper.show_info`

```python
show_info(cls, message, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_error`

```python
show_error(cls, message, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_success`

```python
show_success(cls, message, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_simple`

```python
show_simple(cls, text, icon_res_id=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_two_line`

```python
show_two_line(cls, title, subtitle, icon_res_id=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_copied_to_clipboard`

```python
show_copied_to_clipboard(cls, message=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_link_copied`

```python
show_link_copied(cls, is_private_link_info=False, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_file_saved_to_gallery`

```python
show_file_saved_to_gallery(cls, is_video=False, amount=1, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_file_saved_to_downloads`

```python
show_file_saved_to_downloads(cls, file_type_enum_name='UNKNOWN', amount=1, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_with_button`

```python
show_with_button(cls, text, icon_res_id, button_text, on_click, fragment=None, duration=DURATION_PROLONG)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_undo`

```python
show_undo(cls, text, on_undo, on_action=None, subtitle=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются.

Декораторы: `@classmethod`.

## ui.settings

### `ui.settings.Switch`

```python
class Switch
```

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся.

Декораторы: `@dataclass`.

Поля:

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся.

Декораторы: `@dataclass`.

Поля:

```python
text: str
type: str = field(default='header', init=False)
```

### `ui.settings.Divider`

```python
class Divider
```

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся.

Декораторы: `@dataclass`.

Поля:

```python
text: str = None
type: str = field(default='divider', init=False)
```

### `ui.settings.EditText`

```python
class EditText
```

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся.

Декораторы: `@dataclass`.

Поля:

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.

### `update_utils.unregister`

```python
unregister(plugin)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации.
