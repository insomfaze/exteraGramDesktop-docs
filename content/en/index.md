---
layout: home
hero:
  name: exteraGram Desktop
  text: Plugin API 1.15
  tagline: Python SDK for exteraGram Desktop plugins. Python 3.11, Windows x64.
  image:
    src: /logo.svg
    alt: exteraGram
  actions:
    - theme: brand
      text: Your first plugin
      link: ./getting-started
    - theme: alt
      text: What's new in 1.15
      link: ./whats-new
    - theme: alt
      text: API reference
      link: ./api-reference
features:
  - title: "Your first plugin"
    details: "The .plugin format, metainfo.json, packaging and installation"
    link: ./getting-started
  - title: "Publishing to the catalog"
    details: "Sending a plugin through the bot, automatic check, review and updates"
    link: ./publishing
  - title: "Hooks and lifecycle"
    details: "Outgoing messages, incoming updates, requests, HookResult"
    link: ./hooks
  - title: "Accounts and messages"
    details: "Sending and editing messages, files, formatting"
    link: ./client
  - title: "Settings and interface"
    details: "Plugin settings page, dialogs, toasts, menus"
    link: ./settings-and-ui
  - title: "Helper modules"
    details: "Files, logging, queues, background tasks"
    link: ./utilities
  - title: "MTProto"
    details: "The whole Telegram API schema, requests and responses"
    link: ./mtproto
  - title: "Native services"
    details: "Client data model, events, files, URLs"
    link: ./native-services
  - title: "Platform SDK"
    details: "Update observers and document storage"
    link: ./platform-sdk
  - title: "exteraHook C++"
    details: "Intercepting client functions from Python"
    link: ./hook-engine
  - title: "Memory ownership"
    details: "Lifetime of client objects, keep, scope, native.new"
    link: ./memory-ownership
  - title: "Faults and compatibility"
    details: "Native fault isolation and client version checks"
    link: ./native-safety
  - title: "IDE autocompletion"
    details: "Stubs for the SDK and client classes"
    link: ./native-stubs
  - title: "exteraHook C++ recipes"
    details: "Ready-made patterns for working with client objects"
    link: ./native-cookbook
  - title: "extera.widgets"
    details: "Native components in menus, settings and profiles"
    link: ./native-ui
  - title: "extera.graphics"
    details: "Canvas, windows, overlays and events"
    link: ./graphics
  - title: "extera.pages"
    details: "Custom pages and message pages in the main window"
    link: ./pages
  - title: "extera.menus"
    details: "Custom items in client menus"
    link: ./menus
  - title: "extera.qt"
    details: "Qt objects, signals, events and painting"
    link: ./qt-bridge
  - title: "extera.text"
    details: "Inline elements in message text"
    link: ./text-decorations
  - title: "extera.extensions"
    details: "DLL extensions with a stable C ABI"
    link: ./native-extensions
  - title: "extera.memory"
    details: "Trusted access to process memory"
    link: ./memory-api
  - title: "Plugin Inspector"
    details: "Profiling, errors and hot reload"
    link: ./plugin-inspector
  - title: "The extera namespace"
    details: "Services, commands, events and Store"
    link: ./extensibility
  - title: "API reference"
    details: "Every public definition of the SDK"
    link: ./api-reference
---

## Where to start

1. [Your first plugin](./getting-started.md): the archive, `metainfo.json`, code, installation and debugging.
2. [Hooks and lifecycle](./hooks.md): how a plugin reacts to messages and events.
3. [Settings and interface](./settings-and-ui.md): settings page, dialogs, menu items.
4. [Publishing to the catalog](./publishing.md): how to publish a plugin so people can install it in one click.

Going deeper, when you need to change the client itself: [exteraHook C++](./hook-engine.md),
[extera.widgets](./native-ui.md), [extera.graphics](./graphics.md).

## Good to know

- **A plugin is trusted code.** It runs inside the client with the user's rights: it can access files,
  the network and the accounts. There is no sandbox. That is why the client shows what a plugin gets access
  to when it is installed, and plugins in the [catalog](./publishing.md) are reviewed by hand.
- **Hooks and UI callbacks run on the UI thread.** Move network, disk and long computations to a background
  queue (`client_utils.run_on_queue`), otherwise the client window will stutter.
- **Check capabilities, not the version number:** `extera.get_capabilities()` returns a dict of enabled
  features.
- **Unavailable features do not pretend to work.** If something does not exist on Desktop, it raises
  `UnsupportedAPIError`.
- **exteraGram Android plugins** do not run as is: there is no Java, Xposed or Android View here. Modules
  with the same names (`base_plugin`, `android_utils`, `client_utils`, `ui.settings`) exist, so porting
  usually means replacing the Android-specific parts.

## Licenses

The client is based on Telegram Desktop. Text parsers, lifecycle and settings forms were ported from the
[exteraGram Android SDK](https://github.com/exteraSquad/exteraGram); the original notices, `SDK_LICENSE`
and `SDK_ADDITIONAL_TERMS.md` are in the SDK folder.

The documentation is also available in [Russian](/).
