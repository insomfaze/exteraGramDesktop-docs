---
title: "extera.text"
nav_order: 12
---

# Inline decorations in message text (extera.text, SDK 1.12)

A plugin can show native objects inside message text without changing the text: a color square
before a HEX code, for example. The message on the server and in the local database stays as it
was; copying, quoting, forwarding and searching see the original text.

```python
import re
import extera

HEX = re.compile(r"(?<![\w#&/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6})(?![\w])")

def colors(message):
    return [extera.text.Swatch(m.start(), m.group()) for m in HEX.finditer(message)]

extera.text.decorate("my_plugin.colors", colors)
```

## API

- `extera.text.decorate(name, decorator, *, priority=0) -> Registration`: `decorator(text)` returns
  decorations for one message text. Names are unique; the registration ends with `close()` or when
  the plugin unloads, and loaded messages are laid out again without it.
- `extera.text.Swatch(position, color, shape="rounded", border=True)`: a color square drawn before
  `position` (index into the Python string, code points). `color`: `#RGB`, `#RGBA`, `#RRGGBB`,
  `#RRGGBBAA` (with or without `#`) or `0xRRGGBB`; translucent colors are drawn on a checkerboard.
  `shape`: `"rounded"`, `"circle"`, `"square"`. `border` draws a thin outline in the text color.
- `extera.text.refresh()`: lays loaded messages out again, e.g. after the plugin's settings changed
  (decorators should be pure functions of the text and the plugin's settings).
- `extera.text.parse_color(value) -> "#rrggbbaa"`.

Decorators run on the UI thread for every message laid out, so keep them fast. A decorator that
raises or returns something other than decorations is skipped for that message (logged). At most
256 decorations per text. A decoration strictly inside a link, mention, hashtag, cashtag, command,
e-mail, phone, bank card, date or custom emoji is dropped; at an entity boundary it is allowed.

## How it works

The client inserts one placeholder character (U+FFFC) per decoration into the displayed copy of
the text, covered by a custom emoji entity whose object is a native swatch. The swatch reports
`CustomEmojiSemantics::decorative` (an addition to lib_ui's text engine):

- the text engine lays it out, wraps lines around it and hit-tests it like a glyph of one emoji
  width;
- the block parser records it as an *added modification*, so selections map back to positions in
  the source text (quote replies, search highlights);
- copy, quote and export (`toTextForMimeData`, `toString`, `toTextWithEntities`) skip it entirely.

Code: `Telegram/lib_ui/ui/text/{text_custom_emoji.h,text_block_parser.cpp,text.cpp}` (the
`decorative` flag), `exteragram/exteragram_text_decorations.*` (insertion, entity offsets, swatch),
`plugins/plugins_text_decorations.*` (Python decorators, refresh), and the call in
`HistoryView::Element::setTextWithLinks`.

## Tests

- `test_plugin/test_extera_text.py` — SDK and the HEX Color Preview finder (11 tests).
- `exteragram_text_decorations_test` — the real lib_ui text engine (built on request:
  `cmake --build out --config Debug --target exteragram_text_decorations_test`): entity offsets,
  surrogate pairs, refused positions, copy without placeholders, modifications, layout width (one
  emoji slot per square), wrapping, hit testing (`LookupSymbol`), and the square's color in a
  rendered image (35 checks).

Demo: `test_plugin/hex_color_preview` (`hex_color_preview.plugin`).
