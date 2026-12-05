---
title: "Нативный мост"
nav_order: 19
---

# Нативный мост

`_desktop_bridge` — встроенный CPython-модуль, регистрируемый до `Py_Initialize`.
Плагинам следует пользоваться Python helpers, а не приватными функциями моста напрямую.

| Нативная функция | Аргументы | Результат |
|---|---|---|
| `get_selected_account` | нет | int; `-1`, если активного аккаунта ещё нет |
| `server_time` | нет | server-adjusted timestamp, секунды |
| `run_on_main_thread` | callable, delay_ms=0 | `None`; callback ставится в Qt event loop |
| `get_directory` | `plugins/cache/files/images/videos/audios/documents` | строка пути |
| `configure_local_pins` | owner_token, enabled, limit | локальный слой закрепов; сразу в UI-потоке, иначе через event loop |
| `copy_to_clipboard` | str | асинхронно устанавливает clipboard text |
| `show_toast` | str | асинхронный текстовый toast активного окна |
| `show_action_toast` | text, button, duration_ms, callback | native toast с действием |
| `show_alert` | title, message, positive, negative, neutral, callback, options_json="{}" | числовой handle; choices/progress/policies |
| `close_alert` | handle | асинхронное закрытие |
| `set_alert_progress` | handle, 0..100 | обновление индикатора |
| `send_text` | account, Desktop PeerId, plain_text, reserved_parse_mode, entities_json="[]", options_json="{}" | `None`; асинхронная постановка |
| `send_photo/document/video/audio` | account, Desktop PeerId, file_path, plain_caption, reserved_parse_mode, entities_json="[]", options_json="{}" | `None`; асинхронная постановка |
| `log` | str | Qt debug log |
| `send_request` | account, serialized_tl_hex, callback(reply_hex, error_json) | локальный token |
| `cancel_request` | token | отмена pending request |
| `client_query` | account, operation, params_json, callback(value_json, error_string) | асинхронная модель/действие |
| `add_menu_item/remove_menu_item` | внутренние legacy-аргументы | legacy no-op; не рабочее публичное API |

Публичные menu/file/URL регистрации хранятся в Python, а native точки запрашивают их при открытии.
Legacy `add_menu_item/remove_menu_item` в приватном мосте не используются этими API.
Непосредственные вызовы приватного моста не дают гарантий высокого уровня.

Текущая сборка динамически загружает Python 3.11 DLL. Путь `PythonHome` в host пока привязан
к установленному Python на машине разработки; автономный дистрибутив interpreter и переносимость
на чужой ПК этим SDK не обеспечиваются.

## Entities JSON

Массив объектов:

```json
[{"_":"messageEntityBold","offset":0,"length":4}]
```

Поддержаны bold/italic/underline/strike/code/pre/textUrl/spoiler/blockquote.
Для pre используется `language`, для textUrl — `url`. Границы проверяются относительно UTF-16 Qt-строки.
Helpers разбирают HTML/Markdown до вызова моста; `reserved_parse_mode` оставлен для старой сигнатуры.
Он не является вторым независимым parser в C++.

## Потоки и память

Основной interpreter освобождает GIL между вызовами плагинов. Нативные точки входа в Python
получают GIL через RAII, UI callbacks — через `PyGILState_Ensure/Release`.
При остановке host отменяет lifecycle scopes, завершает SDK workers, отключает подписки
и timers, после чего финализирует Python. Произвольные потоки, созданные самим плагином,
должен завершить автор плагина в cleanup; host не прерывает Python-код принудительно.

JSON-мост рекурсивно преобразует `dict/list/str/bool/int/float/None` с ограничением глубины.
Не передавайте Qt, Java, произвольные Python instances или циклические контейнеры как hook data.
64-битные Telegram идентификаторы передавайте строками. Python tuples и специальные классы
не являются форматом старого JSON API. Новый TL-мост передаёт wire bytes через hex, сохраняет int64
и не использует QJson для TL payloads. См. [mtproto.md](mtproto.md).

## Чего этот мост не делает

Не предоставляет указатели C++ памяти, Java classloader, Xposed или reflection.
Не выполняет Android runtime interception: нативные counterpart hooks и их границы описаны
в [native-services.md](native-services.md). TL-сериализация выполняется Python-кодеком по схеме клиента;
мост отвечает за передачу в MTP::Instance и native callbacks.
