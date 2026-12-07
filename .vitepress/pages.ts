// Structure of the documentation: one source for the sidebar, the home page,
// llms.txt and the import script. Each page is a Markdown file content/<version>/<slug>.md
// (the released version lives at the site root, content/<slug>.md).

export interface Page {
  slug: string
  title: string
  summary: string
  // First SDK version that has this page.
  since?: string
}

export interface Group {
  title: string
  pages: Page[]
}

// The version described at the site root. Older versions are not kept.
export const RELEASED = '1.14'

// Versions that are not released yet: reachable only by a direct link (/<version>/),
// hidden from the main navigation, the search and search engines.
export const PREVIEWS: string[] = ['1.15']

export const GROUPS: Group[] = [
  {
    title: 'Начало',
    pages: [
      { slug: 'getting-started', title: 'Первый плагин', summary: 'Формат .plugin, metainfo.json, упаковка и установка' },
      { slug: 'hooks', title: 'Хуки и жизненный цикл', summary: 'Отправка сообщений, входящие обновления, запросы, HookResult' },
      { slug: 'client', title: 'Аккаунты и сообщения', summary: 'Отправка и редактирование сообщений, файлы, форматирование' },
      { slug: 'settings-and-ui', title: 'Настройки и интерфейс', summary: 'Страница настроек плагина, диалоги, toast, меню' },
      { slug: 'utilities', title: 'Вспомогательные модули', summary: 'Файлы, логирование, очереди, фоновые задачи' },
    ],
  },
  {
    title: 'Данные и сеть',
    pages: [
      { slug: 'mtproto', title: 'MTProto', summary: 'Вся схема Telegram API, запросы и ответы' },
      { slug: 'native-services', title: 'Нативные сервисы', summary: 'Модель данных клиента, события, файлы, URL' },
      { slug: 'platform-sdk', title: 'Platform SDK', summary: 'Наблюдатели обновлений и хранилище документов' },
    ],
  },
  {
    title: 'Платформа',
    pages: [
      { slug: 'hook-engine', title: 'exteraHook C++', summary: 'Перехват функций клиента из Python' },
      { slug: 'memory-ownership', title: 'Владение памятью', summary: 'Время жизни объектов клиента, keep, scope, native.new', since: '1.15' },
      { slug: 'native-safety', title: 'Сбои и совместимость', summary: 'Изоляция нативных сбоев и проверка версий клиента', since: '1.15' },
      { slug: 'native-stubs', title: 'Автодополнение в IDE', summary: 'Стабы SDK и классов клиента', since: '1.15' },
      { slug: 'native-cookbook', title: 'Рецепты exteraHook C++', summary: 'Готовые схемы работы с объектами клиента', since: '1.15' },
      { slug: 'native-ui', title: 'extera.widgets', summary: 'Нативные компоненты в меню, настройках и профиле', since: '1.13' },
      { slug: 'graphics', title: 'extera.graphics', summary: 'Холст, окна, оверлеи и события', since: '1.13' },
      { slug: 'pages', title: 'extera.pages', summary: 'Свои страницы и страницы сообщений в главном окне', since: '1.14' },
      { slug: 'menus', title: 'extera.menus', summary: 'Свои пункты в меню клиента', since: '1.14' },
      { slug: 'qt-bridge', title: 'extera.qt', summary: 'Qt-объекты, сигналы, события и рисование' },
      { slug: 'text-decorations', title: 'extera.text', summary: 'Встроенные элементы в тексте сообщений' },
      { slug: 'native-extensions', title: 'extera.extensions', summary: 'DLL-расширения со стабильным C ABI' },
      { slug: 'memory-api', title: 'extera.memory', summary: 'Доверенный доступ к памяти процесса' },
      { slug: 'plugin-inspector', title: 'Plugin Inspector', summary: 'Профилирование, ошибки и hot reload' },
    ],
  },
  {
    title: 'Справка',
    pages: [
      { slug: 'extensibility', title: 'Namespace extera', summary: 'Сервисы, команды, события и Store' },
      { slug: 'api-reference', title: 'Справочник API', summary: 'Все публичные определения SDK' },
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
