---
layout: home
hero:
  name: exteraGram Desktop
  text: Plugin API 1.15
  tagline: Python SDK для плагинов exteraGram Desktop. Python 3.11, Windows x64.
  image:
    src: /logo.svg
    alt: exteraGram
  actions:
    - theme: brand
      text: Первый плагин
      link: ./getting-started
    - theme: alt
      text: Что нового в 1.15
      link: ./whats-new
    - theme: alt
      text: Справочник API
      link: ./api-reference
features:
  - title: "Первый плагин"
    details: "Формат .plugin, metainfo.json, упаковка и установка"
    link: ./getting-started
  - title: "Публикация в каталоге"
    details: "Отправка через бота, автопроверка, ручная проверка и обновления"
    link: ./publishing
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
  - title: "Владение памятью"
    details: "Время жизни объектов клиента, keep, scope, native.new"
    link: ./memory-ownership
  - title: "Сбои и совместимость"
    details: "Изоляция нативных сбоев и проверка версий клиента"
    link: ./native-safety
  - title: "Автодополнение в IDE"
    details: "Стабы SDK и классов клиента"
    link: ./native-stubs
  - title: "Рецепты exteraHook C++"
    details: "Готовые схемы работы с объектами клиента"
    link: ./native-cookbook
  - title: "extera.widgets"
    details: "Нативные компоненты в меню, настройках и профиле"
    link: ./native-ui
  - title: "extera.graphics"
    details: "Холст, окна, оверлеи и события"
    link: ./graphics
  - title: "extera.pages"
    details: "Свои страницы и страницы сообщений в главном окне"
    link: ./pages
  - title: "extera.menus"
    details: "Свои пункты в меню клиента"
    link: ./menus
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

## С чего начать

1. [Первый плагин](./getting-started.md): архив, `metainfo.json`, код, установка и отладка.
2. [Хуки и жизненный цикл](./hooks.md): как плагин реагирует на сообщения и события.
3. [Настройки и интерфейс](./settings-and-ui.md): страница настроек, диалоги, пункты меню.
4. [Публикация в каталоге](./publishing.md): как выложить плагин, чтобы его ставили в один клик.

Глубже, когда понадобится менять сам клиент: [exteraHook C++](./hook-engine.md), [extera.widgets](./native-ui.md),
[extera.graphics](./graphics.md).

## Что важно знать

- **Плагин — доверенный код.** Он работает внутри клиента с правами пользователя: у него есть доступ к
  файлам, сети и аккаунтам. Песочницы нет. Поэтому клиент показывает при установке, к чему плагин получает
  доступ, а плагины из [каталога](./publishing.md) проверяются вручную.
- **Хуки и колбэки интерфейса выполняются в UI-потоке.** Сеть, диск и долгие вычисления выносите в фоновую
  очередь (`client_utils.run_on_queue`), иначе окно клиента будет подвисать.
- **Проверяйте возможности, а не номер версии:** `extera.get_capabilities()` возвращает словарь
  включённых функций.
- **Недоступное не притворяется рабочим.** Если функции нет на Desktop, она выбрасывает
  `UnsupportedAPIError`.
- **Плагины для exteraGram Android** напрямую не запускаются: Java, Xposed и Android View здесь нет. Модули
  с теми же именами (`base_plugin`, `android_utils`, `client_utils`, `ui.settings`) есть, поэтому перенос
  обычно сводится к замене Android-специфичных частей.

## Лицензии

Клиент основан на Telegram Desktop. Парсеры текста, lifecycle и формы настроек перенесены из
[exteraGram Android SDK](https://github.com/exteraSquad/exteraGram); исходные уведомления, `SDK_LICENSE`
и `SDK_ADDITIONAL_TERMS.md` лежат в каталоге SDK.

Документация на английском: [English](/en/).
