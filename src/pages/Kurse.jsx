import { useEffect, useRef, useState } from 'react'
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
import { CtaBanner, Field, FormStatus, encodeForm } from '../components/shared.jsx'
import { kurse, kursInfos, kontakt } from '../data/content.js'

/* ————— Fullscreen-Hero im Landing-Stil: Parallax-Bild, Split-Headline,
   großer Gradient-Fade in die dunkle Info-Sektion darunter ————— */
function KursHero() {
  return (
    <section className="grain relative flex min-h-svh items-end overflow-hidden bg-cacao-950 pb-[18svh] pt-36">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={9} className="h-[112%]">
          <Img
            name="kurs-banner-2"
            alt=""
            className="h-full w-full object-cover opacity-65"
            sizes="100vw"
            eager
          />
        </Parallax>
        {/* Scrim für Lesbarkeit */}
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950/80 via-cacao-950/35 to-cacao-950/30" />
        {/* Großer, weicher Übergang in die braune Info-Sektion — keine harte Kante */}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Kurse & Events · Gläserne Manufaktur Landshut
          </p>
        </Reveal>
        <SplitHeadline
          text="Die süßen Geheimnisse der Speise der Götter"
          accent={['Götter']}
          className="max-w-4xl text-4xl text-cream-100 sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.4}>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream-200/85">
            In unseren Kursen erlernen Sie die Grundlagen der Pralinen-, Eis- und
            Süßspeisenherstellung — mit viel Praxis, ehrlichem Handwerk und Kostproben,
            versteht sich.
          </p>
        </Reveal>
        <Reveal delay={0.5} className="mt-9 flex flex-wrap gap-4">
          <ButtonGold href="#anfrage">Jetzt Kurs anfragen</ButtonGold>
          <ButtonGhost href={kontakt.telefonHref} dark>
            <Icon name="tel" className="h-4 w-4" />
            {kontakt.telefon}
          </ButtonGhost>
        </Reveal>
      </div>

      {/* Scroll-Hinweis */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream-200/60"
        aria-hidden="true"
      >
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-current p-1.5">
          <div className="h-2.5 w-1 animate-bounce rounded-full bg-current" />
        </div>
      </div>
    </section>
  )
}

/* ————— Info-Band: das Kurs-Versprechen auf einen Blick (schokobraun,
   fließt oben aus dem Hero und unten in die Kurskarten-Sektion) ————— */
const infoPunkte = [
  {
    icon: 'uhr',
    titel: 'Samstags ab 9.00 Uhr',
    text: 'Kurstermine finden samstags statt — Kindergeburtstage Mo–Fr von 15.00 bis 16.45 Uhr.',
  },
  {
    icon: 'hand',
    titel: 'Mitmachen erwünscht',
    text: 'Maximal 10 Personen pro Kurs — Ihre praktische Mitarbeit ist ausdrücklich Teil des Erlebnisses.',
  },
  {
    icon: 'herz',
    titel: 'Alles inklusive',
    text: 'Rezeptmappe, Kostproben und Ihre selbst hergestellten Leckereien zum Mitnehmen. Fotoapparat gern mitbringen!',
  },
]

function InfoBand() {
  return (
    <section className="relative overflow-hidden bg-[#392718]">
      {/* Nahtloser Anschluss: oben aus dem Hero, unten in die Kurs-Sektion */}
      <div
        className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#392718] via-[#392718]/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cacao-900"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div>
          <Reveal>
            <SectionHead eyebrow="Gut zu wissen" dark>
              Mitmachen statt <span className="accent-i">zuschauen</span>
            </SectionHead>
            <p className="mt-6 leading-relaxed text-cream-200/80">
              Bei uns stehen Sie selbst am Tisch der Manufaktur: tunken, rühren, verzieren.
              Alle Rezepte sind so gewählt, dass sie auch in Ihrer Küche zu Hause gelingen.
            </p>
          </Reveal>

          <Reveal stagger={0.12} y={30} className="mt-10 space-y-7">
            {infoPunkte.map((p) => (
              <div key={p.titel} className="flex items-start gap-5">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-300">
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl text-cream-100">{p.titel}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream-200/75">{p.text}</p>
                </div>
              </div>
            ))}
          </Reveal>

          {/* Zahlen, die einzählen */}
          <Reveal delay={0.1} className="mt-12 grid grid-cols-3 divide-x divide-cream-100/15 rounded-2xl border border-cream-100/15 bg-cacao-900/50 py-6">
            <div className="px-4 text-center">
              <p className="font-display text-4xl text-gold-300">
                <Counter value={4} noGroup />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-cream-200/70">
                Kurse zur Wahl
              </p>
            </div>
            <div className="px-4 text-center">
              <p className="font-display text-4xl text-gold-300">
                <Counter value={10} noGroup />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-cream-200/70">
                Personen maximal
              </p>
            </div>
            <div className="px-4 text-center">
              <p className="font-display text-4xl text-gold-300">
                <Counter value={9} noGroup suffix=" Uhr" />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-cream-200/70">
                Beginn am Samstag
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bild-Komposition: Bogen-Fenster + überlappende Pralinenauswahl */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Reveal y={44}>
            <div className="overflow-hidden rounded-t-full rounded-b-3xl border border-gold-400/30 p-2.5">
              <div className="group overflow-hidden rounded-t-full rounded-b-2xl">
                <Img
                  name="kurs-1"
                  alt="Pralinen werden im Kurs von Hand getunkt und verziert"
                  className="tile-img aspect-[3/4] w-full object-cover"
                  sizes="(min-width:1024px) 520px, 90vw"
                />
              </div>
            </div>
          </Reveal>
          <Reveal
            delay={0.2}
            className="absolute -bottom-8 -left-3 w-40 overflow-hidden rounded-2xl border-4 border-[#392718] shadow-xl shadow-cacao-950/50 sm:w-52 lg:-left-10"
          >
            <div className="group overflow-hidden rounded-xl">
              <Img
                name="pralinen-auswahl-31"
                alt="Handgefertigte Pralinenauswahl aus der Manufaktur"
                className="tile-img aspect-square w-full object-cover"
                sizes="208px"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— Die 4 Kurse als Sticky-Card-Stack: jede Karte pinnt und wird von der
   nächsten überschoben; die überdeckte Karte skaliert zurück und dunkelt ab.
   Preis-Badges ploppen mit back.out ein. Reduced Motion: normale Liste. ————— */
function KursStack() {
  const wrapRef = useRef(null)
  const pralineRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !wrapRef.current) return
    const el = wrapRef.current
    const ctx = gsap.context(() => {
      const wraps = gsap.utils.toArray('.kurs-wrap', el)
      const cards = gsap.utils.toArray('.kurs-card', el)

      cards.forEach((card, i) => {
        /* Sanfter Einstieg beim ersten Erscheinen */
        gsap.from(card, {
          y: 56,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: wraps[i], start: 'top 88%', once: true },
        })

        /* Preis-Badge ploppt ein */
        const badge = card.querySelector('.preis-badge')
        if (badge) {
          gsap.from(badge, {
            scale: 0.3,
            rotation: -10,
            autoAlpha: 0,
            duration: 0.7,
            ease: 'back.out(2.2)',
            scrollTrigger: { trigger: wraps[i], start: 'top 62%', once: true },
          })
        }

        /* Wird die Karte von der nächsten überschoben: zurückskalieren + abdunkeln */
        const next = wraps[i + 1]
        if (next) {
          gsap.to(card, {
            scale: 0.93,
            filter: 'brightness(0.6)',
            transformOrigin: 'center top',
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 30%', scrub: true },
          })
        }
      })

      /* Deko-Praline schwebt und dreht sich beim Scrollen */
      if (pralineRef.current) {
        gsap.fromTo(
          pralineRef.current,
          { y: -24, rotation: -10 },
          {
            y: 48,
            rotation: 12,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        )
      }
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="kurse" className="relative overflow-hidden bg-cacao-900 pb-32 pt-20 lg:pt-24">
      {/* Weicher Auslauf in die dunkle Anfrage-Sektion */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-b from-transparent to-cacao-950"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8" ref={wrapRef}>
        <div className="relative mb-14">
          {/* Schwebende Karamell-Praline als Deko */}
          <img
            ref={pralineRef}
            src="/images/menu/tile-kurse.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute -top-8 right-0 hidden w-40 drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)] md:block lg:-right-6 lg:w-56"
          />
          <Reveal>
            <SectionHead eyebrow="Unser Kursangebot" dark>
              Vier Kurse, ein <span className="accent-i">Erlebnis</span>
            </SectionHead>
            <p className="mt-5 max-w-xl leading-relaxed text-cream-200/75">
              Von der Ganache bis zur veganen Eisproduktion: Wählen Sie Ihren Kurs — jede
              Karte verrät Dauer, Inhalt und Preis.
            </p>
          </Reveal>
        </div>

        <div className={reduced ? 'space-y-10' : 'space-y-12 pb-6'}>
          {kurse.map((k, i) => (
            <div
              key={k.id}
              className={`kurs-wrap ${reduced ? '' : 'sticky'}`}
              style={reduced ? undefined : { top: `calc(5.5rem + ${i * 1.4}rem)` }}
            >
              <article className="kurs-card group grid overflow-hidden rounded-[2rem] bg-cream-50 shadow-2xl shadow-cacao-950/50 lg:grid-cols-2">
                {/* Bild mit Hover-Zoom + Kurs-Nummer als Pill auf dunklem Scrim */}
                <div className="relative overflow-hidden">
                  <Img
                    name={k.bild}
                    alt={k.titel}
                    className="tile-img aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[26rem]"
                    sizes="(min-width:1024px) 560px, 100vw"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-cacao-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream-100 backdrop-blur-[2px]">
                    Kurs {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Inhalt */}
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                  <h3 className="font-display text-3xl text-cacao-900 sm:text-4xl">{k.titel}</h3>
                  <p className="mt-3 flex items-center gap-2 text-sm font-medium text-cacao-600">
                    <Icon name="uhr" className="h-4.5 w-4.5 text-gold-600" />
                    {k.dauer}
                  </p>
                  <p className="mt-5 leading-relaxed text-cacao-700">{k.text}</p>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    {/* Großer Preis als Gold-Badge — ploppt beim Scrollen ein */}
                    <p className="preis-badge inline-flex items-baseline gap-2 rounded-full bg-gold-400 px-6 py-3 text-cacao-950 shadow-lg shadow-gold-400/25">
                      <span className="font-display text-3xl">{k.preis}</span>
                      <span className="text-sm font-semibold">{k.einheit}</span>
                    </p>
                    <ButtonGhost href="#anfrage">
                      Kurs anfragen
                      <Icon name="pfeil" className="h-4 w-4" />
                    </ButtonGhost>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ————— Anfrage: Telefon-Karte (Herr Minet) + Netlify-Formular „kursanfrage" ————— */
function KursAnfrage() {
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    const data = Object.fromEntries(new FormData(e.target))
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeForm({ 'form-name': 'kursanfrage', ...data }),
      })
      if (!res.ok) throw new Error(res.statusText)
      setStatus('ok')
      e.target.reset()
    } catch {
      setStatus('error')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="anfrage" className="relative scroll-mt-24 overflow-hidden bg-cacao-950 py-24 lg:py-32">
      {/* Dezente Manufaktur-Stimmung im Hintergrund */}
      <div className="absolute inset-0" aria-hidden="true">
        <Img
          name="manufaktur-banner-41"
          alt=""
          className="h-full w-full object-cover opacity-10"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950 via-cacao-950/70 to-cacao-950" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHead eyebrow="Termine nach Vereinbarung" dark>
            Kurs <span className="accent-i">anfragen</span>
          </SectionHead>
          <p className="mt-6 leading-relaxed text-cream-200/80">
            Kurstermine vergeben wir ausschließlich telefonisch — Herr Minet berät Sie gern
            persönlich. Oder Sie senden uns unverbindlich eine Anfrage über das Formular,
            wir melden uns zeitnah bei Ihnen.
          </p>
          <a
            href={kontakt.telefonHref}
            className="mt-7 inline-flex cursor-pointer items-center gap-4 rounded-2xl border border-gold-400/40 bg-gold-400/10 px-6 py-4 transition-colors hover:bg-gold-400/20"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-400 text-cacao-950">
              <Icon name="tel" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-medium uppercase tracking-wider text-cream-200/70">
                Herr Minet, persönlich
              </span>
              <span className="font-display text-2xl text-gold-300">{kontakt.telefon}</span>
            </span>
          </a>
          <ul className="mt-9 space-y-3">
            {kursInfos.map((i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-cream-200/80">
                <Icon name="check" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" />
                {i}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            name="kursanfrage"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={onSubmit}
            className="grid min-w-0 gap-5 rounded-2xl bg-cream-50 p-7 sm:p-9"
          >
            <input type="hidden" name="form-name" value="kursanfrage" />
            <p className="hidden">
              <label>
                Bitte nicht ausfüllen: <input name="bot-field" />
              </label>
            </p>
            <div className="grid min-w-0 gap-5 sm:grid-cols-2">
              <Field label="Ihr Name" name="name" required autoComplete="name" placeholder="Vor- und Nachname" />
              <Field label="E-Mail" name="email" type="email" required autoComplete="email" placeholder="ihre@mail.de" />
            </div>
            <div className="grid min-w-0 gap-5 sm:grid-cols-2">
              <Field label="Telefon (optional)" name="telefon" type="tel" autoComplete="tel" placeholder="Für schnelle Rückfragen" />
              <Field label="Wunschkurs" name="kurs" as="select" required defaultValue="">
                <option value="" disabled>
                  Bitte wählen …
                </option>
                {kurse.map((k) => (
                  <option key={k.id} value={k.titel}>
                    {k.titel} ({k.preis} {k.einheit})
                  </option>
                ))}
              </Field>
            </div>
            <Field label="Anzahl Personen" name="personen" type="number" min="1" max="10" placeholder="max. 10" />
            <Field
              label="Ihre Nachricht"
              name="nachricht"
              as="textarea"
              rows="4"
              placeholder="Wunschtermine, Anlass, Fragen — wir melden uns zeitnah."
            />
            <FormStatus status={status} />
            <ButtonGold type="submit" disabled={sending} className="justify-self-start disabled:cursor-wait disabled:opacity-60">
              {sending ? 'Wird gesendet …' : 'Anfrage senden'}
            </ButtonGold>
            <p className="text-xs text-cacao-600">
              Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Angaben zur Bearbeitung der Anfrage zu. Details:{' '}
              <a href="/datenschutz" className="link-line font-medium">
                Datenschutz
              </a>
              .
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default function Kurse() {
  usePageMeta(
    'Kurse & Events',
    'Pralinenkurs, Speiseeiskurs, Süßspeisen-Grundkurs und Kindergeburtstage in der gläsernen Manufaktur Landshut — samstags ab 9 Uhr, max. 10 Personen, inkl. Rezeptmappe.'
  )
  return (
    <>
      <KursHero />
      <InfoBand />
      <KursStack />
      <KursAnfrage />
      <CtaBanner bild="kurs-banner-1" />
    </>
  )
}
