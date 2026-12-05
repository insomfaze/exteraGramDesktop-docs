---
title: "exteraHook C++"
nav_order: 11
---

# exteraHook C++ — Desktop hook engine, SDK 1.12

exteraHook C++ is our Desktop hook engine, exposed to plugins as `extera.hooks`.
It is a separate Desktop implementation, not the upstream Android exteraHook runtime.
This is a generic interceptor engine. Host contract targets and plugin-defined calls run through it, and
since SDK 1.11 host-declared C++ functions are redirected at machine-code level ("native:*" targets).
It is not Java reflection, DEX execution or discovery of arbitrary C++ functions in the client. Architecture informed by the exteraHook audit;
no LSPlant/ShadowHook/Android runtime code is included in this implementation.

## Targets and ownership

`extera.hooks.targets()` lists TargetInfo(name, origin, repeatable, description).
`target(name)` resolves an available target or raises UnknownTargetError. Native targets are advertised
by the running C++ bridge, not guessed from Java/C++ class names. Core target names cannot be shadowed.

`define(name, original, repeatable=False, description="")` creates a plugin-owned callable target.
Use returned `Target.call(*args)` to enter the engine. Calling the original Python function directly
is not intercepted. Closing/unloading the definition invalidates that target generation; re-registering
the same name cannot redirect an old Target or its hooks. Closing a definition removes all hooks on
that generation, including hooks owned by other plugins. Other plugins may hook a published target.
Call arguments and rollback results must support deepcopy. Native transport additionally requires JSON values.

## Installing hooks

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

Builders accept a Target or its name. Each supports priority(int), error_policy(ISOLATE/PROPAGATE),
before(callback), after(callback), replace(callback), intercept(callback).
Returned HookHandle has target, priority, active, unhook/close/cancel and context-manager support.
Hooks belong to the registering plugin lifecycle. At most 64 hooks per target. Higher priorities enter
first; ties follow registration order. After callbacks unwind in reverse nesting order. A newly added
hook is not inserted into a call already in progress; a removed hook not yet entered is skipped.
Callbacks run in the hook owner's plugin context, and the original in its provider context.

Before receives Call(target, args, account) with a mutable args list; use return_early(value) or
throw_early(exception) to skip the remaining chain. After receives result/throwable; set_result clears
an error, set_throwable replaces the outcome with an error. Replace returns the replacement result.
Native target account is a Desktop slot, plugin-defined calls have account=None unless accessed via
other account-aware APIs; account context is preserved independently.

An interceptor receives Chain:

- proceed() continues with the same argument snapshot.
- proceed(*args), or proceed_with(sequence), continues with changed arguments. Use proceed_with([])
  to explicitly pass zero arguments to a previously nonempty call.
- original()/original(*args)/original_with(sequence) bypass remaining hooks.
- invoke_original(*args) does the same for the current active interceptor; explicit arguments required
  (zero arguments means an empty argument list).
- throw_to_caller(Exception) deliberately propagates an exception through the chain.

A nonrepeatable target allows at most one original invocation per frame, including original bypasses.
`define(..., repeatable=True)` permits repeated proceed/original for a known repeatable callable.
Chain objects expire when the synchronous call returns and reject execution from a different thread.
They cannot be kept for asynchronous continuation. Callbacks/original side effects cannot be rolled back.

## Error behavior

Default ISOLATE: a failed hook before proceed is logged and bypassed with the unmodified argument
snapshot. A failed hook after proceed reuses the saved last result/error; it never automatically
executes the original again. Mutations to rollback argument/result copies are discarded. Original
exceptions are not mistaken for interceptor failures and are not retried. After hooks can recover an
original error with set_result. PROPAGATE lets an interceptor error leave a plugin-defined Target.call.
Only ordinary Exception is isolated, not SystemExit/KeyboardInterrupt. This is trusted in-process Python.

## Native target: messages.prepare_send

The native registry now describes four real entry points. Targets share RunNativeHook and the
production C++ argument/result validators from plugins_hook_contracts.h. Names, metadata and lookup
come from one declarative definition table. No per-plugin C++ case is needed to hook an existing target.
Additional entry points still require host integration; this is not arbitrary compiled-method hooking.

| Target | Input | Output |
| --- | --- | --- |
| messages.prepare_send | Editable text in params; routing read-only | send_outcome |
| ui.compose.actions | Read-only draft-menu context | action_list |
| ui.profile.sections | Read-only profile context | profile_sections |
| ui.menu.actions | Read-only plugin-menu context | action_list |

Native TargetInfo includes signature, result, thread, version and editable_arguments. All four native
targets run synchronously on the UI thread and do not allow repeated original calls. Native interest
publication is updated on install/unhook/unload: if no plugin hooks a target, the host calls its original
directly without entering the additional Python hook-chain dispatcher. No registry mutex is held while
executing the original/provider callbacks. diagnostics() reports target/owner/priority metadata only.

The section below describes the send target specifically.

Actual call path:

`ApiWrap::sendMessage -> Engine::dispatchOnSendMessage -> hook chain -> legacy send hooks -> outcome`

One positional argument: JSON object with text and peer_id (native ID string). Account comes from the
sending session and is available as Call.account/Chain.account and the normal account_scope.
The original executes the existing legacy send-plugin pipeline, not the network send itself.
Result is `{strategy: "continue", text: "..."}` or `{strategy: "cancel"}`.
Before/intercept may change text; routing to a different peer is rejected at the native original boundary.
Cancel skips sending. Native after means after preparation/legacy hooks, not server acknowledgment.
Existing legacy MODIFY_FINAL still ends the legacy loop; outer native interceptors can process its result.

The original token is valid only on the UI thread during this native call and is consumed once.
C++ validates arguments/results, enforces nonrepeatability, and removes the token before leaving.
An invalid result or uncaught Python error cannot cross the void native send boundary: it falls back
to the saved original outcome if called, otherwise runs the original once with initial arguments.
Thus PROPAGATE reaches the native boundary but does not throw a Python exception into C++ or execute
legacy side effects twice. Valid explicit cancel is honored. Text result limit: 32768 UTF-16 units;
original JSON argument payload limit: 1 MiB. This target does not expose media captions or native text tags.

## Not implemented

No arbitrary C++ method lookup in the client (only host-declared native methods), Java reflection/Xposed object compatibility,
constructor hooks, receiver replacement, field/instruction partial hooks, JIT deoptimization or DEX runtime.
hook_utils Java reflection, hook_all_methods and hook_all_constructors remain unavailable. BasePlugin.hook_method
now accepts Desktop Target objects or registered names, with before/after callbacks or Python MethodHook;
Android-style MethodHook subclasses (before_hooked_method/after_hooked_method with MethodHookParam) and
MethodReplacement.replace_hooked_method are accepted since SDK 1.11; Java XC_MethodHook objects and Java filters are not. No ghost mode or deleted-message retention is added.

## Testing

`test_plugin/test_extera_hooks.py` covers priority order, early returns/replacement, isolation,
propagated/deliberate errors, original-error recovery, repeated-original prevention, exact target generations,
recursion, unloading, cross-thread/expired chains, native account context, and an installable demo.

Install `test_plugin/extera_hook_engine_demo.plugin` and open Hook Engine Demo from the main menu:
the pure target should display [DEMO]. To manually test the actual C++ path, close the window and send
`.hookdemo hello` to Saved Messages yourself: native interceptor strips the prefix, calls existing
send plugins, and uppercases the resulting text. No message is sent by loading/opening the demo.
Offline tests use a recording bridge and send no Telegram messages. Actual native delivery remains
pending manual verification. Disabling/unloading the demo removes its hooks/definition automatically.

## UI result contracts (SDK 1.10)

These are the existing **plugin-supplied** menu actions and profile sections; they do not expose all
standard Telegram menu items or arbitrary QWidget internals. The context passed into UI originals is
read-only: changing peer, account, draft, lease or message routing is rejected. Native input/output
serialization limit: 1 MiB. Action labels are strings <=1024 UTF-16 units; callback tokens <=256.
Compose results have at most 64 actions, menu results at most 1000.

Call proceed() to obtain original rows, then rename/reorder/remove them while retaining callback tokens.
The C++ contract rejects forged tokens not present in the original result. Returning an empty list before
proceed is allowed (original/provider conditions are skipped). New actions belong in compose.register or
MenuItemData, not fabricated callback tokens.

Profile results are {view, sections}. The original view identifier is read-only after proceed, preventing
orphaned callback registrations. Preserve it while changing titles/labels/values or removing/reordering
sections. At most 32 sections and 32 rows per section; nonempty callback tokens must come from the same
original view. Early hiding without proceed uses {view:"", sections:[]}. Create new functional sections
through profiles.register. Existing visible profiles may need profiles.refresh() or reopening.

## Paired method adapter

`hooks.hook(target).method(before=..., after=...)` installs a paired hook: its after callback runs even
when its own before returned early. With ISOLATE, a failed before restores its argument snapshot and
continues; a failed after restores the previous result/error without invoking an early-skipped original.
PROPAGATE opts into propagation up to the native boundary. Original errors may be recovered with set_result.

`BasePlugin.hook_method(target_or_name, MethodHook(before=..., after=...), priority=50)` delegates to this
paired hook. Explicit before=/after= keywords are supported as well. `unhook_method(handle)` accepts the
returned Desktop HookHandle. Java filters, class lookup and constructor targets do not become supported.

## Native validator test and UI demo

The standalone C++ test `server/native_test/hook_contracts.cpp` includes the same production contract
header as the client. It checks routing/readonly arguments, schema types, early-empty results, view/token
identity and size limits without launching Telegram. In the published client repo it is tests/native/.

Install `test_plugin/extera_native_hooks_demo.plugin` (requires SDK 1.10), then look for [hooked] in
its main-menu entry, its draft context-menu action and its profile section. The demo opens an inspector
of actual native target contracts and checks the paired method adapter with a pure [DEMO] result.
It sends no message and does not edit drafts. Real UI rendering/click routing needs manual validation.

## Native methods: exteraHook C++ machine-code hooks (SDK 1.11)

C++ functions declared by the host become targets `native:<name>`. A hook installs a real Detours
redirection of the function's machine code; the last unhook removes it. All plugins share one chain
per function, ordered exactly like Android exteraHook (priority descending, then installation order).

```python
import extera
from base_plugin import BasePlugin, MethodHook

class Label(MethodHook):
    def before_hooked_method(self, param):      # Android-style param
        param.args[0] = param.args[0] + " (patched)"
    def after_hooked_method(self, param):
        param.setResult(param.getResult() + "!")

class Demo(BasePlugin):
    def on_plugin_load(self):
        for method in extera.native.methods("*"):   # what the host declared
            print(method.hook_name, method.signature, method.thread)
        self.hook_method(extera.native.find_method("settings.extera_header_version"), Label())
        # equivalent: extera.hooks.hook("native:settings.extera_header_version").before(...)
```

What the engine finds itself vs. what the client developer declares:

- In the client every native method must be **declared in C++** (`plugins/plugins_native_hooks.cpp`,
  `HostTargets::declare`). The compiler checks the real function type and generates the thunk; the developer
  attests that the function runs only on the UI thread. Supported types: see tools/exterahook_cpp/README.md.
- Automatic discovery by name/type from the PDB exists in the engine and is tested in isolation, but is not
  enabled in the client: the Debug client's FASTLINK PDB makes in-process DbgHelp discovery take minutes and
  about a gigabyte. A separate build-time index is required first.

Declared in this build: `settings.extera_header_version` → `Settings::ExteraHeaderVersionText(const QString&)
-> QString`, the version label under "exteraGram Desktop" in Settings > exteraGram.

Semantics that intentionally differ from Android: the native original is single-use per invocation
(`RepeatedOriginalError`, host reuses the first result); exceptions never propagate into C++ (the host uses
the original's result or runs it exactly once); hooks only run on the UI thread (other threads bypass them);
installation is accepted only on the UI thread; a function removed while it executes is detached after it
returns (Qt timer `collect()`). `thisObject` is `None` for free functions.

Validation: `tools/exterahook_cpp` CTest (11 tests). `client_loader_test` runs the demo plugin through the client's own
dynamic CPython loader and thunks with the bundled Python 3.11.9, calling the target from C++ without the GIL.
`sdk_native_test` runs 18 scenarios through
real Detours patches, the same bridge functions as the client and the production SDK with
`BasePlugin._invoke_plugin_load/unload`. The Android mapping with sources is in docs/exterahook-analysis.md.

## Automatic discovery: the symbol index (SDK 1.11)

Functions no one declared are found automatically. After every client link a separate process,
`symbol_indexer`, reads the PDB public symbols and writes `exteraGram.exe.exterahook-index` next to
the EXE: the CodeView build identity plus, for every function whose MSVC decoration the engine
parses, its public name, RVA and decorated name. The client never loads DbgHelp. It reads the file
on first use (0.08 s for 354 666 entries) and refuses it unless the identity equals its own module.

```python
from extera import native, hooks
print(native.index_status())                       # "ok (354666 functions)"
for m in native.methods("Data::Session::pinnedChatsLimit*"):
    print(m.hook_name, m.signature, m.supported, m.reason)
limit = native.find_method("Data::Session::pinnedChatsLimit", "int(const this,gsl::not_null<Data::Forum*>)")
hooks.hook(limit).after(lambda call: call.set_result(call.result * 2))
```

- Names are qualified C++ names; characters outside `[A-Za-z0-9_.:-]` become `_`; overloads get
  `/1`, `/2`... (stable for a given build). `find_method(name, signature)` selects an overload.
- Values: integers, bool, enums, float/double as Python numbers (range-checked); QString/QByteArray
  (by value, `const&`, `&&`) as str/bytes, including results returned through the hidden buffer.
  `const QString&`/`const QByteArray&` results are read as str/bytes (observable, not replaceable).
  `this`, pointers, references and `gsl::not_null<T*>` are object handles (`extera.native.Opaque`,
  typed like `"Data::Session*"`); other classes by value are opaque. Handles cannot be forged or
  reordered and expire with their hook invocation (`Opaque.alive`).
  For member functions the receiver is the first argument (`MethodHookParam.thisObject`).
- Interception uses register-level thunks (`raw_patch.h`): every x64 argument is one 8-byte slot.
  Up to 8 slots including `this` and the hidden result pointer.
- Not installable (listed with a reason): function templates, constructors/destructors/operators,
  variadic functions, results of unknown class type (their return ABI is not in the decoration),
  the host's own engine/bridge/allocator code (`extera::`, `Plugins::`, `std::`, `operator new/delete`,
  Detours), and functions whose code the linker folded with another symbol (`/OPT:ICF`, typical in
  Release: a patch would affect all of them).

### Call contract and thread safety (SDK 1.12)

SDK 1.11 allowed index hooks only in a fixed list of namespaces assumed to run on the UI thread.
SDK 1.12 replaces that guess with a checked contract:

- Installation and removal are written while every other thread of the process is suspended, and
  only if none of them executes the bytes being rewritten, the trampoline being freed or the entry
  of the thunk being retired; otherwise the attempt is refused (`PatchBusyError`) and retried. Before
  suspending, the engine takes the allocator locks (process heap, and the debug CRT heap lock in
  Debug), so no suspended thread can own a lock the commit needs.
- Hooks run only for calls made on the UI thread that installed them (thread `"ui-calls"` in the
  method rows). The same function called on another thread goes straight to the original; each
  patch counts intercepted and passed-through calls.
- Reentrant calls (a hook calling its own function) reach the original.
- `thread_safety_test` checks this with four threads calling the target continuously while the UI
  thread installs and removes the patch 100 times (131 million concurrent calls, no wrong result),
  a thread parked at the target entry (refused), the allocator locks and the suspension itself.

### Type registry: fields, upcasts and members (SDK 1.12)

The symbol indexer also writes the layout of every class the indexed functions use (receivers,
classes behind pointers/references/smart pointers, their bases and embedded members), read from the
PDB type records after the build: size, non-virtual bases with offsets, and data members with their
offset and kind. It is a `#types` section at the end of the same index file, so it ships and
updates with the index (identity-checked like the functions).

```python
def show(call):
    user = call.args[0]                       # <native UserData*>
    print(user["firstName"], user["id"])      # fields, including inherited ones (PeerData)
    print(user.call("name"))                  # member found in the class or a base class
    peer = user.cast("PeerData")              # explicit upcast (downcasts are refused)
    print([f["name"] for f in user.fields()])
    print(native.layout("UserData")["bases"]) # [["PeerData", 0]]
```

- Reads: numbers, bool, enums (`b1`, `i<n>`, `u<n>`, `f4/f8`, `e<n>`), QString/QByteArray as
  str/bytes, pointers to classes and `gsl::not_null<T*>`, `std::unique_ptr<T>` (default deleter),
  `std::shared_ptr<T>` as handles (`None` for null), embedded objects as handles of their address.
  Field handles live exactly as long as the handle they were read from.
- Writes: numbers, bool and enums (range-checked) and QString/QByteArray; anything else is refused.
- Upcasts: wherever a base class is expected (`call` arguments, receivers), a handle of a derived
  class is accepted and its address adjusted by the base offset, including multiple inheritance.
  Virtual bases, bit-fields, statics and arrays are left out of the layouts.
- Cost: Release index 105 719 functions + 50 384 class layouts in about 5 minutes (the DbgHelp type
  enumeration takes ~200 s). `/DEBUG:FASTLINK` PDBs cannot enumerate types; the indexer then looks
  every class up by name. Tested in `index_test` (TypeScenarios: layouts, inherited fields, writes,
  upcasts with a non-zero base offset, smart pointers, embedded objects, expiry).

### Calling native methods (SDK 1.12)

```python
def observe(call):
    session, folder = call.args                     # handles, valid during this hook
    print(native.call("Data::Session::title", session, "P", 3))
```

`extera.native.call(name, *args)` calls a function from the symbol index on the UI thread through
compiled slot-typed signatures (`invoke.h`, the counterpart of the interception thunks): integer
slots, the first four floating slots in XMM registers, `this` first, the hidden result pointer after
`this` for members (first for free functions). Checked like hook values: exact integer ranges, str/
bytes for QString/QByteArray (by-value copies are destroyed by the callee, as MSVC requires),
object handles of the exact type for pointers/references/`gsl::not_null`. Classes by value other
than QString/QByteArray are refused. Object results become handles of the current hook invocation,
or, outside a hook, of the current event-loop turn. Tested in `index_test` (call scenarios).

Release notes: Release links without LTO (required by the build rules), so a function can only be
inlined into callers in its own `.cpp`; calls from other translation units always reach the patched
body. A function fully inlined everywhere disappears from the publics and from the index. Host-declared
targets must be `__declspec(noinline)` when they have callers in their own translation unit.
Identical-code folding also applies to declared targets: the client refuses to install a declared
function whose body the index marks as folded. The demo target reads a private marker so that its
body (a plain QString copy) stays unique; before that fix it was folded in Release.
Measured on the Release client of 2026-11-30: 103 856 functions, 30 227 folded and refused, 31.6 s.

`index_query <exe> <pattern>` (tools/exterahook_cpp) browses an index offline.
