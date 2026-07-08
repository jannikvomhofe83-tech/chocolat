import { useEffect, useRef } from 'react'
import { Img, Icon, ButtonGold, ButtonGhost, SectionHead } from '../components/ui.jsx'
import { Reveal, Parallax, SplitHeadline, usePageMeta, usePrefersReducedMotion, gsap } from '../lib/anim.jsx'
import { CtaBanner } from '../components/shared.jsx'
import { geschenke, laden, kontakt } from '../data/content.js'

/* ————— 1 · Fullscreen-Hero im Landing-Stil: Laden-Panorama, Wort-für-Wort-Headline,
   großer Gradient-Fade in die schokobraune Galerie darunter ————— */
function GiftHero() {
  return (
    <section className="grain relative flex min-h-svh items-end overflow-hidden bg-cacao-950 pb-28 pt-40">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={9} className="h-[112%]">
          <Img
            name="laden-banner-3"
            alt=""
            className="h-full w-full object-cover opacity-65"
            sizes="100vw"
            eager
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950/75 via-cacao-950/25 to-transparent" />
        {/* Weicher Übergang in die braune Galerie — so groß, dass beide Sektionen
            wie eine durchgehende Fläche wirken */}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Geschenke & Firmenkunden
          </p>
        </Reveal>
        <SplitHeadline
          text="Schenken Sie Freude am Genuss"
          accent={['Freude']}
          className="max-w-3xl text-4xl text-cream-100 sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.4}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">{geschenke.intro}</p>
        </Reveal>
        <Reveal delay={0.5} className="mt-9 flex flex-wrap gap-4">
          <ButtonGold href={kontakt.telefonHref}>
            <Icon name="tel" className="h-4 w-4" />
            Persönlich beraten lassen
          </ButtonGold>
          <ButtonGhost to="/gutscheine" dark>
            Gutscheine entdecken
          </ButtonGhost>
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

/* ————— 2 · Die vier Geschenk-Leistungen als Bogenfenster-Galerie:
   Pop-in mit back.out-Stagger, versetzte Höhen, Gold-Badges ————— */
const leistungsBilder = [
  { bild: 'laden-quer-3', alt: 'Liebevoll verpackte Geschenksets im Laden', icon: 'herz' },
  { bild: 'laden-quer-4', alt: 'Repräsentative Schokoladen-Präsente für Firmenkunden', icon: 'stern' },
  { bild: 'laden-3', alt: 'Süße Tischkarten und Gastgeschenke aus Schokolade', icon: 'blatt' },
  { bild: 'laden-6', alt: 'Individuell beschriftete Schokoladentafeln', icon: 'hand' },
]

function LeistungsGalerie() {
  const wrapRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !wrapRef.current) return
    const el = wrapRef.current
    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray('.gift-tile', el)
      gsap.set(tiles, { y: 70, scale: 0.6, autoAlpha: 0, transformOrigin: '50% 85%' })
      gsap.to(tiles, {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.8,
        stagger: 0.14,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: el, start: 'top 74%', once: true },
        clearProps: 'transform',
      })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="relative overflow-hidden bg-[#392718]">
      {/* Fade nach unten in die tiefdunkle Firmenkunden-Sektion */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-cacao-950" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHead eyebrow="Verpackt mit Begeisterung" dark center className="mb-16">
            Vom Mitbringsel bis zur <span className="accent-i">Hochzeit</span>
          </SectionHead>
        </Reveal>

        <div ref={wrapRef} className="grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {geschenke.leistungen.map((l, i) => {
            const b = leistungsBilder[i]
            return (
              <div key={l.titel} className={`gift-tile group text-center ${i % 2 === 1 ? 'lg:mt-12' : ''}`}>
                {/* Bogenfenster mit Goldrahmen */}
                <div className="relative mx-auto max-w-64">
                  <div className="overflow-hidden rounded-t-full rounded-b-2xl border border-gold-400/40 p-2">
                    <div className="overflow-hidden rounded-t-full rounded-b-xl">
                      <Img
                        name={b.bild}
                        alt={b.alt}
                        className="tile-img aspect-[3/4] w-full object-cover"
                        sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 45vw"
                      />
                    </div>
                  </div>
                  <span className="absolute -bottom-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-gold-400 text-cacao-950 shadow-lg shadow-cacao-950/40 ring-4 ring-[#392718]">
                    <Icon name={b.icon} className="h-6 w-6" />
                  </span>
                </div>
                <h3 className="mt-10 font-display text-xl text-cream-100 sm:text-2xl">{l.titel}</h3>
                <p className="mx-auto mt-2.5 max-w-56 text-sm leading-relaxed text-cream-200/75">{l.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ————— 3 · Firmenkunden / B2B: tiefdunkel, Checkliste, Telefon-CTA ————— */
const b2bPunkte = [
  'Individuelle Zusammenstellung nach Ihrem Budget',
  'Präsente für Kunden, Partner und Mitarbeiter — auf Wunsch mit Logo oder Beschriftung',
  'Kleine Eisgutscheine als Dankeschön für Ihre Kunden',
  'Persönliche Beratung direkt in der Manufaktur',
]

function Firmenkunden() {
  return (
    <section className="relative overflow-hidden bg-cacao-950 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHead eyebrow="Für Firmenkunden" dark>
              Präsente, die im <span className="accent-i">Gedächtnis</span> bleiben
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/80">
              Ob Kundengeschenk, Mitarbeiter-Dankeschön oder Weihnachtspräsent: Wir stellen Schokoladen-Geschenke für
              Ihr Unternehmen zusammen — handgefertigt in der gläsernen Manufaktur, verpackt von Inge Minet und Team.
            </p>
          </Reveal>
          <Reveal stagger={0.1} as="ul" className="mt-7 space-y-3.5">
            {b2bPunkte.map((t) => (
              <li key={t} className="flex items-start gap-3 text-cream-200/85">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-4">
            <ButtonGold href={kontakt.telefonHref}>
              <Icon name="tel" className="h-4 w-4" />
              Beratung: {kontakt.telefon}
            </ButtonGold>
            <ButtonGhost to="/kontakt" dark>
              Anfrage senden
            </ButtonGhost>
          </Reveal>
        </div>

        {/* Bildpaar mit Scrub-Parallax und überlappender Kachel */}
        <div className="relative">
          <div className="group overflow-hidden rounded-3xl">
            <Parallax speed={7}>
              <Img
                name="laden-7"
                alt="Geschenksets und Schokoladen im Laden der Chocolat Manufaktur"
                className="tile-img aspect-[4/3] w-full scale-110 object-cover"
                sizes="(min-width:1024px) 600px, 100vw"
              />
            </Parallax>
          </div>
          <Reveal
            delay={0.2}
            className="absolute -bottom-9 -left-4 hidden w-52 overflow-hidden rounded-2xl border-4 border-cacao-900 shadow-xl shadow-cacao-950/50 sm:block lg:-left-10"
          >
            <Img
              name="laden-banner-11"
              alt="Blick auf die Ladentheke mit Pralinen"
              className="aspect-square w-full object-cover"
              sizes="208px"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— 4 · Individualisierung: Bild+Text-Parallax, dazu fliegt die
   beschriftbare Herztorte mit Rotation ein („Geschenk-Einflug“) ————— */
function Individualisierung() {
  const torteRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !torteRef.current) return
    const el = torteRef.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { x: 240, y: -200, rotation: 240, scale: 0.5, autoAlpha: 0 },
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 1.35,
          ease: 'back.out(1.3)',
          scrollTrigger: { trigger: el.parentElement, start: 'top 68%', once: true },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="overflow-hidden bg-cream-200/60 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Bogenfenster mit Parallax + Praline-Kachel + einfliegende Herztorte */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="group overflow-hidden rounded-t-full rounded-b-3xl">
            <Parallax speed={8}>
              <Img
                name="laden-innen"
                alt="Der Laden der Chocolat Manufaktur — Regale voller Schokolade"
                className="tile-img aspect-[3/4] w-full scale-110 object-cover"
                sizes="(min-width:1024px) 560px, 90vw"
              />
            </Parallax>
          </div>
          <Reveal
            delay={0.2}
            className="absolute -right-3 top-16 hidden w-40 overflow-hidden rounded-full border-4 border-cream-100 shadow-xl sm:block lg:-right-8 lg:w-48"
          >
            <Img
              name="pralinen-auswahl-31"
              alt="Handgefertigte Pralinenauswahl"
              className="aspect-square w-full object-cover"
              sizes="192px"
            />
          </Reveal>
          {/* Einflug-Element: halbierte Herztorte mit transparenten Kanten */}
          <div className="absolute -bottom-10 -left-3 w-40 -rotate-6 sm:w-48 lg:-left-10 lg:w-56" aria-hidden="true">
            <img
              ref={torteRef}
              src="/images/menu/tile-torte.webp"
              alt=""
              loading="lazy"
              className="w-full drop-shadow-[0_18px_30px_rgba(29,17,11,0.35)]"
            />
          </div>
        </div>

        <div>
          <Reveal>
            <SectionHead eyebrow="Individualisieren">
              Ihr Wunsch, in Schokolade <span className="accent-i">geschrieben</span>
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cacao-700">
              Beschriftungen bei Tafeln und Kuchen setzen wir gerne nach Ihren ausgefallenen Wünschen um — vom
              persönlichen Gruß bis zum Firmenlogo. So wird aus feinster Handarbeit ein einzigartiges
              Schokoladen-Geschenk.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 leading-relaxed text-cacao-700">
              Für Hochzeiten und Feiern gestalten wir süße Tischkarten, Gastgeschenke und Betthüpferl. Fragen Sie uns —
              wir haben Ideen für Sie.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-4">
            <ButtonGold to="/kontakt">Wunsch anfragen</ButtonGold>
            <ButtonGhost href={kontakt.telefonHref}>
              <Icon name="tel" className="h-4 w-4" />
              {kontakt.telefon}
            </ButtonGhost>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— 4b · Schokoladenberatung: Zitat-Band über dem Ladenfoto ————— */
function BeratungsZitat() {
  return (
    <section className="relative overflow-hidden bg-cacao-950">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={10} className="h-[115%]">
          <Img name="laden-bank-1" alt="" className="h-full w-full object-cover opacity-30" sizes="100vw" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950/85 via-cacao-950/60 to-cacao-950/85" />
      </div>
      <Reveal className="relative mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 lg:py-28">
        <Icon name="herz" className="mx-auto mb-6 h-9 w-9 text-gold-300" />
        <p className="font-display text-2xl leading-snug text-cream-100 sm:text-3xl lg:text-[2.15rem]">
          „{laden.beratung}“
        </p>
        <p className="eyebrow mt-7 text-gold-300">Schokoladenberatung im Laden — dem {laden.claim}</p>
      </Reveal>
    </section>
  )
}

/* ————— 5 · Gutschein-Teaser: kompakter Verweis auf die eigene Gutschein-Seite ————— */
function GutscheinTeaser() {
  return (
    <section id="gutscheine" className="scroll-mt-24 bg-cream-200/60 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid overflow-hidden rounded-3xl bg-cacao-950 shadow-xl shadow-cacao-900/20 sm:grid-cols-[2fr_3fr]">
          <div className="group relative min-h-56 overflow-hidden">
            <Img
              name="gutschein-banner-1"
              alt="Gutscheine der Chocolat Manufaktur"
              className="tile-img absolute inset-0 h-full w-full object-cover"
              sizes="(min-width:640px) 420px, 100vw"
            />
            <span className="absolute left-4 top-4 -rotate-3 rounded-full bg-gold-400 px-4 py-1.5 text-xs font-bold text-cacao-950 shadow-lg">
              3 Jahre gültig
            </span>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <p className="eyebrow mb-3 text-gold-300">Gutscheine</p>
            <h2 className="text-2xl text-cream-100 sm:text-3xl">
              Schenken Sie <span className="accent-i">Freude</span> am Genuss
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-cream-200/80">
              Für Eiskreationen, Manufaktur-Produkte und internationale Spezialitäten — 3 Jahre gültig, erhältlich
              telefonisch oder direkt im Laden.
            </p>
            <div className="mt-6">
              <ButtonGold to="/gutscheine">
                Zu den Gutscheinen
                <Icon name="pfeil" className="h-4 w-4" />
              </ButtonGold>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Geschenke() {
  usePageMeta(
    'Geschenke & Firmenkunden',
    'Schokoladen-Geschenksets, Firmengeschenke mit Logo, Tischkarten, Gastgeschenke und individuelle Beschriftungen — handgefertigt in der Chocolat Manufaktur Landshut.'
  )
  return (
    <>
      <GiftHero />
      <LeistungsGalerie />
      <Firmenkunden />
      <Individualisierung />
      <BeratungsZitat />
      <GutscheinTeaser />
      <CtaBanner />
    </>
  )
}
