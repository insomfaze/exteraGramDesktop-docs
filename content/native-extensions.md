# Нативные расширения: DLL плагина со стабильным C ABI (extera.extensions)

Плагин может поставлять собственную Windows x64 DLL и вызывать её из Python.
Связь DLL с клиентом идёт только через версионированный C-заголовок
`tools/exterahook_cpp/sdk/extera_native_extension.h`. Внутренние C++-классы клиента ей не нужны,
поэтому DLL можно собрать любым компилятором для x64: MSVC, clang или MinGW, на C или на C++.

```python
from extera import extensions

ext = extensions.load("my_extension.dll")   # только голое имя файла из папки плагина
print(ext.name, ext.version)
print(ext.call("add", a=2, b=3))             # аргументы и результат передаются как JSON
ext.close()                                   # необязательно: выгружается вместе с плагином
```

## Согласие пользователя (trusted mode)

- Первый вызов `extensions.load` бросает `PermissionError`, а клиент показывает окно:
  «*Плагин* wants to load the native extension *файл.dll*…». Кнопка «Allow native access»
  запоминает согласие для этого id плагина и перезапускает плагин, после чего загрузка проходит.
- Это же согласие открывает плагину [доступ к памяти](./memory-api.md). Согласия хранятся в `<plugins>/native_trusted.json`. При удалении плагина его согласие
  забывается, поэтому переустановленный плагин спросит снова.
- Плагины из [каталога](./publishing.md#trusted-source) получают этот доступ без окна: их код уже проверен.
- За сессию клиента окно для одного плагина показывается не больше одного раза. Поэтому плагин,
  который повторяет запрос в цикле, не может засыпать пользователя окнами. Если отказаться,
  клиент спросит снова после перезапуска. После «Revoke native access» в Plugin Inspector или
  удаления плагина окно появится при следующем запросе.
- **Это не песочница.** DLL работает в процессе клиента с полным доступом к нему и к аккаунту.
  Согласие пользователя защищает от *случайной* загрузки нативного кода, но не является границей
  безопасности: Python-плагин и раньше мог загрузить DLL через встроенный `ctypes`. Разрешайте
  нативный код только тем плагинам, которым доверяете.

## Что проверяет клиент при загрузке

- Файл с расширением `.dll` лежит прямо в папке этого плагина: проверяются canonical path и отсутствие
  symlink, подпапки и пути запрещены. Плагин не может загрузить DLL другого плагина.
- `LoadLibraryExW(... LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR | LOAD_LIBRARY_SEARCH_SYSTEM32)`: зависимости
  ищутся только рядом с DLL и в System32, но не в PATH и не в папке клиента.
- DLL экспортирует `int extera_extension_init(const ExteraHostApi*, ExteraExtensionInfo*)` и
  возвращает `EXTERA_OK`. В `info` она указывает тот же **мажорный** ABI
  (`EXTERA_NATIVE_ABI_VERSION`, сейчас 1), а также имя и `size` структуры. При любом расхождении
  загрузка отклоняется: хуки, поставленные внутри init, снимаются, DLL освобождается, а плагин
  получает понятную ошибку («built for native ABI 99, the client provides 1»).
- Совместимость: новые поля добавляются в конец структур, и каждая сторона читает только поля,
  которые помещаются в `size` другой стороны.

## Сервисы клиента (`ExteraHostApi`, ABI 1)

| Функция | Поток | Что делает |
|---|---|---|
| `log(host, level, text)` | любой | Пишет в журнал клиента (0 info, 1 warning, 2 error) |
| `find_function(host, name, &address)` | UI | Адрес функции клиента из индекса символов (`"Data::Session::chat"`, перегрузка `"X/1"`). Функции, тело которых линкер объединил с другой (ICF), отклоняются с `EXTERA_ERROR_CONFLICT` |
| `install_hook(host, target, replacement, &original, &hook)` | UI | Перенаправляет функцию **клиента** на функцию DLL; в `original` возвращается вызываемый оригинал. Патч пишется, пока все остальные потоки приостановлены вне переписываемых байтов. Если сейчас это невозможно, возвращается `EXTERA_ERROR_BUSY`. Повторный хук той же функции даёт `EXTERA_ERROR_CONFLICT`. Цели вне модуля клиента отклоняются |
| `remove_hook(host, hook)` | UI | Снимает хук; `EXTERA_ERROR_BUSY`, пока код хука исполняется |
| `post_ui(host, callback, context)` | любой | Выполняет `callback` в UI-потоке позже. Если расширение к тому моменту выгружено, вызов отменяется |
| `register_function(host, name, fn, context)` | UI | Делает `fn` вызываемой из Python как `ext.call(name, **kwargs)`; аргументы приходят строкой JSON |
| `alloc_string(host, text)` | любой | Выделяет строку результата, которую затем освобождает клиент |

Поля `client_version` и `build_identity` (GUID:age:timestamp:size PDB текущей сборки) позволяют DLL
понять, на какой бинарник она смотрит, прежде чем ставить хуки по адресам.

**Сигнатуру заменяющей функции проверяет само расширение.** Для C-ABI проверить её невозможно.
Если нужны проверенные кодеки аргументов (QString, handles, поля объектов), используйте
`extera.hooks`/`extera.native` из Python: там каждая сигнатура проверяется по индексу символов.

## Выгрузка

1. Python-плагин выгружается (выключение, перезапуск, удаление) → `ext_unload_owner`, либо вручную `ext.close()`.
2. Клиент удаляет функции расширения и снимает его хуки. Хук, код которого прямо сейчас исполняется, снимается при следующей попытке.
3. Вызывается `info.unload(context)`.
4. `FreeLibrary` выполняется позже, в цикле событий UI, и только если ни один поток не исполняет код
   DLL и не держит на стеке адрес её кода (консервативный просмотр стеков всех потоков, пока они
   приостановлены). Иначе клиент повторяет попытку каждые 50 мс. Ложное срабатывание только
   откладывает выгрузку, но никогда не приводит к освобождению используемого кода.

Перед удалением папки плагина клиент выгружает его расширения синхронно, чтобы DLL не была занята.

## Пример

DLL на чистом C регистрирует функцию, которую плагин вызывает из Python. Аргументы и результат — JSON-строки,
результат выделяется через `alloc_string` клиента.

```c
#include "extera_native_extension.h"
#include <stdio.h>

static const ExteraHostApi *Host;

static char *Info(void *context, const char *json) {
    char result[256];
    snprintf(result, sizeof(result), "{\"client\": \"%s\", \"abi\": %u}",
        Host->client_version, Host->abi_version);
    return Host->alloc_string(Host->host, result);
}

__declspec(dllexport) int extera_extension_init(const ExteraHostApi *host, ExteraExtensionInfo *info) {
    if (host->abi_version != EXTERA_NATIVE_ABI_VERSION || host->size < sizeof(ExteraHostApi))
        return EXTERA_ERROR_UNSUPPORTED;
    Host = host;
    host->register_function(host->host, "info", Info, NULL);
    info->abi_version = EXTERA_NATIVE_ABI_VERSION;
    info->size = sizeof(ExteraExtensionInfo);
    info->name = "My extension";
    info->version = "1.0.0";
    return EXTERA_OK;
}
```

DLL кладётся в папку плагина рядом с `main.py`:

```python
import extera
from extera import extensions
from base_plugin import BasePlugin, MenuItemData, MenuItemType

class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        self.extension = None
        try:
            self.extension = extensions.load("my_extension.dll")
        except PermissionError:
            pass  # клиент спрашивает разрешение и после согласия перезапускает плагин
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Native info",
                                        lambda context: self.show()))

    def show(self):
        if self.extension:
            info = self.extension.call("info")          # {"client": "1.0.10", "abi": 1}
            extera.ui.alert("Native", "Client %s, ABI %s" % (info["client"], info["abi"]))
```

## Ограничения

- Только Windows x64 и только DLL. Hot reload самой DLL без перезапуска плагина не предусмотрен.
- Хуки C-ABI работают с адресами функций; проверки типов Qt/C++ на этом уровне нет (см. выше).
- Android-плагины с DEX/Java этим механизмом не запускаются.
- В [каталог](./publishing.md#плагины-с-dll) плагин с DLL принимается только с исходниками: DLL собирает
  команда каталога.
