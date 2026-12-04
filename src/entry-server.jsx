/* eslint-disable react-refresh/only-export-components */
// Used only at build time (scripts/prerender.mjs) to turn every page into finished HTML.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { RouterProvider, parse, PAGE_PATHS } from './router.jsx'
import { LangProvider, DICTS } from './i18n/index.jsx'
import { headTags, renderHead } from './seo.js'

export { PAGE_PATHS }
export { LANG_CODES, DEFAULT_LANG, HREFLANG } from './i18n/langs.js'
export { localize } from './router.jsx'
export { SITE_URL } from './config.js'

export function render(url) {
  const { lang, path } = parse(url)
  const html = renderToString(
    <StrictMode>
      <RouterProvider url={url}>
        <LangProvider>
          <App />
        </LangProvider>
      </RouterProvider>
    </StrictMode>,
  )
  return { html, head: renderHead(headTags({ lang, path, t: DICTS[lang] })), lang }
}
