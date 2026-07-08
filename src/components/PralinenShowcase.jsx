import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, usePrefersReducedMotion } from '../lib/anim.jsx'
import { Img, ButtonGhost } from './ui.jsx'
import { aromen } from '../data/content.js'

/**
 * Signature-Feature: Beim Scrollen erscheint jede Gewürzpraline einzeln groß im
 * Viewport. Ihre Aroma-Farbwelt färbt den gesamten Sektionshintergrund weich um,
 * das Produktbild bewegt sich mit Parallax, die Beschreibung staggert herein.
 * Mit prefers-reduced-motion: statische, gestapelte Panels ohne Pinning.
 */
export default function PralinenShowcase() {
  const wrapRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !wrapRef.current) return
    const wrap = wrapRef.current

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray('.ps-slide')
      const dots = gsap.utils.toArray('.ps-dot')
      const n = slides.length

      /* Ausgangszustand: nur Slide 0 sichtbar */
      slides.forEach((s, i) => {
        gsap.set(s, { autoAlpha: i === 0 ? 1 : 0 })
        gsap.set(s.querySelector('.ps-img'), { yPercent: i === 0 ? 0 : 12, scale: i === 0 ? 1 : 0.92 })
      })
      gsap.set(dots[0], { opacity: 1 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: `+=${n * 90}%`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      })

      slides.forEach((slide, i) => {
        const img = slide.querySelector('.ps-img')
        const lines = slide.querySelectorAll('.ps-line')

        if (i > 0) {
          const prev = slides[i - 1]
          const at = `s${i}`
          tl.addLabel(at)
            /* Hintergrund weich umfärben */
            .to(wrap, { backgroundColor: aromen[i].bg, duration: 0.5 }, at)
            /* Crossfade */
            .to(prev, { autoAlpha: 0, duration: 0.35 }, at)
            .to(prev.querySelector('.ps-img'), { yPercent: -12, scale: 0.94, duration: 0.4 }, at)
            .fromTo(slide, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, `${at}+=0.15`)
            .fromTo(img, { yPercent: 14, scale: 0.9 }, { yPercent: 0, scale: 1, duration: 0.5 }, `${at}+=0.15`)
            .fromTo(
              lines,
              { y: 34, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.07 },
              `${at}+=0.25`
            )
            /* Punkte-Navigation */
            .to(dots[i - 1], { opacity: 0.35, duration: 0.2 }, at)
            .to(dots[i], { opacity: 1, duration: 0.2 }, at)
        }

        /* Halte-Phase mit sanftem Parallax auf dem Produktbild */
        tl.to(img, { yPercent: -6, duration: 0.55 }, i === 0 ? 0 : `s${i}+=0.55`)
      })
    }, wrap)

    return () => ctx.revert()
  }, [reduced])

  /* ————— Reduced-Motion: statische Panels ————— */
  if (reduced) {
    return (
      <section aria-label="Unsere Gewürzpralinen">
        <ShowcaseIntro />
        {aromen.map((a) => (
          <div key={a.id} className="px-5 py-20 sm:px-8" style={{ backgroundColor: a.bg }}>
            <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
              <SlideImage a={a} />
              <SlideText a={a} />
            </div>
          </div>
        ))}
      </section>
    )
  }

  return (
    <section aria-label="Unsere Gewürzpralinen">
      <ShowcaseIntro />
      <div
        ref={wrapRef}
        className="relative flex min-h-svh items-center overflow-hidden"
        style={{ backgroundColor: aromen[0].bg }}
      >
        <div className="grain absolute inset-0" aria-hidden="true" />

        {aromen.map((a, i) => (
          <div key={a.id} className="ps-slide absolute inset-0 flex items-center px-5 sm:px-8" aria-hidden={i !== 0}>
            <div className="mx-auto grid w-full max-w-6xl items-center gap-8 pt-14 lg:grid-cols-2 lg:gap-16 lg:pt-0">
              <SlideImage a={a} />
              <SlideText a={a} />
            </div>
          </div>
        ))}

        {/* Punkte-Navigation */}
        <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-5 sm:right-8 lg:flex" aria-hidden="true">
          {aromen.map((a, i) => (
            <div key={a.id} className="ps-dot flex items-center gap-3 opacity-35">
              <span className="font-display text-sm italic text-cream-100">0{i + 1}</span>
              <span className="h-px w-8 bg-cream-100/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ShowcaseIntro() {
  return (
    <div className="bg-cacao-950 px-5 pb-20 pt-24 text-center sm:px-8">
      <p className="eyebrow mb-4 text-gold-300">Haben Sie schon einmal probiert?</p>
      <h2 className="mx-auto max-w-3xl text-3xl text-cream-100 sm:text-4xl lg:text-5xl">
        Gewürzpralinen — <span className="accent-i">Aromen</span>, die man nicht erwartet
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-cream-200/70">
        Chili, Pfeffer, Safran, Balsamico, Olive oder Kardamom: Scrollen Sie durch vier Welten unserer über 70 Sorten.
      </p>
    </div>
  )
}

function SlideImage({ a }) {
  return (
    <div className="ps-img relative mx-auto w-full max-w-105" style={{ willChange: 'transform' }}>
      <div
        className="absolute -inset-8 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: a.accent }}
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-full border border-cream-100/15 shadow-2xl shadow-black/40">
        <Img name={a.bild} alt={`Praline ${a.name}`} className="aspect-square w-full object-cover" sizes="(min-width:1024px) 420px, 80vw" />
      </div>
    </div>
  )
}

function SlideText({ a }) {
  return (
    <div className="pb-10 text-center lg:pb-0 lg:text-left">
      <p className="ps-line eyebrow mb-3" style={{ color: a.accent }}>
        {a.claim}
      </p>
      <h3 className="ps-line font-display text-5xl text-cream-100 sm:text-6xl lg:text-7xl">
        <span className="accent-i" style={{ color: a.accent }}>
          {a.name}
        </span>
      </h3>
      <p className="ps-line mx-auto mt-5 max-w-md text-lg leading-relaxed text-cream-200/85 lg:mx-0">{a.text}</p>
      <div className="ps-line mt-8">
        <ButtonGhost to="/manufaktur" dark>
          Alle Pralinen entdecken
        </ButtonGhost>
      </div>
    </div>
  )
}
