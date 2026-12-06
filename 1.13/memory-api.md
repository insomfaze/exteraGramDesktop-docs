---
title: "extera.memory"
nav_order: 17
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Доверенный доступ к памяти (extera.memory)

SDK 1.12 позволяет плагину читать и писать память клиента напрямую: искать байтовые шаблоны,
читать поля и строки по адресам, получать адреса функций из индекса символов и переводить адреса
в handles `extera.native` и обратно.

```python
from extera import memory

client = memory.main_module()                    # Module(name, path, base, size, main)
hits = memory.find("48 8B 05 ?? ?? ?? ??")        # шаблон в образе клиента
value = memory.read_u32(address)
memory.write_u32(address, value + 1)             # только записываемые неисполняемые страницы
fn = memory.symbol("Data::OnlineText")           # адрес функции клиента из индекса символов
raw = memory.address_of(opaque)                  # адрес объекта за handle extera.native
obj = memory.object(raw, "Data::Session*")       # и обратно: handle для extera.native.call
```

## Согласие пользователя

Доступ есть только у плагинов, которым пользователь разрешил **native access**. Это то же согласие,
что и для [нативных расширений](native-extensions.md), оно хранится в `<plugins>/native_trusted.json`.
- Первый вызов бросает `PermissionError`, а клиент показывает окно «*Плагин* wants to access the
  app's memory directly». После «Allow native access» плагин перезапускается.
- Согласие забывается при удалении плагина.
- Вызов вне активного жизненного цикла плагина даёт `RuntimeError`.

**Это не песочница.** Проверки защищают клиент от *падения* при неверном адресе, но не от
логически неверных данных: запись мусора в живой объект может сломать клиент.

## Гарантии

| Операция | Проверка |
|---|---|
| Чтение | Все байты диапазона в committed-страницах с правом чтения, без `PAGE_GUARD`/`PAGE_NOACCESS`. Иначе `ValueError` с адресом и состоянием страницы. Не больше 64 МиБ |
| Запись | Только `PAGE_READWRITE`/`PAGE_WRITECOPY`, **никогда в исполняемый код** (функции меняются через `extera.hooks`, которые приостанавливают остальные потоки). Не больше 16 МиБ |
| Атомарность | Выровненная запись 1/2/4/8 байт выполняется одной атомарной инструкцией (`write_u64` и т.п.), читатель в другом потоке не увидит половину значения |
| Гонки | Если страница исчезла или сменила защиту между проверкой и доступом, сбой перехватывается и превращается в `OSError`, а не в падение клиента |
| Строки | `read_cstring`/`read_utf16` останавливаются на терминаторе, лимите или первой нечитаемой странице |
| Поиск | `find` проходит только читаемые страницы диапазона (по умолчанию образ клиента), допускает `?`/`??`, не больше 4096 совпадений |
| Guard-страницы | Не трогаются: проверка идёт через `VirtualQuery`, стеки потоков не «взводятся» |

## API

- `read(address, size) -> bytes`, `write(address, data)`
- `read_value(address, kind)` / `write_value(address, kind, value)`, где `kind` — `u8 i8 u16 i16 u32 i32 u64 i64 f32 f64 ptr bool`.
  Для каждого есть сокращения: `read_u32`, `write_f64`, `read_ptr` и т.д.
- `read_cstring(address, limit=4096, encoding="utf-8")`, `read_utf16(address, limit=4096)`
- `query(address) -> Region(base, size, allocation_base, state, protect, type, readable, writable)` или `None`.
  `protect` — короткое имя (`r`, `rw`, `rx`, `rwx`, `+guard`).
- `modules()`, `main_module()`, `module(name)`
- `find(pattern, *, module=None, base=None, size=None, limit=64)`
- `symbol(name)` — адрес любой функции из индекса символов этой сборки, или `None`. Функции, тело
  которых линкер объединил с другой (ICF), отклоняются.
- `address_of(handle)` — адрес за handle `extera.native` (`None`, если handle истёк).
- `object(address, "Class*")` — handle до следующего прохода цикла событий. Адрес проверяется на
  читаемость по размеру класса из реестра типов, но **сам тип по адресу не проверяется**.

## Пример

Только чтение: модуль клиента, PE-заголовок, защита страницы кода, поиск по шаблону и функция из индекса
символов.

```python
from extera import memory

client = memory.main_module()
pe = memory.read_u32(client.base + 0x3C)
print(client.name, hex(client.base), memory.read(client.base + pe, 4))   # b"PE\x00\x00"
print(memory.query(client.base + 0x1000).protect)                       # защита первой страницы кода
print(len(memory.find("4D 5A 90 00", limit=4)))                          # поиск по шаблону

online = memory.symbol("Data::OnlineText")
if online is not None:
    print(memory.read(online, 8).hex(" "))
```

Первое обращение бросает `PermissionError`, пока пользователь не разрешит доступ. После согласия клиент
перезапускает плагин.
