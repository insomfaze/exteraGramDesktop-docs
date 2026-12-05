---
title: "extera.qt"
nav_order: 13
---

# Qt bridge (extera.qt, SDK 1.12)

Plugins reach the client's Qt objects through Qt's own meta-object system: no per-class C++ code.
Everything runs on the UI thread.

```python
from extera import qt

window = qt.active_window()
for child in window.children():
    print(child.class_name, child.object_name)

label = qt.create("QLabel", parent=window, text="Hello")      # owned by the plugin
button = qt.create("QPushButton", parent=window, text="Click")
button.connect("clicked", lambda checked: print("clicked"))  # any signal, by name
window.filter(["key_press"], lambda event: event["key"] == 0x01000000)  # True consumes Esc

def paint(p):
    p.rounded_rect(8, 8, p.width - 16, 24, fill="#e83030", radius=6)
    p.text(16, 8, p.width - 32, 24, "Overlay", color="#ffffff", bold=True)
window.overlay(paint)
```

## Objects

- `qt.find(class_name="", object_name="", scope="all"|"top")`, `qt.top_level()`, `qt.active_window()`,
  `qt.focus_widget()`; `obj.parent()`, `obj.children()`, `obj.find_children(class_name, object_name)`.
- `qt.from_native(handle)`: an `extera.native` object handle whose class derives from QObject
  (checked with the type registry, the address adjusted to the QObject base).
- Objects are ids guarded by `QPointer`: a destroyed object is never dereferenced; every call then
  raises `RuntimeError` and `obj.alive` is False.

## Universal injection points

Most Telegram widgets are C++ classes without `Q_OBJECT`, so Qt only sees them as `QWidget`. The
bridge knows their real class:

- `obj.native_class` / `obj.native_classes`: the dynamic C++ class, from the MSVC RTTI Complete
  Object Locator stored before the object's vtable (validated: signature and self-reference inside
  the module) - available in Debug and Release. For code built without RTTI the `#vtables` section
  of the symbol index (vftable symbol -> class) is the fallback.
- `obj.to_native()`: the `extera.native` handle of the complete object (`"HistoryView::TopBarWidget*"`),
  with the QObject offset from RTTI (multiple inheritance included), so fields, members and casts of
  the type registry apply.
- `qt.on_widget(class_name, callback)`: callback(widget) for every widget that is a `class_name`
  (its native class, a native base class when the type registry is available, or a Qt class) -
  the ones that already exist and every one created later, when Qt polishes it before it is first
  shown, once per widget, also when the client recreates it (e.g. on every chat switch). An
  application-wide event filter exists only while a plugin watches something. Inside the callback
  a plugin attaches overlays, child widgets, event filters or signal connections; everything goes
  away with the plugin.

```python
def decorate(top_bar):
    top_bar.overlay(lambda p: p.ellipse(p.width - 14, 6, 8, 8, fill="#e83030"))
qt.on_widget("HistoryView::TopBarWidget", decorate)
```

## Reflection and calls

- `obj.class_name`, `obj.object_name`, `obj.info()` (`class`, `name`, `visible`, `geometry`),
  `obj.inherits("QWidget")`.
- Properties: `obj.properties()`, `obj["text"]`, `obj["text"] = "..."` (read-only ones refused).
- Methods: `obj.methods()` (signals, slots, invokables), `obj.invoke("setText", "x")`. Overloads are
  chosen by argument count; pass a signature (`"setValue(int)"`) when several share it.
- Values: bool, int (range-checked), float, str, bytes, colors (`"#rrggbb"`, `"#aarrggbb"`),
  QPoint/QSize/QRect as tuples, QStringList as list, QObject pointers as `qt.Object`, enums as int.
  Unsupported argument types are refused; unsupported results come back as `"<TypeName>"`.

## Signals and events

- `obj.connect("clicked", callback)` connects any signal by name (a signal with default arguments is
  connected in its full form). Implemented like QSignalSpy: a relay object overriding `qt_metacall`,
  connected with `QMetaObject::connect`. Emissions from other threads are queued to the UI thread, so
  callbacks always run there.
- `obj.filter(["mouse_press", "key_press", ...], callback)`: callback gets a dict (`type`, `x`, `y`,
  `button`, `key`, `text`, `modifiers`, `width`, `height`...); returning `True` consumes the event.
  Events: mouse_press/release/double_click/move, wheel, key_press/release, enter, leave,
  focus_in/out, show, hide, resize, move, close, context_menu.
- Both return an attachment with `close()`.

## Painting

`obj.overlay(paint, interactive=False)` places a transparent layer over a widget (it follows the
widget's size). `paint(p)` receives a `Painter` with `width`/`height` and records commands —
`rect`, `rounded_rect`, `ellipse`, `line`, `text`, `image` (PNG/JPEG bytes), `opacity` — executed
natively with QPainter after the callback returns; the QPainter never reaches Python.
`qt.text_width(text, size, bold)` measures text for layout. `obj.update()` repaints.

## Widgets and layouts

`qt.create("QWidget"|"QLabel"|"QPushButton"|"QLineEdit"|"QCheckBox"|"QFrame", parent=None, **props)`,
`qt.layout("vbox"|"hbox")`, `widget.set_layout(layout)`, `layout.add(item, stretch)`,
`obj.delete()` (only objects the plugin created).

## Lifetime

Everything a plugin creates or attaches (widgets, layouts, signal connections, event filters,
overlays) belongs to it and is removed when it unloads; the bridge removes the rest at shutdown.

## Tests

`exteragram_qt_bridge_test` (client CMake, built on request in Release because the Debug PDB format
cannot enumerate types): a real QApplication with widgets and the production SDK in an embedded
interpreter — properties, tree, slots, overloads, a cross-thread signal delivered on the UI
thread, an event filter consuming input, an overlay checked in a rendered image (background and
text pixels), release on unload, destroyed objects, and `from_native` through the type registry.
Injection scenarios: native classes of widgets without Q_OBJECT, `to_native` with QObject as a
secondary base (offset 16, fields read correctly), `on_widget` for existing and new widgets once
each, by native base class and by Qt class, release on unload, and an overlay attached from a
watcher checked in a rendered image (10 scenarios in total).
