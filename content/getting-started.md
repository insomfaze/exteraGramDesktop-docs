# Первый плагин

На этой странице — плагин с нуля: что положить в архив, как написать код, как установить, отладить
и выложить в каталог.

## Что нужно

- exteraGram Desktop для Windows. Python в клиенте уже встроен (3.11), отдельно ставить его не нужно.
- Любой редактор кода. Для автодополнения SDK в IDE см. [Автодополнение в IDE](./native-stubs.md).
- Python 3.11 на компьютере пригодится, только чтобы упаковать архив командой ниже. Можно и любым
  архиватором.

## Из чего состоит плагин

Плагин — ZIP-архив с расширением `.plugin`. В корне архива два обязательных файла:

```text
my_plugin.plugin
├── metainfo.json   описание плагина
├── main.py         код
└── icon.png        иконка (необязательно)
```

Остальные файлы можно класть рядом или в папки: модули Python, картинки, данные. Плагин загружает
их относительно своей папки.

### metainfo.json

```json
{
  "id": "my_plugin",
  "name": "My Plugin",
  "description": "Заменяет .hello на приветствие",
  "author": "Your name",
  "version": "1.0.0",
  "icon": "icon.png",
  "platform": "desktop",
  "requirements": []
}
```

| Поле | Обязательно | Что значит |
|---|---|---|
| `id` | да | Постоянный идентификатор: латинские буквы, цифры и `_`. По нему клиент и каталог узнают плагин, поэтому не меняйте его между версиями |
| `name` | да | Название в списке плагинов и в каталоге |
| `version` | нет | Версия вида `1.0.0`. Для каталога обязательна и должна расти с каждой отправкой |
| `description` | нет | Что делает плагин. Видно в окне установки и в каталоге |
| `author` | нет | Имя автора |
| `icon` | нет | Путь к иконке внутри архива: квадратный PNG, JPEG или SVG до 512 КБ |
| `platform` | нет | `desktop`. Плагины с `android` установщик отклоняет |
| `requirements` | нет | Список pip-пакетов. Только показывается пользователю, сам клиент их не ставит |

### main.py

В `main.py` один класс, унаследованный от `BasePlugin`. Клиент сам находит его, создаёт и вызывает
его методы.

```python
from base_plugin import BasePlugin, HookResult, HookStrategy


class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        # Плагин включён: здесь готовят данные, добавляют пункты меню и т. п.
        self.log("Loaded")

    def on_plugin_unload(self):
        # Плагин выключают или удаляют. Хуки, меню и таймеры клиент снимет сам.
        self.log("Unloaded")

    def on_send_message_hook(self, account, params):
        # Вызывается перед отправкой каждого сообщения.
        if params.get("text", "").strip() == ".hello":
            return HookResult(HookStrategy.MODIFY, {"text": "Привет!"})
        return HookResult()
```

Этот плагин заменяет исходящее сообщение `.hello` на «Привет!»:

- `on_send_message_hook()` клиент вызывает сам, если метод есть в классе: регистрировать его не нужно;
- метод смотрит на текст и, если это `.hello`, возвращает изменённый;
- `HookResult()` без аргументов значит «ничего не менять».

Какие ещё есть хуки и что они получают — в [Хуки и жизненный цикл](./hooks.md).

## Настройки плагина

Если плагину нужны настройки, верните их из `create_settings()`. У плагина в списке появится
шестерёнка, она откроет страницу настроек.

```python
from base_plugin import BasePlugin, HookResult, HookStrategy
from ui.settings import Header, Input, Switch


class MyPlugin(BasePlugin):
    def create_settings(self):
        return [
            Header("Приветствие"),
            Switch("enabled", "Заменять .hello", True),
            Input("greeting", "Текст", "Привет!"),
        ]

    def on_send_message_hook(self, account, params):
        if not self.get_setting("enabled", True):
            return HookResult()
        if params.get("text", "").strip() == ".hello":
            return HookResult(HookStrategy.MODIFY, {"text": self.get_setting("greeting", "Привет!")})
        return HookResult()
```

Значения сохраняются сами, читать их — `self.get_setting(key, default)`. Все элементы описаны в
[Настройки и интерфейс](./settings-and-ui.md).

## Упаковка

Из папки, где лежат `main.py` и `metainfo.json`:

```powershell
python -m zipfile -c my_plugin.plugin main.py metainfo.json icon.png
```

Архиватором тоже можно: заархивируйте **файлы**, а не папку с ними, и переименуйте `.zip` в `.plugin`.
Если `metainfo.json` окажется внутри папки, клиент плагин не примет.

## Установка

Три способа:

- **Настройки → exteraGram → Plugins → Install from file…** и выбрать файл;
- дважды щёлкнуть `.plugin` в проводнике;
- нажать на `.plugin`, присланный в чат.

Откроется окно установки: название, версия, автор, источник (**Trusted source** или **Unknown source**)
и результат проверки кода: к чему плагин получает доступ. Галочка «Enable after installation» сразу
включает плагин.

Плагины для exteraGram Android так не установятся: у них другое окружение (Java, Android View).
Их нужно адаптировать под Desktop.

## Отладка

- `self.log("...")` пишет в лог клиента с ID плагина.
- **[Plugin Inspector](./plugin-inspector.md)** (Настройки → exteraGram → Plugins → Plugin Inspector)
  показывает ошибки с трассировкой, медленные колбэки и умеет **hot reload**: при сохранении файлов
  плагина он перезагружается сам. Это гораздо быстрее, чем каждый раз пересобирать архив.
- Ошибка в хуке не роняет клиент: плагин получает ошибку в лог, а действие продолжается как обычно.

Чтобы обновить установленный вручную плагин, установите новую версию поверх: клиент заменит файлы.

## Что дальше

- [Аккаунты и сообщения](./client.md) — отправка и редактирование сообщений, файлы.
- [Настройки и интерфейс](./settings-and-ui.md) — диалоги, уведомления, пункты меню.
- [MTProto](./mtproto.md) — любые запросы к Telegram API.
- [exteraHook C++](./hook-engine.md) — менять поведение самого клиента.
- [Публикация в каталоге](./publishing.md) — как выложить плагин, чтобы его могли поставить в один клик.
