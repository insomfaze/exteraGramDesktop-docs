import { defineConfig, type DefaultTheme } from 'vitepress'
import { PREVIEWS, RELEASED, groupsFor, prefixFor } from './pages.ts'
import { writeLlmsFiles } from './llms.ts'

const SITE = 'https://insomfaze.github.io/exteraGramDesktop-docs'

function sidebarFor(version: string): DefaultTheme.SidebarItem[] {
  const prefix = prefixFor(version)
  const items: DefaultTheme.SidebarItem[] = []
  if (version !== RELEASED) {
    // Styled as a button by the theme (see style.css, .ex-updates).
    items.push({ text: `Обновления ${version}`, link: `${prefix}whats-new` })
  }
  items.push({ text: 'Главная', link: prefix })
  for (const group of groupsFor(version)) {
    items.push({
      text: group.title,
      items: group.pages.map((page) => ({ text: page.title, link: `${prefix}${page.slug}` })),
    })
  }
  if (version !== RELEASED) {
    items.push({ text: `← Текущий релиз ${RELEASED}`, link: '/' })
  }
  return items
}

// Anchors as on the previous (Jekyll) site, so that old links keep working:
// lower case, punctuation removed except "-" and "_", spaces become "-".
function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-')
}

const sidebar: DefaultTheme.Sidebar = {}
for (const version of PREVIEWS) sidebar[prefixFor(version)] = sidebarFor(version)
sidebar['/'] = sidebarFor(RELEASED)

// One search index for all versions; results are limited to the version of the open page.
// VitePress sends this function to the browser as source text, so it cannot use closures:
// the preview list is baked into the body.
const searchFilter = new Function('result', `
  const previews = ${JSON.stringify(PREVIEWS)}
  const versionOf = (path) => previews.find((v) => path.includes('/' + v + '/')) || ''
  return versionOf(String(result.id)) === versionOf(window.location.pathname)
`) as (result: { id: string }) => boolean

export default defineConfig({
  lang: 'ru-RU',
  title: 'exteraGram Desktop Plugin API',
  titleTemplate: ':title · exteraGram Desktop Plugin API',
  description: 'Python SDK для плагинов exteraGram Desktop',
  base: '/exteraGramDesktop-docs/',
  // Addresses without .html; GitHub Pages serves /page as page.html, old .html links still work.
  cleanUrls: true,
  srcDir: 'content',
  lastUpdated: false,
  appearance: 'dark',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/exteraGramDesktop-docs/favicon.svg' }],
    ['link', { rel: 'alternate icon', type: 'image/png', href: '/exteraGramDesktop-docs/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#111113' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=JetBrains+Mono:wght@400;500&display=swap',
    }],
  ],
  transformHead({ pageData }) {
    // Previews are reachable only by link: keep them out of search engines.
    if (PREVIEWS.some((version) => pageData.relativePath.startsWith(`${version}/`))) {
      return [['meta', { name: 'robots', content: 'noindex, nofollow' }]]
    }
  },
  markdown: {
    anchor: { slugify },
    theme: { light: 'github-light', dark: 'github-dark' },
    config(md) {
      // {{ }} inside inline code must stay text, not a Vue interpolation.
      const render = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) =>
        render(tokens, idx, options, env, self).replace('<code', '<code v-pre')
    },
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'exteraGram Desktop',
    sidebar,
    outline: { level: [2, 3], label: 'На этой странице' },
    search: {
      provider: 'local',
      options: {
        miniSearch: { searchOptions: { filter: searchFilter } },
        translations: {
          button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
          modal: {
            noResultsText: 'Ничего не найдено',
            resetButtonTitle: 'Очистить',
            footer: { selectText: 'выбрать', navigateText: 'перейти', closeText: 'закрыть' },
          },
        },
      },
    },
    docFooter: { prev: 'Назад', next: 'Дальше' },
    darkModeSwitchLabel: 'Тема',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',
    footer: {
      message: `exteraGram Desktop Plugin API ${RELEASED}. Не является документацией Telegram или exteraGram Android.`,
    },
  },
  async buildEnd(config) {
    writeLlmsFiles(config.srcDir, config.outDir, SITE)
  },
})
