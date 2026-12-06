---
search: false
---

# Первый плагин

## Структура

Плагин — ZIP-архив с расширением `.plugin`. В корне архива два файла:

```text
my_plugin.plugin
├── metainfo.json
└── main.py
```

`metainfo.json`:

```json
{
  "id": "my_plugin",
  "name": "My Plugin",
  "description": "My exteraGram Desktop plugin",
  "author": "Your name",
  "version": "1.0.0",
  "platform": "desktop",
  "requirements": []
}
```

| Поле | Обязательно | Что значит |
|---|---|---|
| `id` | да | Уникальный идентификатор: латинские буквы, цифры и `_` |
| `name` | да | Название в списке плагинов |
| `description`, `author`, `version` | нет | Показываются в окне установки и списке плагинов |
| `platform` | нет | `desktop`. Плагины с `android` установщик отклоняет |
| `requirements` | нет | Список pip-пакетов. Только показывается пользователю, сам клиент их не ставит |

## Код

`main.py` содержит класс, унаследованный от `BasePlugin`:

```python
from base_plugin import BasePlugin, HookResult, HookStrategy


class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        self.log("Loaded")

    def on_send_message_hook(self, account, params):
        if params.get("text", "").strip() == ".hello":
            return HookResult(HookStrategy.MODIFY, {"text": "Привет!"})
        return HookResult()
```

Плагин заменяет исходящее сообщение `.hello` на «Привет!». Хуки подробно описаны в
[Хуки и жизненный цикл](./hooks.md).

## Упаковка

Из папки с `main.py` и `metainfo.json`:

```powershell
python -m zipfile -c my_plugin.plugin main.py metainfo.json
```

## Установка

- **Настройки → exteraGram → Plugins → Install from file…** и выбрать файл.
- Дважды щёлкнуть `.plugin` в проводнике.
- Нажать на `.plugin`, присланный в чат.

Во всех случаях откроется окно с названием, версией и автором плагина и кнопкой «Install».

Android-плагины (`.plugin` с Python-кодом для Android) так не установятся: их нужно адаптировать под
Desktop и упаковать в ZIP.

## Отладка и обновление

- `self.log(...)` пишет в лог клиента с ID плагина.
- [Plugin Inspector](./plugin-inspector.md) показывает ошибки, медленные колбэки и умеет перезагружать
  плагин при изменении файлов (hot reload): это удобнее, чем переустанавливать архив.
- Чтобы обновить установленный плагин, удалите старую версию в списке плагинов и установите новую.
