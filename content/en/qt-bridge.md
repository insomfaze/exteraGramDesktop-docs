# extera.qt: the Qt bridge

Plugins access the client's Qt objects through Qt's own meta-object system, without separate C++ code for
each class. Everything runs on the UI thread.

```python
from extera import qt

window = qt.active_window()
for child in window.children():
    print(child.class_name, child.object_name)

label = qt.create("QLabel", parent=window, text="Hello")         # owned by the plugin
button = qt.create("QPushButton", parent=window, text="Press")
button.connect("clicked", lambda checked: print("pressed"))      # any signal by name
window.filter(["key_press"], lambda event: event["key"] == 0x01000000)  # True swallows Esc

def paint(p):
    p.rounded_rect(8, 8, p.width - 16, 24, fill="#e83030", radius=6)
    p.text(16, 8, p.width - 32, 24, "Overlay", color="#ffffff", bold=True)
window.overlay(paint)
```

## Objects

- Lookup: `qt.find(class_name="", object_name="", scope="all"|"top")`, `qt.top_level()`,
  `qt.active_window()`, `qt.focus_widget()`.
- Tree: `obj.parent()`, `obj.children()`, `obj.find_children(class_name, object_name)`.
- `qt.from_native(handle)` turns an `extera.native` object whose class derives from QObject into a bridge
  object. Inheritance is checked against the type registry, and the address is shifted to the QObject base.
- A bridge object is an ID guarded by `QPointer`: the client never touches a destroyed object. Any call on
  it raises `RuntimeError`, and `obj.alive` becomes `False`.

## Injecting into any widget

Most Telegram widgets are C++ classes without `Q_OBJECT`, so Qt sees them just as `QWidget`. The bridge
knows their real class:

- `obj.native_class` and `obj.native_classes` give the dynamic C++ class. It comes from MSVC RTTI (the
  Complete Object Locator before the virtual function table, with signature and in-module reference
  checks) and is available in both Debug and Release. Without RTTI the `#vtables` section of the symbol
  index is used.
- `obj.to_native()` returns an `extera.native` object for the complete object
  (`"HistoryView::TopBarWidget*"`) accounting for the QObject offset, including multiple inheritance.
  Registry fields, methods and casts apply to it.
- `qt.on_widget(class_name, callback)` calls `callback(widget)` for every widget of class `class_name`.
  The class is matched by native class, by native base class (if the type registry is available) or by Qt
  class. The callback gets already existing widgets and each new one, once, before it is first shown,
  including when the client recreates a widget (for example, on every chat switch). The application-wide
  event filter exists only while the plugin tracks something.

Inside the callback the plugin can add a paint layer, child widgets, event filters or connect signals. All
of it is removed together with the plugin.

```python
def decorate(top_bar):
    top_bar.overlay(lambda p: p.ellipse(p.width - 14, 6, 8, 8, fill="#e83030"))

qt.on_widget("HistoryView::TopBarWidget", decorate)
```

## Properties and methods

- `obj.class_name`, `obj.object_name`, `obj.info()` (`class`, `name`, `visible`, `geometry`),
  `obj.inherits("QWidget")`.
- Properties: `obj.properties()`, `obj["text"]`, `obj["text"] = "..."`. Writing a read-only property is
  rejected.
- Methods: `obj.methods()` (signals, slots and invokable methods), `obj.invoke("setText", "x")`. The
  overload is picked by argument count; if several match, pass the signature: `"setValue(int)"`.
- Value types: bool, int (range-checked), float, str, bytes, colors (`"#rrggbb"`, `"#aarrggbb"`), QPoint,
  QSize and QRect as tuples, QStringList as a list, QObject pointers as `qt.Object`, enums as int.
  Unsupported argument types are rejected, and unsupported results are returned as the string
  `"<TypeName>"`.

## Signals and events

- `obj.connect("clicked", callback)` connects any signal by name. A signal with default arguments is
  connected in its full form. Signals from other threads are queued to the UI thread, so the callback always
  runs there.
- `obj.filter(["mouse_press", "key_press", ...], callback)`: the callback receives a dict (`type`, `x`,
  `y`, `button`, `key`, `text`, `modifiers`, `width`, `height` and so on). Returning `True` swallows the
  event. Events: mouse_press, mouse_release, mouse_double_click, mouse_move, wheel, key_press, key_release,
  enter, leave, focus_in, focus_out, show, hide, resize, move, close, context_menu.
- Both methods return a connection with `close()`.

## Painting

`obj.overlay(paint, interactive=False)` puts a transparent layer over a widget; the layer follows its size.
`paint(p)` receives a `Painter` with `width` and `height` and records commands: `rect`, `rounded_rect`,
`ellipse`, `line`, `text`, `image` (PNG or JPEG bytes), `opacity`. The commands are executed natively with
QPainter after the callback returns; the QPainter itself is never passed to Python.
`qt.text_width(text, size, bold)` measures text for layout. `obj.update()` repaints the widget.

For a full canvas with paths, gradients, images and animation see [extera.graphics](./graphics.md).

## Widgets and layouts

- `qt.create("QWidget"|"QLabel"|"QPushButton"|"QLineEdit"|"QCheckBox"|"QFrame", parent=None, **props)`.
- `qt.layout("vbox"|"hbox")`, `widget.set_layout(layout)`, `layout.add(item, stretch)`.
- `obj.delete()`: only for objects created by the plugin itself.

## Lifetime

Everything a plugin created or connected (widgets, layouts, signals, event filters, paint layers) belongs to
it and is removed when the plugin unloads. The bridge cleans up the rest when the client closes.
