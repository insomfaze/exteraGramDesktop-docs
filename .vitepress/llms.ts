// Files for language models and tools (https://llmstxt.org):
//   <version prefix>llms.txt       short index: what the SDK is and where each page is
//   <version prefix>llms-full.txt  every page of the version in one Markdown file
//   <version prefix><page>.md      each page as plain Markdown
// The released version is at the site root, a preview under /<version>/.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { PREVIEWS, RELEASED, groupsFor, prefixFor } from './pages.ts'

function stripFrontMatter(text: string): string {
  return text.replace(/^---\n[\s\S]*?\n---\n+/, '')
}

// Undo the escaping done for Vue so that the Markdown reads as written.
function plain(text: string): string {
  return stripFrontMatter(text.replace(/\r\n/g, '\n'))
    .replace(/&lt;/g, '<')
    .replace(/&#123;/g, '{')
    .replace(/^::: warning (.*)$/gm, '> **$1.**')
    .replace(/^:::$/gm, '')
}

function write(path: string, text: string) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}

export function writeLlmsFiles(srcDir: string, outDir: string, site: string) {
  writeEnglish(srcDir, outDir, site)
  for (const version of [RELEASED, ...PREVIEWS]) {
    const prefix = prefixFor(version)
    const source = join(srcDir, prefix)
    const target = join(outDir, prefix)
    const url = (slug: string) => `${site}${prefix}${slug}.md`
    const index: string[] = [
      `# exteraGram Desktop Plugin API ${version}`,
      '',
      '> Python 3.11 SDK for plugins of exteraGram Desktop, a Telegram Desktop based client for Windows x64. ' +
        'Plugins are ZIP archives (.plugin) with metainfo.json and main.py; a plugin class derives from base_plugin.BasePlugin. ' +
        'The documentation is in Russian; an English translation is at /en/llms.txt. This is not the Android exteraGram runtime: ' +
        'Java, Xposed and Android View are not available.',
      '',
    ]
    if (version !== RELEASED) {
      index.push(`SDK ${version} is not released yet. The released version is described at ${site}/llms.txt`, '')
    }
    const full: string[] = [index[0], '', index[2], '']
    const pages: string[] = []
    if (existsSync(join(source, 'whats-new.md'))) pages.push('whats-new')
    for (const group of groupsFor(version)) {
      index.push(`## ${group.title}`, '')
      for (const page of group.pages) {
        index.push(`- [${page.title}](${url(page.slug)}): ${page.summary}`)
        pages.push(page.slug)
      }
      index.push('')
    }
    if (pages[0] === 'whats-new') {
      index.push('## Optional', '', `- [Что нового в ${version}](${url('whats-new')}): изменения по сравнению с предыдущей версией`, '')
    }
    for (const slug of pages) {
      const path = join(source, `${slug}.md`)
      if (!existsSync(path)) continue
      const text = plain(readFileSync(path, 'utf8'))
      write(join(target, `${slug}.md`), text)
      full.push(`<!-- ${url(slug)} -->`, '', text.trim(), '')
    }
    write(join(target, 'llms.txt'), index.join('\n'))
    write(join(target, 'llms-full.txt'), full.join('\n'))
  }
}

// The English translation of the released version, under /en/.
function writeEnglish(srcDir: string, outDir: string, site: string) {
  const source = join(srcDir, 'en')
  if (!existsSync(source)) return
  const target = join(outDir, 'en')
  const url = (slug: string) => `${site}/en/${slug}.md`
  const title = `# exteraGram Desktop Plugin API ${RELEASED}`
  const about = '> Python 3.11 SDK for plugins of exteraGram Desktop, a Telegram Desktop based client for Windows x64. ' +
    'Plugins are ZIP archives (.plugin) with metainfo.json and main.py; a plugin class derives from base_plugin.BasePlugin. ' +
    'This is not the Android exteraGram runtime: Java, Xposed and Android View are not available.'
  const index: string[] = [title, '', about, '']
  const full: string[] = [title, '', about, '']
  const pages: string[] = []
  for (const group of groupsFor(RELEASED)) {
    index.push(`## ${group.titleEn}`, '')
    for (const page of group.pages) {
      index.push(`- [${page.titleEn}](${url(page.slug)}): ${page.summaryEn}`)
      pages.push(page.slug)
    }
    index.push('')
  }
  if (existsSync(join(source, 'whats-new.md'))) {
    index.push('## Optional', '', `- [What's new in ${RELEASED}](${url('whats-new')}): changes since the previous version`, '')
    pages.unshift('whats-new')
  }
  for (const slug of pages) {
    const path = join(source, `${slug}.md`)
    if (!existsSync(path)) continue
    const text = plain(readFileSync(path, 'utf8'))
    write(join(target, `${slug}.md`), text)
    full.push(`<!-- ${url(slug)} -->`, '', text.trim(), '')
  }
  write(join(target, 'llms.txt'), index.join('\n'))
  write(join(target, 'llms-full.txt'), full.join('\n'))
}
