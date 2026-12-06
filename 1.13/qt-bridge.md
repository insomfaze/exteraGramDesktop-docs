---
title: "extera.qt"
nav_order: 15
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Qt-мост (extera.qt, SDK 1.12)

Плагины получают доступ к Qt-объектам клиента через собственную мета-объектную систему Qt, без отдельного
C++-кода под каждый класс. Всё выполняется в UI-потоке.

```python
from extera import qt

window = qt.active_window()
for child in window.children():
    print(child.class_name, child.object_name)

label = qt.create("QLabel", parent=window, text="Привет")       # принадлежит плагину
button = qt.create("QPushButton", parent=window, text="Нажми")
button.connect("clicked", lambda checked: print("нажали"))       # любой сигнал по имени
window.filter(["key_press"], lambda event: event["key"] == 0x01000000)  # True поглощает Esc

def paint(p):
    p.rounded_rect(8, 8, p.width - 16, 24, fill="#e83030", radius=6)
    p.text(16, 8, p.width - 32, 24, "Overlay", color="#ffffff", bold=True)
window.overlay(paint)
```

## Объекты

- Поиск: `qt.find(class_name="", object_name="", scope="all"|"top")`, `qt.top_level()`,
  `qt.active_window()`, `qt.focus_widget()`.
- Дерево: `obj.parent()`, `obj.children()`, `obj.find_children(class_name, object_name)`.
- `qt.from_native(handle)` превращает объект `extera.native`, класс которого наследует QObject, в объект
  моста. Наследование проверяется по реестру типов, адрес сдвигается к базе QObject.
- Объект моста — это ID под защитой `QPointer`: к уничтоженному объекту клиент никогда не обращается.
  Любой вызов на нём бросает `RuntimeError`, а `obj.alive` становится `False`.

## Внедрение в любые виджеты

Большинство виджетов Telegram — C++-классы без `Q_OBJECT`, поэтому Qt видит их просто как `QWidget`.
Мост знает их настоящий класс:

- `obj.native_class` и `obj.native_classes` — динамический C++-класс. Он берётся из RTTI MSVC (Complete
  Object Locator перед таблицей виртуальных функций, с проверкой сигнатуры и ссылок внутри модуля) и
  доступен и в Debug, и в Release. Если RTTI нет, используется раздел `#vtables` индекса символов.
- `obj.to_native()` — объект `extera.native` для полного объекта (`"HistoryView::TopBarWidget*"`) с учётом
  смещения QObject, в том числе при множественном наследовании. К нему применимы поля, методы и приведения
  типов из реестра.
- `qt.on_widget(class_name, callback)` вызывает `callback(widget)` для каждого виджета класса `class_name`.
  Класс сравнивается по нативному классу, по нативному базовому классу (если доступен реестр типов) или
  по Qt-классу. Колбэк получают уже существующие виджеты и каждый новый — один раз, перед первым показом,
  в том числе когда клиент пересоздаёт виджет (например, при каждом переключении чата). Фильтр событий
  на всё приложение есть только пока плагин что-то отслеживает.

Внутри колбэка плагин может добавить слой отрисовки, дочерние виджеты, фильтры событий или подключить
сигналы. Всё это убирается вместе с плагином.

```python
def decorate(top_bar):
    top_bar.overlay(lambda p: p.ellipse(p.width - 14, 6, 8, 8, fill="#e83030"))

qt.on_widget("HistoryView::TopBarWidget", decorate)
```

## Свойства и методы

- `obj.class_name`, `obj.object_name`, `obj.info()` (`class`, `name`, `visible`, `geometry`),
  `obj.inherits("QWidget")`.
- Свойства: `obj.properties()`, `obj["text"]`, `obj["text"] = "..."`. Запись в свойства только для чтения
  отклоняется.
- Методы: `obj.methods()` (сигналы, слоты и invokable-методы), `obj.invoke("setText", "x")`. Перегрузка
  выбирается по числу аргументов; если подходит несколько, передайте сигнатуру: `"setValue(int)"`.
- Типы значений: bool, int (с проверкой диапазона), float, str, bytes, цвета (`"#rrggbb"`,
  `"#aarrggbb"`), QPoint, QSize и QRect как кортежи, QStringList как список, указатели на QObject как
  `qt.Object`, перечисления как int. Неподдерживаемые типы аргументов отклоняются, а неподдерживаемые
  результаты возвращаются строкой `"<TypeName>"`.

## Сигналы и события

- `obj.connect("clicked", callback)` подключает любой сигнал по имени. Сигнал с аргументами по умолчанию
  подключается в полной форме. Сигналы из других потоков ставятся в очередь UI-потока, так что колбэк
  всегда выполняется там.
- `obj.filter(["mouse_press", "key_press", ...], callback)` — колбэк получает словарь (`type`, `x`, `y`,
  `button`, `key`, `text`, `modifiers`, `width`, `height` и т. д.). Если вернуть `True`, событие поглощается.
  События: mouse_press, mouse_release, mouse_double_click, mouse_move, wheel, key_press, key_release,
  enter, leave, focus_in, focus_out, show, hide, resize, move, close, context_menu.
- Оба метода возвращают подключение с `close()`.

## Рисование

`obj.overlay(paint, interactive=False)` кладёт прозрачный слой поверх виджета; слой следует за его
размером. `paint(p)` получает `Painter` с `width` и `height` и записывает команды: `rect`, `rounded_rect`,
`ellipse`, `line`, `text`, `image` (байты PNG или JPEG), `opacity`. Команды выполняются нативно через
QPainter после возврата из колбэка; сам QPainter в Python не передаётся.
`qt.text_width(text, size, bold)` измеряет текст для раскладки. `obj.update()` перерисовывает виджет.

## Виджеты и раскладки

- `qt.create("QWidget"|"QLabel"|"QPushButton"|"QLineEdit"|"QCheckBox"|"QFrame", parent=None, **props)`.
- `qt.layout("vbox"|"hbox")`, `widget.set_layout(layout)`, `layout.add(item, stretch)`.
- `obj.delete()` — только для объектов, созданных самим плагином.

## Время жизни

Всё, что плагин создал или подключил (виджеты, раскладки, сигналы, фильтры событий, слои отрисовки),
принадлежит ему и удаляется при выгрузке плагина. Остальное мост убирает при закрытии клиента.
