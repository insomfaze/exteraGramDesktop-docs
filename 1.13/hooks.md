---
title: "Хуки и жизненный цикл"
nav_order: 3
ex_version: "1.13"
nav_exclude: true
search_exclude: true
---

# Хуки и жизненный цикл

## Отправка текста

```python
def on_send_message_hook(self, account, params):
    # account: реальный индекс аккаунта Desktop
    # params: HookParams, совместимый с dict
    text = params["text"]
    peer_id = params["peer_id"]  # десятичная строка внутреннего Desktop PeerId
```

`params.message` — alias `params["text"]`, `params.peer` — числовой alias `peer_id`.
Это адаптер данных, не Android SendMessagesHelper.SendMessageParams и не Java TLObject.
Параметры reply/topic/silent не экспортируются в Python; при замене текста они остаются
в исходном нативном запросе. Старые formatting tags удаляются, если текст изменён.

| Стратегия | Поведение |
|---|---|
| `DEFAULT` | Продолжить отправку; не применять изменения |
| `MODIFY` | Объединить `data` с текущими параметрами и передать следующим плагинам |
| `MODIFY_FINAL` | Применить изменения и прекратить дальнейшие хуки |
| `CANCEL` | Прекратить отправку исходного сообщения |

Реально изменяемое поле сейчас — **`text`**. Изменение `peer_id` не перенаправляет сообщение.
Не используйте это поле для смены получателя. Порядок вызова — порядок загруженных плагинов;
ненулевой приоритет регистрации не реализован и отклоняется.

```python
return HookResult(HookStrategy.MODIFY, {"text": "replacement"})
```

Android-совместимый вариант:

```python
params.message = "replacement"
return HookResult(strategy=HookStrategy.MODIFY, params=params)
```

Одной мутации `params` без возвращённой стратегии недостаточно. Каждый callback получает собственный
адаптер. Возвращённый `data` — Python JSON-совместимый словарь. Для идентификаторов используйте строки:
JSON-числа не обеспечивают произвольную 64-битную точность на всех границах.

Не отправляйте результат через `send_text` из такого хука без необходимости: это отдельное сообщение,
которое снова проходит хуки и не наследует исходный reply/topic.

## Входящие updates и запросы

SDK 1.3 передаёт полные TLObject в `on_update_hook(name, account, update)` и
`on_updates_hook(account, updates)`. Это dict с доступом через атрибуты; bytes остаются bytes,
64-bit integers сохраняют точность. Работают DEFAULT, CANCEL, MODIFY, MODIFY_FINAL.
Для замены используйте `HookResult(update=...)` / `HookResult(updates=...)`.
Невалидный объект отклоняется по TL-схеме, мутации копии без возвращённой стратегии игнорируются.
Container hook вызывается на `Api::Updates::applyUpdates`, individual hook — на `feedUpdate`.
Служебные пути, обходящие эти функции, не являются отдельной точкой вызова.

`pre_request_hook`, `post_request_hook`, `add_hook` и `remove_hook` подключены к native layer
request boundary. Полный контракт — [mtproto.md](mtproto.md). TL hooks отличаются от JSON-адаптера
исходящего текста выше: вложенные TL-объекты нельзя передавать через старый JSON hook.

## Lifecycle

- `on_plugin_load()` — после создания экземпляра и присвоения метаданных. Может выполняться до готовности аккаунта.
- `create_settings()` — получение списка стандартных настроек, в том числе перед показом редактора.
- `on_plugin_unload()` — перед освобождением экземпляра.
- `on_app_event(AppEvent.START/STOP/PAUSE/RESUME)` — старт/остановка движка и изменение активности приложения.
  `START` не означает готовое сетевое соединение или вход в аккаунт. `PAUSE` не является остановкой Python.

`stop_event` — `threading.Event`, выставляемый при выгрузке. Длительные задачи должны сами проверять его.
`register_cleanup(fn)` регистрирует очистку; функции вызываются в обратном порядке.
Lifecycle scopes отменяют управляемые отложенные callbacks при выгрузке.

```python
from client_utils import run_on_queue

def on_plugin_load(self):
    self.job = run_on_queue(self.work, delay=1000)  # миллисекунды

def work(self):
    if self.stop_event.is_set():
        return
    # длительная работа, без прямого доступа к Qt widgets
```

Callbacks хуков и lifecycle выполняются в потоке интерфейса. Используйте фоновые очереди для долгой работы.
Не блокируйте UI ожиданием фоновой задачи, которая сама ожидает UI callback.
