---
layout: home
hero:
  name: exteraGram Desktop
  text: Plugin API 1.15 · превью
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

::: warning Предварительная версия
Документация SDK 1.15, который ещё не вышел: описанное здесь появится в следующей сборке клиента. Список изменений — в разделе [Обновления](./whats-new.md). Текущий релиз описан на [основной странице](/).
:::

Это Python 3.11 SDK для Windows-версии клиента. Android runtime в него не входит: Java, Xposed и Android View недоступны, плагины для Android нужно адаптировать.

## Что важно знать

- Плагин — доверенный код. Он работает в процессе клиента с правами пользователя: у него есть доступ к
  файлам и сети. Песочницы нет, поэтому устанавливайте плагины только из источников, которым доверяете.
- Хуки и колбэки интерфейса выполняются в UI-потоке. Сеть, диск и долгие вычисления выносите в фоновые
  очереди (`client_utils.run_on_queue`), иначе клиент будет зависать.
- Проверяйте возможности клиента через `extera.get_capabilities()`, а не по номеру версии.
- Если функция недоступна на Desktop, она завершается ошибкой `UnsupportedAPIError` и не притворяется
  рабочей.
- Режима призрака, сохранения удалённых сообщений и обхода ограничений Telegram в SDK нет.

## Лицензии

Клиент основан на Telegram Desktop. Парсеры текста, lifecycle и формы настроек перенесены из
[exteraGram Android SDK](https://github.com/exteraSquad/exteraGram); исходные уведомления, `SDK_LICENSE`
и `SDK_ADDITIONAL_TERMS.md` лежат в каталоге SDK.
