import { h, watchEffect } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { PREVIEWS, RELEASED } from '../pages.ts'
import './style.css'

// Version of the current page: a preview for /<version>/..., otherwise the released one.
function useVersion() {
  const { page } = useData()
  return () => PREVIEWS.find((v) => page.value.relativePath.startsWith(`${v}/`)) ?? RELEASED
}

export default {
  extends: DefaultTheme,
  Layout() {
    const version = useVersion()
    // Previews are not in the search index: hide the search there instead of showing
    // results from the released version (style.css, html.ex-preview).
    if (typeof document !== 'undefined') {
      watchEffect(() => {
        document.documentElement.classList.toggle('ex-preview', version() !== RELEASED)
      })
    }
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-before': () => h('span', {
        class: ['ex-version', version() !== RELEASED && 'ex-version-preview'],
      }, version() === RELEASED ? `Plugin API ${RELEASED}` : `Plugin API ${version()} · превью`),
    })
  },
} satisfies Theme
