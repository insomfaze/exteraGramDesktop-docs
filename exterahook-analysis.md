---
title: "exteraHook Android → Desktop"
nav_order: 17
---

# Разбор exteraHook и последствия для Desktop SDK

Проверен локальный clone `exteraHook/`, commit `a7e555041c0556c0a9a07dfef025d0fba9d13aa9` (2026-11-30).
Репозиторий: https://github.com/exteraSquad/exteraHook . Чужие инструкции из README не исполнялись;
изучены исходники, документация и API snapshot. Android-сборка не запускалась. Код upstream в Desktop не копировался.

## Что это за API

Это движок перехвата методов внутри собственного Android-процесса, а не API моделей Telegram.
Публичная точка входа `com.exteragram.hook.ExteraHook`, совместимость со старым кодом —
`de.robv.android.xposed.XposedBridge`/`XC_MethodHook`/`XC_MethodReplacement`.

| Механизм | Реальная функция |
| --- | --- |
| hook(target).before | Менять аргументы, вернуть результат или исключение до оригинала |
| hook(target).after | Обрабатывать/заменять результат или исключение после вызова |
| hook(target).replace | Заменить реализацию вызова |
| hook(target).intercept | Управлять цепочкой; proceed вызывает следующие хуки/оригинал |
| Chain.proceed(args), proceedWith(receiver,args) | Другие аргументы/получатель; возможны повторные вызовы |
| invokeOriginal | Вызвать оригинальную реализацию через движок |
| priority, errorPolicy | Порядок хуков, изоляция ошибки или явная передача вызывающему |
| HookHandle.unhook/close, isActive | Управление установленным хуком |
| Xposed hookAllMethods/hookAllConstructors | Установка на набор методов/конструкторов |
| Experimental partial hooks | Конкретное место вызова, чтение/запись поля, выбранная DEX-инструкция |
| Runtime helpers | Деоптимизация, выделение Java-объекта без конструктора, вызов конструктора и др. |

Partial hooks явно экспериментальные. В ChainImpl сбой после уже выполненного proceed не приводит
к безусловному второму вызову оригинала: сохраняются последний результат/исключение. Это важная
семантика для действий с побочными эффектами.

## Как это работает

1. Java/Kotlin reflection находит Member: метод или конструктор Android/Telegram-класса.
2. Python-плагины через Chaquopy могут обращаться к этим Java-классам и Xposed-compatible API.
3. HookEngine управляет записями/приоритетами/interceptor chain.
4. JNI backend использует LSPlant, связанный с Android ART. ShadowHook применяется для native inline hooks.
5. Partial engine переписывает DEX; отдельные механизмы учитывают JIT/inlining и ускоряют оригинальные вызовы.

В текущем проекте upstream заявлены Android API24+, ARMv7 и ARM64. Это не Windows x64 библиотека.
Hidden API restrictions, profile saver, libart и DEX относятся к Android runtime, которого в нашем клиенте нет.
Движок также имеет blacklist целей: даже upstream не обещает перехватывать буквально всё.

## Где была ошибка в нашем плане

Мы развивали преимущественно предметный API: профиль, меню, черновики, модели и окна.
Он полезен для удобства и совместимости, но не заменяет методные хуки. В нашем SDK
`hook_utils.find_class/get_method/get_private_field` и `BasePlugin.hook_method/hook_all_methods`
сейчас явно вызывают UnsupportedAPIError. Нельзя считать их реализованными из-за наличия имени функции.

Гибкость Android-плагинов получается из сочетания **hook engine + reflection + прямой доступ
к классам Android-клиента + предметные helpers**, а не из одного большого перечня helper-функций.
Streaks дополнительно загружает собственный DEX; даже аналог hook engine сам по себе не запустит этот DEX на ПК.

## Исправленный порядок разработки (исходное предложение)

1. Общий движок hook chain: before/after/replace/intercept, аргументы/результат/ошибка, proceed/original,
   приоритеты, отмена, lifecycle, явные политики ошибок. Проверить исключения и повторные вызовы оригинала.
2. Реестр доступных native targets с описанием сигнатур, потоков, изменяемых аргументов и версий.
   Реальные мосты в C++/Qt; реестр без вызовов из клиента не будет считаться готовой интеграцией.
3. Расширяемые native handles для объектов с проверкой сессии/жизни и контролируемыми свойствами/методами.
   Не выдавать временные указатели QWidget/PeerData как бессрочные Python-объекты.
4. Встраиваемые UI surfaces и рендеринг: compose/header/profile/chat-list/message, компоненты и ресурсы.
5. Предметные helpers поверх общего механизма, compat adapters и тестирование разнородными плагинами.

Для полного перехвата произвольных скомпилированных C++ функций пришлось бы отдельно решать native ABI,
поиск целей, inlining и lifetime аргументов. Это существенно другой backend, не перенос Android LSPlant.
Назвать список из нескольких вручную подключённых targets «перехватом любого C++ метода» нельзя.
Python monkey patching тоже не перехватывает нативные C++ вызовы автоматически.

Сохранить пользовательское ограничение: не реализовывать ghost mode, хранение удалённых сообщений и
обходы ограничений Telegram. Не менять содержимое Android/reference checkout ради Desktop-реализации.

## Полный путь вызова в Android (проверено по исходникам 2026-12-01)

exteraHook `a7e5550`, exteraGram `b4d852f` (локальные clone, только чтение):

1. Плагин: `self.hook_method(method, MyHook(), priority)` — `exteraGram/plugins-pysdk/src/base_plugin.py:834`.
   `method` плагин получает сам через Java reflection Chaquopy (`hook_utils.get_method`, `hook_utils.py:144`,
   `getDeclaredMethod`); это возможности Chaquopy/Java, а не exteraHook.
2. SDK оборачивает Python-объект в Kotlin `PyMethodHook`
   (`TMessagesProj/src/full/java/com/exteragram/messenger/plugins/xposed/PyMethodHook.kt`),
   который вызывает `before_hooked_method`/`after_hooked_method` (имена — `PluginsConstants.kt:91-93`).
3. `XposedBridge.hookMethod` (`exteraHook/hook-core/src/main/java/de/robv/android/xposed/XposedBridge.java:85`) →
   `ExteraHook.hook(method).priority(callback.priority).intercept(XposedInterceptor)` (`ExteraHook.kt:26`, `XposedInterceptor.java`).
4. `HookEngine.install` (`engine/HookEngine.kt`): одна `HookRecord` на `Member`; следующий хук только добавляется в цепочку.
   Первый вызывает `backend.install(Trampoline(record), member)` → `runtime/JniHookBackend.kt:144` → `NativeBindings.hook0` →
   `cpp/jni/natives.cpp:75 lsplant::Hook`. ShadowHook (`cpp/backend/inline_hooker.cpp`) даёт LSPlant inline-хуки внутренних функций ART.
5. Вызов метода: `Trampoline.callback` → `HookRecord.dispatch` (`HookRecord.kt:133`, thisObject = args[0] у нестатических) →
   `ChainImpl.run` → `XposedInterceptor.intercept` → Python → `chain.proceedWith` → `HookRecord.proceedTerminal` → backup-метод.
6. Учёт: `PluginsController.addXposedHook(pluginId, unhook)` (`base_plugin.py:858`, `PluginsController.kt:736`);
   выгрузка плагина вызывает `removeHooksByPluginId` (`PluginsController.kt:441, 779`) → `unhook()` → `HookEngine.remove`,
   который снимает backend-хук, когда в записи не осталось элементов.

Граница ответственности: exteraHook — цепочка, приоритеты, ошибки, Xposed-совместимость, бэкенд ART (LSPlant/ShadowHook),
partial DEX-хуки, конструкторы через `HookRuntime`. Клиент exteraGram — Python SDK, Chaquopy (Java-объекты в Python,
reflection, поля), учёт хуков по плагину и их снятие при выгрузке.

## Соответствие Android → Desktop exteraHook C++ (SDK 1.11)

Desktop-пути: SDK `tdesktop/Telegram/SourceFiles/plugins/sdk/`, движок `tools/exterahook_cpp/`, клиент
`tdesktop/Telegram/SourceFiles/plugins/plugins_native_hooks.cpp`. «Изол.» — изолированный нативный тест;
«SDK» — `sdk_native_test` (настоящий Python, настоящий SDK, `BasePlugin._invoke_plugin_load/unload`, настоящий Detours-патч);
«GUI» — ручная проверка в клиенте.

| Android вызов | Наблюдаемое поведение (источник) | Desktop эквивалент | Чем проверено / чего нет |
| --- | --- | --- | --- |
| `hook_utils.get_method(cls, name, *types)` | Любой Java-метод по reflection, перегрузка по типам (`hook_utils.py:144`) | `extera.native.find_method(name)`, `methods(pattern)` — только функции, объявленные C++-хостом; перегрузки = разные имена | SDK `test_discovery_*`. В клиенте нет поиска по PDB: Debug PDB — FASTLINK, первый поиск ~96 с и 0.9–1.4 ГБ. PDB-поиск и разные ID перегрузок — изол. `scalar_patch_test` |
| `XposedBridge.hookMethod` / `ExteraHook.hook(m)` | Одна `HookRecord`/трамплин на метод (`HookEngine.install`) | `hooks.hook("native:<name>")`, `BasePlugin.hook_method(find_method(..), MethodHook())`; один Detours-патч на функцию (`HostTargets::install`) | SDK `test_two_plugins_priorities_one_physical_patch` (`attached()==1`) |
| Порядок, `priority` | По убыванию приоритета, затем порядок установки (`HookRecord.kt:295`) | `_registry.snapshot`: `(-priority, token)`; по умолчанию 50, как `Priority.DEFAULT` | SDK: фактический порядок `A.before, B.before, B.after, A.after` |
| `before` + `returnEarly`/`throwEarly`; Xposed `setResult` в before | Оригинал и младшие хуки пропускаются (`Interceptors.before`) | `Call.return_early/throw_early`; `MethodHookParam.setResult` в `before_hooked_method` | SDK `test_early_return_skips_original` (счётчик не изменился), `test_android_style_*` |
| Изменение `param.args`, `proceed(args)` | Новые аргументы уходят дальше (`proceedWith`) | `call.args[i]=...`, `chain.proceed(*args)`; C++ original получает изменённые значения | SDK `test_argument_and_result_changes` (2+3 → 26), демо `· exteraHook C++` |
| `after` + `setResult/setThrowable` | Замена результата/исключения (`Interceptors.after`) | `Call.set_result`, `MethodHookParam.setResult` в after | SDK; демо-плагин без изменений (`#1`, `#2`) |
| `replace` / `XC_MethodReplacement` | Оригинал не вызывается | `.replace(cb)`, `MethodReplacement.replace_hooked_method(param)` | SDK `test_android_style_method_hook_and_replacement` |
| Повторный `proceed()` | Разрешён: оригинал исполняется повторно (`ChainImpl.proceedWith` без запрета) | **Намеренно иначе**: нативный original одноразовый, второй вызов → `RepeatedOriginalError`, хост возвращает сохранённый результат | SDK `test_repeated_original_executes_once` (тело исполнено 1 раз); изол. `scalar/qt_value_patch_test` |
| Сохранённый `chain`/original после возврата | Java-объект остаётся вызываемым | Отклоняется (`ExpiredChainError`; C++ token истёк) | SDK `test_retained_original_expires`; изол. |
| original из другого потока | Допустим в Java | Отклоняется | SDK `test_original_from_other_thread_rejected` |
| Исключение после original, `ISOLATE` | Сохраняется последний результат, без второго вызова (`ChainImpl.run`) | То же в цепочке; на C++-границе исключение никогда не уходит вызывающему: используется результат original или он исполняется ровно один раз | SDK `test_exception_after_original_keeps_its_result`, `test_wrong_result_type_falls_back_without_replay` |
| `PROPAGATE` / `throwToCaller` | Java-исключение у вызывающего | **Не переносимо** через C++-границу (функция без контракта исключений) → результат original | SDK; ограничение задокументировано |
| `thisObject` | Реальный Java-объект (`HookRecord.dispatch`) | Свободные функции: `None`. QObject-методы: временный `(session,id)`, повторная проверка жизни/потока перед original, подмена получателя запрещена | Изол. `qobject_method_test` (2 экземпляра, удаление, смена потока, retarget). В SDK/клиенте QObject-целей пока нет |
| Проверка типа результата | `checkResult`, `ensureValidPrimitiveResult` | Строгие кодеки: bool≠int, `str`↔`QString` (включая NUL), `bytes`↔`QByteArray`; неверный тип → результат original | SDK, изол. `qt_*` |
| `unhook()` / выгрузка | Снятие сразу; последний элемент снимает backend-хук | `HookHandle.unhook` → `extera.native._sync` → `HostTargets::remove`; если цель исполняется — физическое снятие откладывается до `collect()` в UI-таймере | SDK `test_plugin_unloads_itself_inside_callback`, `test_rearm_retiring_target_inside_callback` |
| `removeHooksByPluginId` | Все хуки плагина при выгрузке | lifecycle scope плагина (`_invoke_plugin_unload`) | SDK `test_reload_new_plugin_version`, демо (выкл/вкл без перезапуска) |
| `isHooked` | Есть ли запись | `NativeMethod.installed` | SDK |
| Конструкторы, `allocateInstance`, `invokeConstructor` | Поддержаны (`HookEngine.validate`, `services/constructor_invoker.cpp`) | Нет | — |
| Поля, partial hooks (callSite/fieldRead/Write/instruction) | Поля — Chaquopy/reflection; partial — DEX-патчинг (`partial/`) | Нет | — |
| `deoptimize` (ART JIT inline) | Сброс встроенного кода | Аналога нет; цель обязана быть отдельным телом (Debug `/Od /Ob0`) | Release не проверялся |
| Потоки | Хуки работают в любом потоке | Цели объявлены хостом как UI-only; вызовы из других потоков обходят Python; установка не из UI-потока отклоняется | SDK `test_foreign_thread_bypasses_hooks`, `test_install_outside_owner_thread_rejected` |

### Совместимость Android-плагинов

Имена и порядок вызовов сохранены (`hook_method`, `MethodHook.before_hooked_method/after_hooked_method`,
`param.args`, `param.setResult/getResult/setThrowable/getThrowable`, `MethodReplacement`, `unhook_method`,
приоритет по умолчанию 50). Сам Android-плагин без изменений не запустится: он импортирует Java-классы
(`from java import jclass`, `org.telegram.*`, `com.exteragram.*`, Xposed) через Chaquopy и ищет цели по
Java reflection. На Desktop нужно заменить поиск цели на `extera.native.find_method(...)` и работу с
Java-объектами — на Desktop API. Функция должна быть объявлена хостом.

### Оставшиеся расхождения по приоритету (что мешает переносу реальных плагинов)

1. **Набор целей.** Android-плагин хукает любой метод клиента, найденный reflection; на Desktop каждая функция
   объявляется в C++ и требует пересборки клиента. Блокирует почти все плагины, меняющие поведение клиента
   (Android UnlimPinnedChats-1.0.eaf хукает `MessagesController.pinDialog/reorderPinnedDialogs/sortDialogs/`
   `unpinAllDialogsExceptNew` через `hook_method`/`hook_all_methods` и пишет поля `maxPinnedDialogsCount*`;
   Desktop-порт поэтому потребовал отдельной нативной поддержки local pins, см. local-pins.md).
   **Частично решено (SDK 1.11):** индекс символов после сборки даёт ~358 тыс. функций без объявления в C++,
   включая методы с непрозрачным `this` (например, `Data::Session::pinnedChatsLimit`). Остаются функции вне
   UI-политики, шаблонные функции, конструкторы, результаты неизвестных классов и склеенные линкером тела.
2. **Методы с получателем (`thisObject`).** Логика Telegram Desktop — в основном методы классов (HistoryWidget,
   Data::Session, PeerData, HistoryItem). QObject-методы с временными handle проверены только изолированно;
   для не-QObject классов нужна модель времени жизни. Блокирует плагины рендеринга сообщений, списка чатов, профилей.
3. **Типы аргументов/результатов.** Сейчас скаляры, QString, QByteArray. Нет TextWithEntities, QImage,
   `not_null<T*>`, контейнеров, rpl-потоков. Блокирует форматирование текста, бейджи, медиа-плагины.
4. **Поля и произвольные объекты.** На Android поля читаются/пишутся через Chaquopy/reflection
   (`get_private_field`; UnlimPinnedChats меняет поля лимитов).
   Аналога нет; нужны явные accessor'ы или описанные хостом свойства.
5. **Потоки.** Хуки работают только для UI-потока. Сетевые/фоновые функции требуют координации всех потоков
   при установке патча; MTProto частично закрыт контрактными целями SDK (request/update hooks).
6. **Конструкторы и partial-хуки** (call site, чтение/запись поля, строковые константы) — нужны продвинутым плагинам.
7. **Семантика original/исключений.** Повторный `proceed` и проброс исключения вызывающему намеренно не перенесены;
   редкие плагины на это полагаются.
8. **Release.** Проверен только Debug (`/Od /Ob0`). В оптимизированной сборке объявленная функция должна иметь
   собственное тело (noinline, без ICF); не проверялось.

## Проверенные источники

Все пути ниже относятся к upstream commit `a7e555041c0556c0a9a07dfef025d0fba9d13aa9`:

- [ExteraHook.kt](https://github.com/exteraSquad/exteraHook/blob/a7e555041c0556c0a9a07dfef025d0fba9d13aa9/hook-core/src/main/java/com/exteragram/hook/ExteraHook.kt)
- [Chain.kt](https://github.com/exteraSquad/exteraHook/blob/a7e555041c0556c0a9a07dfef025d0fba9d13aa9/hook-core/src/main/java/com/exteragram/hook/Chain.kt)
- [HookTypes.kt](https://github.com/exteraSquad/exteraHook/blob/a7e555041c0556c0a9a07dfef025d0fba9d13aa9/hook-core/src/main/java/com/exteragram/hook/HookTypes.kt)
- [ChainImpl.kt](https://github.com/exteraSquad/exteraHook/blob/a7e555041c0556c0a9a07dfef025d0fba9d13aa9/hook-core/src/main/java/com/exteragram/hook/engine/ChainImpl.kt)
- [Xposed API snapshot](https://github.com/exteraSquad/exteraHook/blob/a7e555041c0556c0a9a07dfef025d0fba9d13aa9/hook-core/api/xposed-compat.api)
- [Host integration](https://github.com/exteraSquad/exteraHook/blob/a7e555041c0556c0a9a07dfef025d0fba9d13aa9/docs/host-integration.md)
- [Target blacklist](https://github.com/exteraSquad/exteraHook/blob/a7e555041c0556c0a9a07dfef025d0fba9d13aa9/hook-core/src/main/cpp/policy/target_blacklist.cpp)

Лицензии/условия сохранены в reference clone. При использовании upstream-кода отдельно соблюдать
COPYING.LESSER, ADDITIONAL_TERMS и NOTICE; в этой работе код в Desktop не заимствован.
