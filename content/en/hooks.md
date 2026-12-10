# Hooks and lifecycle

A hook is a plugin method that the client calls at a certain moment: before a message is sent, when an
update arrives, before a request goes to the server. A hook returns a `HookResult` and decides what
happens next.

## HookResult

```python
from base_plugin import HookResult, HookStrategy

return HookResult()                                         # change nothing
return HookResult(HookStrategy.MODIFY, {"text": "new"})     # change
return HookResult(HookStrategy.CANCEL)                      # cancel
```

| Strategy | What happens |
|---|---|
| `DEFAULT` | Continue as usual, changes are not applied |
| `MODIFY` | Apply the changes and pass the result to the next plugins |
| `MODIFY_FINAL` | Apply the changes; other plugins do not get the hook |
| `CANCEL` | Cancel the action |

Hooks of several plugins are called in the order the plugins were loaded. Changing the passed parameters
without returning `MODIFY` is not enough: changes are applied only together with the strategy.

## Sending a message

```python
def on_send_message_hook(self, account, params):
    text = params["text"]        # message text
    peer_id = params["peer_id"]  # recipient: Desktop PeerId, as a string
    if text == ".time":
        import time
        return HookResult(HookStrategy.MODIFY, {"text": time.strftime("%H:%M")})
    return HookResult()
```

- `account` is the Desktop account index (not a Telegram ID).
- `params` behaves like a `dict`; `params.message` and `params.peer` are the same as `text` and `peer_id`.
- Only `text` can be changed. The recipient cannot be changed through `peer_id`.
- Reply, topic and "silent" are kept from the original message. Formatting of the original text is
  dropped if the text is changed.
- The Android style also works: `params.message = "..."`, then
  `return HookResult(strategy=HookStrategy.MODIFY, params=params)`.

Avoid sending new messages from this hook with `send_text` unless necessary: such a message goes through
the hooks again and does not inherit the reply and topic.

## Incoming updates

```python
def on_update_hook(self, name, account, update):
    # name is the constructor name, for example "updateNewMessage"
    return HookResult()

def on_updates_hook(self, account, updates):
    # the whole updates container
    return HookResult()
```

`update` and `updates` are full Telegram API (TL) objects: dicts with attribute access, `bytes` stay
`bytes`, 64-bit numbers keep their precision. To replace an update, return
`HookResult(HookStrategy.MODIFY, update=...)` or `HookResult(HookStrategy.MODIFY, updates=...)`.
The object is validated against the schema; an invalid one is rejected. `CANCEL` drops the update.

## Server requests

`pre_request_hook` and `post_request_hook` intercept MTProto requests of the client and other plugins.
They are described in [MTProto](./mtproto.md#request-hooks).

## Lifecycle

| Method | When it is called |
|---|---|
| `on_plugin_load()` | After the plugin is loaded. The account may not be ready yet at this point |
| `create_settings()` | When the client needs the settings list, for example before opening the settings page |
| `on_app_event(event)` | `AppEvent.START`, `STOP`, `PAUSE`, `RESUME`: engine start and stop, minimizing and restoring the client. `START` does not mean there is a network or a signed-in account |
| `on_plugin_unload()` | Before unloading: when the plugin is disabled, removed or reloaded |

For background work there is `self.stop_event` (a `threading.Event`, set on unload) and
`self.register_cleanup(fn)` (cleanup functions are called in reverse order). Delayed SDK callbacks are
cancelled automatically on unload.

```python
from client_utils import run_on_queue

def on_plugin_load(self):
    self.job = run_on_queue(self.work, delay=1000)  # delay in milliseconds

def work(self):
    if self.stop_event.is_set():
        return
    ...  # long work on a background thread, without touching Qt widgets
```

## Threads

Hooks and lifecycle callbacks run on the UI thread. While they run, the client interface is frozen.

- Move network, disk and long computations to `run_on_queue`.
- Get back to the UI from a background thread with `run_on_ui_thread` or `extera.ui.run`.
- Do not wait on the UI thread for a background task that itself waits for the UI thread: that is a
  deadlock.
