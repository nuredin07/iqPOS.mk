import { useState } from 'react'
import { Phone, Mail, MessageCircle, Clock, Send } from 'lucide-react'
import { BRAND, PLANS } from '../config.js'
import { useT } from '../i18n/index.jsx'

// No server needed: the form opens the visitor's email app with everything filled in.
export default function Contact({ query }) {
  const t = useT()
  const c = t.contact
  const initialPlan = PLANS.some((p) => p.id === query?.get('plan')) ? query.get('plan') : 'pro'
  const [form, setForm] = useState({ name: '', venue: '', phone: '', email: '', city: '', type: 0, plan: initialPlan, devices: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const b = c.body
    const plan = t.plans[form.plan]?.name || c.notSure
    const body = [
      `${b.name}: ${form.name}`,
      `${b.venue}: ${form.venue} (${c.types[form.type]})`,
      `${b.city}: ${form.city}`,
      `${b.phone}: ${form.phone}`,
      `${b.email}: ${form.email}`,
      `${b.plan}: ${plan}`,
      `${b.devices}: ${form.devices || '-'}`,
      '',
      form.message,
    ].join('\n')
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(c.subject(form.venue))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p className="lead">{c.lead}</p>
        </div>
      </section>

      <section className="section pt-0" id="demo">
        <div className="container contact-grid">
          <form className="form glass" onSubmit={submit}>
            <div className="form-row">
              <label>{c.name}<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
              <label>{c.venue}<input required value={form.venue} onChange={set('venue')} autoComplete="organization" /></label>
            </div>
            <div className="form-row">
              <label>{c.phone}<input required type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
              <label>{c.email}<input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
            </div>
            <div className="form-row">
              <label>{c.city}<input value={form.city} onChange={set('city')} autoComplete="address-level2" /></label>
              <label>{c.type}
                <select value={form.type} onChange={set('type')}>
                  {c.types.map((x, i) => <option key={i} value={i}>{x}</option>)}
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>{c.plan}
                <select value={form.plan} onChange={set('plan')}>
                  {PLANS.map((p) => <option key={p.id} value={p.id}>{t.plans[p.id].name}</option>)}
                  <option value="unsure">{c.notSure}</option>
                </select>
              </label>
              <label>{c.devices}<input type="number" min="0" value={form.devices} onChange={set('devices')} /></label>
            </div>
            <label>{c.message}<textarea rows={4} value={form.message} onChange={set('message')} placeholder={c.placeholder} /></label>
            <button className="btn btn-primary btn-lg" type="submit"><Send size={18} /> {c.send}</button>
            {sent && (
              <p className="form-note" role="status">
                {c.sent[0]}<a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>{c.sent[1]}{BRAND.phone}.
              </p>
            )}
          </form>

          <aside className="contact-side">
            <h3>{c.talk}</h3>
            <a className="contact-line" href={`tel:${BRAND.phone.replace(/\s/g, '')}`}><Phone size={20} /><span><b>{c.callUs}</b>{BRAND.phone}</span></a>
            <a className="contact-line" href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={20} /><span><b>{c.whatsapp}</b>{c.whatsappText}</span></a>
            <a className="contact-line" href={`mailto:${BRAND.email}`}><Mail size={20} /><span><b>{c.emailLbl}</b>{BRAND.email}</span></a>
            <div className="contact-line"><Clock size={20} /><span><b>{c.hours}</b>{c.hoursValue}</span></div>
            <div className="contact-box glass">
              <b>{c.next}</b>
              <ol>{c.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
