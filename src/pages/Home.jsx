import { ArrowRight, Check, WifiOff, Smartphone, Lock, Database } from 'lucide-react'
import { Link } from '../router.jsx'
import { FloorMock, PhoneMock, AlertMock, ReportMock } from '../components/Mockups.jsx'
import { PricingCards } from '../components/Pricing.jsx'
import { CtaBand } from '../components/Layout.jsx'
import { Icon } from '../components/Icon.jsx'
import { TRIAL_DAYS } from '../config.js'
import { useT } from '../i18n/index.jsx'

const STRIP_ICONS = [WifiOff, Smartphone, Lock, Database]

export default function Home() {
  const t = useT()
  const h = t.home
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{h.eyebrow}</span>
            <h1>{h.h1a}<br /><span className="grad">{h.h1b}</span></h1>
            <p className="lead">{h.lead}</p>
            <div className="hero-actions">
              <Link to="/contact#demo" className="btn btn-primary btn-lg btn-pulse">{t.common.bookDemo} <ArrowRight size={18} className="arrow" /></Link>
              <Link to="/pricing" className="btn btn-secondary btn-lg">{t.common.seePricing}</Link>
            </div>
            <ul className="hero-checks">
              {h.checks.map((c, i) => <li key={i}><Check size={16} /> {c(TRIAL_DAYS)}</li>)}
            </ul>
          </div>
          <div className="hero-visual">
            <FloorMock />
            <PhoneMock />
            <AlertMock />
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="container strip-grid">
          {h.strip.map((s, i) => {
            const I = STRIP_ICONS[i]
            return <div key={i}><I size={20} /><span><b>{s.b}</b> {s.t}</span></div>
          })}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{h.featuresEyebrow}</span>
            <h2>{h.featuresTitle}</h2>
            <p>{h.featuresText}</p>
          </div>
          <div className="feature-grid">
            {t.features.groups.map((g) => (
              <Link key={g.id} to={`/features#${g.id}`} className="feature-card glass">
                <span className="feature-ico"><Icon name={g.icon} size={22} /></span>
                <h3>{g.title}</h3>
                <p>{g.intro}</p>
                <span className="more">{t.common.learnMore} <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <span className="eyebrow">{h.qr.eyebrow}</span>
            <h2>{h.qr.title}</h2>
            <p className="lead-sm">{h.qr.text}</p>
            <ul className="checks">{h.qr.checks.map((c) => <li key={c}><Check size={18} /> {c}</li>)}</ul>
            <Link to="/features#qr" className="text-link">{h.qr.link} <ArrowRight size={16} /></Link>
          </div>
          <div className="split-visual"><PhoneMock /></div>
        </div>
      </section>

      <section className="section">
        <div className="container split reverse">
          <div>
            <span className="eyebrow">{h.control.eyebrow}</span>
            <h2>{h.control.title}</h2>
            <p className="lead-sm">{h.control.text}</p>
            <ul className="checks">{h.control.checks.map((c) => <li key={c}><Check size={18} /> {c}</li>)}</ul>
            <Link to="/features#reports" className="text-link">{h.control.link} <ArrowRight size={16} /></Link>
          </div>
          <div className="split-visual"><ReportMock /></div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{h.startEyebrow}</span>
            <h2>{h.startTitle}</h2>
          </div>
          <ol className="steps">
            {t.howItWorks.map((s, i) => (
              <li key={s.title} className="glass">
                <span className="step-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{h.pricingEyebrow}</span>
            <h2>{h.pricingTitle}</h2>
            <p>{h.pricingText}</p>
          </div>
          <PricingCards />
          <p className="center"><Link to="/pricing#compare" className="text-link">{h.compareLink} <ArrowRight size={16} /></Link></p>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <div className="section-head">
            <span className="eyebrow">{h.faqEyebrow}</span>
            <h2>{h.faqTitle}</h2>
          </div>
          <div className="faq">
            {t.faq.slice(0, 5).map((f) => (
              <details key={f.id} className="glass"><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <p className="center"><Link to="/faq" className="text-link">{h.allQuestions} <ArrowRight size={16} /></Link></p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
