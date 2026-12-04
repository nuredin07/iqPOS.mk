import { Check, Minus } from 'lucide-react'
import { Link } from '../router.jsx'
import { PricingCards } from '../components/Pricing.jsx'
import { CtaBand } from '../components/Layout.jsx'
import { ONE_TIME, formatPrice, TRIAL_DAYS } from '../config.js'
import { useT } from '../i18n/index.jsx'

// Rows of the comparison table. Strings are keys into `pricing.cmp` in the language files.
// true = included, false = not included. A row with only a key is a group heading.
const COMPARE = [
  ['limits'],
  ['locations', 'one', 'one', 'twoPlus'],
  ['devices', 'upTo3', 'unlimited', 'unlimited'],
  ['staff', 'upTo5', 'unlimited', 'unlimited'],
  ['ordering'],
  ['dineIn', true, true, true],
  ['menu', true, true, true],
  ['soldOut', true, true, true],
  ['payments', true, true, true],
  ['discounts', true, true, true],
  ['receipts', true, true, true],
  ['split', false, true, true],
  ['merge', false, true, true],
  ['tables'],
  ['tableList', true, true, true],
  ['floor', false, true, true],
  ['reservations', false, true, true],
  ['qr', false, true, true],
  ['billReq', false, true, true],
  ['alerts', false, true, true],
  ['reports'],
  ['zReport', true, true, true],
  ['cashCount', true, true, true],
  ['pins', true, true, true],
  ['advReports', false, true, true],
  ['audit', false, true, true],
  ['multi'],
  ['admin', false, false, true],
  ['remote', false, false, true],
  ['wizard', false, false, true],
  ['insights', false, false, true],
  ['safety'],
  ['offline', true, true, true],
  ['backups', true, true, true],
  ['support', 'supStart', 'supPro', 'supBiz'],
]

const PRICING_FAQ = ['trial', 'change', 'contract', 'multi']

export default function Pricing() {
  const t = useT()
  const p = t.pricing
  const cell = (v) => {
    if (v === true) return <Check size={18} className="tick" aria-label={t.common.included} />
    if (v === false) return <Minus size={18} className="dash" aria-label={t.common.notIncluded} />
    return <span>{p.cmp[v]}</span>
  }
  return (
    <>
      <section className="page-hero center">
        <div className="container">
          <span className="eyebrow">{p.eyebrow}</span>
          <h1>{p.title}</h1>
          <p className="lead">{p.lead(TRIAL_DAYS)}</p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container"><PricingCards /></div>
      </section>

      <section className="section alt" id="compare">
        <div className="container">
          <div className="section-head"><h2>{p.compareTitle}</h2></div>
          <div className="table-wrap glass">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">{p.feature}</th>
                  <th scope="col">{t.plans.start.name}</th>
                  <th scope="col" className="hl-col">{t.plans.pro.name}</th>
                  <th scope="col">{t.plans.business.name}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([key, ...v]) =>
                  v.length === 0 ? (
                    <tr key={key} className="group"><th colSpan={4} scope="colgroup">{p.cmp[key]}</th></tr>
                  ) : (
                    <tr key={key}>
                      <th scope="row">{p.cmp[key]}</th>
                      {v.map((x, i) => <td key={i} className={i === 1 ? 'hl-col' : ''}>{cell(x)}</td>)}
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="one-time">
        <div className="container narrow">
          <div className="section-head">
            <h2>{p.oneTimeTitle}</h2>
            <p>{p.oneTimeText}</p>
          </div>
          <div className="one-time glass">
            {ONE_TIME.map((o) => (
              <div key={o.id} className="one-row">
                <span><b>{p.oneTime[o.id].name}</b><small>{p.oneTime[o.id].note}</small></span>
                <span className="one-price">{formatPrice(o.price)} {t.currency}</span>
              </div>
            ))}
          </div>
          <p className="faint small center">{p.hardware}</p>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <div className="section-head"><h2>{p.faqTitle}</h2></div>
          <div className="faq">
            {t.faq.filter((f) => PRICING_FAQ.includes(f.id)).map((f) => (
              <details key={f.id} className="glass"><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <p className="center"><Link to="/faq" className="text-link">{p.moreQuestions}</Link></p>
        </div>
      </section>

      <CtaBand variant="pricing" />
    </>
  )
}
