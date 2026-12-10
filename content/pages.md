# Страницы: extera.pages

Плагин может открыть в главном окне свою страницу, как раздел клиента: сверху кнопка «назад» с
заголовком, ниже содержимое. Страница уходит в историю переходов окна: «назад» с другого раздела
возвращает на неё.

## Страница с компонентами

```python
from extera import pages, widgets

page = pages.open("Мой плагин", [
    pages.Heading("title", "Статистика"),
    pages.Field("count", "Сообщений", "128"),
    pages.Button("refresh", "Обновить", on_click=refresh),
])
page.patch({"count": {"value": "129"}})
```

- Компоненты те же, что у `extera.ui.Panel`: `Text`, `Heading`, `Button`, `Toggle`, `Input`,
  `Divider`, `Field`, `Detail`, `Action`. `pages.open()` возвращает объект `Page` с теми же методами,
  что у панели: `patch`, `bind`, `own`, `close`.
- `page.container` — id контейнера `extera.widgets` для содержимого страницы. В него можно
  вставлять любые компоненты из `extera.widgets`, в том числе холст `extera.graphics`:

```python
widgets.inject(page.container, widgets.Canvas("chart", 240, render=draw))
```

- `page.close()` уводит пользователя со страницы, если она открыта. Страница закрывается сама,
  когда пользователь ушёл с неё и она больше не в истории переходов; тогда вызываются
  очистки `page.own(...)`. При выгрузке плагина его страницы закрываются.

## Страница сообщений

`pages.messages(peer, messages, title=..., empty=..., searchable=False)` показывает сообщения
настоящими пузырями клиента на фоне чата `peer`: тема, обои, форматирование, даты и авторы
как в журнале действий админов.

```python
pages.messages(peer, [
    {"text": "первая версия", "date": 1733500000, "from": author},
    {"text": {"text": "вторая", "entities": [(15, 0, 6, "")]}, "date": 1733500100, "from": author},
], title="Edit History", empty="Нет сохранённых версий")
```

| Поле | Значение |
|------|----------|
| `text` | `str` или `{"text": str, "entities": [(type, offset, length, data), ...]}`, как у `TextWithEntities` в exteraHook C++ |
| `date` | время в unix-секундах |
| `from` | автор: `PeerId` (int) или нативный объект `PeerData` |
| `author` | подпись, если автора-пира нет |
| `id` | уникальный номер на странице (по умолчанию порядковый) |

- `peer` — чат, на фоне которого показывается страница: `PeerId` или объект `PeerData`. Чат и
  авторы должны быть уже загружены клиентом (например, взяты из сообщения в хуке).
- Сообщения идут от старых к новым, до 10000 на странице. `searchable=True` включает поиск по тексту
  в шапке.

### Что показывать — решает плагин

```python
page = pages.messages(peer, [
    {"text": "моё", "out": True, "actions": [("copy", "Скопировать")]},
    {"text": "чужое", "from": author, "avatar": True, "name": True},
], avatars=False, names=None,
   header=[pages.Text("info", "2 версии")],
   footer=[pages.Button("clear", "Очистить", on_click=clear)],
   on_action=lambda message_id, action_id: ...)
widgets.inject(page.footer_container, widgets.Canvas("chart", 120, render=draw))
```

| Параметр | Значение |
|----------|----------|
| `avatars`, `names` | `None` — как в самом чате (в узком окне в личке без аватарок, в группах с ними; в широком режиме чата Telegram показывает аватарки у всех сообщений); `True`/`False` — для всех сообщений |
| `"avatar"`, `"name"` у сообщения | то же для одного сообщения, важнее общего |
| `"out"` у сообщения | исходящий пузырь |
| `"actions"` у сообщения | пункты меню сообщения `[(id, текст), ...]`, до 16; нажатие вызывает `on_action(id сообщения, id пункта)` |
| `userpic` | аватарка чата рядом с заголовком страницы, по умолчанию `True` |
| `header`, `footer` | компоненты `extera.ui.Panel`, закреплённые над и под сообщениями |

`pages.messages()` возвращает `MessagePage` с методами панели: `patch` для компонентов шапки и подвала,
`bind`, `own`, `close` (уводит со страницы). `page.header_container` и `page.footer_container` —
контейнеры `extera.widgets`: в них можно вставить любые компоненты и холсты `extera.graphics`.

Страница хранит копию данных и ничего никуда не отправляет.

Пример использования: плагин истории правок хранит старые версии отредактированных сообщений в SQLite
и открывает их такой страницей из пункта меню сообщения (см. [extera.menus](./menus.md)).

Страница сообщений перенесена из AyuGram Desktop (`ayu/ui/message_history`, © @Radolyn, GPLv3).
