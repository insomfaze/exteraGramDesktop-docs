// Copies the SDK documentation (docs/ of the client repository) into content/ for one version.
//
//   node scripts/import-docs.ts <docs dir> <version>
//
// The released version goes to content/, a preview to content/<version>/. The pages and their
// order come from .vitepress/pages.ts. The home page is generated, "what is new" is taken from
// docs/whats-new-<version>.md for previews. Only what a plugin author needs is kept: sections about
// internals are dropped, links to unpublished documents become plain text, links to client sources
// become file names, unusable definitions are removed from the API reference.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { PREVIEWS, RELEASED, groupsFor } from '../.vitepress/pages.ts'

const [docsDir, version] = process.argv.slice(2)
if (!docsDir || !version || (version !== RELEASED && !PREVIEWS.includes(version))) {
  console.error(`usage: node scripts/import-docs.ts <docs dir> <${[RELEASED, ...PREVIEWS].join('|')}>`)
  process.exit(1)
}
const preview = version !== RELEASED
const outDir = preview ? join('content', version) : 'content'
const groups = groupsFor(version)
const slugs = new Set(groups.flatMap((group) => group.pages.map((page) => page.slug)))
const changes = `whats-new-${version}`

// Sections that describe the client's internals or porting plans rather than writing a plugin.
const DROP_SECTIONS: Record<string, string[]> = {
  // The home page shows the pages as cards; client internals are not for plugin authors.
  'README': ['Что перенесено', 'С чего начать', 'Для разработчиков клиента'],
  'extensibility': ['Что ещё требуется для глубокой модификации клиента'],
  'platform-sdk': ['Покрытие платформы'],
  'text-decorations': ['Как это работает'],
  'hook-engine': ['Release-сборка'],
}

function read(name: string): string {
  return readFileSync(join(docsDir, `${name}.md`), 'utf8').replace(/\r\n/g, '\n')
}

function dropSection(text: string, heading: string): string {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = new RegExp(`^(#+) ${escaped}$`, 'm').exec(text)
  if (!match) return text // already removed
  const level = match[1].length
  const rest = text.slice(match.index + match[0].length)
  const end = new RegExp(`^#{1,${level}} `, 'm').exec(rest)
  return text.slice(0, match.index) + (end ? rest.slice(end.index) : '')
}

function fixLink(whole: string, text: string, target: string): string {
  if (/^(https?:|mailto:|#)/.test(target)) return whole
  const [path, anchor = ''] = target.split('#')
  const name = path.replace(/^\.\//, '').replace(/\.md$/, '')
  if (path.endsWith('.md') && !name.includes('/')) {
    if (name === 'README') return `[${text}](./${anchor ? '#' + anchor : ''})`
    if (name === changes) return `[${text}](./whats-new.md${anchor ? '#' + anchor : ''})`
    if (slugs.has(name)) return `[${text}](./${name}.md${anchor ? '#' + anchor : ''})`
  }
  if (/^(\.\.\/|Telegram\/|tools\/|tdesktop\/)/.test(path)) {
    const clean = path.replace(/^(\.\.\/)+/, '').replace('tdesktop/', '').replace('Telegram/SourceFiles/plugins/', '')
    const line = anchor.startsWith('L') ? `:${anchor.slice(1)}` : ''
    const location = '`' + clean + line + '`'
    return /^исходник$/i.test(text) ? location : `${text} (${location})`
  }
  return text // a document that is not published
}

function apiReference(text: string): string {
  text = text.replace(/^Генерируется из исходников.*\n/m, '')
  text = text.replace('Общая модель и примеры: [README](README.md).', 'Общая модель и примеры — на [главной странице](README.md).')
  text = text.replace(/ ?\[Исходник\]\([^)]*\)\.?/g, '')
  // "Works" is the default: only definitions with differences keep a status line.
  text = text.replace(/\n\*\*Работает\.\*\* [^\n]*\n/g, '\n')
  text = text.replace('# Полный справочник Desktop SDK', '# Справочник API')
  const parts = text.split(/^(?=#{2,3} )/m)
  const kept = parts.filter((part) => !(part.startsWith('### ') && part.includes('**Недоступно.**')))
  return kept
    .filter((part, i) => !(part.startsWith('## ') && !(kept[i + 1] ?? '').startsWith('### ')))
    .join('')
}

// Vue compiles every page: text outside code must not contain tags or {{ }}.
function escapeForVue(line: string): string {
  return line
    .split(/(`[^`]*`)/)
    .map((part, i) => i % 2 ? part : part
      .replace(/<(?!https?:\/\/)/g, '&lt;')
      .replace(/\{\{/g, '&#123;&#123;'))
    .join('')
}

function convert(name: string): string {
  let text = read(name)
  for (const heading of DROP_SECTIONS[name] ?? []) text = dropSection(text, heading)
  if (name === 'api-reference') text = apiReference(text)
  const out: string[] = []
  let fence = false
  for (let line of text.split('\n')) {
    if (line.trimStart().startsWith('```')) {
      fence = !fence
    } else if (!fence) {
      line = escapeForVue(line.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, fixLink))
    }
    out.push(line)
  }
  return out.join('\n').trim() + '\n'
}

function frontMatter(fields: Record<string, unknown>): string {
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
  return `---\n${lines.join('\n')}\n---\n\n`
}

function homePage(): string {
  const readme = convert('README')
  const firstSection = readme.indexOf('\n## ')
  const rest = firstSection >= 0 ? readme.slice(firstSection + 1) : ''
  const features = groups.flatMap((group) => group.pages.map((page) => ({
    title: page.title,
    details: page.summary,
    link: `./${page.slug}`,
  })))
  const head = [
    '---',
    'layout: home',
    'hero:',
    '  name: exteraGram Desktop',
    `  text: Plugin API ${version}${version === RELEASED ? '' : ' · превью'}`,
    `  tagline: Python SDK для плагинов exteraGram Desktop. Python 3.11, Windows x64.`,
    '  image:',
    '    src: /logo.svg',
    '    alt: exteraGram',
    '  actions:',
    '    - theme: brand',
    '      text: Первый плагин',
    '      link: ./getting-started',
    ...(existsSync(join(docsDir, `${changes}.md`)) ? ['    - theme: alt', `      text: Что нового в ${version}`, '      link: ./whats-new'] : []),
    '    - theme: alt',
    '      text: Справочник API',
    '      link: ./api-reference',
    'features:',
    ...features.flatMap((f) => [
      `  - title: ${JSON.stringify(f.title)}`,
      `    details: ${JSON.stringify(f.details)}`,
      `    link: ${f.link}`,
    ]),
    '---',
    '',
  ].join('\n')
  const notice = preview
    ? `::: warning Предварительная версия\nДокументация SDK ${version}, который ещё не вышел: описанное здесь появится в следующей сборке клиента. ` +
      `Список изменений — в разделе [Обновления](./whats-new.md). Текущий релиз описан на [основной странице](/).\n:::\n\n`
    : ''
  const intro = 'Это Python 3.11 SDK для Windows-версии клиента. Android runtime в него не входит: Java, Xposed и Android View недоступны, ' +
    'плагины для Android нужно адаптировать.\n\n'
  return head + '\n' + notice + intro + rest
}

if (existsSync(outDir)) {
  for (const entry of readdirSync(outDir)) {
    // The released version's folder also holds the previews and public assets.
    if (!preview && (PREVIEWS.includes(entry) || entry === 'public')) continue
    if (entry.endsWith('.md')) rmSync(join(outDir, entry))
  }
}
mkdirSync(outDir, { recursive: true })

writeFileSync(join(outDir, 'index.md'), homePage())
let count = 1
for (const slug of slugs) {
  writeFileSync(join(outDir, `${slug}.md`), convert(slug))
  count++
}
if (existsSync(join(docsDir, `${changes}.md`))) {
  writeFileSync(join(outDir, 'whats-new.md'), convert(changes))
  count++
  // The page used to be published as whats-new-<version>.html: keep old links working.
  writeFileSync(join(outDir, `${changes}.md`), frontMatter({
    search: false,
    head: [['meta', { 'http-equiv': 'refresh', content: '0; url=./whats-new' }]],
  }) + `Страница переехала: [Обновления ${version}](./whats-new.md).
`)
}
console.log(`${count} pages in ${outDir}`)
