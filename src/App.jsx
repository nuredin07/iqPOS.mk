import { useEffect, useRef } from 'react'
import { useRoute } from './router.jsx'
import { Header, Footer } from './components/Layout.jsx'
import { useLang } from './i18n/index.jsx'
import { useScrollReveal, useSpotlight } from './motion.js'
import { headTags, applyHead } from './seo.js'
import { isPrerenderedHere } from './prerendered.js'
import Home from './pages/Home.jsx'
import Features from './pages/Features.jsx'
import Pricing from './pages/Pricing.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const PAGES = { '/': Home, '/features': Features, '/pricing': Pricing, '/faq': Faq, '/contact': Contact }

export default function App() {
  const { t, lang } = useLang()
  const route = useRoute()
  const C = PAGES[route.path] ?? NotFound

  // Keep title, description, canonical etc. in step when navigating without a reload.
  // The first page already has them in its prerendered HTML.
  const first = useRef(true)
  useEffect(() => {
    if (first.current && isPrerenderedHere()) { first.current = false; return }
    first.current = false
    applyHead(headTags({ lang, path: route.path, t }))
  }, [lang, route.path, t])

  useScrollReveal([route.path, route.query.toString(), lang])
  useSpotlight()
  return (
    <>
      {/* drifting nebula + shooting stars behind everything */}
      <div className="sky" aria-hidden="true">
        <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
        <i className="shooting s1" /><i className="shooting s2" />
      </div>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>{t.nav.skip}</a>
      <Header path={route.path} />
      <main id="main" tabIndex={-1}>
        <div className="page" key={route.path}>
          <C key={route.query.toString()} query={route.query} />
        </div>
      </main>
      <Footer />
    </>
  )
}
