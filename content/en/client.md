# Accounts and messages

## Account

```python
from client_utils import get_selected_account, get_client, account_scope

account = get_selected_account()   # index of the active Desktop account
client = get_client(account)       # AccountClient bound to the account
```

- The account index is a slot number in the client, not a Telegram ID. Indices may have gaps.
  Before anyone signs in, `get_selected_account()` raises `RuntimeError`.
- If no account is given, functions use the account of the current hook, and outside a hook the one
  active in the interface. `with account_scope(account):` sets the account for a block of code. Queues
  remember the account at the moment a task is queued.

## Recipient

`peer` is a **Desktop PeerId**: a positive number, for example `peer_id` from the send hook.

- For groups and channels it is neither the bare chat ID nor a Bot API ID like `-100…`.
  To convert a Telegram ID to a PeerId use `extera.client.Peer.from_telegram(...)`
  ([Platform SDK](./platform-sdk.md)).
- The recipient must already be known to the client (in the chat list or loaded). These functions do not
  look up usernames over the network: use `resolve` and [MTProto](./mtproto.md) for that.

## Sending

```python
from client_utils import send_text, send_photo, send_document

send_text(peer, "Hello")
send_text(peer, "<b>Bold</b> text", parse_mode="HTML")
send_photo(peer, r"C:\pictures\cat.jpg", caption="Cat")
send_document(peer, r"C:\files\report.pdf")
```

```python
send_text(peer, text, *, account=None, parse_mode=None)
send_photo(peer, file_path, caption="", high_quality=False, *, account=None, parse_mode=None)
send_document(peer, file_path, caption="", *, account=None, parse_mode=None)
send_video(peer, file_path, caption="", *, account=None, parse_mode=None)
send_audio(peer, file_path, caption="", *, account=None, parse_mode=None)
send_message({"peer": peer, "message": text}, parse_mode=None, *, account=None)
```

`AccountClient` has the same methods. `send_message` also accepts:

| Parameter | What it does |
|---|---|
| `reply_to` / `reply_to_msg_id` | Reply to a message |
| `topic_id` | Forum topic |
| `silent` (or `notify=False`) | Send without sound |
| `schedule_date` | Scheduled sending, Unix time |
| `clear_draft` | Clear the draft |
| `disable_web_page_preview` / `no_webpage` | No link preview |
| `spoiler`, `invert_caption` | For media: hide under a spoiler, caption above the media |

Unknown parameters raise an error. For photos in original quality use `send_document`.

Sending is asynchronous: the function queues the message and returns `None`. It is not a server
confirmation: there is no message ID or result. If the account or chat disappears before sending, the
message is not sent.

## Formatting

`parse_mode`: `None` (text as is), `"HTML"` or `"Markdown"`.

Markdown here is Telegram style, not GitHub: `*bold*`, `_italic_`, `__underline__`, `~strikethrough~`,
`||spoiler||`, `` `code` ``, code blocks and links.

Supported: bold, italic, underline, strikethrough, code, code block, link, spoiler and quote.
Custom emoji and collapsible quotes currently raise an error when sending.
Entity offsets are counted in UTF-16 units, as in Telegram. The parsers are available separately:
`extera_utils.text_formatting` and `markdown_utils` ([Helper modules](./utilities.md)).

## Editing

```python
from desktop_client import edit_message

edit_message({"peer_id": peer, "message_id": 123}, text="Fixed",
             callback=lambda result, error: self.log(result or error))
```

You can change the text (`text`, `parse_mode`) or the media (`file_path`). The message must be loaded in
the client. For text the callback receives the server response; for media `{"queued": True}` only means
the file upload has started.

## Background queues

```python
from client_utils import run_on_queue, PLUGINS_QUEUE

task = run_on_queue(lambda: self.log("in background"), queue_name=PLUGINS_QUEUE, delay=500)
task.cancel()
```

- Each queue is a separate thread; its tasks run one at a time. The delay is in milliseconds.
- Queue names: `PLUGINS_QUEUE` (default), `GLOBAL_QUEUE`, `STAGE_QUEUE`, `CACHE_CLEAR_QUEUE`,
  `SEARCH_QUEUE`, `PHONE_BOOK_QUEUE`, `THEME_QUEUE`, `EXTERNAL_NETWORK_QUEUE`. They are just different
  SDK threads; they give no access to the client's own queues.
- `cancel()` does not interrupt a task that is already running. The order of tasks with the same start
  time is not guaranteed.

## What next

- Any Telegram API method: [MTProto](./mtproto.md).
- Data about chats, messages and history, watching for new messages: [Native services](./native-services.md),
  [Platform SDK](./platform-sdk.md).
