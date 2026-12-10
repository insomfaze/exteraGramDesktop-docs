# Helper modules

## Files: file_utils

```python
from file_utils import get_files_dir, read_file, write_file, ensure_dir_exists, list_dir

folder = get_files_dir()
ensure_dir_exists(folder)
write_file(folder + "/notes.txt", "Hello")
self.log(read_file(folder + "/notes.txt"))
```

| Function | What it does |
|---|---|
| `get_plugins_dir()` | Plugins folder (in the application data, not next to the EXE) |
| `get_cache_dir()`, `get_files_dir()`, `get_images_dir()`, `get_videos_dir()`, `get_audios_dir()`, `get_documents_dir()` | `_data/<kind>` folders inside the plugins folder; created on access |
| `read_file(path)` / `read_file_bytes(path)` | Read as UTF-8 `str` / `bytes` |
| `write_file(path, content)` / `write_file_bytes(path, content)` | Write |
| `delete_file(path)` | Delete; `False` if the file does not exist |
| `ensure_dir_exists(path)` | Create a folder |
| `list_dir(path, recursive=False, include_files=True, include_dirs=False, extensions=None)` | Sorted list of full paths; empty for a missing folder |

- The parent folder of a file is not created automatically: call `ensure_dir_exists`.
- Read and write errors are raised as regular Python exceptions.
- `extensions` are compared case-sensitively.

## Log: log_utils

```python
from log_utils import get_logger, LogLevel

log = get_logger("example")
log.level = LogLevel.DEBUG
log.info("Result: %s", "heads")
with log.timed("loading"):
    ...
```

- `self.log(message)` in a plugin writes to the client log with the plugin ID; `self.logger` is a ready
  logger.
- Levels: `VERBOSE`, `DEBUG`, `INFO`, `WARNING`, `ERROR`, `OFF`.
- Methods: `verbose`, `debug`, `info`, `warning`, `error`, `exception`, `log`, `child` (nested logger),
  `dump` (short representation of an object), `timed` (measures a block).
- `add_handler(fn)` / `remove_handler(fn)` attach your own handler; it receives a `LogRecord` with
  `level`, `tag`, `message`, `location`, `tb`, `created`.

## Text parsing

- `extera_utils.text_formatting`: `HTML` and `Markdown` parsers, `parse_text`, `RawEntity`,
  `TLEntityType`, `add_surrogates` / `remove_surrogates`.
- `markdown_utils.parse_markdown(text)`: a separate strict parser, returns `ParsedMessage(text, entities)`.

Entities are dicts with `_`, `offset`, `length` and extra fields by type. Offsets are in UTF-16 units.
`TLEntityType` from these two modules are different types; do not mix them.

## Other

- `extera_utils.metadata_parser.get_metadata(path)` reads metadata from an Android plugin source without
  running it. Useful when porting plugins from Android.
- `intents.IntentsManager.parse(url)` splits a URL into scheme, host, path and query.
- Lifecycle: a plugin needs only `register_cleanup`, `stop_event`, `run_on_queue` and `run_on_ui_thread`
  ([Hooks and lifecycle](./hooks.md#lifecycle)). The `extera_utils.lifecycle` module is internal to the
  SDK.
