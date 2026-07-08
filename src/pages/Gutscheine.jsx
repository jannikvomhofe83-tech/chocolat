import { useLayoutEffect, useRef } from 'react'
import { Img, Icon, ButtonGold, ButtonGhost, SectionHead } from '../components/ui.jsx'
import { Reveal, Parallax, SplitHeadline, usePageMeta, usePrefersReducedMotion, gsap } from '../lib/anim.jsx'
import { CtaBanner, HoursCard } from '../components/shared.jsx'
import { geschenke, kontakt } from '../data/content.js'

/* ————— Hero: Die Gutschein-Karte fliegt wie ein Geschenk ein —
   mit Rotation, Gold-Funken-Spur und sanftem Schweben danach. ————— */
function GutscheinHero() {
  const wrapRef = useRef(null)
  const cardRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !wrapRef.current || !cardRef.current) return
    const el = wrapRef.current
    const card = cardRef.current

    const ctx = gsap.context(() => {
      /* Gold-Funken: während des Einflugs kleine Punkte an der Kartenposition
         ablegen, die verglühen — wie Geschenkband-Glitzer */
      let lastSpark = 0
      const spawnSpark = () => {
        const now = performance.now()
        if (now - lastSpark < 34) return
        lastSpark = now
        const wrapRect = el.getBoundingClientRect()
        const r = card.getBoundingClientRect()
        const s = document.createElement('span')
        const size = 5 + Math.random() * 11
        s.style.cssText = `position:absolute;left:${
          r.left - wrapRect.left + r.width / 2 + (Math.random() - 0.5) * r.width * 0.6
        }px;top:${
          r.top - wrapRect.top + r.height / 2 + (Math.random() - 0.5) * r.height * 0.6
        }px;width:${size}px;height:${size}px;border-radius:9999px;background:radial-gradient(circle,#dcc27a,#c9a84c 60%,transparent);pointer-events:none;z-index:5;`
        el.appendChild(s)
        gsap.to(s, { autoAlpha: 0, scale: 0.15, duration: 0.9, ease: 'power1.out', onComplete: () => s.remove() })
      }

      gsap.set(card, { x: '48vw', y: -260, rotation: 340, scale: 0.55, autoAlpha: 0 })
      const tl = gsap.timeline({ delay: 0.5 })
      tl.to(card, {
        x: 0,
        y: 0,
        rotation: -6,
        scale: 1,
        autoAlpha: 1,
        duration: 1.5,
        ease: 'back.out(1.25)',
        onUpdate: spawnSpark,
      })
      /* Danach: sanftes Schweben, als läge die Karte auf einem Luftkissen */
      tl.to(card, { y: 14, rotation: -4, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={wrapRef} className="grain relative flex min-h-svh items-center overflow-hidden bg-cacao-950 pb-32 pt-32">
      {/* Hintergrund: Gutschein-Stimmung, stark abgedunkelt */}
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={8} className="h-[112%]">
          <Img name="gutschein-banner-1" alt="" className="h-full w-full object-cover opacity-30" sizes="100vw" eager />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-cacao-950 via-cacao-950/70 to-cacao-950/40" />
        {/* Großer Übergang in die dunkle Einlöse-Sektion darunter */}
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        {/* Text */}
        <div>
          <Reveal>
            <p className="eyebrow mb-4 flex items-center gap-3 text-gold-300">
              <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
              Gutscheine · Für viele Gelegenheiten
            </p>
          </Reveal>
          <SplitHeadline
            text="Schenken Sie Freude am Genuss."
            accent={['Genuss']}
            className="max-w-xl text-4xl text-cream-100 sm:text-5xl lg:text-6xl"
          />
          <Reveal delay={0.4}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">
              Ob für Freunde, Verwandte, Mitarbeiter oder Kunden — mit einem Gutschein der Chocolat Manufaktur
              verschenken Sie eine schokoladige Überraschung aus der Landshuter Neustadt.
            </p>
          </Reveal>
          <Reveal delay={0.5} className="mt-9 flex flex-wrap gap-4">
            <ButtonGold href={kontakt.telefonHref}>
              <Icon name="tel" className="h-4 w-4" />
              {kontakt.telefon}
            </ButtonGold>
            <ButtonGhost to="/kontakt" dark>
              <Icon name="pin" className="h-4 w-4" />
              Im Laden kaufen
            </ButtonGhost>
          </Reveal>
          <Reveal delay={0.6}>
            <p className="mt-5 text-sm text-cream-200/60">
              Erhältlich telefonisch oder direkt im Laden — bewusst ohne Online-Shop.
            </p>
          </Reveal>
        </div>

        {/* Die Gutschein-Karte — Star der Seite */}
        <div className="relative mx-auto w-full max-w-md">
          {/* Goldener Schein hinter der Karte */}
          <div
            className="absolute inset-0 -m-16 rounded-full opacity-60 blur-2xl"
            style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.28), transparent 65%)' }}
            aria-hidden="true"
          />
          <div
            ref={cardRef}
            className="relative"
            style={reduced ? { transform: 'rotate(-6deg)' } : undefined}
          >
            <img
              src="/images/menu/tile-gutschein-karte.webp"
              alt="Gutschein-Karte der Chocolat Manufaktur & Laden"
              width="800"
              height="800"
              fetchpriority="high"
              className="w-full drop-shadow-[0_30px_45px_rgba(0,0,0,0.55)]"
            />
            <span className="absolute -right-2 top-4 flex rotate-3 items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-bold tracking-wide text-cacao-950 shadow-lg sm:right-0 sm:top-8">
              <Icon name="stern" className="h-3.5 w-3.5" />3 Jahre gültig
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ————— Wofür einlösbar: die vier Genuss-Welten als Bildkarten ————— */
const einloesen = [
  {
    titel: 'Fantastische Eiskreationen',
    text: 'Einzigartige Sorten aus der täglich wechselnden Eistheke — frisch aus der Manufaktur.',
    bild: 'eis-theke-1',
    alt: 'Die Eistheke der Chocolat Manufaktur mit frischen Eiskreationen',
  },
  {
    titel: 'Manufaktur-Produkte',
    text: 'Pralinen, Tafeln und Kreationen aus unserer eigenen Herstellung — hinter Glas gefertigt.',
    bild: 'praline-04',
    alt: 'Handgefertigte Praline aus eigener Herstellung',
  },
  {
    titel: 'Spezialitäten aus aller Welt',
    text: 'Gut sortierte schokoladige Spezialitäten aus der ganzen Welt — im Laden für Sie ausgewählt.',
    bild: 'laden-quer-1',
    alt: 'Gut sortierte Regale mit internationalen Schokoladen-Spezialitäten',
  },
  {
    titel: 'Ein unglaublicher Genussmoment',
    text: 'Oder einfach: Zeit zum Genießen im Zentrum des süßen Verlangens.',
    bild: 'laden-innen',
    alt: 'Der Innenraum des Ladens in der Landshuter Neustadt',
  },
]

function Einloesen() {
  return (
    <section className="relative overflow-hidden bg-cacao-900 py-24 lg:py-32">
      {/* Weicher Anschluss an den Hero darüber */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cacao-950 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Wofür einlösbar" dark center className="mb-6">
            Ein Gutschein, <span className="accent-i">vier</span> Versuchungen
          </SectionHead>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mb-14 max-w-xl text-center leading-relaxed text-cream-200/75">
            Kommen Sie vorbei und holen Sie sich eine schokoladige Überraschung ab — der Gutschein gilt für alles,
            was das Naschherz begehrt.
          </p>
        </Reveal>

        <Reveal stagger={0.12} y={48} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {einloesen.map((e, i) => (
            <article key={e.titel} className="group relative aspect-[3/4] cursor-default overflow-hidden rounded-2xl">
              <Img
                name={e.bild}
                alt={e.alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                sizes="(min-width:1024px) 24vw, (min-width:640px) 45vw, 90vw"
              />
              {/* Dunkler Scrim für Lesbarkeit */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-cacao-950/95 via-cacao-950/35 to-cacao-950/10"
                aria-hidden="true"
              />
              <span className="absolute left-5 top-5 font-display text-lg text-gold-300/90" aria-hidden="true">
                0{i + 1}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="font-display text-xl leading-snug text-cream-100">{e.titel}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-200/80">{e.text}</p>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Kleine Eisgutscheine: das B2B-Dankeschön ————— */
function Eisgutscheine() {
  return (
    <section className="overflow-hidden bg-cream-200/60 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative flex justify-center lg:justify-start">
          {/* Der Eisgutschein (Bild 1) — vollständig sichtbar als Karte */}
          <Reveal y={40}>
            <img
              src="/images/menu/eisgutschein-karte.webp"
              alt="Der Eisgutschein der Chocolat Manufaktur — Eis[T]raum & Schokoladen[T]raum"
              width="692"
              height="1032"
              loading="lazy"
              className="w-64 rounded-xl shadow-2xl shadow-cacao-900/30 ring-1 ring-cacao-900/10 transition-transform duration-500 hover:rotate-1 hover:scale-[1.03] sm:w-72 lg:w-80"
            />
          </Reveal>
          <Reveal
            delay={0.2}
            className="absolute -bottom-8 -right-2 hidden w-52 overflow-hidden rounded-2xl border-4 border-cream-100 shadow-xl sm:block lg:right-4"
          >
            <Img
              name="gutschein-eis"
              alt="Kleiner Eisgutschein im Laden"
              className="aspect-square w-full object-cover"
              sizes="208px"
            />
          </Reveal>
        </div>

        <div>
          <Reveal>
            <SectionHead eyebrow="Für Firmenkunden & kleine Gesten">
              Kleine Eisgutscheine, <span className="accent-i">großes</span> Dankeschön
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cacao-700">
              Es gibt auch kleine Eisgutscheine — zum Beispiel als Dankeschön für Ihre Kunden nach einem Einkauf.
              Eine süße Aufmerksamkeit, die garantiert in Erinnerung bleibt. Fragen Sie nach!
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-4">
            <ButtonGold href={kontakt.telefonHref}>
              <Icon name="tel" className="h-4 w-4" />
              Jetzt anfragen
            </ButtonGold>
            <ButtonGhost to="/kontakt">
              <Icon name="pin" className="h-4 w-4" />
              Besuchen Sie uns
            </ButtonGhost>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— So bekommen Sie Ihren Gutschein: nur telefonisch oder im Laden ————— */
function Erhaeltlich() {
  return (
    <section className="relative overflow-hidden bg-cacao-950 pb-14 pt-24 lg:pt-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="So einfach geht’s" dark center className="mb-6">
            So bekommen Sie Ihren <span className="accent-i">Gutschein</span>
          </SectionHead>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mb-14 max-w-xl text-center leading-relaxed text-cream-200/75">
            Ganz bewusst ohne Online-Shop: Gutscheine erhalten Sie telefonisch oder direkt bei uns im Laden —
            persönlich, wie alles bei uns.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Telefonisch */}
          <Reveal y={44}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-gold-400/30 bg-cacao-900/60 p-8 sm:p-10">
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400 text-cacao-950">
                    <Icon name="tel" className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="font-display text-2xl text-cream-100">Telefonisch bestellen</h3>
                </div>
                <p className="leading-relaxed text-cream-200/80">
                  Rufen Sie uns an — wir stellen Ihren Gutschein aus und legen ihn zur Abholung bereit. Gerne beraten
                  wir Sie auch zu Betrag und Anlass.
                </p>
                <a
                  href={kontakt.telefonHref}
                  className="link-line mt-7 inline-block font-display text-3xl text-gold-300 sm:text-4xl"
                >
                  {kontakt.telefon}
                </a>
              </div>
              <div className="mt-9">
                <ButtonGold href={kontakt.telefonHref}>
                  <Icon name="tel" className="h-4 w-4" />
                  Jetzt anrufen
                </ButtonGold>
              </div>
            </div>
          </Reveal>

          {/* Direkt im Laden */}
          <Reveal y={44} delay={0.12}>
            <div className="flex h-full flex-col gap-6">
              <div className="relative overflow-hidden rounded-2xl">
                <Img
                  name="gutschein-banner-2"
                  alt="Gutscheine liegen im Laden der Chocolat Manufaktur bereit"
                  className="aspect-[16/7] w-full object-cover"
                  sizes="(min-width:1024px) 600px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cacao-950/85 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-5 sm:p-6">
                  <h3 className="flex items-center gap-2.5 font-display text-2xl text-cream-100">
                    <Icon name="pin" className="h-5 w-5 text-gold-300" />
                    Direkt im Laden
                  </h3>
                  <p className="rounded-full bg-cacao-950/60 px-3.5 py-1 text-sm text-cream-200/90">
                    {kontakt.strasse} · {kontakt.ort}
                  </p>
                </div>
              </div>
              <HoursCard dark />
            </div>
          </Reveal>
        </div>

        {/* Auf einen Blick — direkt aus dem Content-Inventar */}
        <Reveal delay={0.15} className="mx-auto mt-14 max-w-3xl">
          <h3 className="sr-only">{geschenke.gutschein.titel} — auf einen Blick</h3>
          <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {geschenke.gutschein.punkte.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-cream-200/80">
                <Icon name="check" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-300" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Konditionen-Band: dezent, ehrlich, gut auffindbar ————— */
function Konditionen() {
  return (
    <section className="bg-cacao-950 pb-20">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border-y border-cream-100/10 py-6 text-sm text-cream-200/60">
          <span className="flex items-center gap-2">
            <Icon name="uhr" className="h-4 w-4 text-gold-300/80" />
            Gültigkeit: 3 Jahre
          </span>
          <span className="hidden text-cream-100/20 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="flex items-center gap-2">
            <Icon name="check" className="h-4 w-4 text-gold-300/80" />
            Keine Barauszahlung möglich
          </span>
          <span className="hidden text-cream-100/20 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="flex items-center gap-2">
            <Icon name="herz" className="h-4 w-4 text-gold-300/80" />
            Erhältlich telefonisch oder im Laden
          </span>
        </div>
      </Reveal>
    </section>
  )
}

export default function Gutscheine() {
  usePageMeta(
    'Gutscheine',
    'Gutscheine der Chocolat Manufaktur Landshut: einlösbar für Eiskreationen, Pralinen aus eigener Herstellung und internationale Spezialitäten. 3 Jahre gültig — telefonisch oder im Laden erhältlich.'
  )
  return (
    <>
      <GutscheinHero />
      <Einloesen />
      <Eisgutscheine />
      <Erhaeltlich />
      <Konditionen />
      <CtaBanner />
    </>
  )
}
