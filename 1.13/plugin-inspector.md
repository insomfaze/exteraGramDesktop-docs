---
title: "Plugin Inspector"
nav_order: 18
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Plugin Inspector, профилирование и hot reload

**Settings → exteraGram → Plugins → Plugin Inspector.** Это нативная панель со всеми
установленными плагинами. Строка плагина в списке показывает:
- состояние: running, disabled или `error: …` с текстом ошибки загрузки;
- число вызовов и суммарное время;
- медленные вызовы и ошибки;
- есть ли у плагина native access и включён ли hot reload.

Карточка плагина:
- **Callbacks by time**: десять самых дорогих колбэков с числом вызовов, средним и максимальным временем,
  медленными вызовами (≥ 50 мс в UI-потоке) и ошибками;
- **Recent errors**: последние ошибки (тип, где, сообщение). Полные трейсбеки попадают в отчёт;
- **Registrations**: хуки (`extera.hooks`, включая `native:*`), число живых lifecycle-ресурсов
  (bound callbacks и cleanups: подписки, панели, таймеры, хуки), native access и загруженные DLL-расширения;
- **Native UI**: компоненты, встроенные через `extera.widgets`, и где они стоят;
- **Graphics**: поверхности `extera.graphics` и их виды;
- папка плагина;
- действия:
  - **Hot reload when files change** — следить за файлами плагина;
  - **Reload now** — перезагрузить сейчас;
  - **Copy report** — скопировать текстовый отчёт с трейсбеками;
  - **Reset statistics** — сбросить статистику;
  - **Revoke native access** — отозвать native access: плагин перезапускается, DLL выгружаются, Memory API сразу отказывает.

## Как измеряется время

Время замеряется в SDK, а не в плагине. Каждый колбэк, который SDK вызывает от имени плагина, проходит
через `lifecycle.plugin_context` или lifecycle-bound callback. Это:
- хуки и события;
- пункты меню и панели;
- текстовые декорации;
- Qt-сигналы и фильтры событий;
- request/update/send хуки;
- таймеры и `ui.run`;
- `on_plugin_load`.

Поэтому плагину ничего не нужно делать, чтобы попасть в профиль.

- Учитывается только внешний замер плагина: вложенные слои SDK не удваивают время.
- Имя колбэка:
  - для bound callbacks — `модуль.функция` самого плагина;
  - для прочих — функция SDK, которая вызвала код плагина (например `menu_utils._click`, `extera.hooks._invoke_entry`).
- Ошибка, вылетевшая из колбэка, сохраняется с трейсбеком, даже если SDK потом её перехватывает
  (например, изоляция в цепочке хуков). Хранятся последние 20 ошибок плагина.
- Записываются только имена колбэков, длительности и трейсбеки. Аргументы, тексты сообщений и
  данные аккаунта не сохраняются.
- Статистика живёт до перезапуска клиента и сохраняется при перезагрузке плагина.
- Время нативных хуков `native:*` входит в время Python-колбэка. Отдельно счётчики
  перехваченных и пропущенных (вызовы не из UI-потока) вызовов показывает `extera.native`.

Из кода плагина:

```python
from extera import diagnostics
diagnostics.snapshot("my_plugin")   # calls, time_ms, slow, errors, callbacks[...], recent_errors[...]
print(diagnostics.report("my_plugin"))
with diagnostics.measure("my_plugin", "my_plugin.expensive_step"):
    ...                             # свой участок (учитывается, если не вложен в другой замер плагина)
```

## Hot reload

Переключатель в карточке включает слежение за файлами **установленной копии** плагина:
`*.py` (включая подпапки) и `metainfo.json` в `<plugins>/<id>/`. После сохранения клиент ждёт
400 мс, пока редактор допишет файл, и перезагружает плагин:
1. `on_plugin_unload` и очистка всех lifecycle-ресурсов;
2. удаление из `sys.modules` главного модуля плагина и всех модулей, импортированных из его папки;
3. новая загрузка текущего кода.

Без шага 2 вспомогательные модули плагина остались бы старыми. `sys.path` при этом больше не растёт
от перезагрузок.

- Слежение работает до перезапуска клиента и только для включённых плагинов.
- Редакторы, которые сохраняют файл через замену, поддерживаются: после каждой перезагрузки список
  отслеживаемых файлов строится заново.
- Изменения `metainfo.json` (имя, версия) применяются при следующем запуске клиента; код перезагружается сразу.
- Перезагрузка из кнопки или изнутри самого плагина (`plugin_reload`) выполняется на следующем ходе
  цикла событий, а не внутри работающего колбэка.

## Пример

Три действия в главном меню: медленное, с ошибкой и быстрое. После нескольких нажатий видно, как это
отражается в инспекторе (Settings → exteraGram → Plugins → Plugin Inspector).

```python
import time
from base_plugin import BasePlugin, MenuItemData, MenuItemType
from ui.bulletin import BulletinHelper

GREETING = "Плагин загружен"

class InspectorDemo(BasePlugin):
    def on_plugin_load(self):
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Медленное действие",
                                        lambda context: time.sleep(0.12)))
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Действие с ошибкой",
                                        lambda context: self.fail()))
        self.add_menu_item(MenuItemData(MenuItemType.MAIN_MENU, "Быстрое действие",
                                        lambda context: None))
        BulletinHelper.show_info(GREETING)

    def fail(self):
        raise RuntimeError("Намеренная ошибка")
```

Для hot reload включите переключатель в карточке плагина и поменяйте `GREETING` в установленном
`<plugins>/<id>/main.py`: после сохранения плагин перезапустится и покажет новый текст.
