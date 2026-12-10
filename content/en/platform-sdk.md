# Platform SDK: data, observers and storage

`extera.client` provides typed peer IDs, account access and update subscriptions; `extera.storage` is a
reliable document store for a plugin; `extera.compose` adds actions to the message input field.

## Client and accounts

- `extera.client.Peer(kind, id)` distinguishes user, group and channel IDs. `native_id` is the unsigned
  Desktop PeerId, `telegram_id` is the signed Telegram and Bot API ID. `from_native` and `from_telegram`
  convert with validation. A "group" here is a basic (legacy) group: supergroups have a channel ID.
- `extera.client.Client(account)` binds operations to a specific Desktop account slot. After a sign-out
  the slot can go to another account: get a fresh account list, and use the user's Telegram ID for stored
  data.
- `extera.client.accounts(callback)` returns the account list asynchronously. Callback signature:
  `(result, RPCError_or_None)`; `result.accounts` has the fields account, user_id and selected.
- `Client` methods: `account_info`, `me`, `contacts`, `resolve`, `peer`, `message`, `open_chat`,
  `history`, `request`, `send_text`, `send_file`. Model methods need the peer to be already loaded in the
  client; find unknown users through MTProto first.
- `history(Peer, callback, limit=50, offset_id=0)` returns a tuple of immutable `Message` snapshots, up to
  100 per page. Page through explicitly: there is no automatic loading of the whole history and no
  persistent cache.
- `request(TLObject, callback)` is the full schema-based MTProto transport, including operations that have
  no higher-level wrappers. Authorization, permissions and Telegram limits apply as usual. Returned request
  tokens are cancelled through the regular cancel API; model requests return their own cancel handles.
  `send_text` and `send_file` work the same as in the rest of the SDK.

```python
import extera

model = extera.client.Client(account=0)
peer = extera.client.Peer.from_telegram(123456789)
model.history(peer, lambda messages, error: print(messages if not error else error), limit=50)
```

## Update observers

`model.observe(callback, kinds=(), peer=None)` returns a `Subscription` owned by the plugin's lifecycle.
It has `active`, `close`, `cancel` and can be used as a context manager. You can subscribe only inside an
active plugin lifecycle.

Supported `kinds`: `message.new`, `message.edited`, `message.deleted`, `typing`, `history.read`,
`other`. An empty `kinds` means all constructors, including those not parsed into a typed form. The peer
filter takes a `Peer`.

The callback receives an immutable `Update(account, kind, constructor, peer, message, message_ids)`.
`update.data` decodes an independent copy of the full TL update, so any schema field is available.
`Message` fields: id, peer, sender, date (Unix seconds), text, outgoing, has_media, service.

- The sender may be unknown: short updates about outgoing messages do not contain it.
- A deletion brings only IDs, without the old text. Deletions in private chats and groups may have no
  peer, and the peer filter drops such ambiguous events.
- Other fields (who is typing and what they do, read max_id, entities, media) are in `update.data`.

```python
import extera
from base_plugin import BasePlugin

class Plugin(BasePlugin):
    def on_plugin_load(self):
        client = extera.client.Client(account=0)
        self.sub = client.observe(self.on_update, kinds=("message.new",))

    def on_update(self, update):
        if update.message and not update.message.outgoing:
            self.log(f"New message {update.message.id} from {update.message.sender}")
```

These events observe live server updates at the bridge. They do not mean the client has already applied
the update; this is not a reliable queue and does not replay history missed while offline. Updates also
arrive inside RPC responses, so if completeness matters, request the history. Identical TL values of
messages and deletions from a container and its child updates are suppressed for 30 seconds (512
fingerprints per subscription). Message text is not stored for this. Other events are not suppressed.

Callbacks are called synchronously on the delivery thread (usually UI) in the context of the plugin and
the account. Errors are isolated. An observer cannot cancel or change a native update: there are separate
request and update hooks for that. Closing the subscription or unloading the plugin cancels deliveries that
have not started yet. Update the UI from a worker thread with `extera.ui.run`.

`panel.own(subscription)` ties any resource with `close()` to the lifetime of a panel. If the panel is
already closed, the resource is closed at once. An error while closing one resource does not prevent
closing the rest.

## Document storage

`extera.storage.Document(name, account_id=None)` remembers the owning plugin. The document name is a
simple identifier up to 96 characters. `account_id` is the user's Telegram ID, not a Desktop slot; without
it the document is shared by the whole plugin. Files live in the application data folder
`files/extera-storage`, in a separate subfolder for each plugin and account.

- `read(default=None)` → `Snapshot(revision, value)`; a missing document has revision 0.
- `write(value, expected_revision=None)` → a new `Snapshot`; with an outdated `expected_revision` it
  raises `ConflictError`.
- `update(transform, default=None)` reads, passes a copy to `transform` and writes the result with a
  revision check.
- JSON values only, no NaN or Infinity; up to 2 MiB including the service wrapper. If validation fails, the
  file is corrupted or the replacement fails, the previous document is kept. Temporary files are cleaned up.
  Documents cannot be deleted through the API.

```python
notes = extera.storage.Document("notes", account_id=123456789)
notes.update(lambda current: {**current, "example": "Local note"}, default={})
```

Do disk operations on worker queues. Atomic replacement through a temporary file and fsync protects the
previous version. Revision locking coordinates writes inside one client process, but not between
processes. There is no encryption, and this is not a file system sandbox: a plugin is trusted Python code.
After the plugin is unloaded, document operations fail. A corrupted file raises `StorageError` and is not
reset silently.

## Input field actions

`extera.compose.register(name, title, callback, condition=None, priority=0)` adds an action to the context
menu of the input field (right click on the draft). The returned `Registration` is owned by the plugin and
has `close` and `cancel`. One menu shows up to 64 registrations, by priority. Names are unique.
`condition` is called while the menu is built and must be fast; its error hides only this action. The
action runs in the context of its plugin and account; after unloading or re-registering, an old menu item
is not redirected to the new code.

The callback receives an immutable `Context`: account (Desktop slot), peer_id (Desktop PeerId), text,
selection_start and selection_end (UTF-16 offsets, as in QTextCursor), has_formatting. It is a snapshot taken
when the menu opened, not a live reference and not a global "current chat". Reading the context does not
touch the network.

`context.replace_text(text, callback=None, discard_formatting=False)` queues a guarded replacement of the
whole draft on the main thread and returns a cancellable `DraftEdit`. The result arrives in the callback as
`(applied, reason)`, where reason is `APPLIED`, `DRAFT_CHANGED` or `EXPIRED`. It is never retried on another
draft.

- A replacement is applied at most once and expires 60 seconds after the menu opened. At most 256 such
  replacements can exist at a time.
- Pending actions are cancelled when the plugin unloads. Cancelling does not undo a replacement that was
  already applied.
- Before replacing, the client checks: the same chat, the same reply or topic, the same text with the same
  formatting tags, the field is visible and enabled, and it is not editing a message. If the chat or draft
  is different, the replacement is rejected.
- The replacement changes the local draft and the normal undo history (Ctrl+Z). It sends nothing, does not
  mark anything as read and does not send a "typing" status.
- The new text is plain, without formatting. If the original draft had formatting, pass
  `discard_formatting=True`. The limit is 32768 UTF-16 units, not Python characters.
- The plugin gets neither a QWidget nor raw pointers.

```python
import extera

def upper(context):
    context.replace_text(context.text.upper(),
                         callback=lambda applied, reason: None,
                         discard_formatting=context.has_formatting)

extera.compose.register("upper", "To upper case", upper,
                        condition=lambda context: bool(context.text))
```

Supported: the regular chat input field and the field of the new chat view. Scheduled messages, media
captions, the extended editor and message editing mode are not supported. There is no permanent button
next to the field, no subscription to chat or draft changes and no global draft access yet.

If the user switches the chat or changes the text before the replacement is applied, it returns
`DRAFT_CHANGED` and overwrites nothing.

## exteraHook C++

Shared hook chains use a single native registry with targets for sending, input field actions, profile
sections and plugin menus. The exact semantics, limits of calling the original and remaining gaps are
described in [exteraHook C++](./hook-engine.md).
