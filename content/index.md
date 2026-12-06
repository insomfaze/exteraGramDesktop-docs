---
layout: home
hero:
  name: exteraGram Desktop
  text: Plugin API
  tagline: Python SDK для плагинов exteraGram Desktop. SDK 1.12, Python 3.11, Windows x64.
  image:
    src: /logo.svg
    alt: exteraGram
  actions:
    - theme: brand
      text: Первый плагин
      link: ./getting-started
    - theme: alt
      text: Справочник API
      link: ./api-reference
features:
  - title: "Первый плагин"
    details: "Формат .plugin, metainfo.json, упаковка и установка"
    link: ./getting-started
  - title: "Хуки и жизненный цикл"
    details: "Отправка сообщений, входящие обновления, запросы, HookResult"
    link: ./hooks
  - title: "Аккаунты и сообщения"
    details: "Отправка и редактирование сообщений, файлы, форматирование"
    link: ./client
  - title: "Настройки и интерфейс"
    details: "Страница настроек плагина, диалоги, toast, меню"
    link: ./settings-and-ui
  - title: "Вспомогательные модули"
    details: "Файлы, логирование, очереди, фоновые задачи"
    link: ./utilities
  - title: "MTProto"
    details: "Вся схема Telegram API, запросы и ответы"
    link: ./mtproto
  - title: "Нативные сервисы"
    details: "Модель данных клиента, события, файлы, URL"
    link: ./native-services
  - title: "Platform SDK"
    details: "Наблюдатели обновлений и хранилище документов"
    link: ./platform-sdk
  - title: "exteraHook C++"
    details: "Перехват функций клиента из Python"
    link: ./hook-engine
  - title: "extera.qt"
    details: "Qt-объекты, сигналы, события и рисование"
    link: ./qt-bridge
  - title: "extera.text"
    details: "Встроенные элементы в тексте сообщений"
    link: ./text-decorations
  - title: "extera.extensions"
    details: "DLL-расширения со стабильным C ABI"
    link: ./native-extensions
  - title: "extera.memory"
    details: "Доверенный доступ к памяти процесса"
    link: ./memory-api
  - title: "Plugin Inspector"
    details: "Профилирование, ошибки и hot reload"
    link: ./plugin-inspector
  - title: "Namespace extera"
    details: "Сервисы, команды, события и Store"
    link: ./extensibility
  - title: "Справочник API"
    details: "Все публичные определения SDK"
    link: ./api-reference
---

Это Python 3.11 SDK для Windows-версии клиента. Android runtime в него не входит: Java, Xposed и Android View недоступны, плагины для Android нужно адаптировать.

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
