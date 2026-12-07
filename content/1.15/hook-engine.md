# exteraHook C++: перехват функций клиента

exteraHook C++ — наш движок хуков для Desktop, в плагинах он доступен как `extera.hooks`. Это отдельная
реализация для Windows, а не Android-рантайм exteraHook. Через один и тот же движок работают:

- цели, которые объявил клиент (отправка сообщения, меню, секции профиля);
- цели, которые объявил сам плагин;
- функции клиента на уровне машинного кода: объявленные в C++ (`native:*`) и найденные автоматически по
  индексу символов.

Java reflection, DEX и Android View здесь нет. Код LSPlant, ShadowHook и Android-рантайма в клиент не
входит.

## Быстрый пример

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

## Цели и владение

- `extera.hooks.targets()` возвращает список `TargetInfo(name, origin, repeatable, description)`.
- `extera.hooks.target(name)` находит доступную цель или бросает `UnknownTargetError`. Нативные цели
  объявляет работающий C++-мост, имена не угадываются по классам. Имена встроенных целей перекрыть нельзя.
- `define(name, original, repeatable=False, description="")` создаёт цель, которой владеет плагин. Чтобы
  вызов прошёл через хуки, вызывайте `Target.call(*args)`: прямой вызов исходной Python-функции не
  перехватывается.

Когда определение закрыто или плагин выгружен, это поколение цели становится недействительным. Повторная
регистрация того же имени не перенаправляет старый `Target` и его хуки. Закрытие определения снимает все
хуки этого поколения, в том числе хуки других плагинов: другие плагины могут хукать опубликованную цель.
Аргументы вызова и результаты отката должны поддерживать `deepcopy`, а для нативных целей — ещё и JSON.

## Установка хуков

Билдер принимает `Target` или его имя. Методы: `priority(int)`, `error_policy(ISOLATE | PROPAGATE)`,
`before(callback)`, `after(callback)`, `replace(callback)`, `intercept(callback)`.

Возвращённый `HookHandle` имеет `target`, `priority`, `active`, `unhook`, `close`, `cancel` и работает
как контекстный менеджер. Хуком владеет lifecycle плагина, который его поставил.

- Не больше 64 хуков на цель.
- Хуки с бо́льшим приоритетом входят первыми, при равенстве — в порядке установки. `after` разворачиваются
  в обратном порядке.
- Новый хук не попадает в уже идущий вызов. Снятый хук, до которого вызов ещё не дошёл, пропускается.
- Колбэки выполняются в контексте плагина-владельца хука, оригинал — в контексте поставщика цели.

`before` получает `Call(target, args, account)` с изменяемым списком `args`. `return_early(value)` или
`throw_early(exception)` пропускают оставшуюся цепочку. `after` получает `result` или `throwable`:
`set_result` убирает ошибку, `set_throwable` заменяет результат ошибкой. `replace` возвращает результат
вместо оригинала. У нативных целей `account` — слот аккаунта Desktop; у целей плагина `account=None`.

### Interceptor

`intercept` получает `Chain`:

- `proceed()` продолжает цепочку с тем же снимком аргументов;
- `proceed(*args)` или `proceed_with(sequence)` продолжает с новыми аргументами. `proceed_with([])` явно
  передаёт пустой список аргументов;
- `original()`, `original(*args)`, `original_with(sequence)` вызывают оригинал в обход оставшихся хуков;
- `invoke_original(*args)` делает то же для текущего interceptor; аргументы нужно передать явно;
- `throw_to_caller(Exception)` намеренно пробрасывает исключение через цепочку.

```python
def cache(chain):
    key = chain.args[0]
    if key in saved:
        return saved[key]
    saved[key] = chain.proceed()
    return saved[key]

extera.hooks.hook("my_plugin.lookup").intercept(cache)
```

Неповторяемая цель допускает не больше одного вызова оригинала за кадр, включая обходные вызовы.
`define(..., repeatable=True)` разрешает повторные `proceed` и `original`. Объект `Chain` истекает, когда
синхронный вызов завершился, и отклоняет вызов из другого потока: сохранить его на потом нельзя. Побочные
эффекты колбэков и оригинала не откатываются.

## Ошибки

По умолчанию действует `ISOLATE`:

- хук, упавший до `proceed`, записывается в лог и обходится с исходным снимком аргументов;
- хук, упавший после `proceed`, получает сохранённый последний результат или ошибку, оригинал повторно
  не вызывается;
- изменения копий аргументов и результата отбрасываются;
- исключение самого оригинала не путается с ошибкой хука и не повторяется. `after` может восстановиться
  после него через `set_result`.

`PROPAGATE` позволяет ошибке interceptor выйти из `Target.call` цели плагина. Изолируются только обычные
`Exception`, но не `SystemExit` и `KeyboardInterrupt`.

## Цели клиента

Все четыре цели вызываются синхронно в UI-потоке и не допускают повторного вызова оригинала. Если цель
никто не хукает, клиент вызывает оригинал напрямую, не заходя в Python.

| Цель | Вход | Результат |
| --- | --- | --- |
| `messages.prepare_send` | Текст можно менять, адресат только для чтения | `send_outcome` |
| `ui.compose.actions` | Контекст меню черновика, только чтение | `action_list` |
| `ui.profile.sections` | Контекст профиля, только чтение | `profile_sections` |
| `ui.menu.actions` | Контекст меню плагинов, только чтение | `action_list` |

`TargetInfo` нативных целей дополнительно содержит signature, result, thread, version и
editable_arguments. `extera.hooks.diagnostics()` показывает только цели, владельцев и приоритеты.

### messages.prepare_send

Путь вызова: `ApiWrap::sendMessage → Engine::dispatchOnSendMessage → цепочка хуков → старые хуки отправки
→ результат`.

Единственный аргумент — JSON-объект с `text` и `peer_id` (нативный ID строкой). Аккаунт берётся из
отправляющей сессии. Оригинал выполняет обработку старыми хуками отправки, а не саму сетевую отправку.
Результат: `{"strategy": "continue", "text": "..."}` или `{"strategy": "cancel"}`.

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

- `before` и `intercept` могут менять текст; смена адресата отклоняется на границе оригинала.
- `cancel` отменяет отправку. «После» здесь значит после подготовки, а не после подтверждения сервера.
- Неверный результат или непойманная ошибка Python не попадают в C++: клиент использует сохранённый
  результат оригинала, а если оригинал не вызывался, выполняет его один раз с исходными аргументами.
- Лимит текста — 32768 единиц UTF-16, JSON-аргумента — 1 МиБ. Подписи к медиа и теги форматирования
  этой целью не передаются.

### Меню и секции профиля

Это пункты меню и секции профиля, которые добавляют плагины, а не все стандартные пункты Telegram.
Контекст только для чтения: смена собеседника, аккаунта, черновика или маршрута отклоняется.

Вызовите `proceed()`, чтобы получить исходные строки, затем переименуйте, переставьте или уберите их,
сохранив токены колбэков. Поддельные токены, которых не было в исходном результате, клиент отклоняет.
Пустой список до `proceed` допустим. Новые действия добавляйте через `compose.register` или
`MenuItemData`.

```python
def rename(call):
    for row in call.result:
        if row["text"] == "Мой пункт":
            row["text"] += " [hooked]"

extera.hooks.hook("ui.menu.actions").after(rename)
```

Результат профиля — `{view, sections}`. Идентификатор `view` после `proceed` менять нельзя. Не больше
32 секций и 32 строк в секции. Чтобы скрыть всё без `proceed`, верните `{"view": "", "sections": []}`.
Открытым профилям может понадобиться `profiles.refresh()` или повторное открытие.

Лимиты: сериализация 1 МиБ, подписи действий до 1024 единиц UTF-16, токены до 256. Действий в меню
поля ввода не больше 64, в остальных меню — не больше 1000.

## Парный хук и MethodHook

`hooks.hook(target).method(before=..., after=...)` ставит парный хук: его `after` выполняется, даже если
его же `before` вернул результат досрочно. При `ISOLATE` упавший `before` восстанавливает снимок
аргументов, упавший `after` — предыдущий результат или ошибку.

`BasePlugin.hook_method` принимает цель Desktop или её имя и `MethodHook`, а также явные `before=` и
`after=`. Подклассы `MethodHook` в стиле Android (`before_hooked_method`, `after_hooked_method` с
`MethodHookParam`) и `MethodReplacement.replace_hooked_method` поддерживаются с SDK 1.11.
`unhook_method(handle)` снимает хук.

## Функции клиента в машинном коде

Функции C++, объявленные клиентом, становятся целями `native:<имя>`. Хук ставит настоящее перенаправление
машинного кода функции через Detours, последний снятый хук его убирает. Все плагины делят одну цепочку на
функцию, в том же порядке, что и Android exteraHook: по убыванию приоритета, затем по порядку установки.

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

Объявлено в этой сборке: `settings.extera_header_version` → `Settings::ExteraHeaderVersionText(const
QString&) -> QString`, строка версии под «exteraGram Desktop» в Settings → exteraGram.

Отличия от Android, сделанные намеренно:

- нативный оригинал вызывается не больше одного раза за вызов (`RepeatedOriginalError`, клиент берёт
  первый результат);
- исключения не попадают в C++: клиент использует результат оригинала или выполняет его ровно один раз;
- хуки срабатывают только в UI-потоке, вызовы из других потоков идут напрямую в оригинал;
- функция, снятая во время выполнения, отсоединяется после возврата из неё;
- `thisObject` у свободных функций — `None`.

## Автоматический поиск: индекс символов

Функции, которые никто не объявлял, находятся автоматически. Клиент поставляется с файлом индекса
`exteraGram.exe.exterahook-index`: если его нет рядом с EXE, он скачивается при первом использовании.
В индексе — идентификатор сборки и для каждой поддерживаемой функции её имя, адрес и декорированное имя.
Клиент читает файл при первом обращении (около 0,1 с) и отказывается от него, если идентификатор сборки
не совпадает.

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

online = native.find_method("Data::OnlineText")      # «в сети» / «был недавно» под именем
hooks.hook(online).after(lambda call: call.set_result(call.result + " · exteraHook"))
```

- Имена — полные имена C++; символы вне `[A-Za-z0-9_.:-]` заменяются на `_`, перегрузки получают `/1`,
  `/2` и т. д. (стабильно в пределах сборки). `find_method(name, signature)` выбирает перегрузку.
- Значения: целые, bool, перечисления, float и double как числа Python (с проверкой диапазона);
  QString и QByteArray (по значению, `const&`, `&&`) как str и bytes. Результаты `const QString&` и
  `const QByteArray&` можно читать, но не заменять.
- Классы-значения (по значению, `const&`, `&&` и в результате) превращаются в обычные значения Python,
  см. таблицу ниже. Их можно читать, менять в хуке и передавать в `native.call()`.
- `this`, указатели, ссылки и `gsl::not_null<T*>` приходят как объекты `extera.native.Opaque` с типом
  вроде `"Data::Session*"`. Подделать или переставить их нельзя, они истекают вместе с вызовом хука
  (`Opaque.alive`). У методов класса получатель — первый аргумент (`MethodHookParam.thisObject`).
- Не больше 8 слотов аргументов вместе с `this` и скрытым указателем на результат.
- Нельзя хукать (такие функции есть в списке с причиной): шаблоны, конструкторы, деструкторы, операторы,
  функции с переменным числом аргументов, свободные функции, возвращающие неизвестный класс по значению, код самого
  движка и моста (`extera::`, `Plugins::`, `std::`, `operator new/delete`, Detours) и функции, код которых
  линкер объединил с другой функцией (в Release такой патч задел бы их все).

### Классы-значения

| C++ | Python |
|-----|--------|
| `QSize`, `QPoint` | `(width, height)`, `(x, y)` — целые |
| `QSizeF`, `QPointF` | то же, числа с плавающей точкой |
| `QRect`, `QRectF` | `(x, y, width, height)` |
| `QMargins` | `(left, top, right, bottom)` |
| `QColor` | `(r, g, b, a)`; `a` можно не указывать |
| `std::string` | `str` (UTF-8) |
| `QList<QString>` | список `str` |
| `std::optional<int>` | `int` или `None` |
| `TextWithEntities` | `{"text": str, "entities": [(type, offset, length, data), ...]}`; принимается и просто `str` |
| `PeerId`, `MsgId` | `int` (внутреннее значение клиента: у `PeerId` тип в старших битах) |
| `FullMsgId` | `(peer, msg)` |

`type` у entity — номер `EntityType` клиента (`Bold` = 15, `Italic` = 17, `Code` = 20 и т. д.).
Смещения в UTF-16, как в самом клиенте. Список или кортеж принимаются одинаково.

```python
text = native.call("HistoryItem::originalText", item)   # {"text": "...", "entities": [...]}
```

Методы, которые возвращают класс без такого кодека (например `rpl::producer<...>`), тоже можно хукать:
результат приходит как объект `Opaque` и может быть только результатом оригинала. Вызвать такой метод
через `native.call()` нельзя, кроме результатов `gsl::not_null<T*>`: они приходят как объект `T*`.

### Коллекции

Коллекции с элементами любого поддерживаемого типа становятся обычными значениями Python, в обе стороны:

| C++ | Python |
|-----|--------|
| `std::vector<T>`, `QList<T>` (`QVector<T>`) | список |
| `base::flat_set<T>` | список (отсортированный) |
| `base::flat_map<K, V>` | `dict`; принимается и список пар `[(k, v), ...]` |
| `std::optional<T>` | значение или `None` |
| `std::pair<A, B>` | `(a, b)` |

Элементом может быть число, `bool`, перечисление, `QString`, `QByteArray`, класс-значение, другая
коллекция (`std::vector<std::vector<int>>`), указатель на объект или `gsl::not_null` (объекты
`Opaque`, `None` для пустого указателя) и `std::function`.

```python
order = native.call("Data::Session::pinnedChatsOrder", session, 0)   # список объектов
native.call("Some::setIds", [1, 2, 3])                               # список -> std::vector<int>
```

- Если элемент — класс без кодека (например `std::vector<Dialogs::Key>`), коллекцию можно только
  читать: элементы приходят объектами `Opaque`, которые указывают внутрь коллекции. Результат
  `native.call()` живёт столько же, сколько эти объекты. Для таких элементов нужен реестр типов (Release).
- `flat_map` и `flat_set` из Python сортируются так же, как `std::less` в C++: числа, указатели, `QString`
  (по единицам UTF-16) и `QByteArray`. Повторяющийся ключ — ошибка `TypeError`. Коллекции с ключами
  других типов можно только читать.
- `std::map`, `std::set`, `QHash`, `QMap`, `std::deque` и `std::array` пока не поддерживаются: такие
  параметры остаются объектами `Opaque`.

### Ссылки и out-параметры

Параметры `T&` и `T*`, где `T` — число, `QString`, `QByteArray`, класс-значение или коллекция,
представлены объектом `native.Ref`.

- **В хуке** `call.args[i]` — `Ref`, привязанный к переменной вызывающего кода. `ref.value` читает её,
  `ref.value = x` сразу записывает. Ссылка действует, пока идёт вызов хука; после этого `ref.value`
  даёт `TypeError`.
- **В `native.call()`** передайте `native.Ref(начальное_значение)`: после вызова в `ref.value` будет то,
  что записала функция. Обычное значение тоже принимается: функция получит временную копию, и её
  изменения пропадут. `None` передаёт нулевой указатель для `T*` (для `T&` это ошибка).

```python
out = native.Ref()
ok = native.call("Some::parse", "42", out)        # bool parse(const QString&, int *out)
print(ok, out.value)                              # True 42

def before(call):
    call.args[0].value = "заменено"                # void append(QString &text, ...)
```

`const T&` на число, перечисление или указатель — обычное значение, как при передаче по значению.

### Создание объектов клиента

`native.new(cls, *args)` выделяет память под класс клиента (размер берётся из реестра типов, нужна
Release-сборка), вызывает его конструктор и возвращает объект `Opaque`, которым владеет плагин.

```python
widget = native.new("Data::Widget", 7, "name")             # конструктор выбирается по числу аргументов
widget = native.new("Data::Widget", 7, signature="void(this,int)")
native.constructors("Data::Widget")                         # все найденные конструкторы
native.delete(widget)                                       # деструктор и освобождение памяти
```

- Такой объект не истекает вместе с хуком или итерацией цикла событий. Он удаляется, когда в Python
  не остаётся ссылок на него, в конце блока `with native.new(...) as obj:` или вызовом `delete`.
  С `auto_delete=False` он живёт до `delete` или выгрузки плагина. Подробно —
  [Владение памятью](./memory-ownership.md).
- `native.delete(obj)` вызывает деструктор, если он есть в индексе (тривиальный или встроенный
  деструктор не вызывается), и освобождает память.
- `native.release(obj)` передаёт объект клиенту, например виджет, у которого уже есть родитель. Объект
  остаётся доступным до следующей итерации цикла событий.
- Если передать объект в параметр `std::unique_ptr<T>`, клиент забирает его так же, как после
  `release`.
- Объекты, которыми плагин ещё владеет, удаляются при его выгрузке.

Конструкторы и деструкторы можно хукать как обычные методы: `"Cls::Cls"` (перегрузки `/1`, `/2`) и
`"Cls::_Cls"` для деструктора. Первый аргумент — создаваемый объект.

### Колбэки: std::function и Fn

Параметр `std::function<R(Args...)>` (в клиенте это `Fn<...>`) принимает любую функцию Python, по
значению, `const&` и `&&`. `None` передаёт пустую функцию.

```python
native.call("Data::Store", lambda x: x + 1)          # клиент может сохранить её и вызвать позже
```

- Клиент может хранить такую функцию, копировать её и вызывать позже, в том числе из другого потока:
  перед вызовом берётся GIL.
- Аргументы и результат переводятся по тем же правилам, что и в хуках: числа, строки,
  классы-значения, объекты `Opaque`. Объекты-аргументы живут до конца вызова колбэка.
- Если колбэк бросил исключение или вернул значение не того типа, ошибка пишется в лог, а клиент
  получает значение по умолчанию: `0`, пустую строку, `T()` для классов-значений.
- После выгрузки плагина его колбэки больше не вызывают код плагина и тоже возвращают значение по
  умолчанию. При закрытии клиента все ссылки на функции Python освобождаются до остановки Python.
- Не поддерживаются колбэки, которые возвращают ссылку или `gsl::not_null`: у них нет безопасного
  значения по умолчанию.

`std::function`, который клиент передаёт в хук или возвращает из функции, приходит как
`extera.native.NativeFunction`. Это копия клиентской функции: её можно вызвать из UI-потока, сохранить
сколько нужно или передать обратно в клиент. Сигнатура лежит в `.signature`.

```python
adder = native.call("Some::makeCallback", 40)    # <native std::function<int(int)>>
adder(2)

run = native.find_method("Some::run", "int(std::function<int(int)>,int)")

def wrap(chain):
    callback, value = chain.args                  # NativeFunction клиента
    return chain.original(lambda v: callback(v) * 100, value)

hooks.hook(run).intercept(wrap)
```

### Потоки и безопасность

- Хук ставится и снимается, пока все остальные потоки процесса приостановлены, и только если ни один из них
  не выполняет переписываемые байты. Иначе попытка отклоняется (`PatchBusyError`) и повторяется. Перед
  приостановкой движок захватывает блокировки аллокатора, чтобы приостановленный поток не держал нужную ему
  блокировку.
- Хуки срабатывают только для вызовов в UI-потоке (поток `"ui-calls"` в списке методов). Та же функция,
  вызванная в другом потоке, идёт сразу в оригинал.
- Рекурсивный вызов (хук вызывает свою же функцию) попадает в оригинал.
- Нативные вызовы плагина защищены: аппаратный сбой (нарушение доступа к памяти и т. п.) превращается в
  `native.NativeFault`, клиент продолжает работать, а плагин останавливается.
  [Безопасность](./native-safety.md#изоляция-сбоев).
- Объекты из хуков можно хранить дольше хука через `obj.keep()`. [Владение памятью](./memory-ownership.md).

### Поля, приведения типов и методы

Индекс также содержит раскладку классов, которые используют проиндексированные функции: размер, базовые
классы со смещениями и поля с их смещениями и типами.

```python
def show(call):
    user = call.args[0]                       # <native UserData*>
    print(user["firstName"], user["id"])      # поля, включая унаследованные от PeerData
    print(user.call("name"))                  # метод класса или базового класса
    peer = user.cast("PeerData")              # явное приведение к базе (к наследнику нельзя)
    print([f["name"] for f in user.fields()])
    print(native.layout("UserData")["bases"]) # [["PeerData", 0]]
```

- Чтение: числа, bool, перечисления, QString и QByteArray, указатели на классы, `gsl::not_null<T*>`,
  `std::unique_ptr<T>` и `std::shared_ptr<T>` как объекты (`None` для пустых), вложенные объекты как
  объекты по их адресу. Объект поля живёт столько же, сколько объект, из которого он прочитан.
- Поля классов-значений (`item["_text"]` у `HistoryItem`) читаются и записываются как значения из
  таблицы выше.
- Запись: числа, bool, перечисления (с проверкой диапазона), QString, QByteArray и классы-значения.
- Там, где ожидается базовый класс, принимается объект наследника, адрес сдвигается на смещение базы,
  в том числе при множественном наследовании. Виртуальные базы, битовые поля, статические поля и массивы
  в раскладку не входят.
- Раскладки классов есть в индексе Release-сборки. В Debug-сборке индекс содержит только функции.

### Вызов функций клиента

```python
def observe(call):
    session, folder = call.args                     # объекты, действительные во время хука
    print(native.call("Data::Session::title", session, "P", 3))
```

`extera.native.call(name, *args)` вызывает функцию из индекса в UI-потоке. Аргументы проверяются так же, как
в хуках: точные диапазоны целых, str и bytes для QString и QByteArray, значения из таблицы выше для
классов-значений, объекты ровно нужного типа для указателей и ссылок. `None` передаёт пустой указатель
(`T*`) или пустой `std::unique_ptr<T>`. Ссылки и `gsl::not_null` пустыми быть не могут. Остальные классы по
значению не принимаются. Объекты в результате действительны до конца текущего вызова хука, а вне хука —
до следующего прохода цикла событий.

Пункт меню сообщения целиком на Python:

```python
from extera import hooks, native

fill = native.find_method("HistoryView::FillContextMenuItems",
    "void(gsl::not_null<Ui::PopupMenu*>,gsl::not_null<HistoryView::ListWidget*>,"
    "const HistoryView::ContextMenuRequest&,bool)")

def add_item(call):
    menu, _list, request, _ = call.args
    item = request["item"]                    # HistoryItem* или None
    if item is None:
        return
    text = native.call("HistoryItem::originalText", item)["text"]
    # addAction(text, Fn<void()> callback, icon, iconOver): Python-функция становится колбэком.
    native.call("Ui::PopupMenu::addAction", menu, "History", lambda: print(text), None, None)

hooks.hook(fill).after(add_item)
```

Не передавайте `None` в параметр `std::function`, который клиент вызывает без проверки (например
колбэк пункта меню): пустой `std::function` при вызове роняет клиент. Если у метода несколько
перегрузок, выбирайте нужную по имени (`"Cls::method/1"`) или через `native.find_method(name, signature)`,
а не по индексу в `native.methods()`.

## Чего нет

Колбэки через указатели на функции (`void (*)(int)`) и указатели на методы не поддерживаются, только
`std::function`. Ссылки внутри сигнатуры колбэка (`std::function<void(int&)>`) приходят объектами
`Opaque`, а не `Ref`.

Нет Java reflection и совместимости с объектами Xposed, замены получателя, хуков
полей и отдельных инструкций, деоптимизации JIT и DEX-рантайма. `hook_utils` с Java reflection,
`hook_all_methods` и `hook_all_constructors` недоступны (конструкторы перехватываются по одному,
через индекс); Java `XC_MethodHook` и Java-фильтры не
поддерживаются. Режима призрака и сохранения удалённых сообщений нет.
