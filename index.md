---
title: "Главная"
nav_order: 1
permalink: /
---

<div class="ex-hero" markdown="0">
  <img class="ex-hero-logo" src="{{ '/assets/images/logo.svg' | relative_url }}" alt="" width="68" height="68">
  <h1>exteraGram Desktop <span>Plugin API</span></h1>
  <p class="ex-lead">Python SDK для плагинов exteraGram Desktop: хуки отправки и обновлений, MTProto, нативный интерфейс, перехват функций клиента и Qt-мост.</p>
  <div class="ex-hero-actions">
    <a class="btn btn-primary" href="{{ 'getting-started.html' | relative_url }}">Первый плагин</a>
    <a class="btn btn-outline" href="{{ 'api-reference.html' | relative_url }}">Справочник API</a>
  </div>
  <div class="ex-meta"><span>SDK <b>1.12</b></span><span>Python <b>3.11</b></span><span>Windows x64</span></div>
</div>

Это Python 3.11 SDK для Windows-версии клиента, а не Android runtime: Java, Xposed и Android View в него не встроены. Плагины для Android нужно адаптировать.

<div class="ex-index" markdown="0">
  <div>
    <h3>Начало</h3>
    <ul>
      <li><a href="{{ 'getting-started.html' | relative_url }}">Первый плагин<small>Формат .plugin, metainfo и установка</small></a></li>
      <li><a href="{{ 'hooks.html' | relative_url }}">Хуки и жизненный цикл<small>Отправка, обновления, запросы, результаты</small></a></li>
      <li><a href="{{ 'client.html' | relative_url }}">Аккаунты и сообщения<small>Сообщения, файлы, форматирование</small></a></li>
      <li><a href="{{ 'settings-and-ui.html' | relative_url }}">Настройки и интерфейс<small>Экран настроек, диалоги, меню</small></a></li>
      <li><a href="{{ 'utilities.html' | relative_url }}">Вспомогательные модули<small>Файлы, логи, очереди</small></a></li>
    </ul>
  </div>
  <div>
    <h3>Данные и сеть</h3>
    <ul>
      <li><a href="{{ 'mtproto.html' | relative_url }}">MTProto<small>Полная схема, запросы и ответы</small></a></li>
      <li><a href="{{ 'native-services.html' | relative_url }}">Нативные сервисы<small>Модель данных, события, файлы, URL</small></a></li>
      <li><a href="{{ 'platform-sdk.html' | relative_url }}">Platform SDK<small>Наблюдатели и хранилище</small></a></li>
      <li><a href="{{ 'local-pins.html' | relative_url }}">Локальные закрепления<small>UnlimPinnedChats на Desktop</small></a></li>
    </ul>
  </div>
  <div>
    <h3>Платформа 1.12</h3>
    <ul>
      <li><a href="{{ 'hook-engine.html' | relative_url }}">exteraHook C++<small>Перехват функций клиента</small></a></li>
      <li><a href="{{ 'qt-bridge.html' | relative_url }}">extera.qt<small>Виджеты, сигналы, рисование</small></a></li>
      <li><a href="{{ 'text-decorations.html' | relative_url }}">extera.text<small>Элементы в тексте сообщений</small></a></li>
      <li><a href="{{ 'native-extensions.html' | relative_url }}">extera.extensions<small>DLL-расширения с C ABI</small></a></li>
      <li><a href="{{ 'memory-api.html' | relative_url }}">extera.memory<small>Доверенный доступ к памяти</small></a></li>
      <li><a href="{{ 'plugin-inspector.html' | relative_url }}">Plugin Inspector<small>Профилирование и hot reload</small></a></li>
    </ul>
  </div>
  <div>
    <h3>Справка</h3>
    <ul>
      <li><a href="{{ 'api-reference.html' | relative_url }}">Справочник API<small>Все публичные определения SDK</small></a></li>
      <li><a href="{{ 'extensibility.html' | relative_url }}">Namespace extera<small>Ядро расширений и панели</small></a></li>
      <li><a href="{{ 'native-bridge.html' | relative_url }}">Нативный мост<small>Граница Python и C++</small></a></li>
      <li><a href="{{ 'exterahook-analysis.html' | relative_url }}">exteraHook Android → Desktop<small>Что совпадает и что нет</small></a></li>
    </ul>
  </div>
</div>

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
