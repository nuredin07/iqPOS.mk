/* eslint-disable react-refresh/only-export-components */
// Path-based router with real URLs (/pricing/, /sq/pricing/) so every page and language can be indexed.
// The server-side prerender passes `url`; in the browser it reads window.location.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LANG, LANG_CODES } from './i18n/langs.js'

export const PAGE_PATHS = ['/', '/features', '/pricing', '/faq', '/contact']

/** '/sq/pricing/?plan=pro#demo' → { lang: 'sq', path: '/pricing', query, anchor: 'demo' } */
export function parse(href) {
  const u = new URL(href, 'http://localhost')
  let parts = u.pathname.split('/').filter(Boolean)
  let lang = DEFAULT_LANG
  if (parts[0] && LANG_CODES.includes(parts[0])) {
    lang = parts[0]
    parts = parts.slice(1)
  }
  return { lang, path: `/${parts.join('/')}`, query: u.searchParams, anchor: u.hash.slice(1) || undefined }
}

/** ('sq', '/pricing#compare') → '/sq/pricing/#compare'. Pages always end in a slash, like the built files. */
export function localize(lang, to) {
  const [, p, rest] = to.match(/^([^?#]*)(.*)$/)
  const path = !p || p === '/' ? '/' : `${p.replace(/\/$/, '')}/`
  const prefix = lang === DEFAULT_LANG ? '' : `/${lang}`
  return `${prefix}${path}${rest}`
}

const RouterCtx = createContext(null)

export function RouterProvider({ url, children }) {
  const [href, setHref] = useState(() => url ?? window.location.href)

  useEffect(() => {
    const on = () => setHref(window.location.href)
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])

  const navigate = useCallback((to) => {
    const target = new URL(to, window.location.href)
    const samePage = target.pathname === window.location.pathname && target.search === window.location.search
    window.history.pushState(null, '', target.href)
    setHref(target.href)
    const id = target.hash.slice(1)
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
    else if (!samePage) window.scrollTo(0, 0)
  }, [])

  const value = useMemo(() => ({ ...parse(href), navigate }), [href, navigate])
  return <RouterCtx.Provider value={value}>{children}</RouterCtx.Provider>
}

export const useRoute = () => useContext(RouterCtx)

/** In-site link. `to` is a page path without language ('/pricing#compare'); the current language is added. */
export function Link({ to, lang: forceLang, onClick, ...rest }) {
  const { lang, navigate } = useRoute()
  const href = localize(forceLang ?? lang, to)
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target) return
    e.preventDefault()
    navigate(href)
  }
  return <a {...rest} href={href} onClick={handle} />
}
