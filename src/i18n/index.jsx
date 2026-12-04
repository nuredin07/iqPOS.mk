/* eslint-disable react-refresh/only-export-components */
// The language comes from the address (/ = Macedonian, /sq/ = Albanian, /en/ = English),
// so search engines can index every language as its own page.
import { createContext, useContext, useEffect } from 'react'
import en from './en.js'
import mk from './mk.js'
import sq from './sq.js'
import { useRoute, localize } from '../router.jsx'

export const DICTS = { mk, sq, en }
export const LANGS = [mk, sq, en]

const Ctx = createContext({ t: mk, lang: 'mk', setLang: () => {} })

export function LangProvider({ children }) {
  const route = useRoute()
  const lang = route.lang
  const t = DICTS[lang]
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  // Switching language opens the same page in the other language.
  const setLang = (code) => {
    const qs = route.query.toString()
    route.navigate(localize(code, route.path) + (qs ? `?${qs}` : '') + window.location.hash)
  }
  return <Ctx.Provider value={{ t, lang, setLang }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
export const useT = () => useContext(Ctx).t
