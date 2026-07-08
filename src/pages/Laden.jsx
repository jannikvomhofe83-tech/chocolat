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
import { CtaBanner, HoursCard } from '../components/shared.jsx'
import { laden, kontakt } from '../data/content.js'

/* ————— 1) Fullscreen-Hero: Ladenfront — Bild läuft bis zur Unterkante durch (kein Fade-Balken) ————— */
function Hero() {
  return (
    <section className="grain relative flex min-h-svh items-end overflow-hidden bg-cacao-950 pb-24 pt-36">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={9} className="h-[114%]">
          <Img
            name="laden-banner-11"
            alt=""
            className="h-full w-full object-cover opacity-75"
            sizes="100vw"
            eager
          />
        </Parallax>
        {/* Nur Lese-Scrim — bewusst KEIN voller Fade an der Unterkante */}
        <div className="absolute inset-0 bg-gradient-to-t from-cacao-950/70 via-cacao-950/25 to-cacao-950/40" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Chocolat Laden · Neustadt 442 · Landshut
          </p>
        </Reveal>
        <SplitHeadline
          text="Das Zentrum des süßen Verlangens"
          accent={['süßen']}
          className="max-w-4xl text-5xl text-cream-100 sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.4}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">
            Gläserne Manufaktur, eine Verkaufsfläche mit außergewöhnlicher Eistheke und Beratung, die
            nach Kakao-Geschichten schmeckt — willkommen in unserem Laden in der Landshuter Neustadt.
          </p>
        </Reveal>
        <Reveal delay={0.55} className="mt-9 flex flex-wrap gap-4">
          <ButtonGold href="#rundgang">
            Laden-Rundgang
            <Icon name="pfeil" className="h-4 w-4 rotate-90" />
          </ButtonGold>
          <ButtonGhost to="/kontakt" dark>
            <Icon name="pin" className="h-4 w-4" />
            Anfahrt & Kontakt
          </ButtonGhost>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— 2) Beratungs-Story: großes Zitat + Bogen-Bild mit Parallax ————— */
function Beratung() {
  return (
    <section className="relative overflow-hidden bg-cacao-950 pb-32 pt-24 lg:pb-40 lg:pt-32">
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHead eyebrow="Schokoladenberatung" dark>
              Geschichten, die auf der <span className="accent-i">Zunge</span> zergehen
            </SectionHead>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-gold-400/60 pl-6">
              <p className="font-display text-2xl leading-snug text-cream-100 sm:text-[1.7rem]">
                „{laden.beratung}“
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg leading-relaxed text-cream-200/80">
              Nehmen Sie sich Zeit: Bei uns hören Sie erstaunliche Geschichten über den Kakao und
              genüssliche Anekdoten aus der Manufaktur — und gehen mit einem völlig neuen
              Schokoladengefühl aus der Türe. Und kommen wieder.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-4">
            <ButtonGhost href={kontakt.telefonHref} dark>
              <Icon name="tel" className="h-4 w-4" />
              {kontakt.telefon}
            </ButtonGhost>
          </Reveal>
        </div>

        {/* Bogen-Fenster in den Laden */}
        <div className="relative mx-auto w-full max-w-md">
          <Reveal y={48}>
            <div className="overflow-hidden rounded-t-full rounded-b-3xl border border-gold-400/40 p-3">
              <div className="overflow-hidden rounded-t-full rounded-b-2xl">
                <Parallax speed={8}>
                  <Img
                    name="laden-quer-1"
                    alt="Schokoladenberatung an der Theke im Chocolat Laden"
                    className="aspect-[3/4] w-full scale-110 object-cover"
                    sizes="(min-width:1024px) 448px, 90vw"
                  />
                </Parallax>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.25} className="absolute -bottom-8 -left-4 hidden w-40 overflow-hidden rounded-full border-4 border-cacao-950 shadow-xl shadow-black/40 sm:block lg:-left-12 lg:w-48">
            <Img
              name="laden-schild"
              alt="Ladenschild der Chocolat Manufaktur in der Neustadt"
              className="aspect-square w-full object-cover"
              sizes="192px"
            />
          </Reveal>
        </div>
      </div>

      {/* Weicher Übergang in die Vielfalt-Sektion */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cacao-900" aria-hidden="true" />
    </section>
  )
}

/* ————— 3) Schokoladenvielfalt: „Schokolade ist…“-Wortspiel + Sortiment ————— */
const worte = [
  'würzig',
  'leidenschaftlich scharf',
  'fruchtig',
  'frisch',
  'romantisch',
  'männlich',
  'leicht wie ein Hauch …',
]

const sortimentKarten = [
  {
    icon: 'kakao',
    titel: 'Internationale Schokoladen',
    text: 'Handverlesene Tafeln und Spezialitäten aus aller Welt — für Entdecker mit feinem Gaumen.',
  },
  {
    icon: 'herz',
    titel: 'Schokoladenfondue',
    text: 'Warme, geschmolzene Schokolade zum Eintauchen — das gesellige Vergnügen für zu Hause.',
  },
  {
    icon: 'uhr',
    titel: 'Trinkschokolade',
    text: 'Vom klassischen Kakao bis zur würzigen Variante — Schokolade zum Löffeln und Genießen.',
  },
  {
    icon: 'hand',
    titel: 'Zutaten & Werkzeuge',
    text: 'Alles für die eigene Pralinenherstellung — damit Sie nach dem Pralinenkurs direkt loslegen können.',
    link: { to: '/kurse', label: 'Zum Pralinenkurs' },
  },
]

function Vielfalt() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      /* Wortspiel: Begriffe poppen versetzt mit back.out ins Bild */
      gsap.fromTo(
        gsap.utils.toArray('.vf-wort', el),
        { scale: 0.6, y: 40, rotation: () => gsap.utils.random(-7, 7), autoAlpha: 0 },
        {
          scale: 1,
          y: 0,
          rotation: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.11,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: el.querySelector('.vf-worte'), start: 'top 80%', once: true },
        }
      )
      /* Sortiment-Karten: gestaffelter Pop-in */
      gsap.fromTo(
        gsap.utils.toArray('.vf-karte', el),
        { scale: 0.75, y: 56, autoAlpha: 0 },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: el.querySelector('.vf-karten'), start: 'top 78%', once: true },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={ref} className="relative overflow-hidden bg-cacao-900 py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHead eyebrow="Schokoladenvielfalt" dark>
                Schokolade muss nicht <span className="accent-i">süß</span> sein
              </SectionHead>
            </Reveal>
            {/* Wortspiel: Schokolade ist … */}
            <div className="vf-worte mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-3">
              <span className="font-display text-2xl italic text-cream-200/70 sm:text-3xl">Schokolade ist</span>
              {worte.map((w, i) => (
                <span
                  key={w}
                  className={`vf-wort font-display text-3xl leading-tight sm:text-4xl lg:text-[2.6rem] ${
                    i % 2 === 0 ? 'text-gold-300' : 'italic text-cream-100'
                  }`}
                >
                  {w}
                </span>
              ))}
            </div>
          </div>

          {/* Runde Theken-Impression */}
          <Reveal y={44} className="group relative mx-auto w-full max-w-xs lg:max-w-sm">
            <div className="overflow-hidden rounded-full border border-gold-400/40 p-3">
              <div className="overflow-hidden rounded-full">
                <Img
                  name="pralinen-auswahl-31"
                  alt="Pralinen- und Schokoladenauswahl in der Ladentheke"
                  className="tile-img aspect-square w-full object-cover"
                  sizes="(min-width:1024px) 384px, 320px"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sortiment-Karten */}
        <div className="vf-karten mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {sortimentKarten.map((k) => (
            <article
              key={k.titel}
              className="vf-karte flex flex-col rounded-3xl border border-cream-100/15 bg-cacao-950/50 p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400 text-cacao-950">
                <Icon name={k.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl leading-snug text-cream-100">{k.titel}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-cream-200/75">{k.text}</p>
              {k.link && (
                <ButtonGhost to={k.link.to} dark className="mt-5 self-start !px-5 !py-2.5">
                  {k.link.label}
                  <Icon name="pfeil" className="h-4 w-4" />
                </ButtonGhost>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Weicher Übergang in die helle Service-Sektion */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cacao-950" aria-hidden="true" />
    </section>
  )
}

/* ————— 4) Service: Verpacken & Individualisieren (helle Kontrast-Pause) ————— */
function Service() {
  return (
    <section className="overflow-hidden bg-cream-100 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Mehr als Verkauf" center>
            Wir denken Schokolade <span className="accent-i">weiter</span>
          </SectionHead>
        </Reveal>

        {/* Verpacken */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="group order-2 overflow-hidden rounded-t-full rounded-b-3xl lg:order-1">
            <Img
              name="laden-quer-4"
              alt="Zutaten und verpackte Schokoladen im Chocolat Laden"
              className="tile-img aspect-[4/3] w-full object-cover"
              sizes="(min-width:1024px) 600px, 100vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow mb-4 text-gold-600">Schokolade verpacken</p>
              <h3 className="font-display text-2xl text-cacao-900 sm:text-3xl">
                Geschenksets mit <span className="accent-i">Begeisterung</span> gepackt
              </h3>
              <p className="mt-5 leading-relaxed text-cacao-700">
                Inge Minet und Team packen mit Begeisterung die schönsten Schokoladen-Geschenksets —
                von Firmengeschenken über Tischkarten und Gastgeschenke bis zum Betthüpferl. Fragen
                Sie uns, wir haben Ideen für Sie.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-7">
              <ButtonGold to="/geschenke">
                Geschenke entdecken
                <Icon name="pfeil" className="h-4 w-4" />
              </ButtonGold>
            </Reveal>
          </div>
        </div>

        {/* Individualisieren */}
        <div className="mt-20 grid items-center gap-12 lg:mt-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow mb-4 text-gold-600">Individualisieren</p>
              <h3 className="font-display text-2xl text-cacao-900 sm:text-3xl">
                Einzigartig wie Ihre <span className="accent-i">Wünsche</span>
              </h3>
              <p className="mt-5 leading-relaxed text-cacao-700">
                Individuelle und einzigartige Schokoladen-Geschenke: Beschriftungen bei Tafeln und
                Kuchen setzen wir gerne nach Ihren ausgefallenen Wünschen um — direkt bei uns im
                Laden.
              </p>
            </Reveal>
            <Reveal stagger={0.1} className="mt-7 space-y-3">
              {['Beschriftete Schokoladentafeln', 'Persönliche Kuchen-Botschaften', 'Ausgefallene Ideen willkommen'].map((p) => (
                <div key={p} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-400 text-cacao-950">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-medium text-cacao-900">{p}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <div className="group overflow-hidden rounded-t-full rounded-b-3xl">
            <Img
              name="laden-quer-3"
              alt="Individuell beschriftete Schokoladen-Geschenke"
              className="tile-img aspect-[4/3] w-full object-cover"
              sizes="(min-width:1024px) 600px, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ————— 5) Laden-Rundgang: horizontale Snap-Galerie mit Pop-in ————— */
const rundgang = [
  { bild: 'laden-innen', alt: 'Blick in den Verkaufsraum des Chocolat Ladens', label: 'Der Verkaufsraum' },
  { bild: 'eis-theke-1', alt: 'Die außergewöhnliche Eistheke im Laden', label: 'Die außergewöhnliche Eistheke' },
  { bild: 'laden-1', alt: 'Schokoladenregale im Chocolat Laden', label: 'Internationale Schokoladen' },
  { bild: 'laden-2', alt: 'Pralinen- und Schokoladentheke', label: 'Die Pralinentheke' },
  { bild: 'laden-3', alt: 'Ausgestellte Schokoladen-Spezialitäten', label: 'Spezialitäten & Geschenke' },
  { bild: 'laden-6', alt: 'Einblick in die Ladeneinrichtung', label: 'Liebe zum Detail' },
  { bild: 'laden-7', alt: 'Warenpräsentation im Chocolat Laden', label: 'Süße Auslagen' },
  { bild: 'laden-bank-1', alt: 'Sitzbank vor dem Chocolat Laden', label: 'Platz zum Verweilen' },
]

function Rundgang() {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !wrapRef.current) return
    const el = wrapRef.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gsap.utils.toArray('.rg-card', el),
        { scale: 0.7, y: 60, autoAlpha: 0 },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.11,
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
    const card = el.querySelector('figure')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 380) + 20), behavior: 'smooth' })
  }

  return (
    <section id="rundgang" ref={wrapRef} className="relative scroll-mt-24 overflow-hidden bg-cacao-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead eyebrow="Laden-Rundgang" dark>
              Schauen Sie sich <span className="accent-i">um</span>
            </SectionHead>
          </Reveal>
          <Reveal delay={0.1} className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Vorherige Bilder"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-cream-100/30 text-cream-100 transition-colors hover:border-cream-100 hover:bg-cream-100 hover:text-cacao-950"
            >
              <Icon name="pfeil" className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Weitere Bilder"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-cream-100/30 text-cream-100 transition-colors hover:border-cream-100 hover:bg-cream-100 hover:text-cacao-950"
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
        aria-label="Bilder aus dem Laden — horizontal scrollbar"
      >
        {rundgang.map((r) => (
          <figure
            key={r.bild}
            className="rg-card group relative w-[74vw] shrink-0 snap-start overflow-hidden rounded-3xl sm:w-95"
          >
            <Img
              name={r.bild}
              alt={r.alt}
              className="tile-img aspect-[4/5] w-full object-cover"
              sizes="(min-width:640px) 380px, 74vw"
            />
            {/* Label nur auf dunklem Scrim-Pill */}
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-cacao-950/75 px-4 py-2 text-xs font-semibold tracking-wide text-cream-100 backdrop-blur-sm">
              {r.label}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Weicher Übergang in die 2015-Story */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#392718]" aria-hidden="true" />
    </section>
  )
}

/* ————— 6) Seit 2015 in der Neustadt + Gold-Auszeichnung ————— */
function Seit2015() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      /* Auszeichnungs-Medaillon schwebt mit Scrub-Parallax */
      gsap.fromTo(
        '.s15-badge',
        { y: 30, rotation: -6 },
        {
          y: -34,
          rotation: 4,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#392718] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-4 text-gold-300">Seit Juni 2015 · Neustadt 442</p>
            <h2 className="text-3xl text-cream-100 sm:text-4xl lg:text-5xl">
              Angekommen in der <span className="accent-i">Neustadt</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/80">
              Seit Juni 2015 sind wir in unseren neuen Räumen in der Neustadt und konnten hier
              unsere gläserne Manufaktur und die Verkaufsfläche mit einer außergewöhnlichen Eistheke
              erweitern.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 flex items-center gap-2.5 font-display text-2xl text-gold-300">
              100&#8202;% Schokolade
              <Icon name="herz" className="h-6 w-6 text-gold-300" />
              Landshut
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10 flex items-center gap-5 rounded-2xl border border-gold-400/30 bg-cacao-950/40 p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-400 text-cacao-950">
              <Icon name="stern" className="h-7 w-7" />
            </span>
            <div>
              <p className="font-display text-lg leading-snug text-cream-100">
                Gold: „Schönstes Süßwarengeschäft 2015“
              </p>
              <p className="mt-1 text-sm text-cream-200/70">
                Ausgezeichnet mit dem Branchenpreis „Süßer Stern“ von SWEETS GLOBAL NETWORK
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 grid max-w-xs grid-cols-2 gap-8">
            <div>
              <p className="font-display text-5xl text-gold-300">
                <Counter value={2015} noGroup />
              </p>
              <p className="mt-2 text-sm text-cream-200/70">Einzug in die neuen Räume</p>
            </div>
            <div>
              <p className="font-display text-5xl text-gold-300">
                <Counter value={100} suffix=" %" />
              </p>
              <p className="mt-2 text-sm text-cream-200/70">Schokolade — mitten in Landshut</p>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <Reveal y={48}>
            <div className="group overflow-hidden rounded-t-full rounded-b-3xl">
              <Parallax speed={7}>
                <Img
                  name="laden-aussen"
                  alt="Außenansicht des Chocolat Ladens in der Landshuter Neustadt"
                  className="aspect-[3/4] w-full scale-110 object-cover"
                  sizes="(min-width:1024px) 448px, 90vw"
                />
              </Parallax>
            </div>
          </Reveal>
          {/* Schwebendes Auszeichnungs-Medaillon */}
          <div className="s15-badge absolute -right-4 top-10 hidden w-40 sm:block lg:-right-10 lg:w-48" style={{ willChange: 'transform' }}>
            <div className="overflow-hidden rounded-full border-4 border-[#392718] shadow-xl shadow-black/40">
              <Img
                name="auszeichnung-suesser-stern-1"
                alt="Gold-Auszeichnung „Süßer Stern“ — schönstes Süßwarengeschäft 2015"
                className="aspect-square w-full object-cover"
                sizes="192px"
              />
            </div>
          </div>
          <Reveal delay={0.3} className="absolute -bottom-8 -left-4 hidden w-36 overflow-hidden rounded-full border-4 border-[#392718] shadow-xl shadow-black/40 sm:block lg:-left-10 lg:w-44">
            <Img
              name="auszeichnung-suesser-stern-2"
              alt="Urkunde des Branchenpreises „Süßer Stern“ 2015"
              className="aspect-square w-full object-cover"
              sizes="176px"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— 7) Praktisches Band: Öffnungszeiten, Hundeparkplatz, Zimtschnecken-Freitag ————— */
function Praktisches() {
  return (
    <section className="overflow-hidden bg-cream-200/60 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Gut zu wissen" center>
            Ihr Besuch bei <span className="accent-i">uns</span>
          </SectionHead>
        </Reveal>

        <Reveal stagger={0.12} y={40} className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Öffnungszeiten */}
          <div>
            <HoursCard />
          </div>

          {/* Hundeparkplatz */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-cacao-900/10 bg-cream-50">
            <div className="relative overflow-hidden">
              <Img
                name="laden-hundeparkplatz"
                alt="Hundeparkplatz vor dem Chocolat Laden"
                className="tile-img aspect-[4/3] w-full object-cover"
                sizes="(min-width:1024px) 400px, 100vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-center gap-3">
                <Icon name="herz" className="h-6 w-6 text-gold-600" />
                <h3 className="font-display text-xl text-cacao-900">Hundeparkplatz</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-cacao-700">
                Ihr Vierbeiner wartet bequem direkt vor der Tür — unser Hundeparkplatz ist für ihn
                reserviert, während Sie in Ruhe stöbern.
              </p>
            </div>
          </article>

          {/* Zimtschnecken-Freitag */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-cacao-900/10 bg-cream-50">
            <div className="relative overflow-hidden">
              <Img
                name="zimtschnecken-2"
                alt="Frisch gebackene Zimtschnecken"
                className="tile-img aspect-[4/3] w-full object-cover"
                sizes="(min-width:1024px) 400px, 100vw"
              />
              <span className="absolute left-4 top-4 -rotate-2 rounded-full bg-gold-400 px-3.5 py-1.5 text-xs font-bold text-cacao-950 shadow-lg">
                Nur freitags
              </span>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-center gap-3">
                <Icon name="uhr" className="h-6 w-6 text-gold-600" />
                <h3 className="font-display text-xl text-cacao-900">Zimtschnecken-Freitag</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-cacao-700">
                {laden.zimtschnecken} Entstanden übrigens aus einer verrückten Kundenidee — sprechen
                Sie uns gerne darauf an.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex flex-wrap justify-center gap-4">
          <ButtonGold to="/kontakt">
            <Icon name="pin" className="h-4 w-4" />
            Anfahrt & Kontakt
          </ButtonGold>
          <ButtonGhost href={kontakt.telefonHref}>
            <Icon name="tel" className="h-4 w-4" />
            {kontakt.telefon}
          </ButtonGhost>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Seite ————— */
export default function Laden() {
  usePageMeta(
    'Laden',
    'Das Zentrum des süßen Verlangens: Schokoladenberatung, internationale Schokoladen, Fondue, Trinkschokolade und die außergewöhnliche Eistheke — seit 2015 in der Landshuter Neustadt.'
  )
  return (
    <>
      <Hero />
      <Beratung />
      <Vielfalt />
      <Service />
      <Rundgang />
      <Seit2015 />
      <Praktisches />
      <CtaBanner bild="laden-aussen-markise" />
    </>
  )
}
