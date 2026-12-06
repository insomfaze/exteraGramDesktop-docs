---
search: false
---

# Вспомогательные модули

## Файлы: file_utils

```python
from file_utils import get_files_dir, read_file, write_file, ensure_dir_exists, list_dir

folder = get_files_dir()
ensure_dir_exists(folder)
write_file(folder + "/notes.txt", "Привет")
self.log(read_file(folder + "/notes.txt"))
```

| Функция | Что делает |
|---|---|
| `get_plugins_dir()` | Папка плагинов (в данных приложения, а не рядом с EXE) |
| `get_cache_dir()`, `get_files_dir()`, `get_images_dir()`, `get_videos_dir()`, `get_audios_dir()`, `get_documents_dir()` | Папки `_data/<вид>` внутри папки плагинов; создаются при обращении |
| `read_file(path)` / `read_file_bytes(path)` | Прочитать как UTF-8 `str` / `bytes` |
| `write_file(path, content)` / `write_file_bytes(path, content)` | Записать |
| `delete_file(path)` | Удалить; `False`, если файла нет |
| `ensure_dir_exists(path)` | Создать папку |
| `list_dir(path, recursive=False, include_files=True, include_dirs=False, extensions=None)` | Отсортированный список полных путей; для несуществующей папки — пустой |

- Родительская папка файла автоматически не создаётся: вызовите `ensure_dir_exists`.
- Ошибки чтения и записи выбрасываются как обычные исключения Python.
- `extensions` сравниваются с учётом регистра.

## Лог: log_utils

```python
from log_utils import get_logger, LogLevel

log = get_logger("example")
log.level = LogLevel.DEBUG
log.info("Результат: %s", "орёл")
with log.timed("загрузка"):
    ...
```

- `self.log(message)` в плагине пишет в лог клиента с ID плагина, `self.logger` — готовый логгер.
- Уровни: `VERBOSE`, `DEBUG`, `INFO`, `WARNING`, `ERROR`, `OFF`.
- Методы: `verbose`, `debug`, `info`, `warning`, `error`, `exception`, `log`, `child` (вложенный
  логгер), `dump` (короткое представление объекта), `timed` (замер времени блока).
- `add_handler(fn)` / `remove_handler(fn)` подключают свой обработчик; он получает `LogRecord` с полями
  `level`, `tag`, `message`, `location`, `tb`, `created`.

## Разбор текста

- `extera_utils.text_formatting`: парсеры `HTML` и `Markdown`, `parse_text`, `RawEntity`, `TLEntityType`,
  `add_surrogates` / `remove_surrogates`.
- `markdown_utils.parse_markdown(text)`: отдельный строгий парсер, возвращает `ParsedMessage(text, entities)`.

Entities — словари с полями `_`, `offset`, `length` и дополнительными по типу. Смещения в единицах UTF-16.
`TLEntityType` из этих двух модулей — разные типы, не смешивайте их.

## Остальное

- `extera_utils.metadata_parser.get_metadata(path)` читает метаданные из исходника Android-плагина,
  не выполняя его. Пригодится при переносе плагинов с Android.
- `intents.IntentsManager.parse(url)` разбирает URL на scheme, host, path и query.
- Жизненный цикл: для плагина достаточно `register_cleanup`, `stop_event`, `run_on_queue` и
  `run_on_ui_thread` ([Хуки и жизненный цикл](./hooks.md#жизненный-цикл)). Модуль
  `extera_utils.lifecycle` — внутренняя часть SDK.
