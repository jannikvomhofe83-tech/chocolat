import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Img, Icon, ButtonGold, ButtonGhost, SectionHead } from '../components/ui.jsx'
import { Reveal, Parallax, usePageMeta, usePrefersReducedMotion, gsap } from '../lib/anim.jsx'
import PralinenShowcase from '../components/PralinenShowcase.jsx'
import { CtaBanner, HoursCard } from '../components/shared.jsx'
import { kategorien, kurse, proof, story, saeulen, kontakt } from '../data/content.js'

/* KI-generierte Hero-Clips (kie.ai/Veo, aus echten Kundenfotos):
   Clip 1 (Praline fliegt in die Schachtel) → Clip 2 (Eiskugeln landen auf Waffeln) → Loop */
const heroClips = [
  { src: '/videos/hero-pralinen.mp4', poster: '/videos/hero-pralinen-poster.webp' },
  { src: '/videos/hero-eis.mp4', poster: '/videos/hero-eis-poster.webp' },
]

/* ————— Hero: Video-Sequenz mit Crossfade ————— */
function Hero() {
  const [active, setActive] = useState(0)
  const reduced = usePrefersReducedMotion()
  const refs = [useRef(null), useRef(null)]

  /* Wenn ein Clip endet: anderen Clip von vorn starten und weich überblenden */
  function onEnded() {
    const next = (active + 1) % heroClips.length
    const v = refs[next].current
    if (v) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
    setActive(next)
  }

  useEffect(() => {
    if (reduced) return
    refs[0].current?.play().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return (
    <section className="grain relative flex min-h-svh items-center overflow-hidden bg-cacao-950">
      {/* Video-Hintergrund (reduced-motion: statisches Poster) */}
      <div className="absolute inset-0" aria-hidden="true">
        {reduced ? (
          <img
            src={heroClips[0].poster}
            alt=""
            className="h-full w-full object-cover"
            fetchpriority="high"
          />
        ) : (
          heroClips.map((c, i) => (
            <video
              key={c.src}
              ref={refs[i]}
              src={c.src}
              poster={i === 0 ? c.poster : undefined}
              muted
              playsInline
              preload={i === 0 ? 'auto' : 'metadata'}
              onEnded={i === active ? onEnded : undefined}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${
                i === active ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950/75 via-cacao-950/35 to-cacao-950/60" />
        {/* Weicher Übergang in die braune Intro-Sektion darunter — so groß,
            dass Hero und Intro wie eine durchgehende Fläche wirken */}
        <div className="absolute inset-x-0 bottom-0 h-[60svh] bg-gradient-to-b from-transparent via-[#392718]/75 to-[#392718]" />
        <div className="absolute inset-x-0 -bottom-1 h-24 bg-[#392718]" />
      </div>

      {/* Nur das Logo — groß und mittig; Farbe wechselt synchron zum Video:
          Clip 1 (dunkle Pralinen) → Creme, Clip 2 (helle Waffeln) → Schokobraun */}
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-center px-5 sm:px-8">
        <h1 className="sr-only">Chocolat Manufaktur & Laden — Landshut</h1>
        <Reveal delay={0.3} y={24}>
          <div className="relative w-[78vw] max-w-2xl lg:max-w-3xl">
            <img
              src="/images/logo-hero.png"
              alt="Chocolat Manufaktur & Laden"
              width="2260"
              height="920"
              fetchpriority="high"
              className={`w-full drop-shadow-[0_4px_28px_rgba(0,0,0,0.55)] transition-opacity duration-1000 ease-out ${
                active === 0 ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <img
              src="/images/logo-hero-brown.png"
              alt=""
              aria-hidden="true"
              width="2260"
              height="920"
              className={`absolute inset-0 w-full drop-shadow-[0_4px_20px_rgba(245,239,230,0.35)] transition-opacity duration-1000 ease-out ${
                active === 1 ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </Reveal>
      </div>

      {/* Scroll-Hinweis */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream-200/60" aria-hidden="true">
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-current p-1.5">
          <div className="h-2.5 w-1 animate-bounce rounded-full bg-current" />
        </div>
      </div>
    </section>
  )
}

/* ————— Intro: Schokobraun mit Roll-in-Video (Pralinen von links, Eiskugeln von rechts).
   Spielt einmal beim Reinscrollen, friert dann auf dem letzten Frame ein. ————— */
function UspBar() {
  const videoRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !videoRef.current) return
    const v = videoRef.current
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.play().catch(() => {})
          io.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  return (
    <section className="relative overflow-hidden bg-[#392718]">
      {!reduced && (
        <video
          ref={videoRef}
          src="/videos/intro-rollin.mp4"
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
      )}
      {/* Farbangleich + nahtloser Anschluss an Hero (oben) und Sortiment (unten) */}
      <div className="absolute inset-0 bg-cacao-900/25" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#392718] via-[#392718]/70 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-cacao-900" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 lg:py-28">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center justify-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Gläserne Manufaktur · Landshut
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-3xl leading-[1.1] text-cream-100 sm:text-4xl lg:text-5xl">
            Das Zentrum des süßen <span className="accent-i">Verlangens</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-cream-200/85">
            Über 70 Sorten handgefertigte Pralinen, täglich wechselndes Eis und eine Manufaktur, die Ihnen beim
            Entstehen zusieht — mitten in der Landshuter Neustadt.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-7 flex flex-wrap justify-center gap-4">
          <ButtonGold to="/kontakt">
            <Icon name="pin" className="h-4 w-4" />
            Besuchen Sie uns
          </ButtonGold>
          <ButtonGhost to="/kurse" dark>
            Kurse entdecken
          </ButtonGhost>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Sortiment: alle Leistungen auf einen Blick — jede Leistung steht in einer
   echten, halbierten 3D-Praline (KI-generiert auf Sektions-Braun). Die Gutschein-
   Praline (mit Goldschleife) fliegt als Letzte ein und hinterlässt eine Gold-Spur. ————— */
const leistungsPralinen = [
  { slug: '/manufaktur', titel: 'Pralinen & Schokolade', bild: 'tile-praline' },
  { slug: '/eis', titel: 'Eis', bild: 'tile-eis' },
  { slug: '/desserts', titel: 'Desserts & Catering', bild: 'tile-dessert2' },
  { slug: '/kurse', titel: 'Kurse & Events', bild: 'tile-kurse' },
  { slug: '/geschenke', titel: 'Geschenke & Firmenkunden', bild: 'tile-torte' },
  { slug: '/gutscheine', titel: 'Gutscheine', bild: 'tile-gutschein-karte', geschenk: true },
]

function CategoryGrid() {
  const wrapRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !wrapRef.current) return
    const el = wrapRef.current
    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray('.praline-tile:not(.praline-gift)', el)
      const gift = el.querySelector('.praline-gift')
      gsap.set(tiles, { scale: 0.4, autoAlpha: 0 })
      if (gift) gsap.set(gift, { x: '60vw', y: -220, rotation: 380, scale: 0.5, autoAlpha: 0 })

      /* Gold-Spur: während des Einflugs kleine Funken an der aktuellen Position ablegen */
      let lastSpark = 0
      const spawnSpark = () => {
        const now = performance.now()
        if (now - lastSpark < 36 || !gift) return
        lastSpark = now
        const wrapRect = el.getBoundingClientRect()
        const r = gift.getBoundingClientRect()
        const s = document.createElement('span')
        const size = 6 + Math.random() * 10
        s.style.cssText = `position:absolute;left:${r.left - wrapRect.left + r.width / 2 + (Math.random() - 0.5) * 30}px;top:${
          r.top - wrapRect.top + r.height / 2 + (Math.random() - 0.5) * 30
        }px;width:${size}px;height:${size}px;border-radius:9999px;background:radial-gradient(circle,#dcc27a,#c9a84c 60%,transparent);pointer-events:none;z-index:5;`
        el.appendChild(s)
        gsap.to(s, { autoAlpha: 0, scale: 0.15, duration: 0.9, ease: 'power1.out', onComplete: () => s.remove() })
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })
      tl.to(tiles, { scale: 1, autoAlpha: 1, duration: 0.6, stagger: 0.14, ease: 'back.out(1.6)' })
      if (gift) {
        tl.to(
          gift,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1.25,
            ease: 'back.out(1.2)',
            onUpdate: spawnSpark,
          },
          '-=0.05'
        )
      }
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="relative overflow-hidden bg-cacao-900 py-20 lg:py-24">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8" ref={wrapRef}>
        <Reveal>
          <SectionHead eyebrow="Sortiment" dark center className="mb-10">
            Erkunden Sie unsere <span className="accent-i">Vielfalt</span>
          </SectionHead>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:gap-x-6 lg:grid-cols-3">
          {leistungsPralinen.map((k) => (
            <Link
              key={k.slug}
              to={k.slug}
              className={`praline-tile group relative flex aspect-square items-center justify-center ${
                k.geschenk ? 'praline-gift' : ''
              }`}
            >
              <img
                src={`/images/menu/${k.bild}.webp`}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
              {/* Leistung — steht mittig in der geteilten Praline, mit dunklem Schein für Lesbarkeit */}
              <span className="relative z-10 max-w-[92%] rounded-full bg-cacao-950/55 px-4 py-1.5 text-center font-display text-xl leading-tight text-cream-100 shadow-[0_0_36px_18px_rgba(29,17,11,0.55)] backdrop-blur-[2px] transition-colors duration-300 group-hover:text-gold-300 sm:px-5 sm:py-2 sm:text-2xl lg:text-3xl">
                {k.titel}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ————— Story: Gläserne Manufaktur ————— */
function GlaesernSection() {
  return (
    <section className="overflow-hidden bg-cream-200/60 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-2xl">
            <Parallax speed={7}>
              <Img name="manufaktur-banner-7" alt="Blick in die gläserne Manufaktur" className="aspect-[4/3] w-full scale-110 object-cover" sizes="(min-width:1024px) 600px, 100vw" />
            </Parallax>
          </div>
          <Reveal delay={0.2} className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-4 border-cream-100 shadow-xl sm:block lg:-right-10">
            <Img name="pralinen-auswahl-31" alt="Pralinenauswahl aus der Manufaktur" className="aspect-square w-full object-cover" sizes="224px" />
          </Reveal>
        </div>
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionHead eyebrow="Unser Alleinstellungsmerkmal">
              Die <span className="accent-i">gläserne</span> Manufaktur
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cacao-700">{story.glaesern.text}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-4">
            <ButtonGold to="/manufaktur">Handwerk erleben</ButtonGold>
            <ButtonGhost to="/ueber-uns">Unsere Geschichte</ButtonGhost>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— Drei Säulen: Bogen-Fenster mit echten Fotos der Manufaktur ————— */
const saeulenBilder = {
  hand: { bild: 'kurs-1', alt: 'Pralinen werden von Hand getunkt und verziert' },
  kakao: { bild: 'kakao-brasilien-5', alt: 'Kakaobohnen trocknen in der Sonne, Mata Atlântica' },
  blatt: { bild: 'kakao-brasilien-9', alt: 'Olaf Minet pflanzt einen Baum im brasilianischen Regenwald' },
}

function Saeulen() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal>
        <SectionHead eyebrow="Wofür wir stehen" center className="mb-16">
          Mit <span className="accent-i">Liebe</span> gemacht
        </SectionHead>
      </Reveal>
      <Reveal stagger={0.12} y={44} className="grid gap-12 sm:grid-cols-3 sm:gap-8 lg:gap-12">
        {saeulen.map((s) => {
          const b = saeulenBilder[s.icon]
          return (
            <div key={s.titel} className="group text-center">
              {/* Bogen-Fenster */}
              <div className="relative mx-auto max-w-72">
                <div className="overflow-hidden rounded-t-full rounded-b-2xl border border-gold-400/40 p-2.5">
                  <div className="overflow-hidden rounded-t-full rounded-b-xl">
                    <Img
                      name={b.bild}
                      alt={b.alt}
                      className="tile-img aspect-[3/4] w-full object-cover"
                      sizes="(min-width:640px) 30vw, 90vw"
                    />
                  </div>
                </div>
                {/* Gold-Badge mit Icon, überlappt den Bogen */}
                <span className="absolute -bottom-6 left-1/2 flex h-13 w-13 -translate-x-1/2 items-center justify-center rounded-full bg-gold-400 text-cacao-950 shadow-lg shadow-cacao-900/25 ring-4 ring-cream-100">
                  <Icon name={s.icon} className="h-6.5 w-6.5" />
                </span>
              </div>
              <h3 className="mt-11 font-display text-2xl text-cacao-900">{s.titel}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-cacao-700">{s.text}</p>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}

/* ————— Kakao-Herkunft (dunkle Story-Sektion) ————— */
function Kakao() {
  return (
    <section className="relative overflow-hidden bg-cacao-950 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHead eyebrow="Bio-Kakao · Mata Atlântica" dark>
              Vom <span className="accent-i">Regenwald</span> in die Neustadt
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/80">{story.kakao.text}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 leading-relaxed text-cream-200/60">{story.milch.text}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8">
            <ButtonGhost to="/ueber-uns" dark>
              Mehr über unsere Herkunft
            </ButtonGhost>
          </Reveal>
        </div>
        <Reveal stagger={0.12} className="grid grid-cols-2 gap-4">
          <div className="overflow-hidden rounded-2xl">
            <Img name="kakao-brasilien-7" alt="Frisch geöffnete Kakaofrucht in der Mata Atlântica, Brasilien" className="aspect-[3/4] w-full object-cover" sizes="(min-width:1024px) 300px, 45vw" />
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl">
            <Img name="kakao-brasilien-1" alt="Olaf Minet bei den trocknenden Kakaobohnen in Brasilien" className="aspect-[3/4] w-full object-cover" sizes="(min-width:1024px) 300px, 45vw" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Auszeichnungen & Engagement: horizontale Kartenreihe ————— */
const proofKarten = [
  {
    bild: 'auszeichnung-suesser-stern-1',
    alt: 'Der Laden der Chocolat Manufaktur — Gold beim Süßen Stern 2015',
    eyebrow: 'Süßer Stern · SWEETS GLOBAL NETWORK',
    titel: '„Schönstes Süßwarengeschäft Deutschlands“',
    text: 'Der internationale Süßwarenhandelsverband prämierte Chocolat Manufaktur & Laden mit Gold.',
    badge: 'Gold 2015',
  },
  {
    video: true,
    bild: 'manufaktur-banner-3',
    alt: '',
    eyebrow: 'Niederbayern TV',
    titel: 'Der Promospot unseres Heimatsenders',
    text: 'Eine schöne Zusammenarbeit mit Niederbayern TV — die Manufaktur im Bewegtbild. Video startet erst nach Klick (YouTube).',
  },
  {
    bild: 'engagement-feuerwehr',
    alt: 'Die Landshuter Feuerwehr zu Gast in der Manufaktur',
    eyebrow: 'Engagement',
    titel: 'Für die Landshuter Feuerwehr',
    text: 'Kalender-Verkauf, Eis-Einladung und Spende an die OB-Direkthilfe — gemeinsam sind wir stark!',
  },
  {
    bild: 'zimtschnecken-2',
    alt: 'Frische Zimtschnecken aus der Manufaktur',
    eyebrow: 'Individuelle Wünsche',
    titel: 'Aus Kundenideen wird Genuss',
    text: 'Wir gehen gern auf verrückte Wünsche ein — so entstand der Zimtschnecken-Freitag. Sprechen Sie uns an!',
    badge: 'Freitag ist Zimtschneckentag!',
  },
  {
    bild: 'paris-atelier-3',
    alt: 'Olaf und Inge Minet im Or Noir Atelier in Paris',
    eyebrow: 'Cacao Barry · Or Noir Atelier, Paris',
    titel: 'Unsere eigene Kuvertüre — komponiert in Paris',
    text: 'Olaf und Inge Minet entwickelten im Or Noir Atelier ihre eigene Schokoladen-Rezeptur — ein Geschmacksprofil, das es nur bei uns gibt.',
  },
]

function ProofKarte({ k }) {
  const [play, setPlay] = useState(false)
  return (
    <article className="group flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-cacao-900/10 bg-cream-50 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-cacao-900/10 sm:w-96">
      {/* Bild- bzw. Video-Bereich */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {k.video && play ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/OBYHRwMsVug?autoplay=1"
            title="Promospot Niederbayern TV — Chocolat Manufaktur"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <>
            <Img name={k.bild} alt={k.alt} className="tile-img h-full w-full object-cover" sizes="(min-width:640px) 384px, 82vw" />
            {k.badge && (
              <span className="absolute left-4 top-4 flex -rotate-2 items-center gap-1.5 rounded-full bg-gold-400 px-3.5 py-1.5 text-xs font-bold text-cacao-950 shadow-lg">
                <Icon name="stern" className="h-3.5 w-3.5" />
                {k.badge}
              </span>
            )}
            {k.video && (
              <button
                type="button"
                onClick={() => setPlay(true)}
                className="absolute inset-0 flex cursor-pointer items-center justify-center bg-cacao-950/30 transition-colors hover:bg-cacao-950/15"
                aria-label="Promospot von Niederbayern TV abspielen (lädt Inhalte von YouTube)"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-cacao-950 shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                </span>
              </button>
            )}
          </>
        )}
      </div>
      {/* Text — solide, gut lesbar */}
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow !text-[0.65rem] text-gold-600">{k.eyebrow}</p>
        <h3 className="mt-2 font-display text-xl leading-snug text-cacao-900">{k.titel}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-cacao-700">{k.text}</p>
      </div>
    </article>
  )
}

function Proof() {
  const trackRef = useRef(null)
  const scrollBy = (dir) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('article')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 20), behavior: 'smooth' })
  }

  return (
    <section className="overflow-hidden bg-cream-200/60 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead eyebrow="Ausgezeichnet & bekannt aus">
              Worauf wir <span className="accent-i">stolz</span> sind
            </SectionHead>
          </Reveal>
          {/* Pfeile zum Weiterscrollen */}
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

      {/* Horizontale Kartenreihe — nach rechts scrollen/wischen */}
      <Reveal delay={0.15}>
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-[max(1.25rem,calc((100vw-80rem)/2+2rem))]"
          aria-label="Auszeichnungen und Engagement — horizontal scrollbar"
        >
          {proofKarten.map((k) => (
            <ProofKarte key={k.titel} k={k} />
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  usePageMeta(
    null,
    'Gläserne Schokoladen-Manufaktur in Landshut: über 70 Sorten handgemachte Pralinen, täglich wechselndes Eis, Kurse, Desserts & Geschenke. Neustadt 442.'
  )
  return (
    <>
      <Hero />
      <UspBar />
      <CategoryGrid />
      <GlaesernSection />
      <PralinenShowcase />
      <Saeulen />
      <Kakao />
      <Proof />
      <CtaBanner />
    </>
  )
}
