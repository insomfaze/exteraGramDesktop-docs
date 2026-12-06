---
title: "Вспомогательные модули"
nav_order: 8
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Вспомогательные модули

## file_utils

`get_plugins_dir()` — фактический корень плагинов host. На Windows он вычисляется из
`QStandardPaths::AppDataLocation` как `tdata/plugins`; не предполагайте, что он лежит рядом с EXE.
`get_cache_dir`, `get_files_dir`, `get_images_dir`, `get_videos_dir`, `get_audios_dir`,
`get_documents_dir` возвращают создаваемые каталоги `_data/<kind>` внутри этого корня.
Это каталоги SDK, а не Java FileLoader directories и не системная галерея Windows.

```python
read_file(path)                   # UTF-8 str
read_file_bytes(path)             # bytes
write_file(path, content)
write_file_bytes(path, content)
delete_file(path)                 # True; False, если файла нет
ensure_dir_exists(path)
list_dir(path, recursive=False, include_files=True, include_dirs=False, extensions=None)
```

`list_dir` возвращает отсортированные полные пути. `extensions` — список suffix, чувствительных к регистру,
как в Android helper. Для отсутствующего каталога возвращается пустой список.
Ошибки чтения/записи и удаления, кроме отсутствующего файла, выбрасываются.
Функции не создают родительский каталог файла автоматически: вызовите `ensure_dir_exists`.
`FilesController.register/unregister` и Android-иконки/обработчики файлов недоступны.

## Логирование

`android_utils.log(value)` пишет в нативный Qt log, а при запуске вне host — в stdout.
`self.log(message)` добавляет ID плагина. `self.logger` — `log_utils.Logger`.

```python
from log_utils import get_logger, LogLevel
log = get_logger("example")
log.level = LogLevel.DEBUG
log.info("Result: %s", "heads")
with log.timed("work"):
    pass
```

Уровни: `VERBOSE=2`, `DEBUG=3`, `INFO=4`, `WARNING=5`, `ERROR=6`, `OFF=100`.
Доступны `verbose/debug/info/warning/error/exception/log`, `child`, `dump`, `timed`,
`add_handler/remove_handler`. Handler получает `LogRecord` с `level/tag/message/location/tb/created`.
Предотвращается рекурсивный повтор custom handler при логировании из него.
`dump` использует ограниченный Python repr, не Java reflection; объекты не обходятся как Android collections.

## Форматирование

`extera_utils.text_formatting` содержит перенесённые `HTML`, `Markdown`, `Parser`, `RawEntity`,
`TLEntityType`, `parse_text`, `add_surrogates/remove_surrogates` и вспомогательные функции.
`markdown_utils.parse_markdown` — отдельный строгий parser с результатом `ParsedMessage(text, entities)`.
Не смешивайте enum `TLEntityType` из двух модулей: это разные типы.
Возвращаемые entities — Python dict-like объекты с `_`, `offset`, `length` и дополнительными полями;
offsets/length измеряются в UTF-16 code units. Java `org.telegram.tgnet` не эмулируется.

## Lifecycle и caller

`extera_utils.lifecycle` переносит scopes, управляемые callbacks, `bind/bind_task/bind_request`,
`plugin_context`, `capture_scope`, `begin/stop/stop_all` и cleanup helpers.
Host управляет scopes автоматически; plugin authors обычно используют `register_cleanup`, `stop_event`
и готовые `run_on_queue/run_on_ui_thread`. Не вызывайте `stop_all` из обычного плагина.

`extera_utils.get_caller.get_plugin_id` возвращает `(location_prefix, plugin_id)`.
Для Desktop учитывается имя загруженного модуля; это диагностическая информация, не граница безопасности.

`extera_utils.metadata_parser.get_metadata(path)` читает literal metadata из Python-исходника через AST/tokenize,
не исполняя файл. Он сохраняет Android-формат metadata (включая строковое представление списков и
преобразование `min_version` в `app_version`), а не создаёт Desktop `metainfo.json` автоматически.

## URI и Android-only инструменты

`IntentsManager.parse(url)` разбирает scheme/host/path/query в Python-словарь.
Нативные Windows/Telegram URL routes этим не регистрируются. Android Intent handlers,
`extera_utils.classes` (JVM/Dex generation), reflection в `hook_utils` и Android DevServer недоступны.
Подробный список всех оригинальных имён и сигнатур — Android compatibility.
