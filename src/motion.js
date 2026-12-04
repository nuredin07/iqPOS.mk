// Small animation helpers. Everything respects the visitor's "reduce motion" setting.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'
export const reducedMotion = () => typeof window !== 'undefined' && (window.matchMedia?.(QUERY).matches ?? false)

/** Reduced-motion setting as React state. On the server (prerender) it is always false. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia?.(QUERY)
      mq?.addEventListener('change', cb)
      return () => mq?.removeEventListener('change', cb)
    },
    reducedMotion,
    () => false,
  )
}

// Elements that fade up as they scroll into view. Siblings get a small stagger.
const REVEAL = [
  '.section-head', '.page-hero .container > *', '.feature-card', '.plan', '.plans-note', '.billing-toggle',
  '.steps li', '.faq details', '.split > *', '.checks li', '.role-card', '.req-card', '.diagram > *',
  '.one-time', '.table-wrap', '.form', '.contact-side > *', '.cta-inner > *', '.strip-grid > *',
  '.footer-grid > *', '.plan-pill', '.text-link', '.feature-ico.lg',
].join(',')

// Cards that get a glow following the mouse.
const SPOT = '.feature-card, .req-card, .role-card, .steps li, .plan, .d-node'

/** Wires scroll reveal on the current page. Re-run when the page or language changes. */
export function useScrollReveal(deps) {
  useEffect(() => {
    const els = [...document.querySelectorAll(REVEAL)].filter((el) => !el.closest('.hero') && !el.classList.contains('is-in'))
    document.querySelectorAll(SPOT).forEach((el) => el.classList.add('spot'))
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )
    const fold = window.innerHeight
    els.forEach((el) => {
      // Already visible when the page opens (the HTML is prerendered): leave it, so nothing flickers.
      if (el.getBoundingClientRect().top < fold * 0.9) { el.classList.add('is-in'); return }
      const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0
      el.style.setProperty('--d', `${Math.min(i, 6) * 80}ms`)
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
}

/** Moves the glow on `.spot` cards to follow the pointer. */
export function useSpotlight() {
  useEffect(() => {
    if (reducedMotion()) return
    const on = (e) => {
      const card = e.target.closest?.('.spot')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', on, { passive: true })
    return () => document.removeEventListener('pointermove', on)
  }, [])
}

/** True while the element is on screen (used to pause mockup animations off screen). */
export function useInView(ref, once = false) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting)
      if (once && e.isIntersecting) io.disconnect()
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, once])
  return inView
}

/** Calls `fn` every `ms` while `active`, unless the visitor prefers reduced motion. */
export function useTicker(fn, ms, active = true) {
  const saved = useRef(fn)
  useEffect(() => { saved.current = fn })
  useEffect(() => {
    if (!active || reducedMotion()) return
    const id = window.setInterval(() => saved.current(), ms)
    return () => window.clearInterval(id)
  }, [ms, active])
}

/** Animates a number towards `target` (count-up). Starts from `from` the first time `start` is true. */
export function useCountUp(target, { start = true, from = 0, ms = 1100 } = {}) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(from)
  const current = useRef(value)
  useEffect(() => {
    if (!start || reduced) return
    const begin = current.current
    if (begin === target) return
    let raf
    const t0 = performance.now()
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms)
      const eased = 1 - Math.pow(1 - p, 3)
      const v = begin + (target - begin) * eased
      current.current = v
      setValue(v)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, start, ms, reduced])
  return reduced ? target : value
}
