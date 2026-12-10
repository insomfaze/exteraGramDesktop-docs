# IDE autocompletion: stubs for the SDK and client classes

The SDK is written in Python, but most of the API comes from the client at run time, and client objects are
`Opaque` handles without static types. For an IDE (VS Code, PyCharm) to suggest names, signatures and
documentation, there are two sets of `.pyi` stubs.

## SDK stubs

`tools/generate_sdk_stubs.py` creates stubs for all SDK modules: classes, functions, signatures, constants
and docstrings.

```
python tools/generate_sdk_stubs.py --out sdk-stubs
```

- Sources are read statically through `ast`: nothing is imported or executed, the client is not needed.
- Private names (starting with `_`) are not included, except special methods of classes.
- Each stub is checked for valid syntax.

Ready stubs of the current version are in the `sdk-stubs/` folder. Add the folder to your IDE:

- **VS Code / Pylance**: `settings.json` → `"python.analysis.extraPaths": ["path/to/sdk-stubs"]`.
- **PyCharm**: right-click the folder → *Mark Directory as* → *Sources Root* (or add it to the interpreter
  paths).

After that, completion works for `from extera import native, hooks, pages`, `base_plugin.BasePlugin`,
`client_utils` and the other modules.

## Client class stubs

Only the client itself knows its classes and methods: they come from the symbol index and type registry of
its build. `extera.stubs` creates stubs for them right in the running client:

```python
from extera import stubs

path = stubs.write(["Main::Session", "Data::Session", "PeerData", "UserData", "HistoryItem"])
# <plugins folder>/.stubs/extera_native_types.pyi
```

The file describes each class as a subclass of `extera.native.Opaque`:

```python
class Data_Session(Opaque):
    """Data::Session (5288 bytes)"""
    def chat(self, arg0: int) -> Optional[Opaque]:
        """ChatData*(this,int)  (Data::Session::chat)"""
        ...
    @overload
    def __getitem__(self, field: Literal['_cache']) -> Opaque: ...
```

- Class names are Python identifiers: `Data::Session` → `Data_Session`.
- Methods are member functions of the class itself from the symbol index, with argument and result types as
  the engine converts them: numbers, `str` for `QString`, lists for `std::vector`, `Callable` for
  `std::function`, `Optional[...]` for pointers. Classes from the same file are referenced by name, others
  are `Opaque`. Unclear types are `Any`, and the original C++ signature stays in the docstring.
- Fields are `__getitem__` overloads with `Literal`: the IDE suggests field names and their types.
- Base classes from the same list become bases in the stub, so base methods are suggested too.
- Fields and bases come from the type registry, which is in the Release build index. In a Debug build the
  stubs have methods only.

Add `<plugins folder>/.stubs` to the IDE the same way as the SDK stubs, and annotate objects:

```python
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from extera_native_types import Data_Session, HistoryItem

def show(call):
    item: "HistoryItem" = call.args[0]
    item.originalText()        # completion and signature
    item["_flags"]             # field name completion
```

Methods are called as attributes: `session.chat(id)` is the same as `session.call("chat", id)`. If a method
has several overloads, use `native.call("Cls::method/1", ...)` or `native.find_method`.

Stubs describe one build. Regenerate them after a client update. What exactly changed is shown by
[comparing builds](./native-safety.md#comparing-two-builds).

## API

| Function | What it does |
|---------|------------|
| `stubs.write(classes, path=None)` | writes class stubs to a file, by default `<plugins folder>/.stubs/extera_native_types.pyi`; returns the path |
| `stubs.generate(classes)` | text of the `.pyi` module |
| `stubs.class_stub(cls, known=())` | text of one class |
| `stubs.python_type(cpp, known=())` | Python annotation for a C++ type |
| `stubs.identifier(cls)` | the class name in the stub |
