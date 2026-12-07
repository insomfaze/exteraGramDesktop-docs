# Автодополнение в IDE: стабы SDK и классов клиента

SDK написан на Python, но большая часть API приходит из клиента во время работы, а объекты клиента —
это дескрипторы `Opaque` без статических типов. Чтобы IDE (VS Code, PyCharm) подсказывала имена,
сигнатуры и документацию, есть два набора стабов `.pyi`.

## Стабы SDK

`tools/generate_sdk_stubs.py` создаёт стабы всех модулей SDK: классы, функции, сигнатуры, константы и
docstring'и.

```
python tools/generate_sdk_stubs.py --out sdk-stubs
```

- Исходники читаются статически, через `ast`: ничего не импортируется и не выполняется, клиент для этого
  не нужен.
- Приватные имена (с `_`) в стабы не попадают, кроме специальных методов классов.
- Каждый стаб проверяется на корректность синтаксиса.

Готовые стабы текущей версии лежат в репозитории клиента, в папке `sdk-stubs/`. Подключите папку в IDE:

- **VS Code / Pylance**: `settings.json` → `"python.analysis.extraPaths": ["путь/к/sdk-stubs"]`.
- **PyCharm**: правый клик по папке → *Mark Directory as* → *Sources Root* (или добавьте её в
  интерпретатор как путь).

После этого работают подсказки для `from extera import native, hooks, pages`, `base_plugin.BasePlugin`,
`client_utils` и остальных модулей.

## Стабы классов клиента

Классы и методы клиента знает только сам клиент: они берутся из индекса символов и реестра типов его
сборки. Стабы для них создаёт `extera.stubs` прямо в работающем клиенте:

```python
from extera import stubs

path = stubs.write(["Main::Session", "Data::Session", "PeerData", "UserData", "HistoryItem"])
# <папка плагинов>/.stubs/extera_native_types.pyi
```

Файл описывает каждый класс как наследника `extera.native.Opaque`:

```python
class Data_Session(Opaque):
    """Data::Session (5288 bytes)"""
    def chat(self, arg0: int) -> Optional[Opaque]:
        """ChatData*(this,int)  (Data::Session::chat)"""
        ...
    @overload
    def __getitem__(self, field: Literal['_cache']) -> Opaque: ...
```

- Имена классов — идентификаторы Python: `Data::Session` → `Data_Session`.
- Методы — функции-члены самого класса из индекса символов, с типами аргументов и результата так, как их
  преобразует движок: числа, `str` для `QString`, списки для `std::vector`, `Callable` для
  `std::function`, `Optional[...]` для указателей. Классы из того же файла подставляются по имени,
  остальные — `Opaque`. Непонятные типы — `Any`, а исходная сигнатура C++ остаётся в docstring.
- Поля — перегрузки `__getitem__` с `Literal`: IDE подсказывает имена полей и их типы.
- Базовые классы из того же списка становятся базами в стабе, поэтому методы базы тоже подсказываются.
- Поля и базы берутся из реестра типов, он есть в индексе Release-сборки. В Debug-сборке в стабах только
  методы.

Подключите `<папка плагинов>/.stubs` в IDE так же, как стабы SDK, и аннотируйте объекты:

```python
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from extera_native_types import Data_Session, HistoryItem

def show(call):
    item: "HistoryItem" = call.args[0]
    item.originalText()        # подсказка и сигнатура
    item["_flags"]             # подсказка имён полей
```

Методы вызываются как атрибуты: `session.chat(id)` — то же самое, что `session.call("chat", id)`. Если у
метода несколько перегрузок, используйте `native.call("Cls::method/1", ...)` или `native.find_method`.

Стабы описывают одну сборку. После обновления клиента создайте их заново. Что именно изменилось,
покажет [сравнение сборок](./native-safety.md#сравнение-двух-сборок).

## API

| Функция | Что делает |
|---------|------------|
| `stubs.write(classes, path=None)` | пишет стабы классов в файл, по умолчанию `<папка плагинов>/.stubs/extera_native_types.pyi`; возвращает путь |
| `stubs.generate(classes)` | текст модуля `.pyi` |
| `stubs.class_stub(cls, known=())` | текст одного класса |
| `stubs.python_type(cpp, known=())` | аннотация Python для типа C++ |
| `stubs.identifier(cls)` | имя класса в стабе |
