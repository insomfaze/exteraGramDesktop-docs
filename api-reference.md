---
title: "Справочник API"
nav_order: 20
---

# Полный справочник Desktop SDK

Генерируется из исходников командой `python tools/generate_api_docs.py`. Список охватывает публичные определения модулей SDK: классы, методы, конструкторы и поля. Служебные `_...` и внутренний загрузчик Android `elyxcore` не являются API плагинов.

**Наличие имени не означает работу Android-функции.** Статус указан у каждого определения. Общая модель и примеры: [README](index.md). Значения констант/enum определены в связанных исходниках.

## android_utils

### `android_utils.log`

```python
log(msg)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/android_utils.py:7`.

### `android_utils.run_on_ui_thread`

```python
run_on_ui_thread(fn, delay=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/android_utils.py:15`.

### `android_utils.copy_to_clipboard`

```python
copy_to_clipboard(text)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/android_utils.py:27`.

### `android_utils.OnClickListener`

```python
class OnClickListener
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:32`.

### `android_utils.OnClickListener.__init__`

```python
__init__(self, fn)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:33`.

### `android_utils.OnClickListener.onClick`

```python
onClick(self, view)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:34`.

### `android_utils.OnLongClickListener`

```python
class OnLongClickListener
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:37`.

### `android_utils.OnLongClickListener.__init__`

```python
__init__(self, fn)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:38`.

### `android_utils.OnLongClickListener.onLongClick`

```python
onLongClick(self, view)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:39`.

### `android_utils.R`

```python
class R
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:41`.

### `android_utils.R.__init__`

```python
__init__(self, fn)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:43`.

### `android_utils.R.run`

```python
run(self)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/android_utils.py:45`.

## base_plugin

### `base_plugin.PluginError`

```python
class PluginError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:15`.

### `base_plugin.PluginError.__init__`

```python
__init__(self, message, plugin_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:16`.

### `base_plugin.IntentHookType`

```python
class IntentHookType
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:21`.

Поля:

```python
BEFORE = 0
AFTER = 1
```

### `base_plugin.HookParams`

```python
class HookParams
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:26`.

### `base_plugin.HookStrategy`

```python
class HookStrategy
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:40`.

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

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API. `sdk/base_plugin.py:47`.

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

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API. `sdk/base_plugin.py:49`.

### `base_plugin.AppEvent`

```python
class AppEvent
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:59`.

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

**С отличиями.** Рабочие нативные меню; callable condition вместо Android MVEL, без Android drawable и long-click. `sdk/base_plugin.py:66`.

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

**С отличиями.** Рабочие нативные меню; callable condition вместо Android MVEL, без Android drawable и long-click. `sdk/base_plugin.py:74`.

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

**С отличиями.** Рабочие нативные меню; callable condition вместо Android MVEL, без Android drawable и long-click. `sdk/base_plugin.py:76`.

### `base_plugin.PluginMetadata`

```python
class PluginMetadata
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:89`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:92`.

### `base_plugin.SwitchSetting`

```python
class SwitchSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:99`.

Поля:

```python
type_name = 'switch'
```

### `base_plugin.SwitchSetting.__init__`

```python
__init__(self, key, title, description='', default=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:101`.

### `base_plugin.InputSetting`

```python
class InputSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:108`.

Поля:

```python
type_name = 'input'
```

### `base_plugin.InputSetting.__init__`

```python
__init__(self, key, title, description='', default='', placeholder='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:110`.

### `base_plugin.SelectorSetting`

```python
class SelectorSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:118`.

Поля:

```python
type_name = 'selector'
```

### `base_plugin.SelectorSetting.__init__`

```python
__init__(self, key, title, options, description='', default=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:120`.

### `base_plugin.TextSetting`

```python
class TextSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:128`.

Поля:

```python
type_name = 'text'
```

### `base_plugin.TextSetting.__init__`

```python
__init__(self, title, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:130`.

### `base_plugin.HeaderSetting`

```python
class HeaderSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:136`.

Поля:

```python
type_name = 'header'
```

### `base_plugin.HeaderSetting.__init__`

```python
__init__(self, title)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:138`.

### `base_plugin.DividerSetting`

```python
class DividerSetting
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:144`.

Поля:

```python
type_name = 'divider'
```

### `base_plugin.DividerSetting.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:146`.

### `base_plugin.BaseHook`

```python
class BaseHook
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:152`.

### `base_plugin.MethodHook`

```python
class MethodHook
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook. `sdk/base_plugin.py:156`.

### `base_plugin.MethodHook.__init__`

```python
__init__(self, before=None, after=None)
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook. `sdk/base_plugin.py:159`.

### `base_plugin.MethodHook.before_hooked_method`

```python
before_hooked_method(self, param)
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook. `sdk/base_plugin.py:163`.

### `base_plugin.MethodHook.after_hooked_method`

```python
after_hooked_method(self, param)
```

**С отличиями.** Работает в Desktop hook_method: before/after или Android-подкласс before_hooked_method/after_hooked_method(MethodHookParam); это не Java XC_MethodHook. `sdk/base_plugin.py:166`.

### `base_plugin.MethodReplacement`

```python
class MethodReplacement
```

**С отличиями.** Работает в Desktop hook_method: replacement(call) или Android-подкласс replace_hooked_method(MethodHookParam); это не Java XC_MethodReplacement. `sdk/base_plugin.py:170`.

### `base_plugin.MethodReplacement.__init__`

```python
__init__(self, replacement=None)
```

**С отличиями.** Работает в Desktop hook_method: replacement(call) или Android-подкласс replace_hooked_method(MethodHookParam); это не Java XC_MethodReplacement. `sdk/base_plugin.py:171`.

### `base_plugin.MethodReplacement.replace_hooked_method`

```python
replace_hooked_method(self, param)
```

**С отличиями.** Работает в Desktop hook_method: replacement(call) или Android-подкласс replace_hooked_method(MethodHookParam); это не Java XC_MethodReplacement. `sdk/base_plugin.py:174`.

### `base_plugin.MethodHookParam`

```python
class MethodHookParam
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:178`.

### `base_plugin.MethodHookParam.__init__`

```python
__init__(self, call, phase)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:185`.

### `base_plugin.MethodHookParam.args`

```python
args(self)
args(self, value)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:197`.

Декораторы: `@property`, `@args.setter`.

### `base_plugin.MethodHookParam.returnEarly`

```python
returnEarly(self)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:201`.

Декораторы: `@property`.

### `base_plugin.MethodHookParam.getResult`

```python
getResult(self)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:204`.

### `base_plugin.MethodHookParam.setResult`

```python
setResult(self, result)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:207`.

### `base_plugin.MethodHookParam.getThrowable`

```python
getThrowable(self)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:213`.

### `base_plugin.MethodHookParam.hasThrowable`

```python
hasThrowable(self)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:216`.

### `base_plugin.MethodHookParam.setThrowable`

```python
setThrowable(self, throwable)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:219`.

### `base_plugin.MethodHookParam.getResultOrThrowable`

```python
getResultOrThrowable(self)
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:225`.

### `base_plugin.PartialChain`

```python
class PartialChain
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:262`.

### `base_plugin.HookFilterData`

```python
class HookFilterData
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:266`.

### `base_plugin.HookFilter`

```python
class HookFilter
```

**Недоступно.** Java/Xposed hook runtime отсутствует; эти имена не дают доступ к C++ памяти. `sdk/base_plugin.py:270`.

### `base_plugin.BasePlugin`

```python
class BasePlugin
```

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API. `sdk/base_plugin.py:274`.

### `base_plugin.BasePlugin.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:277`.

### `base_plugin.BasePlugin.on_plugin_load`

```python
on_plugin_load(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:331`.

### `base_plugin.BasePlugin.on_plugin_unload`

```python
on_plugin_unload(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:334`.

### `base_plugin.BasePlugin.register_cleanup`

```python
register_cleanup(self, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:358`.

### `base_plugin.BasePlugin.create_settings`

```python
create_settings(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:370`.

### `base_plugin.BasePlugin.get_setting`

```python
get_setting(self, key, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:393`.

### `base_plugin.BasePlugin.set_setting`

```python
set_setting(self, key, value, reload_settings=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:397`.

### `base_plugin.BasePlugin.export_settings`

```python
export_settings(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:401`.

### `base_plugin.BasePlugin.import_settings`

```python
import_settings(self, settings, reload_settings=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:405`.

### `base_plugin.BasePlugin.pre_request_hook`

```python
pre_request_hook(self, name, account, request)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md. `sdk/base_plugin.py:411`.

### `base_plugin.BasePlugin.post_request_hook`

```python
post_request_hook(self, name, account, response, error)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md. `sdk/base_plugin.py:414`.

### `base_plugin.BasePlugin.on_update_hook`

```python
on_update_hook(self, name, account, update)
```

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API. `sdk/base_plugin.py:417`.

### `base_plugin.BasePlugin.on_updates_hook`

```python
on_updates_hook(self, account, updates)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md. `sdk/base_plugin.py:420`.

### `base_plugin.BasePlugin.on_send_message_hook`

```python
on_send_message_hook(self, account, params)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:423`.

### `base_plugin.BasePlugin.add_on_send_message_hook`

```python
add_on_send_message_hook(self, priority=0)
```

**С отличиями.** См. форматы хуков и ограничения в hooks.md; это не Java TLObject API. `sdk/base_plugin.py:426`.

### `base_plugin.BasePlugin.add_hook`

```python
add_hook(self, name, match_substring=False, priority=0)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md. `sdk/base_plugin.py:431`.

### `base_plugin.BasePlugin.remove_hook`

```python
remove_hook(self, name)
```

**С отличиями.** Нативная TL-граница Desktop; словари/TLObject вместо Java TLObject. См. mtproto.md и hooks.md. `sdk/base_plugin.py:435`.

### `base_plugin.BasePlugin.hook_method`

```python
hook_method(self, method_or_constructor, xposed_hook=None, priority=None, *, before=None, after=None, before_filters=None, after_filters=None)
```

**С отличиями.** Desktop Target/name, в т.ч. native:* (extera.native.find_method), + before/after, MethodHook или MethodReplacement; Java reflection, XC_MethodHook и Java filters не поддержаны. См. hook-engine.md. `sdk/base_plugin.py:441`.

### `base_plugin.BasePlugin.hook_all_methods`

```python
hook_all_methods(self, hook_class, method_name, xposed_hook=None, priority=None, *, before=None, after=None, before_filters=None, after_filters=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/base_plugin.py:464`.

### `base_plugin.BasePlugin.hook_all_constructors`

```python
hook_all_constructors(self, hook_class, xposed_hook=None, priority=None, *, before=None, after=None, before_filters=None, after_filters=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/base_plugin.py:467`.

### `base_plugin.BasePlugin.unhook_method`

```python
unhook_method(self, unhook)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:470`.

### `base_plugin.BasePlugin.hook_call_site`

```python
hook_call_site(self, in_method, callee, callback, occurrence=-1, priority=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/base_plugin.py:478`.

### `base_plugin.BasePlugin.hook_field_read`

```python
hook_field_read(self, in_method, field, callback, occurrence=-1, priority=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/base_plugin.py:481`.

### `base_plugin.BasePlugin.hook_field_write`

```python
hook_field_write(self, in_method, field, callback, occurrence=-1, priority=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/base_plugin.py:484`.

### `base_plugin.BasePlugin.hook_string_constant`

```python
hook_string_constant(self, in_method, text, callback, occurrence=-1, priority=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/base_plugin.py:487`.

### `base_plugin.BasePlugin.hook_return_value`

```python
hook_return_value(self, in_method, callback, occurrence=-1, priority=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/base_plugin.py:490`.

### `base_plugin.BasePlugin.on_app_event`

```python
on_app_event(self, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:495`.

### `base_plugin.BasePlugin.add_menu_item`

```python
add_menu_item(self, menu_item_data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:500`.

### `base_plugin.BasePlugin.remove_menu_item`

```python
remove_menu_item(self, item_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:504`.

### `base_plugin.BasePlugin.add_file_hook`

```python
add_file_hook(self, file_info)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:510`.

### `base_plugin.BasePlugin.remove_file_hook`

```python
remove_file_hook(self, ext, secret)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:521`.

### `base_plugin.BasePlugin.add_intent_hook`

```python
add_intent_hook(self, info, type)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:527`.

### `base_plugin.BasePlugin.remove_intent_hook`

```python
remove_intent_hook(self, handler_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:537`.

### `base_plugin.BasePlugin.client`

```python
client(self, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:543`.

### `base_plugin.BasePlugin.log`

```python
log(self, msg)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:549`.

### `base_plugin.BasePlugin.logger`

```python
logger(self)
logger(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/base_plugin.py:558`.

Декораторы: `@property`, `@logger.setter`.

## client_utils

### `client_utils.STAGE_QUEUE`

```python
STAGE_QUEUE = 'stageQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:17`.

### `client_utils.GLOBAL_QUEUE`

```python
GLOBAL_QUEUE = 'globalQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:18`.

### `client_utils.CACHE_CLEAR_QUEUE`

```python
CACHE_CLEAR_QUEUE = 'cacheClearQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:19`.

### `client_utils.SEARCH_QUEUE`

```python
SEARCH_QUEUE = 'searchQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:20`.

### `client_utils.PHONE_BOOK_QUEUE`

```python
PHONE_BOOK_QUEUE = 'phoneBookQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:21`.

### `client_utils.THEME_QUEUE`

```python
THEME_QUEUE = 'themeQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:22`.

### `client_utils.EXTERNAL_NETWORK_QUEUE`

```python
EXTERNAL_NETWORK_QUEUE = 'externalNetworkQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:23`.

### `client_utils.PLUGINS_QUEUE`

```python
PLUGINS_QUEUE = 'pluginsQueue'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:24`.

### `client_utils.get_queue_by_name`

```python
get_queue_by_name(queue_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:81`.

### `client_utils.run_on_queue`

```python
run_on_queue(fn, queue_name=PLUGINS_QUEUE, delay=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:92`.

### `client_utils.RequestCallback`

```python
class RequestCallback
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/client_utils.py:99`.

### `client_utils.RequestCallback.__init__`

```python
__init__(self, fn, account=None)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/client_utils.py:100`.

### `client_utils.RequestCallback.run`

```python
run(self, response, error)
```

**С отличиями.** Python callable adapter; не реализует Java interface и не возвращает Java proxy. `sdk/client_utils.py:103`.

### `client_utils.NotificationCenterDelegate`

```python
class NotificationCenterDelegate
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:108`.

### `client_utils.NotificationCenterDelegate.__init__`

```python
__init__(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:109`.

### `client_utils.NotificationCenterDelegate.didReceivedNotification`

```python
didReceivedNotification(self, id, account, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:112`.

### `client_utils.get_selected_account`

```python
get_selected_account()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:118`.

### `client_utils.get_hook_account`

```python
get_hook_account()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:126`.

### `client_utils.account_scope`

```python
account_scope(account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:131`.

Декораторы: `@contextlib.contextmanager`.

### `client_utils.send_request`

```python
send_request(request, fn, *, account=None)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:150`.

### `client_utils.send_text`

```python
send_text(peer, text, *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:195`.

### `client_utils.send_photo`

```python
send_photo(peer, file_path, caption='', high_quality=False, *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:223`.

### `client_utils.send_document`

```python
send_document(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:229`.

### `client_utils.send_video`

```python
send_video(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:233`.

### `client_utils.send_audio`

```python
send_audio(peer, file_path, caption='', *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:237`.

### `client_utils.send_message`

```python
send_message(params, parse_mode=None, *, account=None)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:241`.

### `client_utils.edit_message`

```python
edit_message(message_obj, text=None, file_path=None, with_spoiler=False, *, account=None, parse_mode=None, **kwargs)
```

**С отличиями.** Desktop message dict, loaded message, native text/media edit; media callback = queued. См. native-services.md. `sdk/client_utils.py:252`.

### `client_utils.get_messages_controller`

```python
get_messages_controller(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:257`.

### `client_utils.get_contacts_controller`

```python
get_contacts_controller(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:262`.

### `client_utils.get_connections_manager`

```python
get_connections_manager(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:267`.

### `client_utils.get_notification_center`

```python
get_notification_center(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:272`.

### `client_utils.get_user_config`

```python
get_user_config(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:277`.

### `client_utils.get_last_fragment`

```python
get_last_fragment()
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:282`.

### `client_utils.get_media_controller`

```python
get_media_controller()
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:286`.

### `client_utils.AccountClient`

```python
class AccountClient
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:290`.

Поля:

```python
account
```

### `client_utils.AccountClient.__init__`

```python
__init__(self, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:293`.

### `client_utils.AccountClient.send_request`

```python
send_request(self, request, fn)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:307`.

### `client_utils.AccountClient.send_text`

```python
send_text(self, peer, text, *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:310`.

### `client_utils.AccountClient.send_photo`

```python
send_photo(self, peer, file_path, caption='', high_quality=False, *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:313`.

### `client_utils.AccountClient.send_document`

```python
send_document(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:316`.

### `client_utils.AccountClient.send_video`

```python
send_video(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:319`.

### `client_utils.AccountClient.send_audio`

```python
send_audio(self, peer, file_path, caption='', *, parse_mode=None, **kwargs)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:322`.

### `client_utils.AccountClient.send_message`

```python
send_message(self, params, parse_mode=None)
```

**С отличиями.** Только известные Desktop peer_id, явный account и поддержанные параметры; см. client.md. `sdk/client_utils.py:325`.

### `client_utils.AccountClient.edit_message`

```python
edit_message(self, message_obj, text=None, file_path=None, with_spoiler=False, *, parse_mode=None, **kwargs)
```

**С отличиями.** Desktop message dict, loaded message, native text/media edit; media callback = queued. См. native-services.md. `sdk/client_utils.py:328`.

### `client_utils.AccountClient.get_account_instance`

```python
get_account_instance(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:332`.

### `client_utils.AccountClient.get_media_data_controller`

```python
get_media_data_controller(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:335`.

### `client_utils.AccountClient.get_location_controller`

```python
get_location_controller(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:338`.

### `client_utils.AccountClient.get_notifications_controller`

```python
get_notifications_controller(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:341`.

### `client_utils.AccountClient.get_messages_storage`

```python
get_messages_storage(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:344`.

### `client_utils.AccountClient.get_send_messages_helper`

```python
get_send_messages_helper(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:347`.

### `client_utils.AccountClient.get_file_loader`

```python
get_file_loader(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:350`.

### `client_utils.AccountClient.get_secret_chat_helper`

```python
get_secret_chat_helper(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:353`.

### `client_utils.AccountClient.get_download_controller`

```python
get_download_controller(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:356`.

### `client_utils.AccountClient.get_notifications_settings`

```python
get_notifications_settings(self)
```

**Недоступно.** Account-bound adapter. Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:359`.

### `client_utils.AccountClient.get_messages_controller`

```python
get_messages_controller(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:362`.

### `client_utils.AccountClient.get_contacts_controller`

```python
get_contacts_controller(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:365`.

### `client_utils.AccountClient.get_connections_manager`

```python
get_connections_manager(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:368`.

### `client_utils.AccountClient.get_notification_center`

```python
get_notification_center(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:371`.

### `client_utils.AccountClient.get_user_config`

```python
get_user_config(self)
```

**С отличиями.** Account-bound adapter. Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:374`.

### `client_utils.get_client`

```python
get_client(account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/client_utils.py:377`.

### `client_utils.get_account_instance`

```python
get_account_instance(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:385`.

### `client_utils.get_media_data_controller`

```python
get_media_data_controller(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:390`.

### `client_utils.get_location_controller`

```python
get_location_controller(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:394`.

### `client_utils.get_notifications_controller`

```python
get_notifications_controller(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:398`.

### `client_utils.get_messages_storage`

```python
get_messages_storage(account=None)
```

**С отличиями.** Desktop-сервисы с асинхронными callbacks; не копия методов Java controller. См. native-services.md. `sdk/client_utils.py:402`.

### `client_utils.get_send_messages_helper`

```python
get_send_messages_helper(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:407`.

### `client_utils.get_file_loader`

```python
get_file_loader(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:411`.

### `client_utils.get_secret_chat_helper`

```python
get_secret_chat_helper(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:415`.

### `client_utils.get_download_controller`

```python
get_download_controller(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:419`.

### `client_utils.get_notifications_settings`

```python
get_notifications_settings(account=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/client_utils.py:423`.

## desktop_api

### `desktop_api.UnsupportedAPIError`

```python
class UnsupportedAPIError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_api.py:3`.

### `desktop_api.require_bridge`

```python
require_bridge()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_api.py:7`.

### `desktop_api.unsupported`

```python
unsupported(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_api.py:15`.

### `desktop_api.get_capabilities`

```python
get_capabilities()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_api.py:22`.

## desktop_client

### `desktop_client.query`

```python
query(operation, parameters, fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:13`.

### `desktop_client.get_accounts`

```python
get_accounts(fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:39`.

### `desktop_client.get_account`

```python
get_account(fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:43`.

### `desktop_client.get_peer`

```python
get_peer(peer_id, fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:47`.

### `desktop_client.get_message`

```python
get_message(peer_id, message_id, fn, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:52`.

### `desktop_client.open_chat`

```python
open_chat(peer_id, fn=lambda *_: None, *, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:56`.

### `desktop_client.edit_message`

```python
edit_message(message, text=None, file_path=None, with_spoiler=False, *, account=None, parse_mode=None, callback=lambda *_: None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:68`.

### `desktop_client.DesktopClient`

```python
class DesktopClient
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:87`.

Поля:

```python
sendRequest = send_request
cancelRequest = cancel_request
```

### `desktop_client.DesktopClient.__init__`

```python
__init__(self, account=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:89`.

### `desktop_client.DesktopClient.get_account`

```python
get_account(self, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:93`.

### `desktop_client.DesktopClient.get_peer`

```python
get_peer(self, peer_id, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:94`.

### `desktop_client.DesktopClient.get_message`

```python
get_message(self, peer_id, message_id, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:95`.

### `desktop_client.DesktopClient.open_chat`

```python
open_chat(self, peer_id, fn=lambda *_: None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:96`.

### `desktop_client.DesktopClient.send_request`

```python
send_request(self, request, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:97`.

### `desktop_client.DesktopClient.cancel_request`

```python
cancel_request(self, token, notify_server=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:100`.

### `desktop_client.DesktopClient.edit_message`

```python
edit_message(self, message, text=None, file_path=None, with_spoiler=False, **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:103`.

### `desktop_client.DesktopClient.get_me`

```python
get_me(self, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:106`.

### `desktop_client.DesktopClient.get_contacts`

```python
get_contacts(self, fn, hash=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:109`.

### `desktop_client.DesktopClient.resolve_username`

```python
resolve_username(self, username, fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:112`.

### `desktop_client.DesktopClient.get_history`

```python
get_history(self, peer_id, fn, *, limit=50, offset_id=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:116`.

### `desktop_client.DesktopClient.getCurrentTime`

```python
getCurrentTime(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:128`.

### `desktop_client.DesktopClient.getCurrentTimeMillis`

```python
getCurrentTimeMillis(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:131`.

### `desktop_client.DesktopClient.getMessagesController`

```python
getMessagesController(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:134`.

### `desktop_client.DesktopClient.getContactsController`

```python
getContactsController(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:135`.

### `desktop_client.DesktopClient.getConnectionsManager`

```python
getConnectionsManager(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:136`.

### `desktop_client.DesktopClient.getUserConfig`

```python
getUserConfig(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:137`.

### `desktop_client.DesktopClient.getMessagesStorage`

```python
getMessagesStorage(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:138`.

### `desktop_client.DesktopClient.getNotificationCenter`

```python
getNotificationCenter(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/desktop_client.py:139`.

## dev_server

### `dev_server.DevServer`

```python
class DevServer
```

**Недоступно.** Зависит от Android/Java/Dex; среда JVM не встроена в Qt-клиент. `sdk/dev_server.py:5`.

### `dev_server.DevServer.start_server`

```python
start_server(cls)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/dev_server.py:7`.

Декораторы: `@classmethod`.

### `dev_server.DevServer.stop_server`

```python
stop_server(cls)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/dev_server.py:9`.

Декораторы: `@classmethod`.

### `dev_server.DevServer.setup_remote_debugging`

```python
setup_remote_debugging(cls, host, port, platform)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/dev_server.py:11`.

Декораторы: `@classmethod`.

### `dev_server.DevServer.stop_remote_debugging`

```python
stop_remote_debugging(cls, platform)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/dev_server.py:13`.

Декораторы: `@classmethod`.

## extera.client

### `extera.client.Peer`

```python
class Peer
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:25`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:33`.

Декораторы: `@property`.

### `extera.client.Peer.telegram_id`

```python
telegram_id(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:35`.

Декораторы: `@property`.

### `extera.client.Peer.from_native`

```python
from_native(cls, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:38`.

Декораторы: `@classmethod`.

### `extera.client.Peer.from_telegram`

```python
from_telegram(cls, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:44`.

Декораторы: `@classmethod`.

### `extera.client.Message`

```python
class Message
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:56`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:66`.

Декораторы: `@classmethod`.

### `extera.client.Update`

```python
class Update
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:72`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:81`.

Декораторы: `@property`.

### `extera.client.Subscription`

```python
class Subscription
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:114`.

Поля:

```python
cancel = close
```

### `extera.client.Subscription.__init__`

```python
__init__(self, account, callback, kinds, peer)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:115`.

### `extera.client.Subscription.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:133`.

Декораторы: `@property`.

### `extera.client.Subscription.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:167`.

### `extera.client.Client`

```python
class Client
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:182`.

### `extera.client.Client.__init__`

```python
__init__(self, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:184`.

### `extera.client.Client.observe`

```python
observe(self, callback, *, kinds=(), peer=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:187`.

### `extera.client.Client.request`

```python
request(self, request, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:194`.

### `extera.client.Client.account_info`

```python
account_info(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:195`.

### `extera.client.Client.me`

```python
me(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:196`.

### `extera.client.Client.contacts`

```python
contacts(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:197`.

### `extera.client.Client.resolve`

```python
resolve(self, username, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:198`.

### `extera.client.Client.peer`

```python
peer(self, peer, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:199`.

### `extera.client.Client.message`

```python
message(self, peer, message_id, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:200`.

### `extera.client.Client.open_chat`

```python
open_chat(self, peer, callback=lambda *_: None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:201`.

### `extera.client.Client.history`

```python
history(self, peer, callback, *, limit=50, offset_id=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:202`.

### `extera.client.Client.send_text`

```python
send_text(self, peer, text, **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:209`.

### `extera.client.Client.send_file`

```python
send_file(self, peer, path, caption='', **options)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:212`.

### `extera.client.accounts`

```python
accounts(callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/client.py:222`.

## extera.commands

### `extera.commands.register`

```python
register(name, callback, *, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/commands.py:5`.

### `extera.commands.execute`

```python
execute(name, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/commands.py:9`.

### `extera.commands.list_commands`

```python
list_commands()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/commands.py:17`.

## extera.compose

### `extera.compose.Context`

```python
class Context
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/compose.py:10`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/compose.py:18`.

### `extera.compose.DraftEdit`

```python
class DraftEdit
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/compose.py:26`.

Поля:

```python
close = cancel
```

### `extera.compose.DraftEdit.__init__`

```python
__init__(self, lease, text, callback, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/compose.py:27`.

### `extera.compose.DraftEdit.cancel`

```python
cancel(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/compose.py:44`.

### `extera.compose.register`

```python
register(name, title, callback, *, condition=None, priority=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/compose.py:53`.

## extera.events

### `extera.events.Delivery`

```python
class Delivery
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/events.py:12`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/events.py:17`.

### `extera.events.emit`

```python
emit(name, payload=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/events.py:21`.

### `extera.events.list_subscriptions`

```python
list_subscriptions()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/events.py:35`.

## extera.extensions

### `extera.extensions.Extension`

```python
class Extension
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/extensions.py:54`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/extensions.py:57`.

### `extera.extensions.Extension.call`

```python
call(self, function, **arguments)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/extensions.py:66`.

### `extera.extensions.Extension.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/extensions.py:72`.

### `extera.extensions.load`

```python
load(filename)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/extensions.py:82`.

### `extera.extensions.loaded`

```python
loaded()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/extensions.py:94`.

## extera.hooks

### `extera.hooks.ISOLATE`

```python
ISOLATE = 'isolate'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:17`.

### `extera.hooks.PROPAGATE`

```python
PROPAGATE = 'propagate'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:18`.

### `extera.hooks.HookError`

```python
class HookError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:26`.

### `extera.hooks.UnknownTargetError`

```python
class UnknownTargetError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:27`.

### `extera.hooks.RepeatedOriginalError`

```python
class RepeatedOriginalError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:28`.

### `extera.hooks.ExpiredChainError`

```python
class ExpiredChainError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:29`.

### `extera.hooks.TargetInfo`

```python
class TargetInfo
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:32`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:46`.

### `extera.hooks.Call.__init__`

```python
__init__(self, chain)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:47`.

### `extera.hooks.Call.return_early`

```python
return_early(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:54`.

### `extera.hooks.Call.throw_early`

```python
throw_early(self, error)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:55`.

### `extera.hooks.Call.set_result`

```python
set_result(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:58`.

### `extera.hooks.Call.set_throwable`

```python
set_throwable(self, error)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:59`.

### `extera.hooks.Chain`

```python
class Chain
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:75`.

### `extera.hooks.Chain.__init__`

```python
__init__(self, frame, entries, index, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:76`.

### `extera.hooks.Chain.proceed`

```python
proceed(self, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:86`.

### `extera.hooks.Chain.proceed_with`

```python
proceed_with(self, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:89`.

### `extera.hooks.Chain.original`

```python
original(self, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:100`.

### `extera.hooks.Chain.original_with`

```python
original_with(self, args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:103`.

### `extera.hooks.Chain.throw_to_caller`

```python
throw_to_caller(self, error)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:112`.

### `extera.hooks.Target`

```python
class Target
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:156`.

Поля:

```python
cancel = close
```

### `extera.hooks.Target.__init__`

```python
__init__(self, name, generation, repeatable, description, registration=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:157`.

### `extera.hooks.Target.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:163`.

Декораторы: `@property`.

### `extera.hooks.Target.call`

```python
call(self, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:165`.

### `extera.hooks.Target.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:171`.

### `extera.hooks.define`

```python
define(name, original, *, repeatable=False, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:183`.

### `extera.hooks.target`

```python
target(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:206`.

### `extera.hooks.targets`

```python
targets()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:221`.

### `extera.hooks.diagnostics`

```python
diagnostics()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:250`.

### `extera.hooks.HookHandle`

```python
class HookHandle
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:260`.

Поля:

```python
close = unhook
cancel = unhook
```

### `extera.hooks.HookHandle.__init__`

```python
__init__(self, target, registration, priority)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:261`.

### `extera.hooks.HookHandle.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:276`.

Декораторы: `@property`.

### `extera.hooks.HookHandle.unhook`

```python
unhook(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:277`.

### `extera.hooks.HookBuilder`

```python
class HookBuilder
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:295`.

### `extera.hooks.HookBuilder.__init__`

```python
__init__(self, target)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:296`.

### `extera.hooks.HookBuilder.priority`

```python
priority(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:297`.

### `extera.hooks.HookBuilder.error_policy`

```python
error_policy(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:300`.

### `extera.hooks.HookBuilder.intercept`

```python
intercept(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:303`.

### `extera.hooks.HookBuilder.before`

```python
before(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:311`.

### `extera.hooks.HookBuilder.after`

```python
after(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:320`.

### `extera.hooks.HookBuilder.method`

```python
method(self, *, before=None, after=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:330`.

### `extera.hooks.HookBuilder.replace`

```python
replace(self, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:358`.

### `extera.hooks.hook`

```python
hook(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:363`.

### `extera.hooks.invoke_original`

```python
invoke_original(*args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/hooks.py:366`.

## extera.inspector

### `extera.inspector.SCOPE`

```python
SCOPE = '__plugin_inspector__'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/inspector.py:17`.

### `extera.inspector.summary`

```python
summary(info)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/inspector.py:89`.

### `extera.inspector.report`

```python
report(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/inspector.py:106`.

### `extera.inspector.open`

```python
open()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/inspector.py:157`.

### `extera.inspector.details`

```python
details(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/inspector.py:181`.

## extera.memory

### `extera.memory.read`

```python
read(address, size)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:63`.

### `extera.memory.write`

```python
write(address, data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:68`.

### `extera.memory.read_value`

```python
read_value(address, kind)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:75`.

### `extera.memory.write_value`

```python
write_value(address, kind, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:83`.

### `extera.memory.read_cstring`

```python
read_cstring(address, limit=4096, encoding='utf-8')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:111`.

### `extera.memory.read_utf16`

```python
read_utf16(address, limit=4096)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:118`.

### `extera.memory.query`

```python
query(address)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:130`.

### `extera.memory.modules`

```python
modules()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:136`.

### `extera.memory.main_module`

```python
main_module()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:141`.

### `extera.memory.module`

```python
module(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:148`.

### `extera.memory.find`

```python
find(pattern, *, module=None, base=None, size=None, limit=64)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:157`.

### `extera.memory.symbol`

```python
symbol(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:179`.

### `extera.memory.address_of`

```python
address_of(handle)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:186`.

### `extera.memory.object`

```python
object(address, type_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/memory.py:194`.

## extera.native

### `extera.native.PREFIX`

```python
PREFIX = 'native:'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:44`.

### `extera.native.NativeMethod`

```python
class NativeMethod
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:51`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:70`.

Поля:

```python
type
```

### `extera.native.Opaque.__init__`

```python
__init__(self, type_name, token)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:74`.

### `extera.native.Opaque.alive`

```python
alive(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:79`.

Декораторы: `@property`.

### `extera.native.Opaque.fields`

```python
fields(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:86`.

### `extera.native.Opaque.get`

```python
get(self, field)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:90`.

### `extera.native.Opaque.set`

```python
set(self, field, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:95`.

### `extera.native.Opaque.cast`

```python
cast(self, class_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:99`.

### `extera.native.Opaque.call`

```python
call(self, method, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:103`.

### `extera.native.layout`

```python
layout(class_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:157`.

### `extera.native.methods`

```python
methods(pattern='*', *, include_index=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:200`.

### `extera.native.index_status`

```python
index_status()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:207`.

### `extera.native.call`

```python
call(method, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:217`.

### `extera.native.find_method`

```python
find_method(name, signature=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/native.py:241`.

## extera.panels

### `extera.panels.Component`

```python
class Component
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:14`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:23`.

### `extera.panels.Heading`

```python
Heading(id, text)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:24`.

### `extera.panels.Button`

```python
Button(id, text, on_click, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:25`.

### `extera.panels.Toggle`

```python
Toggle(id, text, value=False, on_change=None, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:27`.

### `extera.panels.Input`

```python
Input(id, label, value='', on_change=None, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:29`.

### `extera.panels.Divider`

```python
Divider(id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:31`.

### `extera.panels.Field`

```python
Field(id, label, value='', on_click=None, *, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:32`.

### `extera.panels.Detail`

```python
Detail(id, text, subtitle='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:35`.

### `extera.panels.Action`

```python
Action(id, text, on_click, *, danger=False, enabled=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:38`.

### `extera.panels.Panel`

```python
class Panel
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:51`.

### `extera.panels.Panel.__init__`

```python
__init__(self, title, components)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:52`.

### `extera.panels.Panel.closed`

```python
closed(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:79`.

Декораторы: `@property`.

### `extera.panels.Panel.open`

```python
open(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:81`.

### `extera.panels.Panel.patch`

```python
patch(self, changes)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:114`.

### `extera.panels.Panel.bind`

```python
bind(self, store, render)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:135`.

### `extera.panels.Panel.own`

```python
own(self, resource)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:154`.

### `extera.panels.Panel.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/panels.py:161`.

## extera.profiles

### `extera.profiles.Context`

```python
class Context
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:15`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:25`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:31`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:36`.

### `extera.profiles.ProfileRegistration`

```python
class ProfileRegistration
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:40`.

Поля:

```python
cancel = close
```

### `extera.profiles.ProfileRegistration.__init__`

```python
__init__(self, registration)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:41`.

### `extera.profiles.ProfileRegistration.active`

```python
active(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:46`.

Декораторы: `@property`.

### `extera.profiles.ProfileRegistration.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:47`.

### `extera.profiles.register`

```python
register(name, provider, *, priority=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/profiles.py:63`.

## extera.qt

### `extera.qt.Attachment`

```python
class Attachment
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:83`.

Поля:

```python
disconnect = close
```

### `extera.qt.Attachment.__init__`

```python
__init__(self, attachment_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:87`.

### `extera.qt.Attachment.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:90`.

### `extera.qt.Painter`

```python
class Painter
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:98`.

### `extera.qt.Painter.__init__`

```python
__init__(self, width, height)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:101`.

### `extera.qt.Painter.rect`

```python
rect(self, x, y, w, h, *, fill=None, stroke=None, stroke_width=1.0, radius=0.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:106`.

### `extera.qt.Painter.rounded_rect`

```python
rounded_rect(self, x, y, w, h, *, radius=6.0, fill=None, stroke=None, stroke_width=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:109`.

### `extera.qt.Painter.ellipse`

```python
ellipse(self, x, y, w, h, *, fill=None, stroke=None, stroke_width=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:112`.

### `extera.qt.Painter.line`

```python
line(self, x1, y1, x2, y2, *, color='#000000', width=1.0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:115`.

### `extera.qt.Painter.text`

```python
text(self, x, y, w, h, text, *, color='#000000', size=13, bold=False, align='left')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:118`.

### `extera.qt.Painter.image`

```python
image(self, x, y, w, h, data)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:123`.

### `extera.qt.Painter.opacity`

```python
opacity(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:128`.

### `extera.qt.Object`

```python
class Object
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:132`.

### `extera.qt.Object.__init__`

```python
__init__(self, object_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:136`.

### `extera.qt.Object.alive`

```python
alive(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:151`.

Декораторы: `@property`.

### `extera.qt.Object.info`

```python
info(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:154`.

### `extera.qt.Object.class_name`

```python
class_name(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:159`.

Декораторы: `@property`.

### `extera.qt.Object.object_name`

```python
object_name(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:163`.

Декораторы: `@property`.

### `extera.qt.Object.inherits`

```python
inherits(self, class_name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:166`.

### `extera.qt.Object.native_classes`

```python
native_classes(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:170`.

Декораторы: `@property`.

### `extera.qt.Object.native_class`

```python
native_class(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:176`.

Декораторы: `@property`.

### `extera.qt.Object.to_native`

```python
to_native(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:180`.

### `extera.qt.Object.parent`

```python
parent(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:184`.

### `extera.qt.Object.children`

```python
children(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:187`.

### `extera.qt.Object.find_children`

```python
find_children(self, class_name='', object_name='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:190`.

### `extera.qt.Object.properties`

```python
properties(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:202`.

### `extera.qt.Object.get`

```python
get(self, name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:205`.

### `extera.qt.Object.set`

```python
set(self, name, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:208`.

### `extera.qt.Object.methods`

```python
methods(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:214`.

### `extera.qt.Object.invoke`

```python
invoke(self, method, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:218`.

### `extera.qt.Object.connect`

```python
connect(self, signal, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:223`.

### `extera.qt.Object.filter`

```python
filter(self, events, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:227`.

### `extera.qt.Object.overlay`

```python
overlay(self, paint, *, interactive=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:233`.

### `extera.qt.Object.update`

```python
update(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:244`.

### `extera.qt.Object.set_layout`

```python
set_layout(self, layout)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:248`.

### `extera.qt.Object.add`

```python
add(self, item, stretch=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:251`.

### `extera.qt.Object.delete`

```python
delete(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:255`.

### `extera.qt.on_widget`

```python
on_widget(class_name, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:266`.

### `extera.qt.find`

```python
find(class_name='', object_name='', *, scope='all')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:278`.

### `extera.qt.top_level`

```python
top_level()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:283`.

### `extera.qt.active_window`

```python
active_window()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:287`.

### `extera.qt.focus_widget`

```python
focus_widget()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:292`.

### `extera.qt.create`

```python
create(class_name, parent=None, **properties)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:297`.

### `extera.qt.layout`

```python
layout(kind='vbox')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:306`.

### `extera.qt.text_width`

```python
text_width(text, size=13, bold=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:312`.

### `extera.qt.from_native`

```python
from_native(handle)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/qt.py:316`.

## extera.services

### `extera.services.provide`

```python
provide(name, callback, *, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/services.py:9`.

### `extera.services.call`

```python
call(name, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/services.py:13`.

### `extera.services.available`

```python
available(name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/services.py:21`.

### `extera.services.list_services`

```python
list_services()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/services.py:26`.

## extera.state

### `extera.state.Snapshot`

```python
class Snapshot
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:13`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:18`.

Поля:

```python
cancel = close
```

### `extera.state.Subscription.__init__`

```python
__init__(self, store, token, callback)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:19`.

### `extera.state.Subscription.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:23`.

### `extera.state.Store`

```python
class Store
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:34`.

### `extera.state.Store.__init__`

```python
__init__(self, initial)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:35`.

### `extera.state.Store.get`

```python
get(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:42`.

### `extera.state.Store.set`

```python
set(self, value, *, expected_version=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:46`.

### `extera.state.Store.subscribe`

```python
subscribe(self, callback, *, immediate=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/state.py:63`.

## extera.storage

### `extera.storage.StorageError`

```python
class StorageError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:21`.

### `extera.storage.ConflictError`

```python
class ConflictError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:22`.

### `extera.storage.Snapshot`

```python
class Snapshot
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:25`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:34`.

### `extera.storage.Document.__init__`

```python
__init__(self, name, *, account_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:35`.

### `extera.storage.Document.read`

```python
read(self, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:59`.

### `extera.storage.Document.write`

```python
write(self, value, *, expected_revision=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:62`.

### `extera.storage.Document.update`

```python
update(self, transform, *, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/storage.py:89`.

## extera.text

### `extera.text.KIND`

```python
KIND = 'text.decorations'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/text.py:34`.

### `extera.text.MAX_PER_TEXT`

```python
MAX_PER_TEXT = 256
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/text.py:35`.

### `extera.text.SHAPES`

```python
SHAPES = ('rounded', 'circle', 'square')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/text.py:37`.

### `extera.text.parse_color`

```python
parse_color(value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/text.py:41`.

### `extera.text.Swatch`

```python
class Swatch
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/text.py:61`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/text.py:87`.

### `extera.text.refresh`

```python
refresh()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/text.py:120`.

## extera.ui

### `extera.ui.run`

```python
run(callback, delay_ms=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/ui.py:14`.

### `extera.ui.command_palette`

```python
command_palette(*, title='Plugin commands', prefix='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/ui.py:26`.

### `extera.ui.alert`

```python
alert(title, message)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera/ui.py:45`.

## extera_utils.get_caller

### `extera_utils.get_caller.ELYX_PLUGIN_NAMESPACE`

```python
ELYX_PLUGIN_NAMESPACE = 'ElyxPlugins'
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/get_caller.py:17`.

### `extera_utils.get_caller.get_plugin_id`

```python
get_plugin_id(fn=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/get_caller.py:74`.

## extera_utils.lifecycle

### `extera_utils.lifecycle.PluginScope`

```python
class PluginScope
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:38`.

### `extera_utils.lifecycle.PluginScope.__init__`

```python
__init__(self, plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:39`.

### `extera_utils.lifecycle.PluginScope.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:46`.

### `extera_utils.lifecycle.PluginScope.register_cleanup`

```python
register_cleanup(self, cleanup)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:55`.

### `extera_utils.lifecycle.ManagedCallback`

```python
class ManagedCallback
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:67`.

### `extera_utils.lifecycle.ManagedCallback.__init__`

```python
__init__(self, fn, scope=None, once=False, allow_stopped=False, cleanup_task=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:68`.

### `extera_utils.lifecycle.ManagedCallback.cancelled`

```python
cancelled(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:87`.

Декораторы: `@property`.

### `extera_utils.lifecycle.ManagedCallback.set_cancel`

```python
set_cancel(self, cancel)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:91`.

### `extera_utils.lifecycle.ManagedCallback.cancel`

```python
cancel(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:111`.

### `extera_utils.lifecycle.begin`

```python
begin(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:153`.

### `extera_utils.lifecycle.stop`

```python
stop(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:159`.

### `extera_utils.lifecycle.stop_all`

```python
stop_all()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:166`.

### `extera_utils.lifecycle.capture_scope`

```python
capture_scope(fn=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:216`.

### `extera_utils.lifecycle.bind`

```python
bind(fn, *, once=False)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:264`.

### `extera_utils.lifecycle.plugin_context`

```python
plugin_context(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:269`.

Декораторы: `@contextlib.contextmanager`.

### `extera_utils.lifecycle.cleanup_context`

```python
cleanup_context(scope)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:292`.

Декораторы: `@contextlib.contextmanager`.

### `extera_utils.lifecycle.bind_task`

```python
bind_task(fn, *, once=False, scope=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:304`.

### `extera_utils.lifecycle.bind_request`

```python
bind_request(fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/lifecycle.py:311`.

## extera_utils.metadata_parser

### `extera_utils.metadata_parser.MAX_SOURCE_BYTES`

```python
MAX_SOURCE_BYTES = 64 * 1024 * 1024
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/metadata_parser.py:17`.

### `extera_utils.metadata_parser.MAX_STATEMENT_CHARS`

```python
MAX_STATEMENT_CHARS = 64 * 1024
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/metadata_parser.py:18`.

### `extera_utils.metadata_parser.ALLOWED_KEYS`

```python
ALLOWED_KEYS = {'__id__', '__name__', '__description__', '__author__', '__version__', '__icon__', '__min_version__', '__requirements__', '__app_version__', '__sdk_version__', '__category__'}
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/metadata_parser.py:20`.

### `extera_utils.metadata_parser.get_metadata`

```python
get_metadata(file_path)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/metadata_parser.py:61`.

## extera_utils.profiling

### `extera_utils.profiling.SLOW_MS`

```python
SLOW_MS = 50.0
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:22`.

### `extera_utils.profiling.measure`

```python
measure(plugin_id, label)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:106`.

### `extera_utils.profiling.label_of`

```python
label_of(fn)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:110`.

### `extera_utils.profiling.record_error`

```python
record_error(plugin_id, label, error, trace=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:118`.

### `extera_utils.profiling.plugins`

```python
plugins()
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:133`.

### `extera_utils.profiling.snapshot`

```python
snapshot(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:138`.

### `extera_utils.profiling.reset`

```python
reset(plugin_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:156`.

### `extera_utils.profiling.report`

```python
report(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/extera_utils/profiling.py:164`.

## extera_utils.text_formatting

### `extera_utils.text_formatting.BOLD_DELIM`

```python
BOLD_DELIM = '*'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:313`.

### `extera_utils.text_formatting.ITALIC_DELIM`

```python
ITALIC_DELIM = '_'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:314`.

### `extera_utils.text_formatting.UNDERLINE_DELIM`

```python
UNDERLINE_DELIM = '__'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:315`.

### `extera_utils.text_formatting.STRIKE_DELIM`

```python
STRIKE_DELIM = '~'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:316`.

### `extera_utils.text_formatting.SPOILER_DELIM`

```python
SPOILER_DELIM = '||'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:317`.

### `extera_utils.text_formatting.CODE_DELIM`

```python
CODE_DELIM = '`'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:318`.

### `extera_utils.text_formatting.PRE_DELIM`

```python
PRE_DELIM = '```'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:319`.

### `extera_utils.text_formatting.BLOCKQUOTE_DELIM`

```python
BLOCKQUOTE_DELIM = '>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:320`.

### `extera_utils.text_formatting.BLOCKQUOTE_EXPANDABLE_DELIM`

```python
BLOCKQUOTE_EXPANDABLE_DELIM = '**>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:321`.

### `extera_utils.text_formatting.BLOCKQUOTE_EXPANDABLE_END_DELIM`

```python
BLOCKQUOTE_EXPANDABLE_END_DELIM = '||'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:322`.

### `extera_utils.text_formatting.MARKDOWN_RE`

```python
MARKDOWN_RE = re.compile('({d})|(!?)\\[(.+?)]\\((.+?)\\)'.format(d='|'.join([''.join(i) for i in [[f'\\{j}' for j in i] for i in [PRE_DELIM, CODE_DELIM, STRIKE_DELIM, UNDERLINE_DELIM, ITALIC_DELIM, BOLD_DELIM, SPOILER_DELIM]]])))
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:324`.

### `extera_utils.text_formatting.OPENING_TAG`

```python
OPENING_TAG = '<{}>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:340`.

### `extera_utils.text_formatting.CLOSING_TAG`

```python
CLOSING_TAG = '</{}>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:341`.

### `extera_utils.text_formatting.URL_MARKUP`

```python
URL_MARKUP = '<a href="{}">{}</a>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:342`.

### `extera_utils.text_formatting.EMOJI_MARKUP`

```python
EMOJI_MARKUP = '<emoji id={}>{}</emoji>'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:343`.

### `extera_utils.text_formatting.FIXED_WIDTH_DELIMS`

```python
FIXED_WIDTH_DELIMS = [CODE_DELIM, PRE_DELIM]
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:344`.

### `extera_utils.text_formatting.MARKDOWN_ESCAPABLE_CHARS`

```python
MARKDOWN_ESCAPABLE_CHARS = '\\_*[]()~`|>!'
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:345`.

### `extera_utils.text_formatting.ESCAPED_MARKDOWN_RE`

```python
ESCAPED_MARKDOWN_RE = re.compile('\\\\([{}])'.format(re.escape(MARKDOWN_ESCAPABLE_CHARS)))
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:346`.

### `extera_utils.text_formatting.add_surrogates`

```python
add_surrogates(text: str) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:27`.

### `extera_utils.text_formatting.remove_surrogates`

```python
remove_surrogates(text: str) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:35`.

### `extera_utils.text_formatting.TLEntityType`

```python
class TLEntityType
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:39`.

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:52`.

Декораторы: `@classmethod`.

### `extera_utils.text_formatting.RawEntity`

```python
class RawEntity
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:79`.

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:81`.

Декораторы: `@property`.

### `extera_utils.text_formatting.RawEntity.to_tlrpc_object`

```python
to_tlrpc_object(self)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:103`.

### `extera_utils.text_formatting.Parser`

```python
class Parser
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:120`.

### `extera_utils.text_formatting.Parser.__init__`

```python
__init__(self)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:121`.

### `extera_utils.text_formatting.Parser.handle_starttag`

```python
handle_starttag(self, tag, attrs)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:127`.

### `extera_utils.text_formatting.Parser.handle_data`

```python
handle_data(self, data)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:173`.

### `extera_utils.text_formatting.Parser.handle_endtag`

```python
handle_endtag(self, tag)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:182`.

### `extera_utils.text_formatting.HTML`

```python
class HTML
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:192`.

### `extera_utils.text_formatting.HTML.parse`

```python
parse(text: str) -> dict
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:194`.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.HTML.unparse`

```python
unparse(text: str, entities: list) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:224`.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.replace_once`

```python
replace_once(source: str, old: str, new: str, start: int)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:351`.

### `extera_utils.text_formatting.Markdown`

```python
class Markdown
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:355`.

### `extera_utils.text_formatting.Markdown.protect_escaped_chars`

```python
protect_escaped_chars(text: str) -> Tuple[str, Dict[str, str]]
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:357`.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.restore_escaped_chars`

```python
restore_escaped_chars(text: str, escaped_chars: Dict[str, str]) -> str
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:368`.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.escape_and_create_quotes`

```python
escape_and_create_quotes(text: str, strict: bool)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:375`.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.Markdown.parse`

```python
parse(cls, text: str, strict: bool=False)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:474`.

Декораторы: `@classmethod`.

### `extera_utils.text_formatting.Markdown.unparse`

```python
unparse(text: str, entities: list)
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:537`.

Декораторы: `@staticmethod`.

### `extera_utils.text_formatting.parse_text`

```python
parse_text(text: str, parse_mode: Optional[str]='HTML', is_caption: bool=False) -> Dict[str, Any]
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/extera_utils/text_formatting.py:609`.

## file_utils

### `file_utils.get_plugins_dir`

```python
get_plugins_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:16`.

### `file_utils.get_cache_dir`

```python
get_cache_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:17`.

### `file_utils.get_files_dir`

```python
get_files_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:18`.

### `file_utils.get_images_dir`

```python
get_images_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:19`.

### `file_utils.get_videos_dir`

```python
get_videos_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:20`.

### `file_utils.get_audios_dir`

```python
get_audios_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:21`.

### `file_utils.get_documents_dir`

```python
get_documents_dir()
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:22`.

### `file_utils.read_file`

```python
read_file(file_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:25`.

### `file_utils.read_file_bytes`

```python
read_file_bytes(file_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:29`.

### `file_utils.write_file`

```python
write_file(file_path, content)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:33`.

### `file_utils.write_file_bytes`

```python
write_file_bytes(file_path, content)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:37`.

### `file_utils.delete_file`

```python
delete_file(file_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:41`.

### `file_utils.ensure_dir_exists`

```python
ensure_dir_exists(dir_path)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:49`.

### `file_utils.list_dir`

```python
list_dir(path, recursive=False, include_files=True, include_dirs=False, extensions=None)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:53`.

### `file_utils.staticproperty`

```python
class staticproperty
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:64`.

### `file_utils.staticproperty.__init__`

```python
__init__(self, function)
```

**С отличиями.** Нативные пути и Python I/O; ошибки чтения/записи выбрасываются, не скрываются. `sdk/file_utils.py:65`.

### `file_utils.FilesController`

```python
class FilesController
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:71`.

Поля:

```python
SUPPORT_ICONS = False
DIRECT_FILE_ICONS = False
```

### `file_utils.FilesController.Place`

```python
class Place
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:75`.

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

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:84`.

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

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:96`.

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

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:104`.

### `file_utils.FilesController.ExtensionAlreadyRegistered.__init__`

```python
__init__(self, ext)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:105`.

### `file_utils.FilesController.ExtensionNotRegistered`

```python
class ExtensionNotRegistered
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:106`.

### `file_utils.FilesController.ExtensionNotRegistered.__init__`

```python
__init__(self, ext)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:107`.

### `file_utils.FilesController.SecretInvalid`

```python
class SecretInvalid
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:108`.

### `file_utils.FilesController.SecretInvalid.__init__`

```python
__init__(self, ext, secret=None)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:109`.

### `file_utils.FilesController.register`

```python
register(cls, file_info)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:114`.

Декораторы: `@classmethod`.

### `file_utils.FilesController.unregister`

```python
unregister(cls, ext, secret)
```

**С отличиями.** Открытия через ResolveDocument; pathlib.Path, без Java activity/drawable и Android screen filters. `sdk/file_utils.py:134`.

Декораторы: `@classmethod`.

## hook_utils

### `hook_utils.find_class`

```python
find_class(class_name)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:5`.

### `hook_utils.get_private_field`

```python
get_private_field(obj, field_name)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:8`.

### `hook_utils.set_private_field`

```python
set_private_field(obj, field_name, new_value)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:11`.

### `hook_utils.java_class`

```python
java_class(clazz)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:14`.

### `hook_utils.get_method`

```python
get_method(clazz, method_name, *param_types)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:17`.

### `hook_utils.get_constructor`

```python
get_constructor(clazz, *param_types)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:20`.

### `hook_utils.get_field`

```python
get_field(clazz, field_name)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:23`.

### `hook_utils.get_static_private_field`

```python
get_static_private_field(clazz, field_name)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:26`.

### `hook_utils.set_static_private_field`

```python
set_static_private_field(clazz, field_name, new_value)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/hook_utils.py:29`.

## intents

### `intents.IntentsManager`

```python
class IntentsManager
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:12`.

### `intents.IntentsManager.HandlerInfo`

```python
class HandlerInfo
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:14`.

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

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:28`.

Декораторы: `@dataclass`.

Поля:

```python
handler_id: str
```

### `intents.IntentsManager.HandlerHandle.unhandle`

```python
unhandle(self)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:30`.

### `intents.IntentsManager.HandlerNotRegistered`

```python
class HandlerNotRegistered
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:32`.

### `intents.IntentsManager.HandlerNotRegistered.__init__`

```python
__init__(self, handler_id)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:33`.

### `intents.IntentsManager.parse`

```python
parse(url)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:36`.

Декораторы: `@staticmethod`.

### `intents.IntentsManager.new_global_before_handler`

```python
new_global_before_handler(cls, info)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:48`.

Декораторы: `@classmethod`.

### `intents.IntentsManager.new_global_after_handler`

```python
new_global_after_handler(cls, info)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:50`.

Декораторы: `@classmethod`.

### `intents.IntentsManager.unhandle`

```python
unhandle(cls, handler_id)
```

**С отличиями.** Рабочие before/after URL hooks tg/internal; Android Intent action/flags/categories не поддержаны. `sdk/intents.py:52`.

Декораторы: `@classmethod`.

## local_pins

### `local_pins.LocalPinsHandle`

```python
class LocalPinsHandle
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/local_pins.py:6`.

### `local_pins.LocalPinsHandle.__init__`

```python
__init__(self, plugin, limit=1000)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/local_pins.py:7`.

### `local_pins.LocalPinsHandle.set_limit`

```python
set_limit(self, limit)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/local_pins.py:16`.

### `local_pins.LocalPinsHandle.close`

```python
close(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/local_pins.py:24`.

### `local_pins.enable`

```python
enable(plugin, limit=1000)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/local_pins.py:30`.

## log_utils

### `log_utils.LogLevel`

```python
class LogLevel
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:18`.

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

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:39`.

### `log_utils.LogRecord.__init__`

```python
__init__(self, level, tag, message, location=None, tb=None, created=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:40`.

### `log_utils.LogRecord.text`

```python
text(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:45`.

### `log_utils.Logger`

```python
class Logger
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:49`.

### `log_utils.Logger.__init__`

```python
__init__(self, tag, *, show_location=True)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:50`.

### `log_utils.Logger.tag`

```python
tag(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:64`.

Декораторы: `@property`.

### `log_utils.Logger.level`

```python
level(self)
level(self, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:68`.

Декораторы: `@property`, `@level.setter`.

### `log_utils.Logger.effective_level`

```python
effective_level(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:72`.

Декораторы: `@property`.

### `log_utils.Logger.is_enabled_for`

```python
is_enabled_for(self, level)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:74`.

### `log_utils.Logger.child`

```python
child(self, name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:77`.

### `log_utils.Logger.log`

```python
log(self, level, msg, *args, exc_info=None, stacklevel=1)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:82`.

### `log_utils.Logger.verbose`

```python
verbose(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:86`.

### `log_utils.Logger.debug`

```python
debug(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:87`.

### `log_utils.Logger.info`

```python
info(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:88`.

### `log_utils.Logger.warning`

```python
warning(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:89`.

### `log_utils.Logger.error`

```python
error(self, msg, *args, **kwargs)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:90`.

### `log_utils.Logger.exception`

```python
exception(self, msg, *args, stacklevel=1)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:91`.

### `log_utils.Logger.dump`

```python
dump(self, obj, label=None, *, level=LogLevel.DEBUG, depth=2, max_items=20, stacklevel=1)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:94`.

### `log_utils.Logger.timed`

```python
timed(self, label, level=LogLevel.DEBUG)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:99`.

Декораторы: `@contextlib.contextmanager`.

### `log_utils.Logger.add_handler`

```python
add_handler(self, handler)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:106`.

### `log_utils.Logger.remove_handler`

```python
remove_handler(self, handler)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:130`.

### `log_utils.get_logger`

```python
get_logger(name=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:138`.

### `log_utils.dump`

```python
dump(obj, depth=2, max_items=20)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/log_utils.py:145`.

## markdown_utils

### `markdown_utils.TLRPC_ENTITIES_MAP`

```python
TLRPC_ENTITIES_MAP = {TLEntityType.CODE: TLRPC.TL_messageEntityCode, TLEntityType.PRE: TLRPC.TL_messageEntityPre, TLEntityType.STRIKETHROUGH: TLRPC.TL_messageEntityStrike, TLEntityType.TEXT_LINK: TLRPC.TL_messageEntityTextUrl, TLEntityType.BOLD: TLRPC.TL_messageEntityBold, TLEntityType.ITALIC: TLRPC.TL_messageEntityItalic, TLEntityType.UNDERLINE: TLRPC.TL_messageEntityUnderline, TLEntityType.SPOILER: TLRPC.TL_messageEntitySpoiler, TLEntityType.CUSTOM_EMOJI: TLRPC.TL_messageEntityCustomEmoji}
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:307`.

### `markdown_utils.TLEntityType`

```python
class TLEntityType
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:24`.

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:37`.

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:50`.

### `markdown_utils.ParsedMessage`

```python
class ParsedMessage
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:61`.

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

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:69`.

### `markdown_utils.to_utf16_len`

```python
to_utf16_len(s: str) -> int
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:80`.

### `markdown_utils.parse_markdown`

```python
parse_markdown(markdown: str) -> ParsedMessage
```

**С отличиями.** Парсеры перенесены; TL entities представлены Python-словарями, не Java объектами. `sdk/markdown_utils.py:83`.

## menu_utils

### `menu_utils.add`

```python
add(plugin, item)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/menu_utils.py:13`.

### `menu_utils.remove`

```python
remove(plugin, item_id=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/menu_utils.py:29`.

## notification_utils

### `notification_utils.NotificationCenter`

```python
class NotificationCenter
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/notification_utils.py:17`.

### `notification_utils.NotificationCenter.__init__`

```python
__init__(self, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/notification_utils.py:18`.

### `notification_utils.NotificationCenter.addObserver`

```python
addObserver(self, observer, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/notification_utils.py:20`.

### `notification_utils.NotificationCenter.removeObserver`

```python
removeObserver(self, observer, event)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/notification_utils.py:35`.

### `notification_utils.NotificationCenter.postNotificationName`

```python
postNotificationName(self, event, *args)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/notification_utils.py:41`.

## plugin_settings

### `plugin_settings.init`

```python
init(plugins_dir_path, all_shared_prefs=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/plugin_settings.py:22`.

### `plugin_settings.get_setting`

```python
get_setting(plugin_id, key, default=None)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/plugin_settings.py:74`.

### `plugin_settings.set_setting`

```python
set_setting(plugin_id, key, value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/plugin_settings.py:82`.

### `plugin_settings.clear_settings`

```python
clear_settings(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/plugin_settings.py:95`.

### `plugin_settings.get_all_settings`

```python
get_all_settings(plugin_id)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/plugin_settings.py:102`.

### `plugin_settings.set_all_settings`

```python
set_all_settings(plugin_id, settings)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/plugin_settings.py:107`.

## request_utils

### `request_utils.RPCError`

```python
class RPCError
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/request_utils.py:46`.

### `request_utils.RPCError.__init__`

```python
__init__(self, code, text, description='')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/request_utils.py:47`.

### `request_utils.add_hook`

```python
add_hook(plugin, name, match_substring=False, priority=0)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/request_utils.py:51`.

### `request_utils.remove_hook`

```python
remove_hook(plugin, name)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/request_utils.py:61`.

### `request_utils.remove_all`

```python
remove_all(plugin)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/request_utils.py:68`.

### `request_utils.send_request`

```python
send_request(request, fn, account)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/request_utils.py:149`.

### `request_utils.cancel_request`

```python
cancel_request(token)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/request_utils.py:181`.

## tl

### `tl.MAX_SIZE`

```python
MAX_SIZE = 16 * 1024 * 1024
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:12`.

### `tl.MAX_VECTOR`

```python
MAX_VECTOR = 1000000
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:13`.

### `tl.MAX_DEPTH`

```python
MAX_DEPTH = 128
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:14`.

### `tl.TLObject`

```python
class TLObject
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:17`.

### `tl.TLObject.serialize`

```python
serialize(self)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:27`.

### `tl.object`

```python
object(name, /, **fields)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:31`.

### `tl.dumps`

```python
dumps(value)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:122`.

### `tl.loads`

```python
loads(data, result_type='Object')
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:220`.

### `tl.request_type`

```python
request_type(request)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/tl.py:230`.

## ui.alert

### `ui.alert.ALERT_TYPE_MESSAGE`

```python
ALERT_TYPE_MESSAGE = 0
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:6`.

### `ui.alert.ALERT_TYPE_SPINNER`

```python
ALERT_TYPE_SPINNER = 1
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:7`.

### `ui.alert.ALERT_TYPE_LINE_PROGRESS`

```python
ALERT_TYPE_LINE_PROGRESS = 2
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:8`.

### `ui.alert.BUTTON_POSITIVE`

```python
BUTTON_POSITIVE = -1
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:9`.

### `ui.alert.BUTTON_NEGATIVE`

```python
BUTTON_NEGATIVE = -2
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:10`.

### `ui.alert.BUTTON_NEUTRAL`

```python
BUTTON_NEUTRAL = -3
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:11`.

### `ui.alert.AlertDialogBuilder`

```python
class AlertDialogBuilder
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:14`.

### `ui.alert.AlertDialogBuilder.__init__`

```python
__init__(self, context=None, progress_style=ALERT_TYPE_MESSAGE, resources_provider=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:15`.

### `ui.alert.AlertDialogBuilder.set_title`

```python
set_title(self, title)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:30`.

### `ui.alert.AlertDialogBuilder.set_message`

```python
set_message(self, message)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:31`.

### `ui.alert.AlertDialogBuilder.set_positive_button`

```python
set_positive_button(self, text, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:32`.

### `ui.alert.AlertDialogBuilder.set_negative_button`

```python
set_negative_button(self, text, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:34`.

### `ui.alert.AlertDialogBuilder.set_neutral_button`

```python
set_neutral_button(self, text, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:36`.

### `ui.alert.AlertDialogBuilder.set_on_dismiss_listener`

```python
set_on_dismiss_listener(self, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:38`.

### `ui.alert.AlertDialogBuilder.set_on_cancel_listener`

```python
set_on_cancel_listener(self, listener=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:39`.

### `ui.alert.AlertDialogBuilder.create`

```python
create(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:41`.

### `ui.alert.AlertDialogBuilder.get_dialog`

```python
get_dialog(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:42`.

### `ui.alert.AlertDialogBuilder.show`

```python
show(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:44`.

### `ui.alert.AlertDialogBuilder.dismiss`

```python
dismiss(self)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:76`.

### `ui.alert.AlertDialogBuilder.get_context`

```python
get_context(self)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:82`.

### `ui.alert.AlertDialogBuilder.set_view`

```python
set_view(self, view, height=-2)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:83`.

### `ui.alert.AlertDialogBuilder.set_items`

```python
set_items(self, items, listener=None, icons=None)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:84`.

### `ui.alert.AlertDialogBuilder.set_progress`

```python
set_progress(self, progress)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:91`.

### `ui.alert.AlertDialogBuilder.get_button`

```python
get_button(self, button_type)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:97`.

### `ui.alert.AlertDialogBuilder.set_top_image`

```python
set_top_image(self, res_id, background_color)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:98`.

### `ui.alert.AlertDialogBuilder.set_top_drawable`

```python
set_top_drawable(self, drawable, background_color)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:99`.

### `ui.alert.AlertDialogBuilder.set_top_animation`

```python
set_top_animation(self, res_id, size, auto_repeat, background_color, layer_colors=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:100`.

### `ui.alert.AlertDialogBuilder.set_top_animation_is_new`

```python
set_top_animation_is_new(self, is_new)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:101`.

### `ui.alert.AlertDialogBuilder.set_blurred_background`

```python
set_blurred_background(self, blur, blur_behind_if_possible=True)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:102`.

### `ui.alert.AlertDialogBuilder.set_dim_enabled`

```python
set_dim_enabled(self, enabled)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:103`.

### `ui.alert.AlertDialogBuilder.set_dialog_button_color_key`

```python
set_dialog_button_color_key(self, theme_key)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:104`.

### `ui.alert.AlertDialogBuilder.make_button_red`

```python
make_button_red(self, button_type)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:105`.

### `ui.alert.AlertDialogBuilder.set_on_back_button_listener`

```python
set_on_back_button_listener(self, listener=None)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:106`.

### `ui.alert.AlertDialogBuilder.set_cancelable`

```python
set_cancelable(self, cancelable)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:107`.

### `ui.alert.AlertDialogBuilder.set_canceled_on_touch_outside`

```python
set_canceled_on_touch_outside(self, cancel)
```

**С отличиями.** Текстовые Qt-диалоги; callback получает Python builder, не Java AlertDialog. `sdk/ui/alert.py:108`.

### `ui.alert.AlertDialogBuilder.set_message_text_view_clickable`

```python
set_message_text_view_clickable(self, clickable)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/alert.py:109`.

## ui.bulletin

### `ui.bulletin.DURATION_SHORT`

```python
DURATION_SHORT = 1500
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:4`.

### `ui.bulletin.DURATION_LONG`

```python
DURATION_LONG = 2750
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:5`.

### `ui.bulletin.DURATION_PROLONG`

```python
DURATION_PROLONG = 5000
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:6`.

### `ui.bulletin.BulletinHelper`

```python
class BulletinHelper
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:9`.

### `ui.bulletin.BulletinHelper.show_info`

```python
show_info(cls, message, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:11`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_error`

```python
show_error(cls, message, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:15`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_success`

```python
show_success(cls, message, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:17`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_simple`

```python
show_simple(cls, text, icon_res_id=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:19`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_two_line`

```python
show_two_line(cls, title, subtitle, icon_res_id=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:21`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_copied_to_clipboard`

```python
show_copied_to_clipboard(cls, message=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:24`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_link_copied`

```python
show_link_copied(cls, is_private_link_info=False, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:27`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_file_saved_to_gallery`

```python
show_file_saved_to_gallery(cls, is_video=False, amount=1, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:30`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_file_saved_to_downloads`

```python
show_file_saved_to_downloads(cls, file_type_enum_name='UNKNOWN', amount=1, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:33`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_with_button`

```python
show_with_button(cls, text, icon_res_id, button_text, on_click, fragment=None, duration=DURATION_PROLONG)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:36`.

Декораторы: `@classmethod`.

### `ui.bulletin.BulletinHelper.show_undo`

```python
show_undo(cls, text, on_undo, on_action=None, subtitle=None, fragment=None)
```

**С отличиями.** Текст отображается нативным toast; Android fragment/drawable не используются. `sdk/ui/bulletin.py:45`.

Декораторы: `@classmethod`.

## ui.settings

### `ui.settings.Switch`

```python
class Switch
```

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся. `sdk/ui/settings.py:9`.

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся. `sdk/ui/settings.py:21`.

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся. `sdk/ui/settings.py:33`.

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся. `sdk/ui/settings.py:45`.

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся. `sdk/ui/settings.py:58`.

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся. `sdk/ui/settings.py:63`.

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

**С отличиями.** Стандартные поля отображаются; Android drawable, long-click, вложенные экраны и маски не переносятся. `sdk/ui/settings.py:68`.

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

### `ui.settings.Custom`

```python
class Custom
```

**Недоступно.** Android View/UItem factories нельзя передать в Qt. `sdk/ui/settings.py:86`.

### `ui.settings.Custom.__init__`

```python
__init__(self, **kwargs)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/settings.py:87`.

### `ui.settings.SimpleSettingFactory`

```python
class SimpleSettingFactory
```

**Недоступно.** Android View/UItem factories нельзя передать в Qt. `sdk/ui/settings.py:90`.

### `ui.settings.SimpleSettingFactory.__init__`

```python
__init__(self, create_view, bind_view, **kwargs)
```

**Недоступно.** Вызов явно поднимает UnsupportedAPIError; заглушка не выполняет операцию. `sdk/ui/settings.py:91`.

## update_utils

### `update_utils.register`

```python
register(plugin)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/update_utils.py:11`.

### `update_utils.unregister`

```python
unregister(plugin)
```

**Работает.** Реализовано в Desktop SDK; описание поведения — в тематической документации. `sdk/update_utils.py:17`.
