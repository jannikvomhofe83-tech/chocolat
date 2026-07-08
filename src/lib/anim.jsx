import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

/* ————— prefers-reduced-motion ————— */
const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => mq?.matches ?? false)
  useEffect(() => {
    const fn = (e) => setReduced(e.matches)
    mq?.addEventListener('change', fn)
    return () => mq?.removeEventListener('change', fn)
  }, [])
  return reduced
}

/* ————— Lenis Smooth Scroll + ScrollTrigger-Sync ————— */
const SmoothCtx = createContext(null)
export const useLenis = () => useContext(SmoothCtx)

export function SmoothScroll({ children }) {
  const reduced = usePrefersReducedMotion()
  const [lenis, setLenis] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (reduced) return
    const instance = new Lenis({ duration: 1.15, smoothWheel: true })
    const raf = (time) => instance.raf(time * 1000)
    instance.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    return () => {
      gsap.ticker.remove(raf)
      instance.destroy()
      setLenis(null)
    }
  }, [reduced])

  /* Bei Routenwechsel nach oben + Trigger neu messen */
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname, lenis])

  return <SmoothCtx.Provider value={lenis}>{children}</SmoothCtx.Provider>
}

/* ————— Reveal: Fade/Slide-In beim Scrollen ————— */
export function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  y = 36,
  delay = 0,
  duration = 0.9,
  stagger = 0,
  once = true,
  ...rest
}) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const targets = stagger ? el.children : el
    const ctx = gsap.context(() => {
      /* Bei Stagger werden die Kinder animiert — das (per CSS versteckte)
         Elternelement muss dann selbst sofort sichtbar sein */
      if (stagger) gsap.set(el, { opacity: 1 })
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once },
          clearProps: 'transform',
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced, y, delay, duration, stagger, once])

  return (
    <Tag ref={ref} data-reveal={reduced ? undefined : ''} className={className} {...rest}>
      {children}
    </Tag>
  )
}

/* ————— Parallax auf Bildern ————— */
export function Parallax({ children, speed = 12, className = '' }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced, speed])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}

/* ————— Zahlen-Counter ————— */
export function Counter({ value, suffix = '', noGroup = false, className = '' }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const fmt = (n) => (noGroup ? String(Math.round(n)) : Math.round(n).toLocaleString('de-DE'))

  useLayoutEffect(() => {
    if (!ref.current) return
    if (reduced) {
      ref.current.textContent = fmt(value) + suffix
      return
    }
    const el = ref.current
    const obj = { n: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: value,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => (el.textContent = fmt(obj.n) + suffix),
      })
    }, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, suffix, reduced])

  return (
    <span ref={ref} className={className} aria-label={fmt(value) + suffix}>
      {fmt(value) + suffix}
    </span>
  )
}

/* ————— Headline mit Wort-für-Wort-Reveal ————— */
export function SplitHeadline({ as: Tag = 'h1', text, accent = [], className = '', delay = 0 }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const words = text.split(' ')

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const spans = ref.current.querySelectorAll('.sh-w')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, delay, stagger: 0.07, ease: 'power4.out' }
      )
    }, ref.current)
    return () => ctx.revert()
  }, [reduced, delay, text])

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <span className={`sh-w inline-block ${accent.includes(w.replace(/[.,]/g, '')) ? 'accent-i' : ''}`}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  )
}

/* ————— Seitentitel & Meta ————— */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — Chocolat Manufaktur Landshut` : 'Chocolat Manufaktur Landshut'
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}

export { gsap, ScrollTrigger }
