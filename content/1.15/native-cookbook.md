# Рецепты exteraHook C++

Готовые схемы для плагинов, которые работают с объектами клиента напрямую. Каждый рецепт собран из
функций, которые есть в индексе символов Release-сборки 1.0.12+. В новых сборках проверяйте их через
`native_requirements` ([совместимость](./native-safety.md#совместимость-с-версиями-клиента)).

Полный рабочий пример с несколькими рецептами — плагин `test_plugin/native_toolkit_demo`.

## 1. Сессия, которая живёт дольше хука

Получить текущую сессию и держать её, пока аккаунт не выйдет:

```python
from extera import native

class Plugin(BasePlugin):
    native_requirements = ("Core::App", "Core::Application::activeAccount", "Main::Account::session")

    def session(self):
        if getattr(self, "_session", None) is None or not self._session.alive:
            app = native.call("Core::App")
            account = native.call("Core::Application::activeAccount", app)
            self._session = native.call("Main::Account::session", account).keep()
        return self._session
```

`Main::Session` наследует `base::has_weak_ptr`, поэтому `keep()` знает, когда она удалена. Проверка
`alive` перед использованием — единственное, что нужно.

## 2. Обход большой коллекции без утечки дескрипторов

```python
def pinned_names(session):
    names = []
    with native.scope():
        data = session["_data"]                                   # Data::Session*
        for key in native.call("Data::Session::pinnedChatsOrder/1", data, None):
            peer = key.peer()                                     # Dialogs::Key::peer
            names.append(peer.name() if peer else "")
    return names                                                  # только строки
```

Внутри `scope()` создаются сотни дескрипторов (ключи, пиры), и все они закрываются в конце блока.
Наружу выходят только обычные значения.

## 3. Перегрузка, устойчивая к перенумерации

Номер перегрузки (`/1`) зависит от сборки. Закрепите функцию по сигнатуре или декорированному имени и
берите её фактическое имя из отчёта:

```python
from extera import compat

PINNED = compat.method("Data::Session::pinnedChatsOrder",
    symbol="?pinnedChatsOrder@Session@Data@@QEBAAEBV?$vector@VKey@Dialogs@@V?$allocator@VKey@Dialogs@@@std@@@std@@PEAVFolder@2@@Z")

class Plugin(BasePlugin):
    native_requirements = (PINNED,)

    def on_plugin_load(self):
        self.pinned = self.native_report.resolve(PINNED)          # "Data::Session::pinnedChatsOrder/1"
```

Декорированное имя берётся из `compat.fingerprint("Data::Session::pinnedChatsOrder/1")` или из
`native.methods(...)[i].decorated`.

## 4. Хук, который запоминает данные для отложенной работы

Объекты хука истекают вместе с ним, поэтому копируйте значения, а живые объекты держите через `keep()`:

```python
from extera import hooks, native, ui

APPLY = native.find_method("HistoryItem::applyEdition")

def on_edit(call):
    item = call.args[0]
    before = native.call("HistoryItem::originalText", item)      # dict: обычное значение
    history = item["_history"].keep()                            # History: has_weak_ptr
    result = call.original(*call.args)

    def later():
        if history.alive:                                         # чат могли закрыть и выгрузить
            print("edited in", history["peer"].name(), "was:", before["text"])
    ui.run(later)
    return result

hooks.hook(APPLY).intercept(on_edit)
```

## 5. Пункт меню, колбэк которого живёт у клиента

Python-функция в параметре `std::function` становится колбэком клиента. Клиент может вызвать её когда
угодно, поэтому значения нужно взять внутри хука:

```python
FILL = native.find_method("HistoryView::FillContextMenuItems")

def add_item(call):
    menu, _list, request, _ = call.args
    item = request["item"]
    if item is None:
        return
    text = native.call("HistoryItem::originalText", item)["text"]     # копия, а не объект
    native.call("Ui::PopupMenu::addAction", menu, "Raw text", lambda: ui.alert("Raw text", text), None, None)

hooks.hook(FILL).after(add_item)
```

После выгрузки плагина колбэк ничего не делает, даже если меню ещё открыто. Для вставки в нужное место
меню есть готовый [extera.menus](./menus.md).

## 6. Объект клиента, который создаёт плагин

Схема (имя класса условное: подходящий конструктор ищите через `native.constructors(cls)`):

```python
with native.new("Some::Helper", 5) as helper:   # временный объект
    value = helper.compute()
# здесь объект уже удалён
```

Если объект отдаётся клиенту (виджет с родителем), передайте владение:

```python
widget = native.new("Some::Widget", parent)
widget.release()         # удалит Qt вместе с parent
```

Конструктор вызывается с точным числом аргументов: аргументы по умолчанию C++ в индексе не видны,
передавайте их явно.

Правила владения — на странице [Владение памятью](./memory-ownership.md#объекты-плагина-native-new).

## 7. Безопасный эксперимент с незнакомой функцией

Вызов функции с неподходящим аргументом может обратиться к неверной памяти. Клиент не упадёт, но плагин
будет остановлен:

```python
try:
    native.call("Some::risky", obj)
except native.NativeFault as error:
    log(str(error))      # плагин уже остановлен, клиент лучше перезапустить
```

Для исследования удобнее отдельный тестовый плагин, а не основной. Что умеет изоляция и чего не умеет —
на странице [Безопасность](./native-safety.md#изоляция-сбоев).

## 8. Типы для IDE

```python
from extera import stubs
stubs.write(["Main::Session", "Data::Session", "History", "HistoryItem", "PeerData", "UserData"])
```

И в коде плагина:

```python
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from extera_native_types import HistoryItem

def on_edit(call):
    item: "HistoryItem" = call.args[0]
```

Подробно — [Автодополнение в IDE](./native-stubs.md).

## 9. Проверка плагина перед обновлением клиента

```
python tools/check_hook_compat.py %APPDATA%\exteraGram\exterahook\<старая>.exterahook-index ^
    %APPDATA%\exteraGram\exterahook\<новая>.exterahook-index my_plugin.plugin
```

Скрипт покажет, какие используемые плагином функции изменились, и вернёт код `1`, если плагин нужно
поправить.
