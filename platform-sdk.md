---
title: "Platform SDK"
nav_order: 9
---

# extera platform SDK: working contracts and remaining layers

The SDK is a Desktop extension platform, not an Android runtime. Java classes, DEX and Android Views
are not available. Native features are exposed through explicit capability flags. Missing operations
must fail explicitly; no no-op API stubs should be advertised as working.

## Implemented in SDK 1.7

- `extera.client.Peer(kind, id)` distinguishes user/group/channel IDs. `native_id` is the unsigned
  Desktop PeerId; `telegram_id` is the signed Telegram/Bot API ID. `from_native` and `from_telegram`
  perform checked conversions. Group here means a legacy group; supergroups use channel IDs.
- `extera.client.Client(account)` binds operations to an explicit Desktop account slot. Slots can
  be reused after logout: obtain a fresh account list and use Telegram user IDs for persisted data.
- `extera.client.accounts(callback)` returns the existing native account result asynchronously.
  Callback signature is `(result, RPCError_or_None)`; result has `accounts` with account/user_id/selected.
- Client methods: `account_info`, `me`, `contacts`, `resolve`, `peer`, `message`, `open_chat`,
  `history`, `request`, `send_text`, `send_file`. Native/model methods require a loaded peer where
  specified by the existing Desktop service; resolve through MTProto for unknown users.
- `history(Peer, callback, limit=50, offset_id=0)` returns a tuple of immutable Message snapshots,
  up to 100 per page. Paginate explicitly; no automatic full-history download or permanent cache.
- `request(TLObject, callback)` provides the full schema-based MTProto transport, including the
  operations not wrapped above. Telegram authorization, permissions and rate limits still apply.
  Use the existing request cancellation API for returned request tokens; native model queries
  return cancellation handles. `send_text/send_file` retain the existing SDK send semantics.

```python
import extera

model = extera.client.Client(account=0)
peer = extera.client.Peer.from_telegram(123456789)
model.history(peer, lambda messages, error: print(messages if not error else error), limit=50)
```

## Update observers

`model.observe(callback, kinds=(), peer=None)` returns a lifecycle-owned Subscription with
active/close/cancel/context-manager support. Registration requires an active plugin lifecycle.
Supported kinds: message.new, message.edited, message.deleted, typing, history.read, other.
Empty kinds observes all constructors, including those not normalized. Peer filters require Peer.

Callback receives immutable Update(account, kind, constructor, peer, message, message_ids).
`update.data` decodes an independent copy of the complete TL update for access to every schema field.
Message fields: id, peer, sender, date (Unix seconds), text, outgoing, has_media, service.
Sender may be unknown (short outgoing updates do not identify it). Deletions carry IDs, not old bodies;
private/group deletion events may have no peer. A peer filter excludes these ambiguous deletions.
Raw fields such as typing actor/action, read max_id, entities and media remain in update.data.

Events are observations of live server-delivered updates at the existing bridge stage, not a promise
that native application has completed, a durable queue, or a replay of offline history. Updates can
also come through RPC responses; query history when completeness matters. Container/child duplicates
of identical message/deletion TL values are suppressed for 30 seconds (512 digests per subscription).
No message bodies are retained by the deduplication structure. Non-message events are not suppressed.

Callbacks run synchronously on the delivery thread (normally UI), in plugin and account context.
Errors are isolated. Observers cannot cancel or alter native updates; request/update hooks remain
separate explicit APIs. Closing or unloading cancels delivery not already executing. UI refreshes
must be marshalled with extera.ui.run when called from a worker.

`panel.own(subscription)` attaches any close()-capable resource to a panel's lifetime. Attaching
it after panel closure closes it immediately. Cleanup failures do not prevent other resources closing.

## Persistent documents

`extera.storage.Document(name, account_id=None)` captures the owning plugin lifecycle. Document names
are simple identifiers, max 96 characters. account_id is the Telegram account user ID, never a Desktop
slot; omit it for plugin-wide shared preferences. Files live under the app files/extera-storage folder,
with hashed plugin-owner subdirectories and separate account directories.

- `read(default=None)` -> Snapshot(revision, value), revision 0 for a missing document.
- `write(value, expected_revision=None)` -> new Snapshot; ConflictError on stale expected_revision.
- `update(transform, default=None)` reads, transforms a defensive copy and commits with a revision check.
- JSON values only, no NaN/Infinity; limit 2 MiB including envelope. Failed validation, corruption or
  failed replacement preserves the existing document. Temporary files are cleaned. No deletion API.

```python
notes = extera.storage.Document("notes", account_id=123456789)
notes.update(lambda current: {**current, "example": "A local note"}, default={})
```

Use worker queues for disk operations. Atomic temp-file replacement/fsync protects the previous file;
revision locks coordinate documents in this client process, not simultaneous writes by other processes.
There is no encryption or cross-process locking claim. This is trusted Python, not a filesystem sandbox.
After unload document operations fail. Corrupt files raise StorageError and are not silently reset.

## Platform coverage and next layers

| Layer | Available | Still missing |
| --- | --- | --- |
| Transport | Full TL schema, RPC, hooks, cancellation | Version negotiation for external native extensions |
| Models | Accounts, peers, messages, paged history, raw updates, typed observations | Local live model snapshots/diffs and session-bound handles |
| UI | Settings, menus, native dialogs/forms, profile sections, state bindings | Compose slots, client pages, toolbars, list/table/image components |
| Rendering | Native themed widgets | Name badges, chat-list/message/profile decorators, animation resources |
| Actions | Send/edit/files/navigation, raw RPC and guarded draft replacement (1.8) | Global draft access/change events, selection API, explicit permission metadata |
| Runtime | Lifecycle, queues, events/services/commands, atomic JSON documents | Resource registry, metrics/inspector, compatibility manifests |

Implement the missing layers as shared extension points, not special cases for individual plugins.
Do not claim Android binaries or every third-party plugin run unchanged. No ghost mode, deleted-message
retention/recovery or Telegram restriction bypass is part of the platform.

## Validation

`test_plugin/test_extera_platform.py` checks account filters, ID conversion, update deduplication,
unknown fields, deletion ambiguity, cleanup, history adaptation, document conflicts/corruption/failures.
`test_plugin/extera_platform_demo.plugin` is an installable ZIP: choose an account and enable a volatile
counter of new-message observations. Closing its window stops observing. It sends no messages.
Actual Telegram event delivery and native appearance require manual verification after a build.

## Compose actions and draft snapshots (SDK 1.8)

`extera.compose.register(name, title, callback, condition=None, priority=0)` adds an action to the
native context menu of the standard history input field (right-click the draft). Returned Registration
is plugin-owned and supports close/cancel. At most 64 registrations are considered per menu, by priority.
Names are unique. Conditions run during menu construction and must be fast. Failure hides only that action.
Actions run in their original plugin and account scope; unloading/re-registering cannot redirect a stale token.

The callback receives immutable Context: account (Desktop slot), peer_id (native PeerId), text,
selection_start/end (UTF-16 QTextCursor offsets), has_formatting. This is a menu-open snapshot,
not a live pointer and not a global current-chat singleton. Reading it does not query the network.

`context.replace_text(text, callback=None, discard_formatting=False)` queues a guarded whole-draft
replacement on the main thread. Returns a cancellable DraftEdit. Completion: `(applied, reason)` where
reason is APPLIED, DRAFT_CHANGED or EXPIRED. No implicit retry against a different draft. One lease commits
at most once, expires 60 seconds after the menu opens; at most 256 native leases coexist. Pending actions
are cancelled on plugin unload. Cancellation cannot undo a replacement already performed.

Native comparison checks the original history, reply/topic target, current text plus formatting tags,
editable visible field and non-edit-message mode. A different current chat/draft rejects replacement.
The replacement updates the local draft and normal undo history; it does not send, submit or mark read,
and does not generate a typing action from the setter. Explicit text replacement is plain text; a snapshot
with existing formatting requires discard_formatting=True. Limit 32768 UTF-16 units, not Python characters.
Completion runs in plugin/account context. SDK exposes no QWidget or raw pointer to the plugin.

This integration covers the standard HistoryWidget and normal ComposeControls draft fields, including
the new chat view. ComposeControls validates the original DraftKey. Scheduled mode, media captions,
rich editor and edit-message mode are not advertised as supported.
There is no persistent button next to the field yet, nor active-chat/draft change subscriptions or a
client-wide draft getter. These remain shared surface API work, not a per-plugin workaround.

Install `test_plugin/extera_compose_demo.plugin`, enter text in a normal chat, then right-click the field:
Plugin: uppercase draft or Plugin: edit draft with preview. Preview applies only after pressing Replace
draft. Changing the chat or text while preview is open must produce DRAFT_CHANGED instead of overwriting it.
Python tests exercise registration/ownership/permissions and completion; real native CAS/undo/appearance
still require manual client validation. The plugin sends no message.

## exteraHook C++ (SDK 1.10)

Generic chains now use a shared native registry with send, compose-action, profile-section and plugin-menu targets.
See [hook-engine.md](hook-engine.md) for exact semantics, original-call limits and remaining backend gaps.
