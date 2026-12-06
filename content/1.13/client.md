---
search: false
---

# Аккаунты и сообщения

## Аккаунт

```python
from client_utils import get_selected_account, get_client, account_scope

account = get_selected_account()   # индекс активного аккаунта Desktop
client = get_client(account)       # AccountClient, привязанный к аккаунту
```

- Индекс аккаунта — это номер слота в клиенте, а не Telegram ID. Индексы могут идти не подряд.
  До входа в аккаунт `get_selected_account()` выбрасывает `RuntimeError`.
- Если аккаунт не указан явно, функции берут аккаунт текущего хука, а вне хука — активный в
  интерфейсе. `with account_scope(account):` задаёт аккаунт для блока кода. Очереди запоминают
  аккаунт в момент постановки задачи.

## Получатель

`peer` — **PeerId Desktop**: положительное число, например `peer_id` из хука отправки.

- Для групп и каналов это не голый ID чата и не Bot API ID вида `-100…`.
  Перевести Telegram ID в PeerId: `extera.client.Peer.from_telegram(...)` ([Platform SDK](./platform-sdk.md)).
- Получатель должен быть уже известен клиенту (есть в списке чатов или загружен). Поиск по username
  через сеть эти функции не делают: для этого есть `resolve` и [MTProto](./mtproto.md).

## Отправка

```python
from client_utils import send_text, send_photo, send_document

send_text(peer, "Привет")
send_text(peer, "<b>Жирный</b> текст", parse_mode="HTML")
send_photo(peer, r"C:\pictures\cat.jpg", caption="Кот")
send_document(peer, r"C:\files\report.pdf")
```

```python
send_text(peer, text, *, account=None, parse_mode=None)
send_photo(peer, file_path, caption="", high_quality=False, *, account=None, parse_mode=None)
send_document(peer, file_path, caption="", *, account=None, parse_mode=None)
send_video(peer, file_path, caption="", *, account=None, parse_mode=None)
send_audio(peer, file_path, caption="", *, account=None, parse_mode=None)
send_message({"peer": peer, "message": text}, parse_mode=None, *, account=None)
```

Те же методы есть у `AccountClient`. `send_message` дополнительно принимает:

| Параметр | Что делает |
|---|---|
| `reply_to` / `reply_to_msg_id` | Ответ на сообщение |
| `topic_id` | Топик форума |
| `silent` (или `notify=False`) | Без звука |
| `schedule_date` | Отложенная отправка, Unix-время |
| `clear_draft` | Очистить черновик |
| `disable_web_page_preview` / `no_webpage` | Без превью ссылки |
| `spoiler`, `invert_caption` | Для медиа: скрыть под спойлер, подпись над медиа |

Неизвестные параметры вызывают ошибку. Для фото в исходном качестве используйте `send_document`.

Отправка асинхронная: функция ставит сообщение в очередь и возвращает `None`. Это не подтверждение
сервера: ID сообщения и результата не будет. Если аккаунт или чат пропадут до отправки, сообщение не уйдёт.

## Форматирование

`parse_mode`: `None` (текст как есть), `"HTML"` или `"Markdown"`.

Markdown здесь в стиле Telegram, а не GitHub: `*жирный*`, `_курсив_`, `__подчёркнутый__`,
`~зачёркнутый~`, `||спойлер||`, `` `код` ``, блоки кода и ссылки `текст`.

Поддерживаются жирный, курсив, подчёркнутый, зачёркнутый, код, блок кода, ссылка, спойлер и цитата.
Кастомные эмодзи и сворачиваемые цитаты при отправке пока вызывают ошибку.
Смещения entities считаются в единицах UTF-16, как в Telegram. Парсеры доступны отдельно:
`extera_utils.text_formatting` и `markdown_utils` ([Вспомогательные модули](./utilities.md)).

## Редактирование

```python
from desktop_client import edit_message

edit_message({"peer_id": peer, "message_id": 123}, text="Исправлено",
             callback=lambda result, error: self.log(result or error))
```

Можно поменять текст (`text`, `parse_mode`) или медиа (`file_path`). Сообщение должно быть загружено
в клиент. Для текста колбэк приходит с ответом сервера; для медиа `{"queued": True}` значит только, что
загрузка файла началась.

## Фоновые очереди

```python
from client_utils import run_on_queue, PLUGINS_QUEUE

task = run_on_queue(lambda: self.log("в фоне"), queue_name=PLUGINS_QUEUE, delay=500)
task.cancel()
```

- Каждая очередь — отдельный поток, задачи в ней выполняются по одной. Задержка — в миллисекундах.
- Имена очередей: `PLUGINS_QUEUE` (по умолчанию), `GLOBAL_QUEUE`, `STAGE_QUEUE`, `CACHE_CLEAR_QUEUE`,
  `SEARCH_QUEUE`, `PHONE_BOOK_QUEUE`, `THEME_QUEUE`, `EXTERNAL_NETWORK_QUEUE`. Это просто разные
  потоки SDK, к очередям самого клиента они доступа не дают.
- `cancel()` не прерывает задачу, которая уже выполняется. Порядок задач с одинаковым временем запуска
  не гарантирован.

## Что дальше

- Любой метод Telegram API: [MTProto](./mtproto.md).
- Данные о чатах, сообщениях и истории, наблюдение за новыми сообщениями: [Нативные сервисы](./native-services.md),
  [Platform SDK](./platform-sdk.md).
