# extera.text: elements in message text

A plugin can show native objects right inside message text without changing the text itself. For example, a
color square before a HEX code. The message on the server and in the local database stays the same:
copying, quoting, forwarding and search see the original text.

```python
import re
import extera

HEX = re.compile(r"(?<![\w#&/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6})(?![\w])")

def colors(message):
    return [extera.text.Swatch(m.start(), m.group()) for m in HEX.finditer(message)]

extera.text.decorate("my_plugin.colors", colors)
```

HEX preview is already built into the client (Settings → exteraGram → Chats → HEX Color Preview). If a
plugin draws a swatch at the same place, a second one is not added.

## API

- `extera.text.decorate(name, decorator, *, priority=0) -> Registration`: `decorator(text)` returns objects
  for the text of one message. Names are unique. The registration ends with `close()` or plugin unload,
  after which loaded messages are laid out again without it.
- `extera.text.Swatch(position, color, shape="rounded", border=True)`: a color square before `position`
  (an index into the Python string, in code points).
  - `color`: `#RGB`, `#RGBA`, `#RRGGBB`, `#RRGGBBAA` (with or without `#`) or `0xRRGGBB`. Translucent
    colors are drawn over a checkerboard.
  - `shape`: `"rounded"`, `"circle"` or `"square"`.
  - `border` draws a thin outline in the text color.
- `extera.text.refresh()` lays out loaded messages again, for example after the plugin settings change. So
  the decorator must depend only on the text and the plugin settings.
- `extera.text.parse_color(value) -> "#rrggbbaa"`.

Decorators are called on the UI thread for every message being laid out, so they must be fast. If a
decorator raises or returns something wrong, its result for that message is skipped (with a log entry). Up
to 256 objects per text. An object strictly inside a link, mention, hashtag, cashtag, command, e-mail,
phone number, card number, date or custom emoji is dropped; at the boundary of such an entity it is
allowed.
