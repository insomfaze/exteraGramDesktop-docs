---
search: false
---

# MTProto

Модуль `tl` содержит всю схему Telegram API этого клиента: 2634 конструктора и метода. Через
`send_request` плагин вызывает любой метод API от имени аккаунта.

## Запрос

```python
import tl
from client_utils import send_request

request = tl.object("users.getUsers", id=[tl.object("inputUserSelf")])

def received(users, error):
    if error:
        self.log(f"{error.code} {error.text}")
    else:
        self.log(users[0].first_name)

token = send_request(request, received, account=0)
```

- `tl.object(name, **fields)` и словарь `{"_": name, ...}` взаимозаменяемы. Пространство имён
  пишется через точку: `messages.getHistory`. Если поле называется `name`, передавайте его так:
  `tl.object("inputFile", name=...)`.
- Ответ — `TLObject`: словарь с доступом через атрибуты (`users[0].first_name`).
- Запрос идёт через соединение самого клиента, отдельная сессия не создаётся. Права аккаунта, лимиты
  Telegram, `access_hash` и `file_reference` действуют как обычно.

## Типы

| Тип TL | В Python |
|---|---|
| `int`, `long` | `int` (`long` — знаковое 64-битное) |
| `bytes`, `int128`, `int256` | `bytes` |
| `Bool` | `bool` |
| `Vector<T>` | `list` или `tuple` |
| объекты | `TLObject` или `dict` с ключом `_` |

- `flags` и `flags2` считаются автоматически по заполненным необязательным полям. Отсутствующее
  поле — это не то же самое, что `False`, `0` или `""`.
- Неизвестные поля и типы, неверные флаги и выход за диапазон вызывают ошибку.
- `tl.dumps(obj)` и `tl.loads(data)` сериализуют объекты без отправки.
- Лимиты SDK: вложенность до 128, ответ до 16 МиБ, вектор до 1 000 000 элементов.

## Ответ и ошибки

Колбэк `(response, error)` вызывается в UI-потоке. Долгую работу из него выносите в очередь.

`error` — `RPCError` с полями `code`, `text`, `description`. Кроме ошибок Telegram бывают:

| `text` | Причина |
|---|---|
| `RESPONSE_PARSE_FAILED` | Ответ не разобрался по схеме |
| `ACCOUNT_UNAVAILABLE` | Аккаунта нет или он вышел |
| `PLUGIN_CANCELLED` | Запрос отменил хук плагина |

`request_utils.cancel_request(token)` отменяет запрос, который ещё не выполнен. При выгрузке плагина
его запросы отменяются сами. Отмена не откатывает то, что сервер уже сделал. Повторных попыток SDK
не делает.

Ответы сырых запросов не попадают в данные клиента: интерфейс не обновится. Для обычной отправки и
редактирования сообщений используйте функции из [Аккаунты и сообщения](./client.md).

## Хуки запросов

Плагин может видеть и менять запросы клиента и других плагинов до отправки и ответы до обработки.

```python
from base_plugin import HookResult, HookStrategy

def on_plugin_load(self):
    self.add_hook("messages.getHistory", priority=10)

def pre_request_hook(self, name, account, request):
    request.limit = min(request.limit, 50)
    return HookResult(HookStrategy.MODIFY, request=request)

def post_request_hook(self, name, account, response, error):
    return HookResult()
```

- `add_hook(name, match_substring=False, priority=0)` подписывает на метод. Имя в стиле Android
  (`TL_messages_getHistory`) тоже принимается. Больший `priority` вызывается раньше.
  `remove_hook(name)` снимает подписку, выгрузка снимает все.
- `pre_request_hook` — до отправки: `MODIFY` с `request=...` заменяет запрос, `CANCEL` отменяет его
  с ошибкой `PLUGIN_CANCELLED`.
- `post_request_hook` — до того, как ответ получит отправитель: `HookResult(..., response=...)` или
  `HookResult(..., error=...)` подменяют результат.
- `MODIFY_FINAL` применяет изменение и останавливает цепочку. Изменения без `MODIFY` не применяются.
- Тип запроса и тип ответа менять нельзя. Ошибка или неверный результат одного хука пишется в лог,
  остаётся предыдущее значение.
- Перехватываются запросы из UI-потока, включая запросы самого клиента. Служебные сообщения протокола
  и запросы из других потоков не перехватываются. Запрос, отправленный из хука, снова пройдёт через
  хуки: следите, чтобы не получилось бесконечной цепочки.
