import { Check } from 'lucide-react'
import { Link } from '../router.jsx'
import { PLANS, TRIAL_DAYS, formatPrice } from '../config.js'
import { useT } from '../i18n/index.jsx'

export function PricingCards() {
  const t = useT()
  const p = t.pricing
  return (
    <>
      <div className="plans">
        {PLANS.map((plan) => {
          const text = t.plans[plan.id]
          return (
            <article key={plan.id} className={`plan ${plan.popular ? 'is-popular' : ''}`}>
              {plan.popular && <span className="plan-badge">{t.common.mostPopular}</span>}
              <h3>{text.name}</h3>
              <p className="plan-blurb">{text.blurb}</p>
              <div className="plan-price">
                <b>{formatPrice(plan.price)}</b>
                <span>{t.currency} {t.common.perYear}</span>
              </div>
              <p className="plan-sub">
                {p.billedYearly}
                {text.priceNote && <><br />{text.priceNote(formatPrice(plan.extraLocation), t.currency)}</>}
              </p>
              <ul className="plan-limits">
                {text.limits.map((l) => <li key={l}>{l}</li>)}
              </ul>
              <Link to={`/contact?plan=${plan.id}#demo`} className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} btn-block`}>
                {text.cta}
              </Link>
              <ul className="plan-features">
                {plan.everythingIn && <li className="plan-everything">{t.common.everythingIn(t.plans[plan.everythingIn].name)}</li>}
                {text.features.map((f) => (
                  <li key={f}><Check size={16} className="tick" />{f}</li>
                ))}
                <li><Check size={16} className="tick" /><strong>{text.support}</strong></li>
              </ul>
            </article>
          )
        })}
      </div>
      <p className="plans-note">{p.note(TRIAL_DAYS, t.currency)}</p>
    </>
  )
}
