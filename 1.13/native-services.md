---
title: "Нативные сервисы"
nav_order: 6
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Нативные сервисы SDK 1.3

## Данные и аккаунты

`desktop_client` предоставляет `get_accounts(fn)`, `get_account(fn, account=...)`,
`get_peer(peer_id, fn, account=...)`, `get_message(peer_id, message_id, fn, account=...)`,
`open_chat(peer_id, fn, account=...)`, `edit_message(...)`.
Callback всегда `(value, error)` в UI thread. Возвращаемый managed callback можно отменить;
это подавляет доставку результата, но не откатывает отправленное действие.
Все model reads выполняются в UI thread, Qt pointers никогда не передаются в Python.

`get_peer` возвращает `peer_id`, `name`, `username`, `input_peer` (готовый TL InputPeer с access_hash).
`get_message` возвращает `peer_id`, `message_id`, `text`, `has_media`.
Это snapshot **загруженной** модели: нет peer/message — `PEER_NOT_LOADED`/`MESSAGE_NOT_LOADED`.
Для загрузки с сервера используйте raw requests. IDs в JSON boundary передаются строками,
в Python преобразуются в int без потери точности.

`DesktopClient(account)` привязывает методы к аккаунту и добавляет `get_me`, `get_contacts`,
`resolve_username`, `get_history(peer_id, fn, limit=50, offset_id=0)`, `send_request/cancel_request`.
`get_history` сначала разрешает загруженный peer; отмена его первоначального query handle
не отменяет уже отправленный второй запрос, но unload плагина отменяет обе стадии.
`getCurrentTime()` использует server-adjusted clock Desktop; `getCurrentTimeMillis()` имеет
секундную точность. Открытие чата требует активного окна того же аккаунта и не переключает аккаунт.

`get_messages_controller`, `get_contacts_controller`, `get_connections_manager`, `get_user_config`,
`get_messages_storage`, `get_account_instance` возвращают этот **DesktopClient**, а не Java proxy.
Их Android-методы не считаются перенесёнными из-за совпадения имени factory.
Прямой доступ к SQLite/storage/private C++ fields через эти адаптеры отсутствует.
Media/location/notifications/download/secret-chat Android controllers не эмулируются;
для серверных операций есть полный raw API, для локальных — только описанные native services.

## Меню

```python
from base_plugin import MenuItemData, MenuItemType
from desktop_client import get_message

def on_plugin_load(self):
    self.menu_id = self.add_menu_item(MenuItemData(
        MenuItemType.MESSAGE_CONTEXT_MENU, 'Inspect message',
        on_click=lambda ctx: get_message(ctx['peer_id'], ctx['message_id'],
            lambda value, error: self.log(value or error), account=ctx['account']),
        condition=lambda ctx: ctx['message_id'] > 0))
```

Подключены MESSAGE_CONTEXT_MENU, DRAWER_MENU, MAIN_MENU, CHAT_ACTION_MENU, PROFILE_ACTION_MENU.
Drawer/main располагаются в главном боковом меню. Context содержит account, peer_id, message_id;
для общего меню IDs равны 0. Сортировка по priority (больший раньше), callback и callable condition
исполняются в контексте плагина/аккаунта. `remove_menu_item(id)` и unload снимают регистрацию.
Клик по старому открытому меню после unload не вызывает плагин.
MVEL conditions, long-click, Android icon resources и subtext не отображаются.
Переоткройте уже открытое главное меню после регистрации/снятия пункта.

## События

`get_notification_center(account)` возвращает account-scoped NotificationCenter.
`addObserver(observer, event)` принимает callable `(event, account, args)` либо экземпляр
NotificationCenterDelegate с `didReceivedNotification`. `removeObserver(observer, event)` снимает его.
События — TL constructor names, например `updateNewMessage`, контейнеры — `updates`.
Android integer event constants не переносятся. Args для update содержат один полный TLObject.
`postNotificationName(event, *args)` ставит пользовательское событие в UI queue.
Observers очищаются при unload; один аккаунт не получает события другого.

## Файлы

```python
from file_utils import FilesController

def on_plugin_load(self):
    self.file_secret = self.add_file_hook(FilesController.FileInfo(
        'example', lambda args: self.log(args.file.read_text(encoding='utf-8'))))
```

`FileInfo(ext, on_click)` регистрирует расширение; register/add_file_hook возвращает secret.
`unregister/remove_file_hook(ext, secret)` проверяет secret. `plugin` и `eaf` зарезервированы.
Путь — pathlib.Path, message — dict с account/peer_id/message_id, activity/fragment — None.
Точка вызова — ResolveDocument, place — UNKNOWN. Если файла ещё нет, запускается штатное
скачивание; после загрузки откройте файл повторно. Android screen filters/drawables не поддержаны.
Unload снимает регистрацию; обычная обработка не зарегистрированных расширений сохраняется.

## URL

`IntentsManager.HandlerInfo(callback, scheme=..., host=..., path='/item/{id}', priority=0)`
и `new_global_before_handler/new_global_after_handler` регистрируют обработчики **tg/internal URL**.
`BasePlugin.add_intent_hook(info, IntentHookType.BEFORE/AFTER)` добавляет автоматический cleanup.
Handle имеет `.unhandle()`, также поддержан `remove_intent_hook(handle_or_id)`.
Before callback возвращает True, чтобы обработать URL самостоятельно. After вызывается после dispatch,
а не после завершения асинхронной навигации. При passcode lock hooks не вызываются.
Callback именованными параметрами получает url/intent (строку), scheme, host, path, query_args
и decoded именованные path args. Меньший priority вызывается раньше, как в Android IntentsManager.
Android action/flags/MIME/categories и перехват всех внешних http(s) открытий не реализованы.

## Дополнения UI

`AlertDialogBuilder.set_items(items, listener)` показывает native list, callback `(builder, index)`.
`ALERT_TYPE_SPINNER/ALERT_TYPE_LINE_PROGRESS` показывают индикатор; `set_progress(0..100)`
обновляет прогресс. Поддержаны cancelable и outside-click policies, cleanup закрывает диалог.
Android View/Drawable/Lottie, widget handles, theme keys и отдельный Android Back callback исключены.

`BulletinHelper.show_with_button(text, icon, button_text, on_click, duration=...)` даёт native toast
с действием; Android icon игнорируется. `show_undo(text, on_undo, on_action=...)` вызывает Undo
при клике либо on_action после 5 секунд. Замена toast другим не ускоряет этот timeout.
Unload подавляет callbacks, поэтому не используйте отложенный on_action как единственный механизм
сохранения данных при завершении приложения. Эти callbacks не делают автоматический rollback операции.
