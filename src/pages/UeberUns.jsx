import { useLayoutEffect, useRef } from 'react'
import { Img, Icon, ButtonGold, ButtonGhost, SectionHead } from '../components/ui.jsx'
import { Reveal, Parallax, SplitHeadline, usePageMeta, usePrefersReducedMotion, gsap } from '../lib/anim.jsx'
import { CtaBanner } from '../components/shared.jsx'
import { story, proof, laden } from '../data/content.js'

/* ————— Meilensteine (verifiziert, chocolat-manufaktur.de) ————— */
const meilensteine = [
  {
    jahr: '2015',
    titel: 'Neue Räume in der Neustadt',
    text: 'Umzug in die Neustadt 442: gläserne Manufaktur, größere Verkaufsfläche und die außergewöhnliche Eistheke. Im selben Jahr: Gold als „schönstes Süßwarengeschäft Deutschlands“ (Süßer Stern, SWEETS GLOBAL NETWORK).',
    bild: 'laden-aussen',
    alt: 'Das Ladengeschäft der Chocolat Manufaktur in der Landshuter Neustadt',
    badge: 'Gold · Süßer Stern 2015',
    extra: 'auszeichnung-suesser-stern-1',
    extraAlt: 'Auszeichnung „Süßer Stern“ in Gold',
  },
  {
    jahr: '2016',
    titel: 'Milch von nebenan',
    text: 'Seit Juli 2016 verarbeiten wir ausschließlich frische Milch der Familie Steckenbiller aus Salzdorf bei Landshut — wöchentlich geliefert.',
    bild: 'eis-quer-1',
    alt: 'Hausgemachtes Eis aus frischer Milch der Familie Steckenbiller',
  },
  {
    jahr: '2018',
    titel: 'Eigene Rezeptur aus Paris',
    text: 'Im Or Noir Atelier von Cacao Barry komponierten Olaf und Inge Minet ihre eigene Kuvertüre — ein Geschmacksprofil, das es nur bei uns gibt.',
    bild: 'paris-atelier-3',
    alt: 'Olaf und Inge Minet im Or Noir Atelier von Cacao Barry in Paris',
    badge: 'Or Noir Atelier · Paris',
    extra: 'paris-atelier-5',
    extraAlt: 'Verkostung der eigenen Kuvertüre im Atelier',
  },
  {
    jahr: '2020',
    titel: 'Bio-Kakao aus der Mata Atlântica',
    text: 'Nach einer Reise zu den Ursprüngen beziehen wir unseren Kakao in Bio-Qualität aus Brasilien — und leisten einen Beitrag zum Erhalt des Regenwaldes.',
    bild: 'kakao-brasilien-4',
    alt: 'Zwei Männer unter einem Kakaobaum in der Mata Atlântica, Brasilien',
    badge: 'Bio-Qualität · Brasilien',
  },
]

/* ————— Staggered Pop-in (back.out) für Kartenreihen & Pills ————— */
function PopIn({ children, className = '', stagger = 0.1, start = 'top 85%' }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.children,
        { autoAlpha: 0, scale: 0.5, y: 26 },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.65,
          stagger,
          ease: 'back.out(1.9)',
          scrollTrigger: { trigger: el, start, once: true },
          clearProps: 'transform',
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced, stagger, start])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/* ————— 1 · Fullscreen-Hero (Bild läuft bis zur Unterkante durch — kein Fade-Balken) ————— */
function Hero() {
  return (
    <section className="grain relative flex min-h-svh items-end overflow-hidden bg-cacao-950 pb-24 pt-36 sm:pb-28">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={8} className="h-[112%]">
          <Img name="laden-banner-21" alt="" className="h-full w-full object-cover" sizes="100vw" eager />
        </Parallax>
        {/* Nur Lesbarkeits-Scrim — Bild bleibt bis zur Kante sichtbar */}
        <div className="absolute inset-0 bg-gradient-to-t from-cacao-950/85 via-cacao-950/25 to-cacao-950/45" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Familie Minet · Landshut
          </p>
        </Reveal>
        <SplitHeadline
          text="Zwei Namen, eine Leidenschaft."
          accent={['Leidenschaft']}
          className="max-w-4xl text-5xl text-cream-100 sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.4}>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream-200/85">
            Olaf und Inge Minet mit Team — vom exquisiten Dessert-Catering bis zu hausgemachten Eiskreationen, alles
            was das Naschherz begehrt.
          </p>
        </Reveal>
      </div>

      {/* Scroll-Hinweis */}
      <div className="absolute bottom-8 right-8 hidden text-cream-200/60 lg:block" aria-hidden="true">
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-current p-1.5">
          <div className="h-2.5 w-1 animate-bounce rounded-full bg-current" />
        </div>
      </div>
    </section>
  )
}

/* ————— 2 · Porträt: Olaf & Inge Minet — Bogenfenster + Philosophie-Pills ————— */
const aromaWorte = ['würzig', 'leidenschaftlich scharf', 'fruchtig', 'frisch', 'romantisch', 'leicht wie ein Hauch']

function Portraet() {
  return (
    <section className="grain relative overflow-hidden bg-[#392718] py-24 lg:py-36">
      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        {/* Bild-Komposition: Bogenfenster + runder Handwerks-Ausschnitt + Namens-Badge */}
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="group">
            <div className="overflow-hidden rounded-t-full rounded-b-3xl border border-gold-400/35 p-3">
              <div className="overflow-hidden rounded-t-full rounded-b-2xl">
                <Img
                  name="olaf-minet"
                  alt="Olaf Minet in der Chocolat Manufaktur"
                  className="tile-img aspect-[3/4] w-full object-cover"
                  sizes="(min-width:1024px) 440px, 90vw"
                />
              </div>
            </div>
          </div>
          <div className="absolute -left-4 top-20 hidden h-32 w-32 overflow-hidden rounded-full border-4 border-[#392718] shadow-2xl shadow-cacao-950/50 sm:block lg:-left-10 lg:h-40 lg:w-40">
            <Img name="kurs-1" alt="Pralinen werden von Hand getunkt" className="h-full w-full object-cover" sizes="160px" />
          </div>
          <div className="absolute -bottom-7 left-1/2 w-max max-w-[92%] -translate-x-1/2 rounded-full bg-gold-400 px-7 py-3 text-center shadow-xl shadow-cacao-950/40">
            <p className="font-display text-lg leading-tight text-cacao-950">
              Olaf Minet
              <span className="block font-body text-[0.65rem] font-semibold uppercase tracking-[0.18em] opacity-80">
                Gelernter Koch & Chocolatier
              </span>
            </p>
          </div>
        </Reveal>

        {/* Text & Philosophie */}
        <div>
          <Reveal>
            <SectionHead eyebrow="Wer wir sind" dark>
              Das Zentrum des süßen <span className="accent-i">Verlangens</span>
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/85">
              Olaf Minet, gelernter Koch und Chocolatier, und Inge Minet führen die Chocolat Manufaktur mit ihrem Team
              — und mit einem Anspruch, der alles verändert:
            </p>
            <p className="mt-6 font-display text-2xl leading-snug text-cream-100 sm:text-3xl">
              Schokolade muss nicht <span className="accent-i">süß</span> sein. Schokolade ist —
            </p>
          </Reveal>
          <PopIn className="mt-6 flex flex-wrap gap-2.5" stagger={0.08}>
            {aromaWorte.map((w) => (
              <span
                key={w}
                className="rounded-full border border-gold-400/40 bg-cacao-950/30 px-4 py-1.5 font-display text-base italic text-gold-300"
              >
                {w}
              </span>
            ))}
          </PopIn>
          <Reveal delay={0.1}>
            <p className="mt-8 leading-relaxed text-cream-200/70">{laden.beratung}</p>
          </Reveal>
          <Reveal delay={0.18} className="mt-9 flex flex-wrap gap-4">
            <ButtonGold to="/kontakt">
              <Icon name="pin" className="h-4 w-4" />
              Besuchen Sie uns
            </ButtonGold>
            <ButtonGhost to="/manufaktur" dark>
              Handwerk erleben
            </ButtonGhost>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— 3 · Parallax-Band: die gläserne Manufaktur (Übergang ins Dunkle) ————— */
function ManufakturBand() {
  return (
    <section className="relative h-[46vh] min-h-80 overflow-hidden bg-[#392718]" aria-label="Blick in die gläserne Manufaktur">
      <div className="absolute inset-0">
        <Parallax speed={13} className="h-[125%]">
          <Img
            name="manufaktur-banner-41"
            alt="Blick in die gläserne Manufaktur"
            className="h-full w-full object-cover"
            sizes="100vw"
          />
        </Parallax>
      </div>
      {/* Große Fades: oben aus dem Porträt-Braun, unten in die Timeline */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#392718] to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-cacao-900" aria-hidden="true" />
      <p className="absolute bottom-10 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-full bg-cacao-950/60 px-5 py-2 text-center text-sm font-medium tracking-wide text-cream-100 backdrop-blur-sm">
        Die gläserne Manufaktur · Neustadt 442
      </p>
    </section>
  )
}

/* ————— 4 · SIGNATURE: Meilenstein-Timeline mit selbstzeichnender Gold-Linie ————— */
function Timeline() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      /* Gold-Linie zeichnet sich beim Scrollen (scrub) */
      gsap.fromTo(
        '.tl-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: { trigger: '.tl-track', start: 'top 62%', end: 'bottom 78%', scrub: 0.5 },
        }
      )
      /* Meilensteine poppen abwechselnd von links/rechts ein */
      gsap.utils.toArray('.tl-item', el).forEach((item) => {
        const vonLinks = item.dataset.side === 'l'
        const st = { trigger: item, start: 'top 78%', once: true }
        gsap.fromTo(
          item.querySelector('.tl-card'),
          { autoAlpha: 0, x: vonLinks ? -72 : 72, y: 28 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.9, ease: 'back.out(1.4)', scrollTrigger: st, clearProps: 'transform' }
        )
        gsap.fromTo(
          item.querySelector('.tl-jahr'),
          { autoAlpha: 0, scale: 0.55 },
          { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'back.out(2)', scrollTrigger: st, clearProps: 'transform' }
        )
        gsap.fromTo(
          item.querySelector('.tl-dot'),
          { scale: 0 },
          { scale: 1, duration: 0.5, ease: 'back.out(3)', scrollTrigger: st }
        )
      })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={ref} className="relative overflow-hidden bg-cacao-900 pb-28 pt-20 lg:pb-36 lg:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Unsere Geschichte" dark center className="mb-6">
            Stationen einer <span className="accent-i">Manufaktur</span>
          </SectionHead>
          <p className="mx-auto mb-20 max-w-xl text-center leading-relaxed text-cream-200/70">
            Vier Jahre, die uns geprägt haben — von der Neustadt 442 bis in den brasilianischen Regenwald.
          </p>
        </Reveal>

        <div className="tl-track relative">
          {/* Linien-Spur + selbstzeichnende Gold-Linie */}
          <div className="absolute inset-y-0 left-5 w-px bg-cream-100/10 lg:left-1/2 lg:-translate-x-1/2" aria-hidden="true">
            <div className="tl-line absolute inset-0 bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600" />
          </div>

          <ol className="space-y-20 lg:space-y-28">
            {meilensteine.map((m, i) => {
              const links = i % 2 === 0
              return (
                <li key={m.jahr} data-side={links ? 'l' : 'r'} className="tl-item relative lg:grid lg:grid-cols-2 lg:items-start">
                  {/* Punkt auf der Linie */}
                  <span
                    className="tl-dot absolute left-5 top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-gold-400 ring-4 ring-cacao-900 lg:left-1/2 lg:top-9"
                    aria-hidden="true"
                  />

                  {/* Jahr — große Fraunces-Zahl gegenüber der Karte */}
                  <div className={`tl-jahr pl-14 lg:pl-0 ${links ? 'lg:order-2 lg:pl-20' : 'lg:order-1 lg:pr-20 lg:text-right'}`}>
                    <p className="font-display text-6xl leading-none text-gold-300/80 sm:text-7xl lg:text-8xl">{m.jahr}</p>
                  </div>

                  {/* Meilenstein-Karte */}
                  <div className={`tl-card mt-6 pl-14 lg:mt-0 lg:pl-0 ${links ? 'lg:order-1 lg:pr-20' : 'lg:order-2 lg:pl-20'}`}>
                    <div className="group relative">
                      <div className="overflow-hidden rounded-3xl">
                        <Img
                          name={m.bild}
                          alt={m.alt}
                          className="tile-img aspect-[16/10] w-full object-cover"
                          sizes="(min-width:1024px) 520px, 100vw"
                        />
                      </div>
                      {m.badge && (
                        <span className="absolute left-4 top-4 flex -rotate-2 items-center gap-1.5 rounded-full bg-gold-400 px-3.5 py-1.5 text-xs font-bold text-cacao-950 shadow-lg">
                          <Icon name="stern" className="h-3.5 w-3.5" />
                          {m.badge}
                        </span>
                      )}
                      {m.extra && (
                        <div className="absolute -bottom-7 -right-2 h-24 w-24 overflow-hidden rounded-full border-4 border-cacao-900 shadow-xl sm:-right-4 sm:h-28 sm:w-28">
                          <Img name={m.extra} alt={m.extraAlt} className="h-full w-full object-cover" sizes="112px" />
                        </div>
                      )}
                    </div>
                    <h3 className="mt-9 font-display text-2xl text-cream-100">{m.titel}</h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-cream-200/70">{m.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ————— 5 · Regenwald-Zitat: Parallax-Vollbild mit Kakao-Reise ————— */
function Regenwald() {
  return (
    <section className="relative overflow-hidden bg-cacao-950">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={14} className="h-[120%]">
          <Img name="kakao-brasilien-9" alt="" className="h-full w-full object-cover opacity-45" sizes="100vw" />
        </Parallax>
        <div className="absolute inset-0 bg-cacao-950/50" />
        {/* Große Fades: oben aus der Timeline, unten in die helle Region-Sektion */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-cacao-900 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-cream-100" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 py-36 text-center sm:px-8 lg:py-44">
        <Reveal>
          <p className="eyebrow mb-5 text-gold-300">{story.kakao.titel}</p>
          <blockquote className="font-display text-2xl leading-relaxed text-cream-100 sm:text-3xl lg:text-4xl">
            „Wir freuen uns sehr, mit diesem Wechsel auch einen Beitrag zum Erhalt des brasilianischen{' '}
            <span className="accent-i">Regenwaldes</span> zu leisten.“
          </blockquote>
          <p className="mt-6 text-sm uppercase tracking-widest text-cream-200/65">
            Olaf & Inge Minet · Auf dem Kakaotrip, Brasilien
          </p>
        </Reveal>

        {/* Reise-Momente als runde Fenster */}
        <PopIn className="mt-12 flex items-center justify-center gap-4 sm:gap-6" stagger={0.12}>
          {[
            { bild: 'kakao-brasilien-7', alt: 'Frisch geöffnete Kakaofrucht in der Mata Atlântica' },
            { bild: 'kakao-brasilien-1', alt: 'Olaf Minet auf den trocknenden Kakaobohnen' },
            { bild: 'kakao-brasilien-5', alt: 'Kakaobohnen trocknen in der Sonne' },
          ].map((b, i) => (
            <div
              key={b.bild}
              className={`overflow-hidden rounded-full border-2 border-gold-400/50 shadow-xl shadow-cacao-950/50 ${
                i === 1 ? 'h-28 w-28 sm:h-36 sm:w-36' : 'h-22 w-22 sm:h-28 sm:w-28'
              }`}
            >
              <Img name={b.bild} alt={b.alt} className="h-full w-full object-cover" sizes="144px" />
            </div>
          ))}
        </PopIn>
      </div>
    </section>
  )
}

/* ————— 6 · Region & Engagement: helle Kontrast-Pause mit Pop-in-Karten ————— */
const engagement = [
  {
    bild: 'engagement-feuerwehr',
    alt: 'Die Landshuter Feuerwehr zu Gast in der Manufaktur',
    icon: 'herz',
    eyebrow: 'Engagement',
    titel: 'Landshuter Feuerwehr',
    text: 'Kalender-Verkauf, Eis-Einladung und Spende an die OB-Direkthilfe — gemeinsam sind wir stark.',
  },
  {
    bild: 'auszeichnung-suesser-stern-2',
    alt: 'Der prämierte Laden — Gold beim Süßen Stern 2015',
    icon: 'stern',
    eyebrow: 'Süßer Stern · SWEETS GLOBAL NETWORK',
    titel: 'Süßer Stern in Gold',
    text: proof[0].text,
    badge: 'Gold 2015',
  },
  {
    bild: 'zimtschnecken-2',
    alt: 'Frische Zimtschnecken aus der Manufaktur',
    icon: 'uhr',
    eyebrow: 'Aus einer Kundenidee',
    titel: 'Zimtschnecken-Freitag',
    text: 'Entstanden aus einer verrückten Kundenidee — sprechen Sie uns auf Ihre an! Bitte vorbestellen.',
    badge: 'Freitags!',
  },
]

function Region() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal>
        <SectionHead eyebrow="Verwurzelt in Landshut" center className="mb-16">
          Region & <span className="accent-i">Engagement</span>
        </SectionHead>
      </Reveal>
      <PopIn className="grid gap-6 sm:grid-cols-3" stagger={0.12} start="top 82%">
        {engagement.map((c) => (
          <article
            key={c.titel}
            className="group flex flex-col overflow-hidden rounded-3xl border border-cacao-900/10 bg-cream-50 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-cacao-900/10"
          >
            <div className="relative overflow-hidden">
              <Img name={c.bild} alt={c.alt} className="tile-img aspect-[16/10] w-full object-cover" sizes="(min-width:640px) 30vw, 100vw" />
              {c.badge && (
                <span className="absolute left-4 top-4 flex -rotate-2 items-center gap-1.5 rounded-full bg-gold-400 px-3.5 py-1.5 text-xs font-bold text-cacao-950 shadow-lg">
                  <Icon name="stern" className="h-3.5 w-3.5" />
                  {c.badge}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow !text-[0.65rem] flex items-center gap-2 text-gold-600">
                <Icon name={c.icon} className="h-4 w-4" />
                {c.eyebrow}
              </p>
              <h3 className="mt-2.5 font-display text-xl leading-snug text-cacao-900">{c.titel}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cacao-700">{c.text}</p>
            </div>
          </article>
        ))}
      </PopIn>
    </section>
  )
}

/* ————— Seite ————— */
export default function UeberUns() {
  usePageMeta(
    'Über uns',
    'Olaf und Inge Minet und ihr Team: die Geschichte der Chocolat Manufaktur Landshut — vom gelernten Koch zur gläsernen Manufaktur mit Bio-Kakao aus Brasilien.'
  )
  return (
    <>
      <Hero />
      <Portraet />
      <ManufakturBand />
      <Timeline />
      <Regenwald />
      <Region />
      <CtaBanner bild="laden-schild" />
    </>
  )
}
