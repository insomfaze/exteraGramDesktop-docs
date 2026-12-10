# MTProto

The `tl` module contains the whole Telegram API schema of this client: 2634 constructors and methods.
With `send_request` a plugin can call any API method on behalf of an account.

## Request

```python
import tl
from client_utils import send_request

request = tl.object("users.getUsers", id=[tl.object("inputUserSelf")])

def received(users, error):
    if error:
        self.log(f"{error.code} {error.text}")
    else:
        self.log(users[0].first_name)

token = send_request(request, received, account=0)
```

- `tl.object(name, **fields)` and a dict `{"_": name, ...}` are interchangeable. The namespace is
  written with a dot: `messages.getHistory`. If a field is called `name`, pass it like this:
  `tl.object("inputFile", name=...)`.
- The response is a `TLObject`: a dict with attribute access (`users[0].first_name`).
- The request goes through the client's own connection; no separate session is created. Account
  permissions, Telegram limits, `access_hash` and `file_reference` apply as usual.

## Types

| TL type | In Python |
|---|---|
| `int`, `long` | `int` (`long` is signed 64-bit) |
| `bytes`, `int128`, `int256` | `bytes` |
| `Bool` | `bool` |
| `Vector<T>` | `list` or `tuple` |
| objects | `TLObject` or a `dict` with a `_` key |

- `flags` and `flags2` are computed automatically from the filled optional fields. A missing field is not
  the same as `False`, `0` or `""`.
- Unknown fields and types, wrong flags and out-of-range values raise an error.
- `tl.dumps(obj)` and `tl.loads(data)` serialize objects without sending them.
- SDK limits: nesting up to 128, response up to 16 MiB, vector up to 1,000,000 elements.

## Response and errors

The `(response, error)` callback runs on the UI thread. Move long work from it to a queue.

`error` is an `RPCError` with `code`, `text` and `description`. Besides Telegram errors there are:

| `text` | Reason |
|---|---|
| `RESPONSE_PARSE_FAILED` | The response did not match the schema |
| `ACCOUNT_UNAVAILABLE` | The account does not exist or has signed out |
| `PLUGIN_CANCELLED` | A plugin hook cancelled the request |

`request_utils.cancel_request(token)` cancels a request that has not completed yet. A plugin's requests
are cancelled automatically when it is unloaded. Cancelling does not undo what the server has already
done. The SDK does not retry.

Responses to raw requests do not go into the client's data: the interface will not update. For regular
sending and editing of messages use the functions from [Accounts and messages](./client.md).

## Request hooks

A plugin can see and change requests of the client and other plugins before they are sent, and responses
before they are handled.

```python
from base_plugin import HookResult, HookStrategy

def on_plugin_load(self):
    self.add_hook("messages.getHistory", priority=10)

def pre_request_hook(self, name, account, request):
    request.limit = min(request.limit, 50)
    return HookResult(HookStrategy.MODIFY, request=request)

def post_request_hook(self, name, account, response, error):
    return HookResult()
```

- `add_hook(name, match_substring=False, priority=0)` subscribes to a method. An Android-style name
  (`TL_messages_getHistory`) is accepted too. A higher `priority` is called earlier.
  `remove_hook(name)` unsubscribes; unloading removes all.
- `pre_request_hook` runs before sending: `MODIFY` with `request=...` replaces the request, `CANCEL`
  cancels it with the `PLUGIN_CANCELLED` error.
- `post_request_hook` runs before the sender gets the response: `HookResult(..., response=...)` or
  `HookResult(..., error=...)` replace the result.
- `MODIFY_FINAL` applies the change and stops the chain. Changes without `MODIFY` are not applied.
- The request type and the response type cannot be changed. An error or invalid result of one hook goes
  to the log, and the previous value is kept.
- Requests from the UI thread are intercepted, including the client's own. Protocol service messages and
  requests from other threads are not. A request sent from a hook goes through the hooks again: make sure
  this does not become an endless chain.
