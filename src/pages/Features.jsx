import { Check } from 'lucide-react'
import { Link } from '../router.jsx'
import { Icon } from '../components/Icon.jsx'
import { FloorMock, PhoneMock, ReportMock } from '../components/Mockups.jsx'
import { CtaBand } from '../components/Layout.jsx'
import { useT } from '../i18n/index.jsx'

const VISUAL = { floor: FloorMock, qr: PhoneMock, reports: ReportMock }

function PlanPill({ parts }) {
  return <p className="plan-pill">{parts[0]}<Link to="/pricing">{parts[1]}</Link></p>
}

export default function Features() {
  const t = useT()
  const f = t.features
  const d = f.diagram
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{f.eyebrow}</span>
          <h1>{f.title}</h1>
          <p className="lead">{f.lead}</p>
          <nav className="jump" aria-label={f.jumpLabel}>
            {f.groups.map((g) => (
              <Link key={g.id} to={`/features#${g.id}`}><Icon name={g.icon} size={15} /> {g.short}</Link>
            ))}
            <Link to="/features#requirements"><Icon name="Monitor" size={15} /> {f.whatYouNeed}</Link>
          </nav>
        </div>
      </section>

      {f.groups.map((g, i) => {
        const V = VISUAL[g.id]
        return (
          <section key={g.id} id={g.id} className={`section feature-detail ${i % 2 ? 'alt' : ''}`}>
            <div className={`container ${V ? 'split' : 'detail-solo'} ${i % 2 ? 'reverse' : ''}`}>
              <div>
                <span className="feature-ico lg"><Icon name={g.icon} size={26} /></span>
                <h2>{g.title}</h2>
                <p className="lead-sm">{g.intro}</p>
                <ul className={`checks ${V ? '' : 'two-col'}`}>
                  {g.points.map((p) => <li key={p}><Check size={18} /> {p}</li>)}
                </ul>
                {g.id === 'admin' && <PlanPill parts={f.inBusiness} />}
                {(g.id === 'floor' || g.id === 'qr') && <PlanPill parts={f.inProBusiness} />}
              </div>
              {V && <div className="split-visual"><V /></div>}
            </div>
          </section>
        )
      })}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{f.rolesEyebrow}</span>
            <h2>{f.rolesTitle}</h2>
            <p>{f.rolesText}</p>
          </div>
          <div className="roles">
            {f.roles.map((r) => (
              <div key={r.role} className="role-card glass">
                <h3>{r.role}</h3>
                <ul>{r.can.map((c) => <li key={c}><Check size={16} className="tick" /> {c}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="requirements">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{f.reqEyebrow}</span>
            <h2>{f.reqTitle}</h2>
            <p>{f.reqText}</p>
          </div>
          <div className="req-grid">
            {t.requirements.map((r) => (
              <div key={r.title} className="req-card glass">
                <span className="feature-ico"><Icon name={r.icon} size={22} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
          <div className="diagram" role="img" aria-label={d.label}>
            <div className="d-node"><Icon name="Tablet" size={20} /> {d.tablets}</div>
            <div className="d-node"><Icon name="QrCode" size={20} /> {d.phones}</div>
            <div className="d-node"><Icon name="Printer" size={20} /> {d.printer}</div>
            <div className="d-line">{d.wifi}</div>
            <div className="d-node main"><Icon name="Monitor" size={20} /> {d.pc}<small>{d.pcSub}</small></div>
            <div className="d-line">{d.internet}</div>
            <div className="d-node"><Icon name="Building2" size={20} /> {d.admin}<small>{d.adminSub}</small></div>
          </div>
        </div>
      </section>

      <CtaBand variant="features" />
    </>
  )
}
