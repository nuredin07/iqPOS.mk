import { useEffect, useRef, useState } from 'react'
import { Menu, X, Mail, Phone, MessageCircle, MapPin, Globe, Check, ChevronDown } from 'lucide-react'
import { Link, useRoute } from '../router.jsx'
import { BRAND } from '../config.js'
import { useT, useLang, LANGS } from '../i18n/index.jsx'

// Same mark as the POS login screen: Grafiq logo in a ring with an orbiting dot.
export function Logo() {
  const t = useT()
  return (
    <Link to="/" className="logo" aria-label={t.nav.home}>
      <span className="logo-orb" aria-hidden="true">
        <span className="logo-ring" />
        <span className="logo-orbit"><i /></span>
        <img src="/iqpos-mark.png" alt="" width="34" height="34" />
      </span>
      <span className="logo-text">iq<span className="grad">POS</span></span>
    </Link>
  )
}

// The menu holds real links to the same page in each language (crawlable, and work without JavaScript).
function LangSwitch() {
  const { lang, t } = useLang()
  const { path } = useRoute()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc) }
  }, [open])
  const current = LANGS.find((l) => l.code === lang)
  return (
    <div className="lang" ref={ref}>
      <button className="lang-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="lang-menu" aria-label={t.nav.language}>
        <Globe size={16} /> {current.short} <ChevronDown size={14} />
      </button>
      <ul id="lang-menu" className="lang-menu" hidden={!open} aria-label={t.nav.language}>
        {LANGS.map((l) => (
          <li key={l.code}>
            <Link to={path} lang={l.code} hrefLang={l.code} aria-current={l.code === lang ? 'true' : undefined} onClick={() => setOpen(false)}>
              <span className="lang-code">{l.short}</span> <span lang={l.code}>{l.label}</span> {l.code === lang && <Check size={15} />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Header({ path }) {
  const t = useT()
  // The menu is open only on the page where it was opened, so it closes on navigation.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === path
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const nav = [
    { to: '/features', label: t.nav.features },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ]
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-row">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className={`nav-link ${path === n.to ? 'is-active' : ''}`}>{n.label}</Link>
          ))}
          <Link to="/contact#demo" className="btn btn-primary btn-sm nav-cta">{t.nav.demo}</Link>
        </nav>
        <div className="header-tools">
          <LangSwitch />
          <button className="nav-toggle" onClick={() => setOpenOn(open ? null : path)} aria-label={open ? t.nav.closeMenu : t.nav.openMenu} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const t = useT()
  const f = t.footer
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-tag">{f.tagline}</p>
          <p className="faint small">{f.madeBy(BRAND.company)}</p>
        </div>
        <div>
          <h4>{f.product}</h4>
          <Link to="/features">{t.nav.features}</Link>
          <Link to="/features#qr">{f.qrMenu}</Link>
          <Link to="/features#floor">{f.floorPlan}</Link>
          <Link to="/features#admin">{f.adminPanel}</Link>
          <Link to="/features#requirements">{f.whatYouNeed}</Link>
        </div>
        <div>
          <h4>{f.buy}</h4>
          <Link to="/pricing">{f.plansPricing}</Link>
          <Link to="/pricing#one-time">{f.setupCosts}</Link>
          <Link to="/faq">{t.nav.faq}</Link>
          <Link to="/contact#demo">{f.bookDemo}</Link>
        </div>
        <div>
          <h4>{f.contact}</h4>
          <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}><Phone size={15} /> {BRAND.phone}</a>
          <a href={`mailto:${BRAND.email}`}><Mail size={15} /> {BRAND.email}</a>
          <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
          <span><MapPin size={15} /> {f.location}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {BRAND.company}. {f.rights}</span>
        <span>{f.pricesIn}</span>
      </div>
    </footer>
  )
}

export function CtaBand({ variant = 'default' }) {
  const t = useT()
  const c = t.cta[variant]
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{c.title}</h2>
          <p>{c.text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/contact#demo" className="btn btn-primary">{t.common.bookDemo}</Link>
          <Link to="/pricing" className="btn btn-secondary">{t.common.seePricing}</Link>
        </div>
      </div>
    </section>
  )
}
