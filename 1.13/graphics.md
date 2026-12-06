---
title: "extera.graphics"
nav_order: 14
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# extera.graphics: низкоуровневая графика

`extera.graphics` даёт плагину холст, инструменты рисования и события. Что рисовать и как
реагировать на ввод, решает сам плагин. Готовых компонентов, раскладки и навязанного дизайна здесь
нет.

Архитектура похожа на ImGui DrawList, Skia и HTML Canvas:

- **DrawList** записывает команды рисования в один компактный бинарный буфер.
- Клиент один раз проверяет буфер и воспроизводит его через QPainter при каждой перерисовке.
  Python во время отрисовки Qt не вызывается.
- **Surface** — цель рисования: часы кадров, `on_render(frame)` и обработчики событий.
- **View** — место, где поверхность видна: отдельное окно, оверлей над виджетом клиента или
  встроенный виджет. У одной поверхности может быть несколько видов.
- **Ресурсы:** `Image`, `Svg`, `Font`, `Layer` (offscreen-растр) и переиспользуемые `Path` и
  `DrawList`.

Требуется SDK 1.13: `extera.get_capabilities()["graphics"]`. Тяжёлых зависимостей нет: всё
построено на Qt (QPainter, QSvgRenderer, QFontDatabase).

## Быстрый пример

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

Окно, поверхность и все ресурсы освобождаются, когда плагин выгружают или перезагружают.

## Координаты, DPI и потоки

- **Координаты.** Все координаты в логических пикселях, как в интерфейсе клиента. Масштаб экрана
  (DPI) клиент применяет сам. Его значение есть в `frame.dpr` и в событии `resize`.
- **Углы.** В градусах, по часовой стрелке, 0 — вправо.
- **`on_render` и обработчики событий** вызываются в UI-потоке в контексте плагина. Держите их
  короткими: время кадра видно в Plugin Inspector.
- **Из любого потока можно:**
  - строить `DrawList` и `Path`;
  - рисовать в `Layer`: offscreen-рендеринг идёт прямо в вызывающем потоке;
  - измерять текст;
  - загружать изображения, SVG и шрифты;
  - вызывать `submit()` и `request_frame()`;
  - менять свойства видов: изменения применяются в UI-потоке.
- **Защита UI-потока:**
  - буфер проверяется до показа;
  - ошибочный кадр не показывается, а виден предыдущий;
  - после 5 упавших подряд `on_render` рендер приостанавливается до вызова `surface.resume()`;
  - если кадры дольше бюджета, частота автоматически снижается (до 16 раз);
  - скрытые виды не рендерятся.

## Поверхности и виды

```python
graphics.Surface(fps=None, on_render=None, on_event=None, auto_redraw=True)
```

| Поле или метод | Назначение |
|----------------|-----------|
| `fps` | `None` — рендер по требованию; 1..240 — постоянная частота, пока вид видим. Можно менять на лету |
| `on_render` | `callable(frame)`. Рисуйте в `frame.draw` или верните свой `DrawList` |
| `on_event` | `callable(event)` для всех событий. Верните `True`, чтобы поглотить событие |
| `on(type, handler)` | обработчик одного типа событий, работает и как декоратор |
| `auto_redraw` | при `fps=None` перерисовывать после событий ввода |
| `request_frame()` / `invalidate()` | отрендерить все видимые виды (вызовы объединяются) |
| `submit(draw_list)` | показать готовый `DrawList` на всех видах без `on_render` (retained-режим) |
| `resume()` | снова включить рендер после 5 ошибок подряд |
| `views`, `closed`, `last_error` | состояние поверхности |
| `close()` | закрыть поверхность и все её виды |

Рендер по требованию срабатывает при показе вида, изменении размера, `request_frame()` и, если
включён `auto_redraw`, после ввода.

Виды создаются методами поверхности:

```python
surface.window(width, height, title="", x=None, y=None, frameless=False, translucent=False,
               on_top=False, tool=False, resizable=True, input="all", focusable=True,
               opacity=1.0, visible=True, activate=True, min_size=None, cursor="default")
surface.overlay(target=None, input="none", rect=None, focusable=False, opacity=1.0,
                cursor="default")
surface.embed(parent, x, y, width, height, input="all", focusable=False, opacity=1.0,
              cursor="default")
```

- **`window`** — отдельное окно, по умолчанию по центру экрана. `frameless=True` убирает рамку
  системы. `translucent=True` делает прозрачным всё, что вы не нарисовали.
- **`overlay`** — прозрачный слой над виджетом клиента. `target` — объект `extera.qt` или `None`
  для главного окна. Без `rect` слой покрывает цель и следит за её размером.
- **`embed`** — дочерний виджет `parent` (объект `extera.qt`) с заданной геометрией.
- **Холст в строке меню, настроек или профиля:** `widgets.Canvas(id, surface, height)` из
  [extera.widgets](native-ui.md). Каждый экземпляр контейнера становится отдельным видом.

Короткие формы создают поверхность и вид за один вызов и возвращают `View`:
`graphics.window(...)`, `graphics.overlay(...)`, `graphics.embed(...)`. Им можно передать `fps`,
`on_render` и `on_event`.

Режимы ввода `input`:

| Режим | Поведение |
|-------|-----------|
| `"all"` | вид получает все события мыши над собой |
| `"hit"` | мышь ловится только над hit-областями. Остальное проходит к клиенту под оверлеем. В окне вне hit-областей клики игнорируются |
| `"none"` | вид прозрачен для мыши (click-through) |

Методы `View` можно вызывать из любого потока:

| Метод | Назначение |
|-------|-----------|
| `show()`, `hide()`, `close()` | видимость и закрытие |
| `move(x, y)`, `resize(w, h)`, `set_rect(x, y, w, h)` | позиция и размер |
| `fill_parent()` | дочерний вид: покрыть родителя и следовать за его размером |
| `set_opacity(v)` | прозрачность вида |
| `set_input(mode)`, `set_cursor(name)`, `set_focusable(b)` | ввод, курсор вне hit-областей, фокус клавиатуры |
| `set_title(t)`, `set_on_top(b)`, `set_resizable(b)` | свойства окна |
| `raise_()`, `lower()`, `focus()` | порядок и фокус |
| `start_move()`, `start_resize("rb")` | системное перемещение или изменение размера окна (свой заголовок). Вызывайте из `mouse_press` |
| `minimize()`, `toggle_maximized()` | состояние окна |
| `request_frame()`, `submit(draw_list)` | перерисовать или показать список только на этом виде |

Поля `View`: `id`, `surface`, `kind` (`window`, `overlay`, `embedded`, `child`), `x`, `y`,
`width`, `height`, `dpr`, `visible`, `closed`.

## Кадр

`on_render(frame)` получает объект `Frame`:

| Поле | Значение |
|------|----------|
| `draw` | пустой `DrawList` этого кадра |
| `width`, `height`, `dpr` | размер вида и масштаб экрана |
| `dt` | секунды с прошлого кадра этого вида (0 у первого) |
| `time` | секунды с создания поверхности |
| `index` | номер кадра вида |
| `view`, `surface` | чей кадр |

Если вернуть из `on_render` другой `DrawList`, будет показан он. Так можно один раз собрать
статичную сцену и отдавать её каждый кадр.

## DrawList

Все методы возвращают сам список, поэтому вызовы можно объединять в цепочку. Состояние работает как
в HTML Canvas:

- кисти заливки и обводки, стиль линии, шрифт, трансформация, прозрачность, режим смешивания и
  клип действуют, пока их не изменят;
- `save()` и `restore()` сохраняют и возвращают всё это вместе;
- фигура заливается кистью заливки и обводится кистью обводки. Любую из них можно отключить.

По умолчанию заливка чёрная, обводки нет, толщина 1, шрифт клиента. Аргументы `fill=`, `stroke=`,
`width=` и `color=` у отдельной фигуры действуют только на неё.

### Состояние

```python
d.save(); d.restore()
d.translate(x, y); d.scale(sx, sy=None); d.rotate(degrees, cx=None, cy=None)
d.transform(a, b, c, d, e, f)          # умножить на матрицу [[a, c, e], [b, d, f]]
d.set_transform(a=1, b=0, c=0, d=1, e=0, f=0)   # reset_transform() без аргументов
d.opacity(alpha)                        # умножает глобальную прозрачность
d.blend(mode)                           # см. graphics.BLEND_MODES
d.clip_rect(x, y, w, h); d.clip_path(path=None)
d.antialias(on=True); d.smoothing(on=True)       # сглаживание фигур и масштабирования картинок
d.fill(style); d.no_fill()
d.stroke(style, width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None)
d.stroke_style(width=None, cap=None, join=None, dash=None, dash_offset=None, miter=None); d.no_stroke()
d.font(font_or_None); d.fill_rule("nonzero" | "evenodd")
```

- **Режимы смешивания:** `normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`,
  `color_dodge`, `color_burn`, `hard_light`, `soft_light`, `difference`, `exclusion`, `plus`,
  `source`, `source_in`, `source_out`, `source_atop`, `destination_over`, `destination_in`,
  `destination_out`, `destination_atop`, `xor`, `clear`.
- **Концы линий:** `butt`, `round`, `square`.
- **Соединения:** `miter`, `round`, `bevel`.
- **`dash`:** длины штрихов и пробелов в пикселях.

### Фигуры

```python
d.line(x1, y1, x2, y2, color=..., width=None)
d.rect(x, y, w, h, radius=0, fill=..., stroke=..., width=None, ry=None)
d.circle(cx, cy, r, ...); d.ellipse(cx, cy, rx, ry, ...)
d.arc(cx, cy, r, start, sweep, mode="open" | "chord" | "pie", ..., ry=None)
d.polygon(points, ...); d.polyline(points, color=..., width=None)
d.bezier(x0, y0, c1x, c1y, c2x, c2y, x, y, color=..., width=None)
d.quad_bezier(x0, y0, cx, cy, x, y, color=..., width=None)
d.clear(color="transparent")    # заменить все пиксели, без трансформации и клипа
```

### Пути

У `DrawList` есть текущий путь, как в Canvas. Путь можно собрать заранее в отдельный `Path` и
переиспользовать.

```python
d.begin_path(); d.move_to(x, y); d.line_to(x, y)
d.quad_to(cx, cy, x, y); d.cubic_to(c1x, c1y, c2x, c2y, x, y)     # bezier_to — то же
d.arc_to(cx, cy, rx, ry, start, sweep)     # линия до начала дуги, затем дуга
d.arc_path(cx, cy, rx, ry, start, sweep)   # дуга как новый подпуть
d.close_path(); d.path_rect(x, y, w, h, radius=0); d.path_ellipse(cx, cy, rx, ry)
d.path_circle(cx, cy, r); d.path_polygon(points, close=True)
d.path_text(text, x, y, font=None)          # контуры букв
d.add_path(path); d.fill_path(path=None, fill=..., rule=None); d.stroke_path(path=None, color=..., width=None)

star = graphics.Path().path_polygon([(50, 0), (61, 35), (98, 35), (68, 57), (79, 91),
                                      (50, 70), (21, 91), (32, 57), (2, 35), (39, 35)])
d.fill_path(star, fill="#ffcc00").stroke_path(star, color="#000", width=2)
```

### Текст

```python
d.text(text, x, y, font=None, align="left" | "center" | "right",
       baseline="alphabetic" | "top" | "middle" | "bottom", color=...)
d.text_box(text, x, y, w, h, font=None, align="left", valign="top" | "middle" | "bottom",
           wrap="word" | "none" | "elide", color=...)
```

Текст рисуется кистью заливки, поэтому градиенты и текстуры на нём тоже работают. Для эффектов
вроде обводки букв или клипа по тексту используйте `path_text`.

### Изображения

```python
d.image(image, x, y, w=None, h=None, src=None)   # src = (sx, sy, sw, sh) в пикселях картинки
d.svg(svg, x, y, w=None, h=None)                  # векторно, при любой трансформации
d.layer(layer, x, y, w=None, h=None)
```

### Интерактивность

```python
d.hit_rect(target, x, y, w, h, cursor="default")
d.hit_path(target, path=None, cursor="default")
d.hit_circle(target, cx, cy, r, cursor="default")   # заменяет текущий путь
```

Hit-область связывает форму с числом `target` (1..4294967295) и курсором. Текущая трансформация
применяется. Более поздние области лежат сверху.

- В событиях мыши `event.target` — это верхняя область под курсором (0, если её нет).
- При смене области в `mouse_move` приходит `previous_target`.
- Курсоры: `default`, `pointer`, `text`, `crosshair`, `move`, `resize_h`, `resize_v`,
  `forbidden`, `grab`, `grabbing`, `wait`, `resize_fdiag`, `resize_bdiag`, `none`.

### Прочее

- `d.extend(other)` дописывает другой `DrawList`. Таблица строк при этом объединяется.
- `d.reset()` очищает список.
- `d.to_bytes()` возвращает бинарный буфер.
- `len(d)` — размер команд в байтах.
- `graphics.validate(d)` проверяет список декодером клиента и возвращает число hit-областей.

## Цвета и кисти

Цвет задаётся одним из способов:

- `0xAARRGGBB`;
- `"#rgb"`, `"#rgba"`, `"#rrggbb"`, `"#rrggbbaa"` (альфа последней, как в CSS);
- базовое имя (`"transparent"`, `"white"`, …);
- `(r, g, b)` или `(r, g, b, a)`: альфа-float от 0 до 1 или int от 0 до 255.

Хелперы: `graphics.rgba(r, g, b, a=1.0)`, `graphics.hsla(h, s, l, a=1.0)` и
`graphics.color(value)` (нормализует любой формат в int).

```python
graphics.LinearGradient(x1, y1, x2, y2, stops, spread="pad" | "repeat" | "reflect")
graphics.RadialGradient(cx, cy, r, stops, focal=None, spread="pad")
graphics.ConicGradient(cx, cy, stops, angle=0)       # по часовой стрелке
graphics.Pattern(image_or_layer, transform=(1, 0, 0, 1, 0, 0))   # текстура
```

`stops` — либо `[(0.0, "#f00"), (1.0, "#00f")]`, либо просто список цветов: тогда они
распределяются равномерно. Координаты градиентов задаются в системе фигуры на момент рисования.

`graphics.theme()` возвращает цвета текущей темы клиента в формате `0xAARRGGBB`: `window_bg`,
`window_fg`, `window_sub_text_fg`, `window_active_text_fg`, `active_button_bg`,
`active_button_fg`, `menu_bg`, `dialogs_bg`, `msg_in_bg`, `msg_out_bg` и другие, а также
`dark: bool`. При смене темы виды получают событие `theme`. При `fps=None` оно вызывает
перерисовку.

## Ресурсы

Ресурсы принадлежат плагину и освобождаются при выгрузке. `release()` освобождает раньше. Их можно
использовать как context manager. Бюджет памяти — 512 МиБ на плагин. Растры — до 16384 px по
стороне и до 64 Мпикс.

```python
font = graphics.Font(family=None, size=14, weight=400, italic=False, underline=False,
                     strike=False, letter_spacing=None, path=None, data=None)
font.measure(text, max_width=None)   # TextMetrics(width, height, ascent, descent, line_height, lines, bounds)
font.width(text); font.elide(text, width, mode="right" | "left" | "middle")
font.offsets(text)                   # x каждой позиции каретки 0..len(text)
font.family, font.ascent, font.descent, font.line_height, font.x_height, font.cap_height

graphics.Image.load(path); graphics.Image.from_bytes(data); graphics.Image.from_rgba(w, h, data)
graphics.Svg(data=None, path=None)            # width, height — размер документа
layer = graphics.Layer(width, height, dpr=1.0)
layer.draw(draw_list_or_callable, clear=True) # offscreen, в вызывающем потоке
layer.read("png" | "rgba"); layer.snapshot()  # байты или Image
```

- **`Font`.** `family` — установленный шрифт или шрифт клиента. Своё начертание можно загрузить
  из файла (`path=`) или байтов TTF/OTF (`data=`): оно регистрируется только для этого плагина.
  Результаты `measure()` кэшируются.
- **`Layer`.** Подходит для дорогих статичных частей: фонов, кэшей текста, предрасчитанных
  эффектов. Нарисуйте слой один раз и выводите его каждый кадр через `d.layer(...)`.

```python
background = graphics.Layer(400, 300, dpr=2)
background.draw(lambda d: d.rect(0, 0, 400, 300, radius=16,
                                 fill=graphics.LinearGradient(0, 0, 400, 300, ["#241018", "#101a2a"])))

def render(frame):
    frame.draw.layer(background, 0, 0)
```

## События

`event.type` и поля события:

| Тип | Поля |
|-----|------|
| `mouse_press`, `mouse_release`, `mouse_double_click`, `mouse_move` | `x`, `y`, `button` (`left`, `right`, `middle`, `back`, `forward`), `buttons`, `modifiers` (`shift`, `ctrl`, `alt`, `meta`), `target`, `previous_target`, `screen_x`, `screen_y` |
| `mouse_enter`, `mouse_leave` | — |
| `wheel` | `x`, `y`, `dx`, `dy` (в щелчках колеса), `pixel_dx`, `pixel_dy`, `modifiers`, `target` |
| `key_press`, `key_release` | `key` (код Qt), `key_name` (`"Esc"`, `"Ctrl+S"`, …), `text`, `repeat`, `modifiers` |
| `focus_in`, `focus_out` | — |
| `resize` | `width`, `height`, `dpr` (также при смене DPI экрана) |
| `move` | `x`, `y` (окна) |
| `show`, `hide` | — |
| `close` | окно закрывают; верните `True`, чтобы оставить его |
| `closed` | вид удалён |
| `attach` | вид создан, `kind` |
| `theme` | сменилась тема |
| `error` | `message` (ошибка клиента, например неверный буфер) |

У события есть `event.view` и `event.surface`. `event.get(name)`, `event[name]` и `as_dict()`
дают доступ к полям.

Что значит возврат `True` из обработчика:

- клавиши и колесо дальше в клиент не идут;
- для мыши в режиме `all` события и так принадлежат виду.

Клавиатура доступна виду с `focusable=True`. Окна получают фокус по умолчанию.

## Необязательная надстройка: graphics_kit

`extera.graphics_kit` ничего не рисует. Он только превращает события и время в числа для вашего
кода отрисовки:

- easing-функции: `linear`, `ease_in_quad`, `ease_out_quad`, `ease_in_out_quad`,
  `ease_in_cubic`, `ease_out_cubic`, `ease_in_out_cubic`, `ease_out_back`, `ease_out_elastic`;
- `spring(position, velocity, target, dt)`;
- `lerp`, `lerp_color`, `clamp`;
- `Tween(value, duration, easing)` с методами `target()`, `step(dt)` и `set()`;
- `Pointer()`: `feed(event)` даёт `hovered`, `pressed`, `clicked`, `double_clicked`, `dragging`,
  `drag_dx`, `drag_dy`, `wheel_dx`, `wheel_dy` и `down`; `consumed(event)` подходит как
  возвращаемое значение обработчика.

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

## Примеры

### Окно со своим заголовком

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

### Оверлей поверх главного окна, пропускающий клики

```python
def render(frame):
    frame.draw.rect(frame.width - 140, 12, 128, 26, radius=13, fill=graphics.rgba(0, 0, 0, 0.5))
    frame.draw.text("Recording", frame.width - 76, 25, align="center", baseline="middle", color="#fff")

overlay = graphics.overlay(fps=None, on_render=render, input="none")
```

### Холст в настройках

```python
from extera import graphics, widgets

surface = graphics.Surface(on_render=lambda f: f.draw.rect(22, 8, f.width - 44, f.height - 16,
                                                          radius=10, fill=graphics.theme()["window_bg_over"]))
widgets.inject("settings/exteragram", widgets.Canvas("preview", surface, 120),
               after="settings/exteragram/check_updates")
```

### Retained-режим из фонового потока

```python
import threading

surface = graphics.Surface()
view = surface.overlay(input="none")

def worker():
    d = graphics.DrawList()
    d.rect(10, 10, 200, 6, radius=3, fill="#333").rect(10, 10, 120, 6, radius=3, fill="#e83030")
    surface.submit(d)          # без on_render: вид показывает этот список

threading.Thread(target=worker, daemon=True).start()
```

## Диагностика и ограничения

Plugin Inspector показывает в карточке плагина раздел **Graphics**:

- поверхности: частота кадров и фактическая частота после авто-снижения, число кадров, среднее
  время кадра, медленные кадры, виды;
- ресурсы и занятую ими память.

Программно: `graphics.stats()` (UI-поток) и `graphics.owned(plugin_id)`.

Ограничения:

- буфер DrawList — до 16 МиБ, до 65536 разных строк;
- стек `save()` — до 256 уровней;
- до 4096 hit-областей в кадре;
- координаты — до ±10 000 000;
- до 64 поверхностей на плагин и до 64 видов на поверхность;
- до 240 кадров в секунду.

Неверные данные:

- если буфер неверен, `submit()` бросает `ValueError`;
- если неверен кадр из `on_render`, приходит событие `error`, а на экране остаётся прежний кадр.
