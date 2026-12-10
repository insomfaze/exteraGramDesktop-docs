# Pages: extera.pages

A plugin can open its own page in the main window, like a client section: a back button with a title at
the top and content below. The page goes into the window's navigation history: "back" from another section
returns to it.

## A page with components

```python
from extera import pages, widgets

page = pages.open("My plugin", [
    pages.Heading("title", "Statistics"),
    pages.Field("count", "Messages", "128"),
    pages.Button("refresh", "Refresh", on_click=refresh),
])
page.patch({"count": {"value": "129"}})
```

- The components are the same as in `extera.ui.Panel`: `Text`, `Heading`, `Button`, `Toggle`, `Input`,
  `Divider`, `Field`, `Detail`, `Action`. `pages.open()` returns a `Page` with the same methods as a
  panel: `patch`, `bind`, `own`, `close`.
- `page.container` is the `extera.widgets` container id for the page content. Any `extera.widgets`
  components can be inserted into it, including an `extera.graphics` canvas:

```python
widgets.inject(page.container, widgets.Canvas("chart", 240, render=draw))
```

- `page.close()` takes the user away from the page if it is open. The page closes by itself when the user
  has left it and it is no longer in the navigation history; then `page.own(...)` cleanups run. A plugin's
  pages are closed when it unloads.

## A message page

`pages.messages(peer, messages, title=..., empty=..., searchable=False)` shows messages as real client
bubbles on the background of chat `peer`: theme, wallpaper, formatting, dates and authors as in the admin
action log.

```python
pages.messages(peer, [
    {"text": "first version", "date": 1733500000, "from": author},
    {"text": {"text": "second", "entities": [(15, 0, 6, "")]}, "date": 1733500100, "from": author},
], title="Edit History", empty="No saved versions")
```

| Field | Meaning |
|------|----------|
| `text` | `str` or `{"text": str, "entities": [(type, offset, length, data), ...]}`, like `TextWithEntities` in exteraHook C++ |
| `date` | time in Unix seconds |
| `from` | author: a `PeerId` (int) or a native `PeerData` object |
| `author` | a caption if there is no author peer |
| `id` | a unique number on the page (sequential by default) |

- `peer` is the chat whose background the page uses: a `PeerId` or a `PeerData` object. The chat and the
  authors must already be loaded by the client (for example, taken from a message in a hook).
- Messages go from oldest to newest, up to 10000 per page. `searchable=True` enables text search in the
  header.

### The plugin decides what to show

```python
page = pages.messages(peer, [
    {"text": "mine", "out": True, "actions": [("copy", "Copy")]},
    {"text": "theirs", "from": author, "avatar": True, "name": True},
], avatars=False, names=None,
   header=[pages.Text("info", "2 versions")],
   footer=[pages.Button("clear", "Clear", on_click=clear)],
   on_action=lambda message_id, action_id: ...)
widgets.inject(page.footer_container, widgets.Canvas("chart", 120, render=draw))
```

| Parameter | Meaning |
|----------|----------|
| `avatars`, `names` | `None`: as in the chat itself (in a narrow window no avatars in private chats, with avatars in groups; in the wide chat mode Telegram shows avatars for all messages); `True`/`False`: for all messages |
| `"avatar"`, `"name"` on a message | the same for one message, overrides the common setting |
| `"out"` on a message | an outgoing bubble |
| `"actions"` on a message | message menu items `[(id, text), ...]`, up to 16; selecting one calls `on_action(message id, item id)` |
| `userpic` | the chat avatar next to the page title, `True` by default |
| `header`, `footer` | `extera.ui.Panel` components pinned above and below the messages |

`pages.messages()` returns a `MessagePage` with panel methods: `patch` for header and footer components,
`bind`, `own`, `close` (leaves the page). `page.header_container` and `page.footer_container` are
`extera.widgets` containers: any components and `extera.graphics` canvases can be inserted into them.

The page keeps a copy of the data and sends nothing anywhere.

Example use: an edit history plugin keeps old versions of edited messages in SQLite and opens them in such a
page from a message menu item (see [extera.menus](./menus.md)).

The message page is ported from AyuGram Desktop (`ayu/ui/message_history`, © @Radolyn, GPLv3).
