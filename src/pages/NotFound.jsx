import { ArrowRight } from 'lucide-react'
import { Link } from '../router.jsx'
import { useT } from '../i18n/index.jsx'

export default function NotFound() {
  const t = useT()
  return (
    <section className="page-hero center not-found">
      <div className="container narrow">
        <span className="eyebrow">404</span>
        <h1>{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <p className="hero-actions" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary btn-lg">{t.notFound.home} <ArrowRight size={18} className="arrow" /></Link>
          <Link to="/pricing" className="btn btn-secondary btn-lg">{t.common.seePricing}</Link>
        </p>
      </div>
    </section>
  )
}
