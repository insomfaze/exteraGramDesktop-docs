# extera.graphics: low-level graphics

`extera.graphics` gives a plugin a canvas, drawing tools and events. What to draw and how to react to input
is up to the plugin. There are no ready-made components, layouts or imposed design here.

The architecture is similar to ImGui DrawList, Skia and HTML Canvas:

- **DrawList** records drawing commands into one compact binary buffer.
- The client validates the buffer once and replays it with QPainter on every repaint. Python is not called
  during Qt painting.
- **Surface** is a drawing target: a frame clock, `on_render(frame)` and event handlers.
- **View** is a place where the surface is visible: a separate window, an overlay over a client widget or
  an embedded widget. One surface can have several views.
- **Resources:** `Image`, `Svg`, `Font`, `Layer` (an offscreen raster) and reusable `Path` and `DrawList`.

To check availability: `extera.get_capabilities()["graphics"]`. There are no heavy dependencies: everything
is built on Qt (QPainter, QSvgRenderer, QFontDatabase).

## Quick example

```python
import math
from extera import graphics
from base_plugin import BasePlugin


class Demo(BasePlugin):
    def on_plugin_load(self):
        self.view = graphics.window(360, 240, title="Canvas", fps=60,
                                    on_render=self.render, on_event=self.event)

    def render(self, frame):
        d = frame.draw
        d.clear("#14161c")
        r = 40 + 10 * math.sin(frame.time * 3)
        d.circle(frame.width / 2, frame.height / 2, r, fill="#e83030")
        d.hit_circle(1, frame.width / 2, frame.height / 2, r, cursor="pointer")

    def event(self, e):
        if e.type == "mouse_press" and e.target == 1:
            print("circle clicked at", e.x, e.y)
            return True
```

The window, the surface and all resources are released when the plugin is unloaded or reloaded.

## Coordinates, DPI and threads

- **Coordinates.** All coordinates are in logical pixels, as in the client interface. The client applies
  the screen scale (DPI) by itself. Its value is in `frame.dpr` and in the `resize` event.
- **Angles.** In degrees, clockwise, 0 points right.
- **`on_render` and event handlers** are called on the UI thread in the plugin's context. Keep them short:
  frame time is visible in Plugin Inspector.
- **From any thread you can:**
  - build `DrawList` and `Path`;
  - draw into a `Layer`: offscreen rendering runs right on the calling thread;
  - measure text;
  - load images, SVG and fonts;
  - call `submit()` and `request_frame()`;
  - change view properties: the changes are applied on the UI thread.
- **UI thread protection:**
  - the buffer is validated before it is shown;
  - a bad frame is not shown, the previous one stays visible;
  - after 5 failed `on_render` calls in a row, rendering pauses until `surface.resume()`;
  - if frames take longer than the budget, the frame rate drops automatically (up to 16 times);
  - hidden views are not rendered.

## Surfaces and views

```python
graphics.Surface(fps=None, on_render=None, on_event=None, auto_redraw=True)
```

| Field or method | Purpose |
|----------------|-----------|
| `fps` | `None`: render on demand; 1..240: a constant rate while the view is visible. Can be changed on the fly |
| `on_render` | `callable(frame)`. Draw into `frame.draw` or return your own `DrawList` |
| `on_event` | `callable(event)` for all events. Return `True` to swallow the event |
| `on(type, handler)` | a handler for one event type; also works as a decorator |
| `auto_redraw` | with `fps=None`, repaint after input events |
| `request_frame()` / `invalidate()` | render all visible views (calls are coalesced) |
| `submit(draw_list)` | show a ready `DrawList` on all views without `on_render` (retained mode) |
| `resume()` | enable rendering again after 5 errors in a row |
| `views`, `closed`, `last_error` | surface state |
| `close()` | close the surface and all its views |

On-demand rendering happens when a view is shown, resized, on `request_frame()` and, with `auto_redraw`,
after input.

Views are created with surface methods:

```python
surface.window(width, height, title="", x=None, y=None, frameless=False, translucent=False,
               on_top=False, tool=False, resizable=True, input="all", focusable=True,
               opacity=1.0, visible=True, activate=True, min_size=None, cursor="default")
surface.overlay(target=None, input="none", rect=None, focusable=False, opacity=1.0,
                cursor="default")
surface.embed(parent, x, y, width, height, input="all", focusable=False, opacity=1.0,
              cursor="default")
```

- **`window`** is a separate window, centered on the screen by default. `frameless=True` removes the
  system frame. `translucent=True` makes everything you did not draw transparent.
- **`overlay`** is a transparent layer over a client widget. `target` is an `extera.qt` object or `None`
  for the main window. Without `rect` the layer covers the target and follows its size.
- **`embed`** is a child widget of `parent` (an `extera.qt` object) with the given geometry.
- **A canvas in a menu, settings or profile row:** `widgets.Canvas(id, surface, height)` from
  [extera.widgets](./native-ui.md). Each container instance becomes a separate view.

Short forms create a surface and a view in one call and return a `View`: `graphics.window(...)`,
`graphics.overlay(...)`, `graphics.embed(...)`. They accept `fps`, `on_render` and `on_event`.

`input` modes:

| Mode | Behavior |
|-------|-----------|
| `"all"` | the view gets all mouse events over it |
| `"hit"` | the mouse is caught only over hit areas. The rest passes through to the client under the overlay. In a window, clicks outside hit areas are ignored |
| `"none"` | the view is transparent to the mouse (click-through) |

`View` methods can be called from any thread:

| Method | Purpose |
|-------|-----------|
| `show()`, `hide()`, `close()` | visibility and closing |
| `move(x, y)`, `resize(w, h)`, `set_rect(x, y, w, h)` | position and size |
| `fill_parent()` | child view: cover the parent and follow its size |
| `set_opacity(v)` | view opacity |
| `set_input(mode)`, `set_cursor(name)`, `set_focusable(b)` | input, cursor outside hit areas, keyboard focus |
| `set_title(t)`, `set_on_top(b)`, `set_resizable(b)` | window properties |
| `raise_()`, `lower()`, `focus()` | order and focus |
| `start_move()`, `start_resize("rb")` | system move or resize of the window (for your own title bar). Call from `mouse_press` |
| `minimize()`, `toggle_maximized()` | window state |
| `request_frame()`, `submit(draw_list)` | repaint or show a list on this view only |

`View` fields: `id`, `surface`, `kind` (`window`, `overlay`, `embedded`, `child`), `x`, `y`, `width`,
`height`, `dpr`, `visible`, `closed`.

## Frame

`on_render(frame)` receives a `Frame` object:

| Field | Meaning |
|------|----------|
| `draw` | an empty `DrawList` for this frame |
| `width`, `height`, `dpr` | view size and screen scale |
| `dt` | seconds since the previous frame of this view (0 for the first) |
| `time` | seconds since the surface was created |
| `index` | frame number of the view |
| `view`, `surface` | whose frame it is |

If `on_render` returns another `DrawList`, that one is shown. This way a static scene can be built once and
returned every frame.

## DrawList

All methods return the list itself, so calls can be chained. State works as in HTML Canvas:

- fill and stroke brushes, line style, font, transform, opacity, blend mode and clip stay in effect until
  changed;
- `save()` and `restore()` save and restore all of it together;
- a shape is filled with the fill brush and outlined with the stroke brush. Either can be turned off.

By default the fill is black, there is no stroke, the width is 1, and the font is the client font. The
`fill=`, `stroke=`, `width=` and `color=` arguments of a single shape apply only to it.

### State

```python
d.save(); d.restore()
d.translate(x, y); d.scale(sx, sy=None); d.rotate(degrees, cx=None, cy=None)
d.transform(a, b, c, d, e, f)          # multiply by the matrix [[a, c, e], [b, d, f]]
d.set_transform(a=1, b=0, c=0, d=1, e=0, f=0)   # reset_transform() without arguments
d.opacity(alpha)                        # multiplies the global opacity
d.blend(mode)                           # see graphics.BLEND_MODES
d.clip_rect(x, y, w, h); d.clip_path(path=None)
d.antialias(on=True); d.smoothing(on=True)       # antialiasing of shapes and image scaling
d.fill(style); d.no_fill()
d.stroke(style, width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None)
d.stroke_style(width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None); d.no_stroke()
d.font(font_or_None); d.fill_rule("nonzero" | "evenodd")
```

- **Blend modes:** `normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color_dodge`,
  `color_burn`, `hard_light`, `soft_light`, `difference`, `exclusion`, `plus`, `source`, `source_in`,
  `source_out`, `source_atop`, `destination_over`, `destination_in`, `destination_out`,
  `destination_atop`, `xor`, `clear`.
- **Line caps:** `butt`, `round`, `square`.
- **Joins:** `miter`, `round`, `bevel`.
- **`dash`:** dash and gap lengths in pixels.

### Shapes

```python
d.line(x1, y1, x2, y2, color=..., width=None)
d.rect(x, y, w, h, radius=0, fill=..., stroke=..., width=None, ry=None)
d.circle(cx, cy, r, ...); d.ellipse(cx, cy, rx, ry, ...)
d.arc(cx, cy, r, start, sweep, mode="open" | "chord" | "pie", ..., ry=None)
d.polygon(points, ...); d.polyline(points, color=..., width=None)
d.bezier(x0, y0, c1x, c1y, c2x, c2y, x, y, color=..., width=None)
d.quad_bezier(x0, y0, cx, cy, x, y, color=..., width=None)
d.clear(color="transparent")    # replace all pixels, ignoring transform and clip
```

### Paths

`DrawList` has a current path, as in Canvas. A path can also be built in advance as a separate `Path` and
reused.

```python
d.begin_path(); d.move_to(x, y); d.line_to(x, y)
d.quad_to(cx, cy, x, y); d.cubic_to(c1x, c1y, c2x, c2y, x, y)     # bezier_to is the same
d.arc_to(cx, cy, rx, ry, start, sweep)     # a line to the arc start, then the arc
d.arc_path(cx, cy, rx, ry, start, sweep)   # an arc as a new subpath
d.close_path(); d.path_rect(x, y, w, h, radius=0); d.path_ellipse(cx, cy, rx, ry)
d.path_circle(cx, cy, r); d.path_polygon(points, close=True)
d.path_text(text, x, y, font=None)          # glyph outlines
d.add_path(path); d.fill_path(path=None, fill=..., rule=None); d.stroke_path(path=None, color=..., width=None)

star = graphics.Path().path_polygon([(50, 0), (61, 35), (98, 35), (68, 57), (79, 91),
                                      (50, 70), (21, 91), (32, 57), (2, 35), (39, 35)])
d.fill_path(star, fill="#ffcc00").stroke_path(star, color="#000", width=2)
```

### Text

```python
d.text(text, x, y, font=None, align="left" | "center" | "right",
       baseline="alphabetic" | "top" | "middle" | "bottom", color=...)
d.text_box(text, x, y, w, h, font=None, align="left", valign="top" | "middle" | "bottom",
           wrap="word" | "none" | "elide", color=...)
```

Text is drawn with the fill brush, so gradients and textures work on it too. For effects like outlined
glyphs or clipping by text use `path_text`.

### Images

```python
d.image(image, x, y, w=None, h=None, src=None)   # src = (sx, sy, sw, sh) in image pixels
d.svg(svg, x, y, w=None, h=None)                  # vector, under any transform
d.layer(layer, x, y, w=None, h=None)
```

### Interactivity

```python
d.hit_rect(target, x, y, w, h, cursor="default")
d.hit_path(target, path=None, cursor="default")
d.hit_circle(target, cx, cy, r, cursor="default")   # replaces the current path
```

A hit area binds a shape to a `target` number (1..4294967295) and a cursor. The current transform applies.
Later areas lie on top.

- In mouse events `event.target` is the topmost area under the cursor (0 if there is none).
- When the area changes, `mouse_move` carries `previous_target`.
- Cursors: `default`, `pointer`, `text`, `crosshair`, `move`, `resize_h`, `resize_v`, `forbidden`,
  `grab`, `grabbing`, `wait`, `resize_fdiag`, `resize_bdiag`, `none`.

### Other

- `d.extend(other)` appends another `DrawList`. The string tables are merged.
- `d.reset()` clears the list.
- `d.to_bytes()` returns the binary buffer.
- `len(d)` is the command size in bytes.
- `graphics.validate(d)` checks the list with the client decoder and returns the number of hit areas.

## Colors and brushes

A color is given in one of these ways:

- `0xAARRGGBB`;
- `"#rgb"`, `"#rgba"`, `"#rrggbb"`, `"#rrggbbaa"` (alpha last, as in CSS);
- a basic name (`"transparent"`, `"white"`, …);
- `(r, g, b)` or `(r, g, b, a)`: alpha as a float from 0 to 1 or an int from 0 to 255.

Helpers: `graphics.rgba(r, g, b, a=1.0)`, `graphics.hsla(h, s, l, a=1.0)` and `graphics.color(value)`
(normalizes any format to an int).

```python
graphics.LinearGradient(x1, y1, x2, y2, stops, spread="pad" | "repeat" | "reflect")
graphics.RadialGradient(cx, cy, r, stops, focal=None, spread="pad")
graphics.ConicGradient(cx, cy, stops, angle=0)       # clockwise
graphics.Pattern(image_or_layer, transform=(1, 0, 0, 1, 0, 0))   # a texture
```

`stops` is either `[(0.0, "#f00"), (1.0, "#00f")]` or just a list of colors, which are then spread evenly.
Gradient coordinates are in the shape's coordinate system at the time of drawing.

`graphics.theme()` returns the current client theme colors as `0xAARRGGBB`: `window_bg`, `window_fg`,
`window_sub_text_fg`, `window_active_text_fg`, `active_button_bg`, `active_button_fg`, `menu_bg`,
`dialogs_bg`, `msg_in_bg`, `msg_out_bg` and others, plus `dark: bool`. When the theme changes, views get a
`theme` event. With `fps=None` it triggers a repaint.

## Resources

Resources belong to the plugin and are released on unload. `release()` frees them earlier. They can be used
as context managers. The memory budget is 512 MiB per plugin. Rasters are up to 16384 px per side and up to
64 Mpx.

```python
font = graphics.Font(family=None, size=14, weight=400, italic=False, underline=False,
                     strike=False, letter_spacing=None, path=None, data=None)
font.measure(text, max_width=None)   # TextMetrics(width, height, ascent, descent, line_height, lines, bounds)
font.width(text); font.elide(text, width, mode="right" | "left" | "middle")
font.offsets(text)                   # x of each caret position 0..len(text)
font.family, font.ascent, font.descent, font.line_height, font.x_height, font.cap_height

graphics.Image.load(path); graphics.Image.from_bytes(data); graphics.Image.from_rgba(w, h, data)
graphics.Svg(data=None, path=None)            # width, height: the document size
layer = graphics.Layer(width, height, dpr=1.0)
layer.draw(draw_list_or_callable, clear=True) # offscreen, on the calling thread
layer.read("png" | "rgba"); layer.snapshot()  # bytes or an Image
```

- **`Font`.** `family` is an installed font or the client font. A custom typeface can be loaded from a
  file (`path=`) or TTF/OTF bytes (`data=`): it is registered for this plugin only. `measure()` results
  are cached.
- **`Layer`.** Good for expensive static parts: backgrounds, text caches, precomputed effects. Draw the
  layer once and output it every frame with `d.layer(...)`.

```python
background = graphics.Layer(400, 300, dpr=2)
background.draw(lambda d: d.rect(0, 0, 400, 300, radius=16,
                                 fill=graphics.LinearGradient(0, 0, 400, 300, ["#241018", "#101a2a"])))

def render(frame):
    frame.draw.layer(background, 0, 0)
```

## Events

`event.type` and the event fields:

| Type | Fields |
|-----|------|
| `mouse_press`, `mouse_release`, `mouse_double_click`, `mouse_move` | `x`, `y`, `button` (`left`, `right`, `middle`, `back`, `forward`), `buttons`, `modifiers` (`shift`, `ctrl`, `alt`, `meta`), `target`, `previous_target`, `screen_x`, `screen_y` |
| `mouse_enter`, `mouse_leave` | — |
| `wheel` | `x`, `y`, `dx`, `dy` (in wheel notches), `pixel_dx`, `pixel_dy`, `modifiers`, `target` |
| `key_press`, `key_release` | `key` (Qt code), `key_name` (`"Esc"`, `"Ctrl+S"`, …), `text`, `repeat`, `modifiers` |
| `focus_in`, `focus_out` | — |
| `resize` | `width`, `height`, `dpr` (also when the screen DPI changes) |
| `move` | `x`, `y` (of the window) |
| `show`, `hide` | — |
| `close` | the window is being closed; return `True` to keep it |
| `closed` | the view is removed |
| `attach` | the view is created, `kind` |
| `theme` | the theme changed |
| `error` | `message` (a client error, for example an invalid buffer) |

An event has `event.view` and `event.surface`. `event.get(name)`, `event[name]` and `as_dict()` give access
to the fields.

What returning `True` from a handler means:

- keys and the wheel do not go further into the client;
- for the mouse in `all` mode the events belong to the view anyway.

The keyboard is available to a view with `focusable=True`. Windows get focus by default.

## Optional helper: graphics_kit

`extera.graphics_kit` draws nothing. It only turns events and time into numbers for your drawing code:

- easing functions: `linear`, `ease_in_quad`, `ease_out_quad`, `ease_in_out_quad`, `ease_in_cubic`,
  `ease_out_cubic`, `ease_in_out_cubic`, `ease_out_back`, `ease_out_elastic`;
- `spring(position, velocity, target, dt)`;
- `lerp`, `lerp_color`, `clamp`;
- `Tween(value, duration, easing)` with `target()`, `step(dt)` and `set()`;
- `Pointer()`: `feed(event)` gives `hovered`, `pressed`, `clicked`, `double_clicked`, `dragging`,
  `drag_dx`, `drag_dy`, `wheel_dx`, `wheel_dy` and `down`; `consumed(event)` fits as the handler's return
  value.

```python
from extera import graphics, graphics_kit as kit

pointer = kit.Pointer()
glow = kit.Tween(0.0, duration=0.15)

def event(e):
    pointer.feed(e)
    if pointer.clicked == 1:
        print("clicked")
    return pointer.consumed(e)

def render(frame):
    value = glow.target(1.0 if pointer.hovered == 1 else 0.0).step(frame.dt)
    frame.draw.rect(20, 20, 140, 44, radius=12, fill=graphics.rgba(232, 48, 48, 0.6 + 0.4 * value))
    frame.draw.text("Press me", 90, 42, align="center", baseline="middle", color="#fff")
    frame.draw.hit_rect(1, 20, 20, 140, 44, cursor="pointer")

graphics.window(180, 84, fps=60, on_render=render, on_event=event)
```

## Examples

### A window with a custom title bar

```python
TITLE, CLOSE = 1, 2

def render(frame):
    d, w = frame.draw, frame.width
    d.clear("transparent").rect(0, 0, w, frame.height, radius=14, fill="#16181f")
    d.text("My tool", 14, 20, baseline="middle", color="#fad6d6")
    d.hit_rect(TITLE, 0, 0, w - 40, 40, cursor="move")
    d.circle(w - 20, 20, 10, fill="#e83030").hit_circle(CLOSE, w - 20, 20, 10, cursor="pointer")

def event(e):
    if e.type == "mouse_press" and e.target == TITLE:
        e.view.start_move()
        return True
    if e.type == "mouse_release" and e.target == CLOSE:
        e.view.close()
        return True

graphics.window(320, 200, frameless=True, translucent=True, on_render=render, on_event=event)
```

### A click-through overlay over the main window

```python
def render(frame):
    frame.draw.rect(frame.width - 140, 12, 128, 26, radius=13, fill=graphics.rgba(0, 0, 0, 0.5))
    frame.draw.text("Recording", frame.width - 76, 25, align="center", baseline="middle", color="#fff")

overlay = graphics.overlay(fps=None, on_render=render, input="none")
```

### A canvas in settings

```python
from extera import graphics, widgets

surface = graphics.Surface(on_render=lambda f: f.draw.rect(22, 8, f.width - 44, f.height - 16,
                                                          radius=10, fill=graphics.theme()["window_bg_over"]))
widgets.inject("settings/exteragram", widgets.Canvas("preview", surface, 120),
               after="settings/exteragram/check_updates")
```

### Retained mode from a background thread

```python
import threading

surface = graphics.Surface()
view = surface.overlay(input="none")

def worker():
    d = graphics.DrawList()
    d.rect(10, 10, 200, 6, radius=3, fill="#333").rect(10, 10, 120, 6, radius=3, fill="#e83030")
    surface.submit(d)          # without on_render: the view shows this list

threading.Thread(target=worker, daemon=True).start()
```

## Diagnostics and limits

Plugin Inspector shows a **Graphics** section in the plugin card:

- surfaces: frame rate and the actual rate after automatic throttling, frame count, average frame time,
  slow frames, views;
- resources and the memory they use.

Programmatically: `graphics.stats()` (UI thread) and `graphics.owned(plugin_id)`.

Limits:

- a DrawList buffer up to 16 MiB, up to 65536 distinct strings;
- `save()` stack up to 256 levels;
- up to 4096 hit areas per frame;
- coordinates up to ±10,000,000;
- up to 64 surfaces per plugin and up to 64 views per surface;
- up to 240 frames per second.

Invalid data:

- if the buffer is invalid, `submit()` raises `ValueError`;
- if a frame from `on_render` is invalid, an `error` event arrives and the previous frame stays on screen.
