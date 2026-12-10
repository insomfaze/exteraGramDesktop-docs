// Structure of the documentation: one source for the sidebar, the home page,
// llms.txt and the import script. Each page is a Markdown file content/<version>/<slug>.md
// (the released version lives at the site root, content/<slug>.md).

export interface Page {
  slug: string
  title: string
  summary: string
  // English title and summary (the /en/ locale).
  titleEn: string
  summaryEn: string
  // First SDK version that has this page.
  since?: string
}

export interface Group {
  title: string
  titleEn: string
  pages: Page[]
}

// The version described at the site root. Older versions are not kept.
export const RELEASED = '1.15'

// Versions that are not released yet: reachable only by a direct link (/<version>/),
// hidden from the main navigation, the search and search engines.
export const PREVIEWS: string[] = []

export const GROUPS: Group[] = [
  {
    title: 'Начало',
    titleEn: 'Getting started',
    pages: [
      { slug: 'getting-started', title: 'Первый плагин', summary: 'Формат .plugin, metainfo.json, упаковка и установка', titleEn: 'Your first plugin', summaryEn: 'The .plugin format, metainfo.json, packaging and installation' },
      { slug: 'publishing', title: 'Публикация в каталоге', summary: 'Отправка через бота, автопроверка, ручная проверка и обновления', titleEn: 'Publishing to the catalog', summaryEn: 'Sending a plugin through the bot, automatic check, review and updates' },
      { slug: 'hooks', title: 'Хуки и жизненный цикл', summary: 'Отправка сообщений, входящие обновления, запросы, HookResult', titleEn: 'Hooks and lifecycle', summaryEn: 'Outgoing messages, incoming updates, requests, HookResult' },
      { slug: 'client', title: 'Аккаунты и сообщения', summary: 'Отправка и редактирование сообщений, файлы, форматирование', titleEn: 'Accounts and messages', summaryEn: 'Sending and editing messages, files, formatting' },
      { slug: 'settings-and-ui', title: 'Настройки и интерфейс', summary: 'Страница настроек плагина, диалоги, toast, меню', titleEn: 'Settings and interface', summaryEn: 'Plugin settings page, dialogs, toasts, menus' },
      { slug: 'utilities', title: 'Вспомогательные модули', summary: 'Файлы, логирование, очереди, фоновые задачи', titleEn: 'Helper modules', summaryEn: 'Files, logging, queues, background tasks' },
    ],
  },
  {
    title: 'Данные и сеть',
    titleEn: 'Data and network',
    pages: [
      { slug: 'mtproto', title: 'MTProto', summary: 'Вся схема Telegram API, запросы и ответы', titleEn: 'MTProto', summaryEn: 'The whole Telegram API schema, requests and responses' },
      { slug: 'native-services', title: 'Нативные сервисы', summary: 'Модель данных клиента, события, файлы, URL', titleEn: 'Native services', summaryEn: 'Client data model, events, files, URLs' },
      { slug: 'platform-sdk', title: 'Platform SDK', summary: 'Наблюдатели обновлений и хранилище документов', titleEn: 'Platform SDK', summaryEn: 'Update observers and document storage' },
    ],
  },
  {
    title: 'Платформа',
    titleEn: 'Platform',
    pages: [
      { slug: 'hook-engine', title: 'exteraHook C++', summary: 'Перехват функций клиента из Python', titleEn: 'exteraHook C++', summaryEn: 'Intercepting client functions from Python' },
      { slug: 'memory-ownership', title: 'Владение памятью', summary: 'Время жизни объектов клиента, keep, scope, native.new', since: '1.15', titleEn: 'Memory ownership', summaryEn: 'Lifetime of client objects, keep, scope, native.new' },
      { slug: 'native-safety', title: 'Сбои и совместимость', summary: 'Изоляция нативных сбоев и проверка версий клиента', since: '1.15', titleEn: 'Faults and compatibility', summaryEn: 'Native fault isolation and client version checks' },
      { slug: 'native-stubs', title: 'Автодополнение в IDE', summary: 'Стабы SDK и классов клиента', since: '1.15', titleEn: 'IDE autocompletion', summaryEn: 'Stubs for the SDK and client classes' },
      { slug: 'native-cookbook', title: 'Рецепты exteraHook C++', summary: 'Готовые схемы работы с объектами клиента', since: '1.15', titleEn: 'exteraHook C++ recipes', summaryEn: 'Ready-made patterns for working with client objects' },
      { slug: 'native-ui', title: 'extera.widgets', summary: 'Нативные компоненты в меню, настройках и профиле', since: '1.13', titleEn: 'extera.widgets', summaryEn: 'Native components in menus, settings and profiles' },
      { slug: 'graphics', title: 'extera.graphics', summary: 'Холст, окна, оверлеи и события', since: '1.13', titleEn: 'extera.graphics', summaryEn: 'Canvas, windows, overlays and events' },
      { slug: 'pages', title: 'extera.pages', summary: 'Свои страницы и страницы сообщений в главном окне', since: '1.14', titleEn: 'extera.pages', summaryEn: 'Custom pages and message pages in the main window' },
      { slug: 'menus', title: 'extera.menus', summary: 'Свои пункты в меню клиента', since: '1.14', titleEn: 'extera.menus', summaryEn: 'Custom items in client menus' },
      { slug: 'qt-bridge', title: 'extera.qt', summary: 'Qt-объекты, сигналы, события и рисование', titleEn: 'extera.qt', summaryEn: 'Qt objects, signals, events and painting' },
      { slug: 'text-decorations', title: 'extera.text', summary: 'Встроенные элементы в тексте сообщений', titleEn: 'extera.text', summaryEn: 'Inline elements in message text' },
      { slug: 'native-extensions', title: 'extera.extensions', summary: 'DLL-расширения со стабильным C ABI', titleEn: 'extera.extensions', summaryEn: 'DLL extensions with a stable C ABI' },
      { slug: 'memory-api', title: 'extera.memory', summary: 'Доверенный доступ к памяти процесса', titleEn: 'extera.memory', summaryEn: 'Trusted access to process memory' },
      { slug: 'plugin-inspector', title: 'Plugin Inspector', summary: 'Профилирование, ошибки и hot reload', titleEn: 'Plugin Inspector', summaryEn: 'Profiling, errors and hot reload' },
    ],
  },
  {
    title: 'Справка',
    titleEn: 'Reference',
    pages: [
      { slug: 'extensibility', title: 'Namespace extera', summary: 'Сервисы, команды, события и Store', titleEn: 'The extera namespace', summaryEn: 'Services, commands, events and Store' },
      { slug: 'api-reference', title: 'Справочник API', summary: 'Все публичные определения SDK', titleEn: 'API reference', summaryEn: 'Every public definition of the SDK' },
    ],
  },
]

export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (d) return d
  }
  return 0
}

// Groups with only the pages that exist in a given version.
export function groupsFor(version: string): Group[] {
  return GROUPS.map((group) => ({
    ...group,
    pages: group.pages.filter((page) => !page.since || compareVersions(page.since, version) <= 0),
  })).filter((group) => group.pages.length > 0)
}

// URL prefix of a version: '/' for the released one, '/1.13/' for a preview.
export function prefixFor(version: string): string {
  return version === RELEASED ? '/' : `/${version}/`
}
