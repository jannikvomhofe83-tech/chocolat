import { useLayoutEffect, useRef } from 'react'
import { Img, Icon, ButtonGold, ButtonGhost, SectionHead } from '../components/ui.jsx'
import {
  Reveal,
  Parallax,
  SplitHeadline,
  Counter,
  usePageMeta,
  usePrefersReducedMotion,
  gsap,
} from '../lib/anim.jsx'
import { CtaBanner } from '../components/shared.jsx'
import PralinenShowcase from '../components/PralinenShowcase.jsx'
import { story } from '../data/content.js'

/* ————— 1) Fullscreen-Hero: Pralinen-Nahaufnahme mit Parallax, große Fades ins Braun ————— */
function Hero() {
  return (
    <section className="grain relative flex min-h-svh items-end overflow-hidden bg-cacao-950 pb-24 pt-36">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={9} className="h-[114%]">
          <Img
            name="praline-04"
            alt=""
            className="h-full w-full object-cover opacity-65"
            sizes="100vw"
            eager
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-cacao-950 via-cacao-950/40 to-cacao-950/35" />
        {/* Großer, weicher Übergang in das Zahlen-Band darunter */}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Pralinen & Schokolade · Handarbeit hinter Glas
          </p>
        </Reveal>
        <SplitHeadline
          text="Verführungen ohne Ende"
          accent={['Verführungen']}
          className="max-w-4xl text-5xl text-cream-100 sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.4}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">
            Über 70 Sorten hauseigene Pralinen, handgeschöpfte Tafeln, Bruchschokolade und knusprige
            Florentiner — täglich frisch aus der gläsernen Manufaktur in der Landshuter Neustadt.
          </p>
        </Reveal>
        <Reveal delay={0.55} className="mt-9 flex flex-wrap gap-4">
          <ButtonGold href="#sortiment">
            Sortiment entdecken
            <Icon name="pfeil" className="h-4 w-4 rotate-90" />
          </ButtonGold>
          <ButtonGhost to="/kurse" dark>
            Pralinenkurs erleben
          </ButtonGhost>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— 2) Zahlen-Band mit Countern + scrub-schwebenden Trüffelhälften ————— */
const fakten = [
  { wert: 70, suffix: '+', label: 'Sorten hauseigene Pralinen' },
  { wert: 100, suffix: ' %', label: 'Handarbeit hinter Glas' },
  { wert: 7, suffix: '', label: 'Gewürzaromen — von Chili bis Kardamom' },
  { wert: 2020, suffix: '', noGroup: true, label: 'Seit diesem Jahr: Bio-Kakao aus der Mata Atlântica' },
]

function Fakten() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      const scrub = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      gsap.fromTo('.fk-praline-r', { y: -36, rotation: -8 }, { y: 44, rotation: 10, ease: 'none', scrollTrigger: scrub })
      gsap.fromTo('.fk-praline-l', { y: 28, rotation: 14 }, { y: -34, rotation: 3, ease: 'none', scrollTrigger: scrub })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={ref} className="relative overflow-hidden bg-cacao-900">
      {/* Halbierte Trüffel (transparente Kanten) schweben mit Scrub-Parallax am Rand */}
      <img
        src="/images/menu/tile-praline.webp"
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="fk-praline-r pointer-events-none absolute -right-24 top-6 hidden w-72 lg:block"
      />
      <img
        src="/images/menu/tile-praline.webp"
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="fk-praline-l pointer-events-none absolute -left-28 bottom-2 hidden w-56 lg:block"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <p className="eyebrow mb-12 text-center text-gold-300">Die Manufaktur in Zahlen</p>
        </Reveal>
        <Reveal stagger={0.12} y={34} className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {fakten.map((f) => (
            <div key={f.label} className="text-center">
              <p className="font-display text-5xl text-gold-300 sm:text-6xl">
                <Counter value={f.wert} suffix={f.suffix} noGroup={f.noGroup} />
              </p>
              <p className="mx-auto mt-3 max-w-52 text-sm leading-relaxed text-cream-200/70">{f.label}</p>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Weicher Übergang in die Story-Sektion */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#392718]" aria-hidden="true" />
    </section>
  )
}

/* ————— 3) Story: Die gläserne Manufaktur (Bogen-Bild mit Parallax) ————— */
const glaesernPunkte = [
  { icon: 'glas', text: 'Produktion hinter Glas — schauen Sie uns direkt über die Schulter' },
  { icon: 'hand', text: 'Jede Praline entsteht von Hand, ohne Kompromisse' },
  { icon: 'uhr', text: 'Täglich frisch — auch der Schokoladenkuchen aus dem Ofen' },
]

function Glaesern() {
  return (
    <section className="relative overflow-hidden bg-[#392718] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHead eyebrow="Zuschauen ausdrücklich erwünscht" dark>
              Die <span className="accent-i">gläserne</span> Manufaktur
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/80">{story.glaesern.text}</p>
          </Reveal>
          <Reveal stagger={0.1} className="mt-8 space-y-4">
            {glaesernPunkte.map((p) => (
              <div key={p.icon} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/40 text-gold-300">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <p className="pt-1.5 text-cream-200/85">{p.text}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-4">
            <ButtonGold to="/kurse">Selbst eintauchen: Pralinenkurs</ButtonGold>
            <ButtonGhost to="/ueber-uns" dark>
              Unsere Geschichte
            </ButtonGhost>
          </Reveal>
        </div>

        {/* Bogen-Fenster in die Manufaktur */}
        <div className="relative mx-auto w-full max-w-md">
          <Reveal y={48}>
            <div className="overflow-hidden rounded-t-full rounded-b-3xl border border-gold-400/40 p-3">
              <div className="overflow-hidden rounded-t-full rounded-b-2xl">
                <Parallax speed={8}>
                  <Img
                    name="manufaktur-banner-41"
                    alt="Pralinenherstellung in der gläsernen Manufaktur"
                    className="aspect-[3/4] w-full scale-110 object-cover"
                    sizes="(min-width:1024px) 448px, 90vw"
                  />
                </Parallax>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.25} className="absolute -bottom-8 -left-4 hidden w-40 overflow-hidden rounded-full border-4 border-[#392718] shadow-xl shadow-black/40 sm:block lg:-left-12 lg:w-48">
            <Img
              name="kurs-1"
              alt="Pralinen werden von Hand in Schokolade getunkt"
              className="aspect-square w-full object-cover"
              sizes="192px"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— 4) Sortiment: horizontale Snap-Reihe mit Pop-in (back.out) + Pralinen-Scrub-Strip ————— */
const sortiment = [
  {
    titel: 'Über 70 Sorten Pralinen',
    text: 'Die Pralinenauswahl für den Genießer — schauen Sie zu, wie hinter Glas Ihre Lieblingspraline mit Liebe produziert wird.',
    bild: 'pralinen-auswahl-31',
    alt: 'Pralinenauswahl aus der gläsernen Manufaktur',
  },
  {
    titel: 'Handgeschöpfte Tafeln',
    text: 'Belgischer und Schweizer Edelkakao, von Hand geschöpft und mit edlen Zutaten veredelt.',
    bild: 'manufaktur-quer-4',
    alt: 'Handgeschöpfte Schokoladentafeln aus der Manufaktur',
  },
  {
    titel: 'Bruchschokolade & Florentiner',
    text: 'Bruchschokolade mit verschiedensten edlen Nüssen und Früchten — dazu knusprige Florentiner.',
    bild: 'laden-2',
    alt: 'Bruchschokolade und Florentiner in der Ladentheke',
  },
  {
    titel: 'Schokoladenkuchen',
    text: 'Kommt täglich duftend aus dem Ofen und wird in beste belgische Schokolade getunkt — immer eine Sünde wert.',
    bild: 'manufaktur-quer-7',
    alt: 'Schokoladenkuchen, in belgische Schokolade getunkt',
    badge: 'Täglich frisch',
  },
]

const stripPralinen = ['praline-01', 'praline-02', 'praline-03', 'praline-05', 'praline-06', 'praline-07', 'praline-08', 'praline-09', 'praline-10']

function PralinenStrip() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: 0 },
        {
          xPercent: -16,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <div className="mt-16 overflow-hidden" aria-hidden="true">
      <div ref={ref} className="flex w-max gap-4 sm:gap-6" style={{ willChange: 'transform' }}>
        {[...stripPralinen, ...stripPralinen].map((p, i) => (
          <Img
            key={`${p}-${i}`}
            name={p}
            alt=""
            className="h-20 w-20 shrink-0 rounded-full border border-cacao-900/10 object-cover shadow-sm sm:h-28 sm:w-28"
            sizes="112px"
          />
        ))}
      </div>
    </div>
  )
}

function Sortiment() {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !wrapRef.current) return
    const el = wrapRef.current
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.sort-card', el)
      gsap.fromTo(
        cards,
        { scale: 0.7, y: 60, autoAlpha: 0 },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.13,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: el, start: 'top 75%', once: true },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced])

  const scrollBy = (dir) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('article')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 20), behavior: 'smooth' })
  }

  return (
    <section id="sortiment" ref={wrapRef} className="scroll-mt-24 overflow-hidden bg-cream-200/60 py-24 lg:py-28">
      <span id="desserts" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead eyebrow="Verführungen ohne Ende">
              Was täglich <span className="accent-i">frisch</span> entsteht
            </SectionHead>
          </Reveal>
          <Reveal delay={0.1} className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Vorherige Karten"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-cacao-900/25 text-cacao-900 transition-colors hover:border-cacao-900 hover:bg-cacao-900 hover:text-cream-100"
            >
              <Icon name="pfeil" className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Weitere Karten"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-cacao-900/25 text-cacao-900 transition-colors hover:border-cacao-900 hover:bg-cacao-900 hover:text-cream-100"
            >
              <Icon name="pfeil" className="h-5 w-5" />
            </button>
          </Reveal>
        </div>
      </div>

      {/* Horizontale Snap-Reihe */}
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-[max(1.25rem,calc((100vw-80rem)/2+2rem))]"
        aria-label="Sortiment der Manufaktur — horizontal scrollbar"
      >
        {sortiment.map((s, i) => (
          <article
            key={s.titel}
            className="sort-card group flex w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-cacao-900/10 bg-cream-50 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-cacao-900/10 sm:w-100"
          >
            <div className="relative overflow-hidden">
              <Img
                name={s.bild}
                alt={s.alt}
                className="tile-img aspect-[4/3] w-full object-cover"
                sizes="(min-width:640px) 400px, 78vw"
              />
              {s.badge && (
                <span className="absolute left-4 top-4 -rotate-2 rounded-full bg-gold-400 px-3.5 py-1.5 text-xs font-bold text-cacao-950 shadow-lg">
                  {s.badge}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="font-display text-sm italic text-gold-600">0{i + 1}</p>
              <h3 className="mt-1 font-display text-2xl leading-snug text-cacao-900">{s.titel}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cacao-700">{s.text}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Pralinen-Parade mit Scrub-Drift */}
      <PralinenStrip />
      <Reveal delay={0.1}>
        <p className="mt-8 text-center text-sm text-cacao-700">
          … und viele weitere Sorten warten frisch gefertigt in der Theke auf Sie.
        </p>
      </Reveal>
    </section>
  )
}

/* ————— 6) Garantie & Herkunft (dunkel): Edelkakao, Or Noir Paris, Bio-Kakao ————— */
const garantie = [
  { icon: 'kakao', text: 'Ausschließlich Edelkakao aus Belgien und der Schweiz' },
  { icon: 'check', text: 'Keine künstlichen Aromen' },
  { icon: 'blatt', text: 'Keine Konservierungsstoffe' },
]

function Herkunft() {
  return (
    <section className="relative overflow-hidden bg-cacao-950 pb-24 pt-32 lg:pb-32 lg:pt-40">
      {/* Weicher Übergang aus der Kardamom-Welt des Showcase */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#1f2e1a] to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Unsere Garantie" dark center>
            Genuss ohne <span className="accent-i">Kompromisse</span>
          </SectionHead>
          <p className="mx-auto mt-5 max-w-xl text-center text-cream-200/75">
            Was in unsere Schokolade kommt, entscheiden wir mit größter Sorgfalt — und was nicht
            hineinkommt, erst recht.
          </p>
        </Reveal>

        <Reveal stagger={0.1} y={38} className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          {garantie.map((g) => (
            <div
              key={g.icon}
              className="flex items-center gap-4 rounded-2xl border border-cream-100/15 bg-cacao-900/60 p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-400 text-cacao-950">
                <Icon name={g.icon} className="h-5.5 w-5.5" />
              </span>
              <p className="text-sm font-medium leading-snug text-cream-100">{g.text}</p>
            </div>
          ))}
        </Reveal>

        {/* Or Noir Atelier, Paris */}
        <div className="mt-24 grid items-center gap-12 lg:mt-32 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <Parallax speed={7}>
                <Img
                  name="paris-atelier-4"
                  alt="Olaf und Inge Minet komponieren ihre eigene Kuvertüre im Or Noir Atelier in Paris"
                  className="aspect-[4/3] w-full scale-110 object-cover"
                  sizes="(min-width:1024px) 600px, 100vw"
                />
              </Parallax>
            </div>
            <Reveal delay={0.2} className="absolute -bottom-8 -right-4 hidden w-44 overflow-hidden rounded-full border-4 border-cacao-950 shadow-xl shadow-black/40 sm:block lg:-right-8">
              <Img
                name="paris-atelier-2"
                alt="Verkostung der eigenen Rezeptur im Or Noir Atelier"
                className="aspect-square w-full object-cover"
                sizes="176px"
              />
            </Reveal>
          </div>
          <div>
            <Reveal>
              <SectionHead eyebrow="Cacao Barry · Or Noir Atelier, Paris" dark>
                Unsere eigene <span className="accent-i">Kuvertüre</span>
              </SectionHead>
              <p className="mt-6 text-lg leading-relaxed text-cream-200/80">
                Olaf und Inge Minet komponierten im Or Noir Atelier in Paris ihre eigene
                Schokoladen-Rezeptur — ein Geschmacksprofil, das es nur bei uns gibt. Diese Kuvertüre
                bildet die Basis vieler unserer Pralinen und handgeschöpften Tafeln.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Bio-Kakao aus der Mata Atlântica */}
        <div className="mt-24 grid items-center gap-12 lg:mt-32 lg:grid-cols-2 lg:gap-20">
          <div className="order-1">
            <Reveal>
              <SectionHead eyebrow="Seit 2020 · Mata Atlântica, Brasilien" dark>
                Bio-Kakao mit <span className="accent-i">Haltung</span>
              </SectionHead>
              <p className="mt-6 text-lg leading-relaxed text-cream-200/80">{story.kakao.text}</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <ButtonGhost to="/ueber-uns" dark>
                Mehr über unsere Herkunft
              </ButtonGhost>
            </Reveal>
          </div>
          <Reveal stagger={0.12} className="order-2 grid grid-cols-2 gap-4">
            <div className="group overflow-hidden rounded-t-full rounded-b-2xl">
              <Img
                name="kakao-brasilien-4"
                alt="Kakaoplantage in der Mata Atlântica, Brasilien"
                className="tile-img aspect-[3/4] w-full object-cover"
                sizes="(min-width:1024px) 300px, 45vw"
              />
            </div>
            <div className="group mt-10 overflow-hidden rounded-t-full rounded-b-2xl">
              <Img
                name="kakao-brasilien-9"
                alt="Olaf Minet pflanzt einen Baum im brasilianischen Regenwald"
                className="tile-img aspect-[3/4] w-full object-cover"
                sizes="(min-width:1024px) 300px, 45vw"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— Seite ————— */
export default function Manufaktur() {
  usePageMeta(
    'Pralinen & Schokolade',
    'Über 70 Sorten handgemachte Pralinen, Gewürzpralinen, handgeschöpfte Tafeln, Bruchschokolade, Florentiner und täglich frischer Schokoladenkuchen — aus der gläsernen Manufaktur in Landshut.'
  )
  return (
    <>
      <Hero />
      <Fakten />
      <Glaesern />
      <Sortiment />
      <PralinenShowcase />
      <Herkunft />
      <CtaBanner bild="laden-innen" />
    </>
  )
}
