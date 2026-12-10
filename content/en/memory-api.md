# Trusted memory access (extera.memory)

A plugin can read and write the client's memory directly: search for byte patterns, read fields and strings
by address, get function addresses from the symbol index and convert addresses to `extera.native` handles
and back.

```python
from extera import memory

client = memory.main_module()                    # Module(name, path, base, size, main)
hits = memory.find("48 8B 05 ?? ?? ?? ??")        # a pattern in the client image
value = memory.read_u32(address)
memory.write_u32(address, value + 1)             # writable non-executable pages only
fn = memory.symbol("Data::OnlineText")           # a client function address from the symbol index
raw = memory.address_of(opaque)                  # the object address behind an extera.native handle
obj = memory.object(raw, "Data::Session*")       # and back: a handle for extera.native.call
```

## User consent

Only plugins the user allowed **native access** have this access. It is the same consent as for
[native extensions](./native-extensions.md), stored in `<plugins>/native_trusted.json`.
Plugins from the [catalog](./publishing.md#trusted-source) get it without the window.

- The first call raises `PermissionError`, and the client shows the window "*Plugin* wants to access the
  app's memory directly". After "Allow native access" the plugin restarts.
- The consent is forgotten when the plugin is removed.
- A call outside the plugin's active lifecycle raises `RuntimeError`.

**This is not a sandbox.** The checks protect the client from *crashing* on a bad address, but not from
logically wrong data: writing garbage into a live object can break the client.

## Guarantees

| Operation | Check |
|---|---|
| Read | All bytes of the range are in committed readable pages, without `PAGE_GUARD`/`PAGE_NOACCESS`. Otherwise `ValueError` with the address and page state. Up to 64 MiB |
| Write | Only `PAGE_READWRITE`/`PAGE_WRITECOPY`, **never executable code** (functions are changed through `extera.hooks`, which suspends other threads). Up to 16 MiB |
| Atomicity | An aligned 1/2/4/8-byte write is a single atomic instruction (`write_u64` and so on); a reader on another thread never sees half a value |
| Races | If a page disappears or changes protection between the check and the access, the fault is caught and becomes an `OSError`, not a client crash |
| Strings | `read_cstring`/`read_utf16` stop at the terminator, the limit or the first unreadable page |
| Search | `find` walks only readable pages of the range (the client image by default), accepts `?`/`??`, up to 4096 matches |
| Guard pages | Not touched: checks go through `VirtualQuery`, thread stacks are not "triggered" |

## API

- `read(address, size) -> bytes`, `write(address, data)`
- `read_value(address, kind)` / `write_value(address, kind, value)`, where `kind` is one of
  `u8 i8 u16 i16 u32 i32 u64 i64 f32 f64 ptr bool`. Each has shortcuts: `read_u32`, `write_f64`,
  `read_ptr` and so on.
- `read_cstring(address, limit=4096, encoding="utf-8")`, `read_utf16(address, limit=4096)`
- `query(address) -> Region(base, size, allocation_base, state, protect, type, readable, writable)` or
  `None`. `protect` is a short name (`r`, `rw`, `rx`, `rwx`, `+guard`).
- `modules()`, `main_module()`, `module(name)`
- `find(pattern, *, module=None, base=None, size=None, limit=64)`
- `symbol(name)`: the address of any function from this build's symbol index, or `None`. Functions whose
  body the linker merged with another (ICF) are rejected.
- `address_of(handle)`: the address behind an `extera.native` handle (`None` if the handle expired).
- `object(address, "Class*")`: a handle until the next event loop pass. The address is checked for
  readability using the class size from the type registry, but **the type at the address is not checked**.

## Example

Read-only: the client module, the PE header, the protection of the code page, a pattern search and a
function from the symbol index.

```python
from extera import memory

client = memory.main_module()
pe = memory.read_u32(client.base + 0x3C)
print(client.name, hex(client.base), memory.read(client.base + pe, 4))   # b"PE\x00\x00"
print(memory.query(client.base + 0x1000).protect)                       # protection of the first code page
print(len(memory.find("4D 5A 90 00", limit=4)))                          # pattern search

online = memory.symbol("Data::OnlineText")
if online is not None:
    print(memory.read(online, 8).hex(" "))
```

The first access raises `PermissionError` until the user allows access. After consent the client restarts
the plugin.
