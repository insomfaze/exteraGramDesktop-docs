---
search: false
---

# Хуки и жизненный цикл

Хук — метод плагина, который клиент вызывает в определённый момент: перед отправкой сообщения,
при получении обновления, перед запросом к серверу. Хук возвращает `HookResult` и этим решает, что
делать дальше.

## HookResult

```python
from base_plugin import HookResult, HookStrategy

return HookResult()                                         # ничего не менять
return HookResult(HookStrategy.MODIFY, {"text": "новый"})   # изменить
return HookResult(HookStrategy.CANCEL)                      # отменить
```

| Стратегия | Что происходит |
|---|---|
| `DEFAULT` | Продолжить как обычно, изменения не применяются |
| `MODIFY` | Применить изменения и передать результат следующим плагинам |
| `MODIFY_FINAL` | Применить изменения, остальные плагины хук не получат |
| `CANCEL` | Отменить действие |

Хуки нескольких плагинов вызываются по порядку их загрузки. Изменить переданные параметры без
возврата `MODIFY` недостаточно: изменения применяются только вместе со стратегией.

## Отправка сообщения

```python
def on_send_message_hook(self, account, params):
    text = params["text"]        # текст сообщения
    peer_id = params["peer_id"]  # получатель: PeerId Desktop, строкой
    if text == ".time":
        import time
        return HookResult(HookStrategy.MODIFY, {"text": time.strftime("%H:%M")})
    return HookResult()
```

- `account` — индекс аккаунта Desktop (не Telegram ID).
- `params` ведёт себя как `dict`; `params.message` и `params.peer` — то же, что `text` и `peer_id`.
- Изменить можно только `text`. Сменить получателя через `peer_id` нельзя.
- Ответ, топик и «без звука» сохраняются из исходного сообщения. Форматирование исходного текста
  сбрасывается, если текст изменён.
- Вариант в стиле Android тоже работает: `params.message = "..."`, затем
  `return HookResult(strategy=HookStrategy.MODIFY, params=params)`.

Не отправляйте из этого хука новые сообщения через `send_text` без необходимости: такое сообщение
снова пройдёт через хуки и не унаследует ответ и топик.

## Входящие обновления

```python
def on_update_hook(self, name, account, update):
    # name — имя конструктора, например "updateNewMessage"
    return HookResult()

def on_updates_hook(self, account, updates):
    # контейнер updates целиком
    return HookResult()
```

`update` и `updates` — полные объекты Telegram API (TL): словари с доступом через атрибуты, `bytes`
остаются `bytes`, 64-битные числа не теряют точность. Чтобы заменить обновление, верните
`HookResult(HookStrategy.MODIFY, update=...)` или `HookResult(HookStrategy.MODIFY, updates=...)`.
Объект проверяется по схеме, неверный отклоняется. `CANCEL` отбрасывает обновление.

## Запросы к серверу

`pre_request_hook` и `post_request_hook` перехватывают запросы MTProto клиента и других плагинов.
Описаны в [MTProto](./mtproto.md#хуки-запросов).

## Жизненный цикл

| Метод | Когда вызывается |
|---|---|
| `on_plugin_load()` | После загрузки плагина. Аккаунт в этот момент может быть ещё не готов |
| `create_settings()` | Когда клиенту нужен список настроек, например перед открытием их страницы |
| `on_app_event(event)` | `AppEvent.START`, `STOP`, `PAUSE`, `RESUME`: запуск и остановка движка, сворачивание и разворачивание клиента. `START` не значит, что есть сеть или вход в аккаунт |
| `on_plugin_unload()` | Перед выгрузкой: при выключении, удалении или перезагрузке плагина |

Для фоновой работы есть `self.stop_event` (`threading.Event`, выставляется при выгрузке) и
`self.register_cleanup(fn)` (функции очистки вызываются в обратном порядке). Отложенные колбэки
SDK при выгрузке отменяются сами.

```python
from client_utils import run_on_queue

def on_plugin_load(self):
    self.job = run_on_queue(self.work, delay=1000)  # задержка в миллисекундах

def work(self):
    if self.stop_event.is_set():
        return
    ...  # долгая работа в фоновом потоке, без обращения к виджетам Qt
```

## Потоки

Хуки и колбэки жизненного цикла выполняются в UI-потоке. Пока они работают, интерфейс клиента стоит.

- Сеть, диск и долгие вычисления выносите в `run_on_queue`.
- Из фонового потока возвращайтесь в UI через `run_on_ui_thread` или `extera.ui.run`.
- Не ждите в UI-потоке фоновую задачу, которая сама ждёт UI-поток: это взаимная блокировка.
