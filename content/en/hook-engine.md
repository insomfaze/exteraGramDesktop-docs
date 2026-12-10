# exteraHook C++: intercepting client functions

exteraHook C++ is our hook engine for Desktop; in plugins it is available as `extera.hooks`. It is a
separate Windows implementation, not the Android exteraHook runtime. The same engine handles:

- targets declared by the client (sending a message, menus, profile sections);
- targets declared by the plugin itself;
- client functions at the machine code level: declared in C++ (`native:*`) and found automatically
  through the symbol index.

There is no Java reflection, DEX or Android View here. No LSPlant, ShadowHook or Android runtime code is
included in the client.

## Quick example

```python
import extera

target = extera.hooks.define("my_plugin.format", lambda text: text.strip())

before = extera.hooks.hook(target).priority(100).before(
    lambda call: call.args.__setitem__(0, call.args[0].upper()))
after = extera.hooks.hook(target).after(
    lambda call: call.set_result("[" + call.result + "]"))

assert target.call(" hello ") == "[HELLO]"

before.unhook()
after.close()
```

## Targets and ownership

- `extera.hooks.targets()` returns a list of `TargetInfo(name, origin, repeatable, description)`.
- `extera.hooks.target(name)` finds an available target or raises `UnknownTargetError`. Native targets are
  declared by the running C++ bridge; names are not guessed from classes. Built-in target names cannot be
  overridden.
- `define(name, original, repeatable=False, description="")` creates a target owned by the plugin. For a
  call to go through the hooks, call `Target.call(*args)`: calling the original Python function directly is
  not intercepted.

When a definition is closed or the plugin is unloaded, that generation of the target becomes invalid.
Registering the same name again does not redirect the old `Target` and its hooks. Closing a definition
removes all hooks of that generation, including hooks of other plugins: other plugins can hook a published
target. Call arguments and rollback results must support `deepcopy`, and for native targets also JSON.

## Installing hooks

The builder takes a `Target` or its name. Methods: `priority(int)`, `error_policy(ISOLATE | PROPAGATE)`,
`before(callback)`, `after(callback)`, `replace(callback)`, `intercept(callback)`.

The returned `HookHandle` has `target`, `priority`, `active`, `unhook`, `close`, `cancel` and works as a
context manager. A hook is owned by the lifecycle of the plugin that installed it.

- Up to 64 hooks per target.
- Hooks with a higher priority enter first; equal priorities go in installation order. `after` hooks
  unwind in reverse order.
- A new hook does not join a call already in progress. A removed hook that the call has not reached yet is
  skipped.
- Callbacks run in the context of the plugin that owns the hook; the original runs in the context of the
  target provider.

`before` receives `Call(target, args, account)` with a mutable `args` list. `return_early(value)` or
`throw_early(exception)` skip the rest of the chain. `after` receives `result` or `throwable`:
`set_result` clears the error, `set_throwable` replaces the result with an error. `replace` returns a
result instead of the original. For native targets `account` is the Desktop account slot; for plugin
targets `account=None`.

### Interceptor

`intercept` receives a `Chain`:

- `proceed()` continues the chain with the same argument snapshot;
- `proceed(*args)` or `proceed_with(sequence)` continues with new arguments. `proceed_with([])` explicitly
  passes an empty argument list;
- `original()`, `original(*args)`, `original_with(sequence)` call the original, bypassing the remaining
  hooks;
- `invoke_original(*args)` does the same for the current interceptor; arguments must be passed explicitly;
- `throw_to_caller(Exception)` deliberately propagates an exception through the chain.

```python
def cache(chain):
    key = chain.args[0]
    if key in saved:
        return saved[key]
    saved[key] = chain.proceed()
    return saved[key]

extera.hooks.hook("my_plugin.lookup").intercept(cache)
```

A non-repeatable target allows at most one call of the original per frame, including bypass calls.
`define(..., repeatable=True)` allows repeated `proceed` and `original`. A `Chain` object expires when the
synchronous call is over and rejects calls from another thread: it cannot be saved for later. Side effects
of callbacks and of the original are not rolled back.

## Errors

The default policy is `ISOLATE`:

- a hook that fails before `proceed` is logged and bypassed with the original argument snapshot;
- a hook that fails after `proceed` gets the saved last result or error; the original is not called again;
- changes to copies of arguments and the result are discarded;
- an exception of the original itself is not confused with a hook error and is not repeated. `after` can
  recover from it with `set_result`.

`PROPAGATE` lets an interceptor error leave `Target.call` of a plugin target. Only regular `Exception`s are
isolated, not `SystemExit` and `KeyboardInterrupt`.

## Client targets

All four targets are called synchronously on the UI thread and do not allow calling the original again.
If nobody hooks a target, the client calls the original directly without entering Python.

| Target | Input | Result |
| --- | --- | --- |
| `messages.prepare_send` | The text can be changed, the recipient is read-only | `send_outcome` |
| `ui.compose.actions` | Draft menu context, read-only | `action_list` |
| `ui.profile.sections` | Profile context, read-only | `profile_sections` |
| `ui.menu.actions` | Plugin menu context, read-only | `action_list` |

`TargetInfo` of native targets also contains signature, result, thread, version and editable_arguments.
`extera.hooks.diagnostics()` shows only targets, owners and priorities.

### messages.prepare_send

Call path: `ApiWrap::sendMessage → Engine::dispatchOnSendMessage → hook chain → legacy send hooks →
result`.

The only argument is a JSON object with `text` and `peer_id` (the native ID as a string). The account is
taken from the sending session. The original runs the legacy send hooks, not the network sending itself.
Result: `{"strategy": "continue", "text": "..."}` or `{"strategy": "cancel"}`.

```python
import extera

def strip_prefix(chain):
    params = dict(chain.args[0])
    if params["text"].startswith(".up "):
        params["text"] = params["text"][4:]
        outcome = chain.proceed(params)
        if outcome.get("strategy") == "continue":
            outcome = {**outcome, "text": outcome["text"].upper()}
        return outcome
    return chain.proceed()

extera.hooks.hook("messages.prepare_send").intercept(strip_prefix)
```

- `before` and `intercept` can change the text; changing the recipient is rejected at the original's
  boundary.
- `cancel` cancels sending. "After" here means after preparation, not after the server confirms.
- An invalid result or an uncaught Python error never reaches C++: the client uses the saved result of the
  original, and if the original was not called, runs it once with the original arguments.
- The text limit is 32768 UTF-16 units, the JSON argument limit is 1 MiB. Media captions and formatting
  tags are not passed through this target.

### Menus and profile sections

These are menu items and profile sections added by plugins, not all standard Telegram items. The context
is read-only: changing the peer, account, draft or route is rejected.

Call `proceed()` to get the original rows, then rename, reorder or remove them while keeping the callback
tokens. The client rejects fake tokens that were not in the original result. An empty list before
`proceed` is allowed. Add new actions with `compose.register` or `MenuItemData`.

```python
def rename(call):
    for row in call.result:
        if row["text"] == "My item":
            row["text"] += " [hooked]"

extera.hooks.hook("ui.menu.actions").after(rename)
```

A profile result is `{view, sections}`. The `view` identifier cannot be changed after `proceed`. Up to
32 sections and 32 rows per section. To hide everything without `proceed`, return
`{"view": "", "sections": []}`. Open profiles may need `profiles.refresh()` or reopening.

Limits: 1 MiB serialized, action captions up to 1024 UTF-16 units, up to 256 tokens. Up to 64 actions in
the input field menu, up to 1000 in other menus.

## Paired hooks and MethodHook

`hooks.hook(target).method(before=..., after=...)` installs a paired hook: its `after` runs even if its own
`before` returned early. With `ISOLATE` a failed `before` restores the argument snapshot, a failed `after`
restores the previous result or error.

`BasePlugin.hook_method` takes a Desktop target or its name and a `MethodHook`, or explicit `before=` and
`after=`. Android-style `MethodHook` subclasses (`before_hooked_method`, `after_hooked_method` with
`MethodHookParam`) and `MethodReplacement.replace_hooked_method` are supported.
`unhook_method(handle)` removes the hook.

## Client functions in machine code

C++ functions declared by the client become `native:<name>` targets. A hook installs a real machine code
redirect of the function through Detours; removing the last hook removes it. All plugins share one chain
per function, in the same order as Android exteraHook: by descending priority, then by installation order.

```python
import extera
from base_plugin import BasePlugin, MethodHook

class Label(MethodHook):
    def before_hooked_method(self, param):
        param.args[0] = param.args[0] + " (patched)"

    def after_hooked_method(self, param):
        param.setResult(param.getResult() + "!")

class Demo(BasePlugin):
    def on_plugin_load(self):
        for method in extera.native.methods("*"):
            print(method.hook_name, method.signature, method.thread)
        self.hook_method(extera.native.find_method("settings.extera_header_version"), Label())
```

Declared in this build: `settings.extera_header_version` → `Settings::ExteraHeaderVersionText(const
QString&) -> QString`, the version line under "exteraGram Desktop" in Settings → exteraGram.

Deliberate differences from Android:

- the native original is called at most once per call (`RepeatedOriginalError`, the client takes the first
  result);
- exceptions never reach C++: the client uses the original's result or runs it exactly once;
- hooks fire only on the UI thread; calls from other threads go straight to the original;
- a function unhooked while running is detached after it returns;
- `thisObject` of free functions is `None`.

## Automatic discovery: the symbol index

Functions nobody declared are found automatically. The client ships with the index file
`exteraGram.exe.exterahook-index`: if it is not next to the EXE, it is downloaded on first use. The index
contains the build identifier and, for each supported function, its name, address and decorated name. The
client reads the file on first access (about 0.1 s) and refuses it if the build identifier does not match.

```python
from extera import native, hooks

print(native.index_status())                       # "ok (105719 functions)"
for m in native.methods("Data::Session::pinnedChatsLimit*"):
    print(m.hook_name, m.signature, m.supported, m.reason)

limit = native.find_method("Data::Session::pinnedChatsLimit",
                           "int(const this,gsl::not_null<Data::Forum*>)")
hooks.hook(limit).after(lambda call: call.set_result(call.result * 2))
```

```python
from extera import hooks, native

online = native.find_method("Data::OnlineText")      # "online" / "last seen recently" under the name
hooks.hook(online).after(lambda call: call.set_result(call.result + " · exteraHook"))
```

- Names are full C++ names; characters outside `[A-Za-z0-9_.:-]` are replaced with `_`, overloads get
  `/1`, `/2` and so on (stable within a build). `find_method(name, signature)` picks an overload.
- Values: integers, bool, enums, float and double as Python numbers (range-checked); QString and
  QByteArray (by value, `const&`, `&&`) as str and bytes. Results of type `const QString&` and
  `const QByteArray&` can be read but not replaced.
- Value classes (by value, `const&`, `&&` and as results) become plain Python values, see the table below.
  They can be read, changed in a hook and passed to `native.call()`.
- `this`, pointers, references and `gsl::not_null<T*>` arrive as `extera.native.Opaque` objects with a
  type like `"Data::Session*"`. They cannot be forged or swapped, and they expire with the hook call
  (`Opaque.alive`). For class methods the receiver is the first argument (`MethodHookParam.thisObject`).
- Up to 8 argument slots including `this` and the hidden result pointer.
- Not hookable (such functions are listed with a reason): templates, constructors, destructors,
  operators, variadic functions, free functions returning an unknown class by value, code of the engine and
  the bridge itself (`extera::`, `Plugins::`, `std::`, `operator new/delete`, Detours) and functions whose
  code the linker merged with another function (in Release such a patch would hit all of them).

### Value classes

| C++ | Python |
|-----|--------|
| `QSize`, `QPoint` | `(width, height)`, `(x, y)`, integers |
| `QSizeF`, `QPointF` | the same, floating point |
| `QRect`, `QRectF` | `(x, y, width, height)` |
| `QMargins` | `(left, top, right, bottom)` |
| `QColor` | `(r, g, b, a)`; `a` is optional |
| `std::string` | `str` (UTF-8) |
| `QList<QString>` | list of `str` |
| `std::optional<int>` | `int` or `None` |
| `TextWithEntities` | `{"text": str, "entities": [(type, offset, length, data), ...]}`; a plain `str` is accepted too |
| `PeerId`, `MsgId` | `int` (the client's internal value: `PeerId` keeps its type in the high bits) |
| `FullMsgId` | `(peer, msg)` |

An entity `type` is the client's `EntityType` number (`Bold` = 15, `Italic` = 17, `Code` = 20 and so on).
Offsets are in UTF-16, as in the client. Lists and tuples are accepted alike.

```python
text = native.call("HistoryItem::originalText", item)   # {"text": "...", "entities": [...]}
```

Methods returning a class without such a codec (for example `rpl::producer<...>`) can be hooked too: the
result arrives as an `Opaque` object and can only be the original's result. Such a method cannot be called
through `native.call()`, except for `gsl::not_null<T*>` results: they arrive as a `T*` object.

### Collections

Collections of any supported element type become plain Python values, in both directions:

| C++ | Python |
|-----|--------|
| `std::vector<T>`, `QList<T>` (`QVector<T>`) | list |
| `base::flat_set<T>` | list (sorted) |
| `base::flat_map<K, V>` | `dict`; a list of pairs `[(k, v), ...]` is accepted too |
| `std::optional<T>` | value or `None` |
| `std::pair<A, B>` | `(a, b)` |

An element can be a number, `bool`, enum, `QString`, `QByteArray`, value class, another collection
(`std::vector<std::vector<int>>`), an object pointer or `gsl::not_null` (`Opaque` objects, `None` for a
null pointer) and `std::function`.

```python
order = native.call("Data::Session::pinnedChatsOrder", session, 0)   # list of objects
native.call("Some::setIds", [1, 2, 3])                               # list -> std::vector<int>
```

- If the element is a class without a codec (for example `std::vector<Dialogs::Key>`), the collection is
  read-only: elements arrive as `Opaque` objects pointing into the collection. The result of
  `native.call()` lives as long as these objects. Such elements need the type registry (Release).
- `flat_map` and `flat_set` from Python are sorted like `std::less` in C++: numbers, pointers, `QString`
  (by UTF-16 units) and `QByteArray`. A duplicate key raises `TypeError`. Collections with keys of other
  types are read-only.
- `std::map`, `std::set`, `QHash`, `QMap`, `std::deque` and `std::array` are not supported yet: such
  parameters stay `Opaque` objects.

### References and out parameters

`T&` and `T*` parameters where `T` is a number, `QString`, `QByteArray`, a value class or a collection are
represented by a `native.Ref` object.

- **In a hook** `call.args[i]` is a `Ref` bound to the caller's variable. `ref.value` reads it,
  `ref.value = x` writes it immediately. The reference is valid while the hook call runs; after that
  `ref.value` raises `TypeError`.
- **In `native.call()`** pass `native.Ref(initial_value)`: after the call `ref.value` holds what the
  function wrote. A plain value is accepted too: the function gets a temporary copy and its changes are
  lost. `None` passes a null pointer for `T*` (an error for `T&`).

```python
out = native.Ref()
ok = native.call("Some::parse", "42", out)        # bool parse(const QString&, int *out)
print(ok, out.value)                              # True 42

def before(call):
    call.args[0].value = "replaced"                # void append(QString &text, ...)
```

`const T&` to a number, enum or pointer is a plain value, as when passed by value.

### Creating client objects

`native.new(cls, *args)` allocates memory for a client class (the size comes from the type registry, which
needs a Release build), calls its constructor and returns an `Opaque` object owned by the plugin.

```python
widget = native.new("Data::Widget", 7, "name")             # the constructor is picked by argument count
widget = native.new("Data::Widget", 7, signature="void(this,int)")
native.constructors("Data::Widget")                         # all constructors found
native.delete(widget)                                       # destructor and freeing memory
```

- Such an object does not expire with the hook or the event loop iteration. It is deleted when Python has no
  references to it left, at the end of a `with native.new(...) as obj:` block or by `delete`. With
  `auto_delete=False` it lives until `delete` or until the plugin unloads. Details:
  [Memory ownership](./memory-ownership.md).
- `native.delete(obj)` calls the destructor if it is in the index (a trivial or inlined destructor is not
  called) and frees the memory.
- `native.release(obj)` hands the object over to the client, for example a widget that already has a
  parent. The object stays accessible until the next event loop iteration.
- Passing an object to a `std::unique_ptr<T>` parameter makes the client take it over, as after `release`.
- Objects the plugin still owns are deleted when it unloads.

Constructors and destructors can be hooked like regular methods: `"Cls::Cls"` (overloads `/1`, `/2`) and
`"Cls::_Cls"` for the destructor. The first argument is the object being created.

### Callbacks: std::function and Fn

A `std::function<R(Args...)>` parameter (`Fn<...>` in the client) accepts any Python function, by value,
`const&` and `&&`. `None` passes an empty function.

```python
native.call("Data::Store", lambda x: x + 1)          # the client can store it and call it later
```

- The client can store such a function, copy it and call it later, including from another thread: the GIL
  is taken before the call.
- Arguments and the result are converted by the same rules as in hooks: numbers, strings, value classes,
  `Opaque` objects. Argument objects live until the callback returns.
- If the callback raises or returns a value of the wrong type, the error goes to the log and the client
  gets a default value: `0`, an empty string, `T()` for value classes.
- After the plugin unloads, its callbacks no longer call plugin code and also return the default value.
  When the client closes, all references to Python functions are released before Python stops.
- Callbacks returning a reference or `gsl::not_null` are not supported: there is no safe default value
  for them.

A `std::function` that the client passes into a hook or returns from a function arrives as
`extera.native.NativeFunction`. It is a copy of the client's function: it can be called from the UI thread,
kept as long as needed or passed back to the client. The signature is in `.signature`.

```python
adder = native.call("Some::makeCallback", 40)    # <native std::function<int(int)>>
adder(2)

run = native.find_method("Some::run", "int(std::function<int(int)>,int)")

def wrap(chain):
    callback, value = chain.args                  # the client's NativeFunction
    return chain.original(lambda v: callback(v) * 100, value)

hooks.hook(run).intercept(wrap)
```

### Threads and safety

- A hook is installed and removed while all other threads of the process are suspended, and only if none
  of them is executing the bytes being rewritten. Otherwise the attempt is rejected (`PatchBusyError`) and
  retried. Before suspending, the engine takes the allocator locks so that a suspended thread does not hold
  a lock it needs.
- Hooks fire only for calls on the UI thread (thread `"ui-calls"` in the method list). The same function
  called on another thread goes straight to the original.
- A recursive call (a hook calling its own function) goes to the original.
- Native calls of a plugin are protected: a hardware fault (memory access violation and so on) becomes a
  `native.NativeFault`, the client keeps running, and the plugin is stopped.
  [Faults and compatibility](./native-safety.md#fault-isolation).
- Objects from hooks can be kept longer than the hook with `obj.keep()`.
  [Memory ownership](./memory-ownership.md).

### Fields, casts and methods

The index also contains the layout of classes used by indexed functions: size, base classes with offsets,
and fields with their offsets and types.

```python
def show(call):
    user = call.args[0]                       # <native UserData*>
    print(user["firstName"], user["id"])      # fields, including those inherited from PeerData
    print(user.call("name"))                  # a method of the class or a base class
    peer = user.cast("PeerData")              # explicit cast to a base (not to a derived class)
    print([f["name"] for f in user.fields()])
    print(native.layout("UserData")["bases"]) # [["PeerData", 0]]
```

- Reading: numbers, bool, enums, QString and QByteArray, class pointers, `gsl::not_null<T*>`,
  `std::unique_ptr<T>` and `std::shared_ptr<T>` as objects (`None` when empty), nested objects as objects
  at their address. A field object lives as long as the object it was read from.
- Fields of value classes (`item["_text"]` of `HistoryItem`) are read and written as values from the
  table above.
- Writing: numbers, bool, enums (range-checked), QString, QByteArray and value classes.
- Where a base class is expected, an object of a derived class is accepted; the address is shifted by the
  base offset, including multiple inheritance. Virtual bases, bit fields, static fields and arrays are not
  part of the layout.
- Class layouts are in the index of the Release build. The Debug build index contains functions only.

### Calling client functions

```python
def observe(call):
    session, folder = call.args                     # objects valid during the hook
    print(native.call("Data::Session::title", session, "P", 3))
```

`extera.native.call(name, *args)` calls an indexed function on the UI thread. Arguments are checked the same
way as in hooks: exact integer ranges, str and bytes for QString and QByteArray, values from the table above
for value classes, objects of exactly the right type for pointers and references. `None` passes a null
pointer (`T*`) or an empty `std::unique_ptr<T>`. References and `gsl::not_null` cannot be null. Other
classes are not accepted by value. Objects in the result are valid until the end of the current hook call,
and outside a hook until the next event loop pass.

A message menu item fully in Python:

```python
from extera import hooks, native

fill = native.find_method("HistoryView::FillContextMenuItems",
    "void(gsl::not_null<Ui::PopupMenu*>,gsl::not_null<HistoryView::ListWidget*>,"
    "const HistoryView::ContextMenuRequest&,bool)")

def add_item(call):
    menu, _list, request, _ = call.args
    item = request["item"]                    # HistoryItem* or None
    if item is None:
        return
    text = native.call("HistoryItem::originalText", item)["text"]
    # addAction(text, Fn<void()> callback, icon, iconOver): the Python function becomes the callback.
    native.call("Ui::PopupMenu::addAction", menu, "History", lambda: print(text), None, None)

hooks.hook(fill).after(add_item)
```

Do not pass `None` to a `std::function` parameter that the client calls without checking (for example a
menu item callback): calling an empty `std::function` crashes the client. If a method has several
overloads, pick one by name (`"Cls::method/1"`) or with `native.find_method(name, signature)`, not by its
position in `native.methods()`.

For menu items there is a simpler API: [extera.menus](./menus.md).

## Not available

Callbacks through function pointers (`void (*)(int)`) and member function pointers are not supported, only
`std::function`. References inside a callback signature (`std::function<void(int&)>`) arrive as `Opaque`
objects, not `Ref`.

There is no Java reflection or compatibility with Xposed objects, no receiver replacement, no hooks on
fields or individual instructions, no JIT deoptimization and no DEX runtime. `hook_utils` with Java
reflection, `hook_all_methods` and `hook_all_constructors` are not available (constructors are intercepted
one by one, through the index); Java `XC_MethodHook` and Java filters are not supported.
