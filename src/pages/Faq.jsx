import { CtaBand } from '../components/Layout.jsx'
import { useT } from '../i18n/index.jsx'

export default function Faq() {
  const t = useT()
  return (
    <>
      <section className="page-hero center">
        <div className="container">
          <span className="eyebrow">{t.faqPage.eyebrow}</span>
          <h1>{t.faqPage.title}</h1>
          <p className="lead">{t.faqPage.lead}</p>
        </div>
      </section>
      <section className="section pt-0">
        <div className="container narrow">
          <div className="faq">
            {t.faq.map((f, i) => (
              <details key={f.id} open={i === 0} className="glass"><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand variant="faq" />
    </>
  )
}
