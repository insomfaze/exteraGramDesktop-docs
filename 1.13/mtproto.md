---
title: "MTProto"
nav_order: 5
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# MTProto API 1.3

`tl` содержит все 2634 конструктора и метода из `tdesktop/Telegram/SourceFiles/mtproto/scheme/api.tl`.
Это схема именно данного клиента. После обновления схемы запускайте `python tools/generate_tl_schema.py`.
SHA-256 исходника хранится в `tl.SCHEMA_SHA256`. Схема и бинарник поставляются вместе.

## Объекты и запросы

```python
import tl
from client_utils import send_request

request = tl.object('users.getUsers', id=[tl.object('inputUserSelf')])

def received(users, error):
    if error:
        print(error.code, error.text)
    else:
        print(users[0].id, users[0].first_name)

token = send_request(request, received, account=0)
```

`tl.object(name, **fields)` и `{'_': name, ...}` взаимозаменяемы. `TLObject` — dict с доступом
через атрибуты. Namespace в имени пишется через точку: `messages.getHistory`. Это не Java
`TLRPC.TL_messages_getHistory`. Для `name` как поля используйте `tl.object('inputFile', name=...)`.

`flags`/`flags2` вычисляются из optional fields заново, включая изменённые decoded objects/dict copies;
ручные flag words не включают поля сами по себе. Связанные одним битом payload fields задаются вместе.
Пропущенное optional-поле отличается от `False`/`0`/`''`. Значения `long` — знаковые 64-bit Python int,
`bytes`/`int128`/`int256` — bytes. Entities — обычные TL objects. Векторы — list/tuple.
`Bool` в ответе — Python bool, `Vector<T>` — list. Неизвестные поля, типы, constructor IDs,
лишние/обрезанные bytes, некорректные flags и выход за диапазон вызывают ошибки.

`tl.dumps/loads` доступны отдельно от клиента. Поддержаны gzip-packed ответы с ограничением
распакованного размера, вложенность до 128, payload до 16 MiB и vectors до 1 000 000 элементов.
Это лимиты SDK; сервер может иметь более строгие ограничения.

## Транспорт и callbacks

Запрос отправляется через **существующий MTP::Instance выбранного аккаунта**: соединения,
авторизация, layer, request IDs и доставка принадлежат Desktop. Отдельная сессия не создаётся.
Ответ декодируется согласно return type метода. Вложенные invoke wrappers наследуют return type query.
Raw API не обходит права аккаунта, серверные лимиты и требования access_hash/file_reference.

Callback `(response, error)` вызывается в UI thread с захваченными account/plugin contexts.
`error` — `RPCError` с `code`, `text`, `description`; parse failure — `RESPONSE_PARSE_FAILED`,
недоступный аккаунт — `ACCOUNT_UNAVAILABLE`, отмена хуком — `PLUGIN_CANCELLED`.
Не делайте длительную работу и не ждите синхронно UI из callback.

`send_request` возвращает локальный token; `request_utils.cancel_request(token)` отменяет pending
native request. При unload callback автоматически отменяется вместе с запросом. Отмена не
откатывает уже принятую сервером операцию. Ошибки, которые transport передал callback,
не превращаются SDK в бесконечные автоматические retries.

Raw responses не импортируются автоматически в модель Desktop. Для обычной отправки/редактирования
предпочитайте helpers: они используют штатный pipeline и обновляют интерфейс клиента.

## Хуки запросов

```python
from base_plugin import HookResult, HookStrategy

def on_plugin_load(self):
    self.add_hook('messages.getHistory', priority=10)

def pre_request_hook(self, name, account, request):
    request.limit = min(request.limit, 50)
    return HookResult(HookStrategy.MODIFY, request=request)
```

`add_hook(name, match_substring=False, priority=0)` регистрирует pre/post hooks. Совпадает TL method name,
при регистрации также принимается Android alias `TL_messages_getHistory`.
больший приоритет вызывается раньше. Несколько совпадений одного плагина дают один вызов.
`remove_hook(name)` снимает регистрацию, unload снимает все.

`pre_request_hook(name, account, request)` работает до владения запросом MTProto.
`post_request_hook(name, account, response, error)` — до вызова native callback.
DEFAULT игнорирует мутации переданной копии, MODIFY применяет проверенный объект,
MODIFY_FINAL останавливает цепочку, CANCEL даёт ошибку отмены.
Pre hook сохраняет исходный тип метода; post response сохраняет ожидаемый return type.
Для post используются `HookResult(response=...)` или `HookResult(error=...)`.

Граница охватывает layer API requests в UI thread, включая штатные запросы клиента и SDK.
Protocol/handshake сообщения и отправки из других потоков исключены. Вложенные запросы,
которые достигают native boundary синхронно во время выполнения hook, не перехватываются повторно.
Асинхронно поставленный запрос проходит хуки заново; callbacks должны избегать бесконечных цепочек.
Исключение или невалидный результат отдельного хука логируется, остаётся предыдущее валидное значение.
