// Live illustrations of the real iqPOS screens, drawn in HTML/CSS in the app's dark violet theme.
// They animate like the app does (tables change colour, guests add items, reports count up)
// only while on screen, and stay still for visitors who prefer reduced motion.
import { useRef, useState } from 'react'
import { LayoutGrid, ShoppingBag, ClipboardList, QrCode, BarChart3, Users, Search, Bell, Check, Coffee } from 'lucide-react'
import { useT } from '../i18n/index.jsx'
import { useInView, useTicker, useCountUp } from '../motion.js'
import { formatPrice } from '../config.js'

const TABLES = [
  { n: 1, s: 'free', x: 8, y: 14, round: true },
  { n: 2, s: 'busy', x: 30, y: 14, round: true },
  { n: 3, s: 'bill', x: 52, y: 14, round: true },
  { n: 4, s: 'busy', x: 8, y: 48, w: 2 },
  { n: 5, s: 'reserved', x: 40, y: 48, w: 2 },
  { n: 6, s: 'free', x: 8, y: 76 },
  { n: 7, s: 'busy', x: 27, y: 76 },
  { n: 8, s: 'free', x: 46, y: 76 },
]

// How a table's status moves on during a shift.
const NEXT = { free: ['busy', 'busy', 'reserved'], reserved: ['busy'], busy: ['bill'], bill: ['free'] }

export function FloorMock() {
  const m = useT().mock
  const ref = useRef(null)
  const inView = useInView(ref)
  const [status, setStatus] = useState(() => TABLES.map((t) => t.s))
  const last = useRef(-1)
  useTicker(() => {
    let i
    do { i = Math.floor(Math.random() * TABLES.length) } while (i === last.current)
    last.current = i
    setStatus((s) => s.map((x, j) => (j === i ? NEXT[x][Math.floor(Math.random() * NEXT[x].length)] : x)))
  }, 1800, inView)

  return (
    <div ref={ref} className="device tablet" role="img" aria-label={m.floorLabel}>
      <div className="tablet-screen">
        <aside className="m-side">
          <img src="/iqpos-mark.png" alt="" className="m-logo" />
          {[LayoutGrid, ShoppingBag, ClipboardList, QrCode, BarChart3, Users].map((I, i) => (
            <span key={i} className={`m-ico ${i === 0 ? 'on' : ''}`}><I size={14} /></span>
          ))}
          <span className="m-saved" title={m.saved}><Check size={10} /></span>
        </aside>
        <div className="m-main">
          <div className="m-top">
            <b>{m.tables}</b>
            <div className="m-tabs"><span className="on">{m.inside}</span><span>{m.terrace}</span></div>
          </div>
          <div className="m-floor">
            <div className="m-bar">{m.bar}</div>
            <div className="m-door" />
            {TABLES.map((t, i) => (
              <div key={`${t.n}-${status[i]}`} className={`m-table s-${status[i]} ${t.round ? 'round' : ''}`}
                style={{ left: `${t.x}%`, top: `${t.y}%`, width: t.w ? `${t.w * 14}%` : undefined }}>
                {t.n}
              </div>
            ))}
            <div className="m-plant" style={{ left: '88%', top: '80%' }} />
            <div className="m-plant" style={{ left: '68%', top: '80%' }} />
          </div>
          <div className="m-legend">
            <span><i className="s-free" />{m.available}</span>
            <span><i className="s-busy" />{m.occupied}</span>
            <span><i className="s-reserved" />{m.reserved}</span>
            <span><i className="s-bill" />{m.bill}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const MENU = [
  { price: 70, c: 'linear-gradient(135deg,#6b3f26,#3b2416)' },
  { price: 100, c: 'linear-gradient(135deg,#c08a5b,#8a5a34)', custom: true },
  { price: 150, c: 'linear-gradient(135deg,#f6a53c,#d9740f)' },
  { price: 90, c: 'linear-gradient(135deg,#e2b765,#b8873c)', out: true },
]
// step 0: empty · 1–3: guest taps a product · 4–5: order sent · then again
const STEPS = 6

export function PhoneMock({ demo = 'full' }) {
  const t = useT()
  const m = t.mock
  const ref = useRef(null)
  const inView = useInView(ref)
  const [step, setStep] = useState(demo === 'full' ? 2 : 0)
  useTicker(() => setStep((s) => (s + 1) % STEPS), 1500, inView)
  const count = Math.min(step, 3)
  const total = MENU.slice(0, count).reduce((a, x) => a + x.price, 0)
  const sent = step >= 4
  const cats = [m.coffee, m.coffee, m.juices, m.food]
  return (
    <div ref={ref} className="device phone" role="img" aria-label={m.phoneLabel}>
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="p-head">
          <span className="p-badge"><Coffee size={13} /></span>
          <span className="p-head-txt"><b>{m.orderFromPhone}</b></span>
          <span className="p-table">{m.table(3)}</span>
        </div>
        <div className="p-search"><Search size={12} /> {m.search}</div>
        <div className="p-chips"><span className="on">{m.coffee}</span><span>{m.juices}</span><span>{m.food}</span></div>
        {MENU.map((it, i) => (
          <div key={i} className={`p-item ${it.out ? 'out' : ''} ${step === i + 1 ? 'tap' : ''}`}>
            <span className="p-img" style={{ background: it.c }} />
            <span className="p-txt">
              <b>{m.items[i]}</b>
              <small>{it.out ? m.soldOut : it.custom ? m.customisable : cats[i]}</small>
            </span>
            <span className="p-price">{it.price} {t.currency}</span>
          </div>
        ))}
        <div className="p-bill">{m.requestBill}</div>
        <div className={`p-basket ${count === 0 ? 'empty' : ''} ${sent ? 'sent' : ''}`} key={sent ? 'sent' : 'basket'}>
          {sent
            ? <span className="p-sent"><Check size={13} /> {m.sent}</span>
            : <><span>{m.viewBasket(count)}</span><b key={total} className="p-total">{total} {t.currency}</b></>}
        </div>
      </div>
    </div>
  )
}

export function AlertMock() {
  const t = useT()
  return (
    <div className="alert-mock" aria-hidden="true">
      <span className="alert-ico"><Bell size={16} /></span>
      <span>
        <b>{t.mock.newQrOrder}</b>
        <small>{t.mock.alertLine(t.currency)}</small>
      </span>
    </div>
  )
}

const HOURS = [12, 28, 46, 38, 30, 52, 70, 88, 64, 40]

function Num({ value, start, suffix = '' }) {
  const v = useCountUp(value, { start, ms: 1400 })
  return <b>{formatPrice(v)}{suffix}</b>
}

export function ReportMock() {
  const t = useT()
  const m = t.mock
  const ref = useRef(null)
  const go = useInView(ref, true)
  return (
    <div ref={ref} className={`report-mock ${go ? 'go' : ''}`} aria-hidden="true">
      <div className="r-head">
        <b>{m.dailyReport}</b>
        <small><span className="live-dot" /> {m.today}</small>
      </div>
      <div className="r-kpis">
        <div><small>{m.sales}</small><Num value={38420} start={go} suffix={` ${t.currency}`} /></div>
        <div><small>{m.cash}</small><Num value={24110} start={go} /></div>
        <div><small>{m.card}</small><Num value={14310} start={go} /></div>
      </div>
      <small className="r-label">{m.perHour}</small>
      <div className="r-bars">
        {HOURS.map((h, i) => <span key={i} style={{ height: `${h}%`, '--i': i }} />)}
      </div>
      <small className="r-label">{m.bestSellers}</small>
      <div className="r-list">
        {[142, 98, 41].map((n, i) => (
          <div key={i} style={{ '--i': i }}><span>{m.items[i]}</span><Num value={n} start={go} /></div>
        ))}
      </div>
      <div className="r-cash">
        <span>{m.expected} <Num value={24110} start={go} /></span>
        <span>{m.counted} <Num value={24100} start={go} /></span>
        <span className="diff">{m.difference} −10</span>
      </div>
    </div>
  )
}
