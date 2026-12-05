---
title: "Главная"
nav_order: 1
permalink: /
---

# exteraGram Desktop Plugin API 1.12

Документация описывает Python SDK плагинов exteraGram Desktop и его нативный мост C++/Qt.
Это Python 3.11 SDK для Windows-версии клиента. Это не Android runtime: Java, Xposed и Android View в него не встроены.

- [exteraHook C++ — движок хуков Desktop](hook-engine.md)
- [Встроенные объекты в тексте сообщений (extera.text)](text-decorations.md)
- [Qt-мост: объекты, сигналы, события, рисование (extera.qt)](qt-bridge.md)
- [Нативные расширения: DLL плагина со стабильным C ABI (extera.extensions)](native-extensions.md)
- [Доверенный доступ к памяти (extera.memory)](memory-api.md)
- [Plugin Inspector, профилирование и hot reload (extera.diagnostics)](plugin-inspector.md)
- [exteraHook Android → Desktop: путь вызова и соответствие](exterahook-analysis.md)
- [Platform SDK: данные, наблюдатели, хранилище и карта покрытия](platform-sdk.md)
- [Namespace extera: ядро расширений и план развития](extensibility.md)
- [Первый плагин и установка](getting-started.md)
- [Хуки, результаты и жизненный цикл](hooks.md)
- [Аккаунты, сообщения, файлы и форматирование](client.md)
- [MTProto: полная схема, запросы и ответы](mtproto.md)
- [Нативные данные, меню, события, файлы и URL](native-services.md)
- [Настройки и нативный интерфейс](settings-and-ui.md)
- [Файлы, логи и вспомогательные модули](utilities.md)
- [Локальные закрепления и UnlimPinnedChats](local-pins.md)
- [Полный справочник публичных определений Desktop](api-reference.md)
- [Нативный мост и ограничения](native-bridge.md)

## Что перенесено

Переносимые части SDK: файловые функции, HTML/Markdown-парсеры, объекты entities, JSON-настройки,
логирование, контексты аккаунтов, управляемые callbacks, lifecycle и последовательные фоновые очереди.
Нативные интеграции: замена/отмена исходящего текста, полные TL updates/контейнеры, запросы MTProto
по схеме клиента, pre/post hooks, отправка и редактирование текста/медиа, loaded-model queries,
стандартные настройки, меню сообщений/чатов/профиля/главное меню, наблюдатели событий, clipboard,
toast с действием/Undo, диалоги со списком/прогрессом, перехват открытий файлов и URL tg/internal.

## Что не перенесено

Java controllers заменяются отдельными Desktop-сервисами с другим контрактом. Xposed/reflection/Dex,
Android View/UItem factories, Android resources/Lottie/theme keys и Android remote debugger
не входят в SDK. Метод может присутствовать для диагностики,
но поднимать `UnsupportedAPIError`. Это не считается рабочей реализацией.

Не все параметры Android-методов поддержаны. Смотрите статус каждой операции в справочнике.
Неизвестные параметры отправки отклоняются, а не молча игнорируются.

## Лицензии и происхождение

Desktop-клиент основан на Telegram Desktop, а переносимые парсеры, lifecycle и формы настроек —
на [exteraGram Android SDK](https://github.com/exteraSquad/exteraGram).
Сохранены исходные notices, `SDK_LICENSE` и `SDK_ADDITIONAL_TERMS.md` в каталоге SDK.
Desktop-перенос отличается от исходной Android-версии и не заявляет её поддержку всех API.
