---
title: "Аккаунты и сообщения"
nav_order: 4
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Сообщения и аккаунты

## Адресация

`get_selected_account()` возвращает индекс активного аккаунта Desktop. До готовности аккаунта
выбрасывается `RuntimeError`. Индексы не обязаны быть непрерывными и не являются Telegram user IDs.

`account_scope(account)` устанавливает временный контекст через `contextvars`.
В хуках контекст задаётся автоматически. Вспомогательные функции выбирают аккаунт в порядке:
явный аргумент → аккаунт текущего хука → активный в интерфейсе. Очереди сохраняют контекст при постановке.

```python
from client_utils import get_client

def on_send_message_hook(self, account, params):
    client = get_client(account)
    # Только если действительно требуется ОТДЕЛЬНОЕ сообщение:
    # client.send_text(params["peer_id"], "Another message")
```

`peer` — положительный внутренний **Desktop PeerId**, например `peer_id` из хука.
Для групп и каналов это не голый chat/channel ID. Отрицательные Android dialog IDs и Bot API `-100…`
не принимаются: SDK не угадывает получателя. Peer должен уже быть известен текущей сессии клиента.
Резолвинга username/access_hash по сети в этих helpers нет.

## Функции

```python
send_text(peer, text, *, account=None, parse_mode=None)
send_photo(peer, file_path, caption="", high_quality=False, *, account=None, parse_mode=None)
send_document(peer, file_path, caption="", *, account=None, parse_mode=None)
send_video(peer, file_path, caption="", *, account=None, parse_mode=None)
send_audio(peer, file_path, caption="", *, account=None, parse_mode=None)
send_message({"peer": peer, "message": text}, parse_mode=None, *, account=None)
```

Те же методы есть у `AccountClient`, который хранит явный индекс аккаунта.
`send_message` также принимает aliases `peer_id`/`text`.
Поддержаны kwargs `reply_to`/`reply_to_msg_id`, `topic_id`, `silent`, `schedule_date`/`scheduleDate`,
`clear_draft`, `spoiler`, `invert_caption`, `disable_web_page_preview`/`no_webpage`.
`notify` инвертируется в silent. IDs/dates — неотрицательные 32-bit int, переключатели — bool.
Неизвестные kwargs отклоняются. Preview option относится к тексту, spoiler — к медиа.
Для `send_photo(high_quality=True)` используйте `send_document`, если нужен исходный файл.

Медиа передаются штатному `ApiWrap::sendFiles`. Путь должен указывать на существующий локальный файл.
Нативная подготовка определяет доступные типы/кодеки; это не реализация Android MediaMetadataRetriever.

Отправка ставится в очередь UI и возвращает `None`. Это **не квитанция сервера**: нет result callback,
ID сообщения или гарантии доставки. Если сессия/peer исчезли к выполнению, отправка не происходит.
SDK проверяет типы, пути и поддержанные kwargs, но не подтверждает наличие peer синхронно.

## Форматирование

`parse_mode=None` — текст без разбора. `HTML` и `Markdown` поддерживаются без учёта регистра.
Android Markdown использует `*жирный*`, `_курсив_`, `__подчёркнутый__`, `~зачёркнутый~`,
`||спойлер||`, обратные кавычки, code blocks и ссылки. Это не GitHub Markdown `**bold**`.

```python
send_text(peer, "<b>Привет</b> <a href='https://example.org'>ссылка</a>",
          account=account, parse_mode="HTML")
```

Разбор возвращает entities с offsets/length в UTF-16, как Telegram. Поддержана нативная передача
bold/italic/underline/strike/code/pre/text link/spoiler/обычного blockquote.
Отправка custom emoji и collapsed blockquote пока отклоняется явно.
Парсеры доступны отдельно: `extera_utils.text_formatting` и `markdown_utils`.
`to_tlrpc_object()` возвращает Desktop Python data object, не Java TLRPC.

## Очереди

`run_on_queue(fn, queue_name=PLUGINS_QUEUE, delay=0)` возвращает управляемый callback с `.cancel()`.
`get_queue_by_name(name)` возвращает очередь или `None` для неизвестного имени.
Каждая очередь — отдельный последовательный Python worker. Доступны имена
`STAGE_QUEUE`, `GLOBAL_QUEUE`, `CACHE_CLEAR_QUEUE`, `SEARCH_QUEUE`, `PHONE_BOOK_QUEUE`,
`THEME_QUEUE`, `EXTERNAL_NETWORK_QUEUE`, `PLUGINS_QUEUE`.
Эти имена не предоставляют доступ к соответствующим Java DispatchQueue или внутренним Qt-очередям.

Задержка задаётся в миллисекундах. Задачи с одинаковым сроком не имеют обещанного порядка запуска;
готовые задачи одной очереди выполняются последовательно. Отмена не прерывает уже выполняемый Python-код.

## Редактирование и raw requests

`edit_message({'peer_id': ..., 'message_id': ...}, text=..., file_path=..., parse_mode=...,
callback=fn)` поддерживает текст и замену медиа через штатный native pipeline.
Для текста callback подтверждает результат запроса; для медиа `{'queued': True}` означает
постановку upload, а не квитанцию сервера. Сообщение должно быть загружено.

`send_request` со схемой клиента описан в [mtproto.md](mtproto.md).
Модель, observers и замена Java getters — в [native-services.md](native-services.md).
Java/Xposed/Android View и закрытые Java controller APIs не эмулируются.
