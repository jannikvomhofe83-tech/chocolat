import { useEffect, useRef } from 'react'
import { Img, Icon, ButtonGold, ButtonGhost, SectionHead } from '../components/ui.jsx'
import { Reveal, Parallax, SplitHeadline, usePageMeta, usePrefersReducedMotion, gsap } from '../lib/anim.jsx'
import { CtaBanner, HoursCard } from '../components/shared.jsx'
import { eissorten, eisformate, story } from '../data/content.js'

/* Eis-Farbtöne aus den Fotos der Theke: Beere, Mango, Pistazie, Rose, Minze, Orange */
const eisFarben = ['#e2574c', '#e8b64c', '#8fb877', '#d98cb0', '#7cc6bd', '#e9a05c']

/* ————— Fullscreen-Hero im Landing-Stil ————— */
function Hero() {
  return (
    <section className="grain relative flex min-h-svh items-end overflow-hidden bg-cacao-950 pb-24 pt-40 sm:items-center sm:pb-20">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={8} className="h-[112%]">
          <Img name="eis-banner-6" alt="" className="h-full w-full object-cover opacity-70" sizes="100vw" eager />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950/80 via-cacao-950/25 to-cacao-950/40" />
        {/* Großer, weicher Übergang in die dunkle Sorten-Sektion */}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Hausgemachte Eiskreationen · Landshut
          </p>
        </Reveal>
        <SplitHeadline
          text="Eis, das nach Sommer schmeckt"
          accent={['Sommer']}
          className="max-w-3xl text-5xl text-cream-100 sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.4}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">
            Täglich wechselnde Sorten aus der gläsernen Produktion — mit Früchten und Kräutern frisch vom Wochenmarkt
            direkt vor unserer Tür.
          </p>
        </Reveal>
        <Reveal delay={0.5} className="mt-9 flex flex-wrap gap-4">
          <ButtonGold to="/kontakt">
            <Icon name="pin" className="h-4 w-4" />
            Besuchen Sie uns
          </ButtonGold>
          <ButtonGhost to="/kurse" dark>
            Zum Speiseeiskurs
          </ButtonGhost>
        </Reveal>
      </div>

      {/* Scroll-Hinweis */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-cream-200/60 sm:block" aria-hidden="true">
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-current p-1.5">
          <div className="h-2.5 w-1 animate-bounce rounded-full bg-current" />
        </div>
      </div>
    </section>
  )
}

/* ————— Sorten-Marquee: zwei gegenläufige Endlos-Laufbänder in großen Fraunces-Lettern.
   Bei reduced-motion: statische Sorten-Liste als Pills. ————— */
function SortenMarquee() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)
  const rows = [eissorten.slice(0, 8), eissorten.slice(8)]

  useEffect(() => {
    if (reduced || !ref.current) return
    const ctx = gsap.context(() => {
      /* Jede Bahn besteht aus zwei identischen Hälften → -50 % ergibt einen nahtlosen Loop */
      gsap.utils.toArray('.sorten-track', ref.current).forEach((track, i) => {
        gsap.fromTo(
          track,
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, duration: 55 + i * 20, ease: 'none', repeat: -1 }
        )
      })
    }, ref.current)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={ref} className="relative overflow-hidden bg-cacao-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Täglich wechselnd" dark center className="mb-5">
            Heute in der <span className="accent-i">Eistheke</span>
          </SectionHead>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto max-w-xl text-center leading-relaxed text-cream-200/80">
            Wir wechseln unsere Eissorten täglich — hier ein kleiner Auszug aus unserer Theke:
          </p>
        </Reveal>
      </div>

      {reduced ? (
        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3 px-5 sm:px-8">
          {eissorten.map((s, i) => (
            <span
              key={s}
              className="flex items-center gap-2.5 rounded-full border border-cream-100/15 bg-cacao-900/60 px-4 py-2 text-sm text-cream-100"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: eisFarben[i % eisFarben.length] }}
                aria-hidden="true"
              />
              {s}
            </span>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-12 space-y-6 lg:mt-16" aria-hidden="true">
            {rows.map((row, r) => (
              <div key={r} className="sorten-track flex w-max items-center">
                {[...row, ...row].map((s, i) => (
                  <span key={i} className="inline-flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
                    <span
                      className={`whitespace-nowrap font-display text-4xl leading-tight sm:text-6xl lg:text-7xl ${
                        i % 2 ? 'accent-i' : r ? 'text-cream-100/30' : 'text-cream-100'
                      }`}
                    >
                      {s}
                    </span>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full sm:h-3.5 sm:w-3.5"
                      style={{ background: eisFarben[(i + r * 3) % eisFarben.length] }}
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
          {/* Sorten für Screenreader (Laufband ist dekorativ dupliziert) */}
          <ul className="sr-only">
            {eissorten.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </>
      )}

      {/* Weicher Übergang in die Zutaten-Story */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cacao-900" aria-hidden="true" />
    </section>
  )
}

/* ————— Zutaten-Story: Wochenmarkt & Mallorca + Steckenbiller-Milch ————— */
function ZutatenStory() {
  return (
    <section className="relative overflow-hidden bg-cacao-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Wochenmarkt & Mallorca */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-t-full rounded-b-3xl">
              <Parallax speed={7}>
                <Img
                  name="eis-orangen-banner"
                  alt="Orangen aus Mallorca für die Eisproduktion"
                  className="aspect-[4/5] w-full scale-110 object-cover"
                  sizes="(min-width:1024px) 560px, 100vw"
                />
              </Parallax>
            </div>
            <Reveal
              delay={0.2}
              className="absolute -bottom-8 -right-3 w-40 overflow-hidden rounded-full border-4 border-cacao-950 shadow-xl sm:w-56 lg:-right-10"
            >
              <Img
                name="eis-orange"
                alt="Orangeneis, serviert in der ausgehöhlten Frucht"
                className="aspect-square w-full object-cover"
                sizes="224px"
              />
            </Reveal>
          </div>
          <div>
            <Reveal>
              <SectionHead eyebrow="Die Eisproduktion" dark>
                Vom <span className="accent-i">Wochenmarkt</span> in die Eismaschine
              </SectionHead>
              <p className="mt-6 text-lg leading-relaxed text-cream-200/80">
                Früchte und Kräuter für unsere Eisproduktion kommen frisch vom Wochenmarkt vor der Tür — oder sogar
                direkt aus Mallorca. Die Auswahl der Zutaten ist uns genauso wichtig wie die offene, gläserne
                Produktion: Sie sehen genau, was in Ihrem Eis steckt.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 rounded-2xl border border-gold-400/30 bg-cacao-950/50 p-6 sm:p-7">
                <p className="eyebrow !text-[0.65rem] text-gold-300">Kreativität macht Spaß</p>
                <p className="mt-2.5 leading-relaxed text-cream-200/80">
                  Dadurch gibt es bei uns immer wieder leckere Überraschungen — zum Beispiel Zitronen- und Orangeneis:
                  aus den Früchten von Mallorca hergestellt und wieder hineingefüllt.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Frische Milch aus der Region */}
        <div className="mt-28 grid items-center gap-14 lg:mt-36 lg:grid-cols-2 lg:gap-20">
          <div className="relative lg:order-2">
            <div className="overflow-hidden rounded-3xl">
              <Parallax speed={7}>
                <Img
                  name="eis-theke-1"
                  alt="Die Eistheke der Chocolat Manufaktur mit täglich wechselnden Sorten"
                  className="aspect-[4/3] w-full scale-110 object-cover"
                  sizes="(min-width:1024px) 600px, 100vw"
                />
              </Parallax>
            </div>
            <Reveal
              delay={0.2}
              className="absolute -bottom-8 -left-3 hidden w-56 overflow-hidden rounded-2xl border-4 border-cacao-950 shadow-xl sm:block lg:-left-10"
            >
              <Img
                name="eis-quer-1"
                alt="Frisch gefertigte Eiskreationen aus der Manufaktur"
                className="aspect-[4/3] w-full object-cover"
                sizes="224px"
              />
            </Reveal>
          </div>
          <div className="lg:order-1">
            <Reveal>
              <SectionHead eyebrow="Frische Milch aus der Region" dark>
                Milch von Familie <span className="accent-i">Steckenbiller</span>
              </SectionHead>
              <p className="mt-6 text-lg leading-relaxed text-cream-200/80">{story.milch.text}</p>
            </Reveal>
            <Reveal stagger={0.12} className="mt-9 space-y-5">
              {[
                { icon: 'glas', text: 'Gläserne Produktion — Sie schauen der Eisherstellung direkt zu' },
                { icon: 'blatt', text: 'Früchte und Kräuter frisch vom Wochenmarkt vor der Tür' },
                { icon: 'herz', text: 'Seit Juli 2016 ausschließlich frische Milch aus Salzdorf bei Landshut' },
              ].map((p) => (
                <div key={p.icon} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/40 text-gold-300">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <p className="pt-2 leading-relaxed text-cream-200/80">{p.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ————— Galerie: drei versetzte Spalten, die per scrub gegenläufig wandern ————— */
const galerieSpalten = [
  ['eis-7', 'eis-9', 'eis-13', 'eis-14', 'eis-16', 'eis-17'],
  ['eis-21', 'eis-22', 'eis-24', 'eis-25', 'eis-26', 'eis-27'],
  ['eis-29', 'eis-30', 'eis-32', 'eis-34', 'eis-35', 'eis-36'],
]

/* Organische Masken im Wechsel: Bogen oben, weiche Kachel, Bogen unten */
const masken = ['rounded-t-full rounded-b-3xl', 'rounded-3xl', 'rounded-b-full rounded-t-3xl']

function Galerie() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)

  useEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gal-col', el).forEach((col, i) => {
        const dir = i === 1 ? 1 : -1
        gsap.fromTo(
          col,
          { y: -70 * dir },
          {
            y: 70 * dir,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        )
      })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="overflow-hidden bg-cream-100 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Aus unserer Eisküche" center className="mb-5">
            Kreationen zum <span className="accent-i">Dahinschmelzen</span>
          </SectionHead>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto max-w-xl text-center leading-relaxed text-cacao-700">
            Von der Kaktusfeige bis zum Eis-Burger — jede Kreation entsteht von Hand in unserer gläsernen Produktion.
          </p>
        </Reveal>

        <div ref={ref} className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {galerieSpalten.map((spalte, i) => (
            <div
              key={i}
              className={`gal-col flex flex-col gap-4 sm:gap-6 ${i === 1 ? 'pt-14 lg:pt-24' : ''} ${
                i === 2 ? 'hidden lg:flex' : ''
              }`}
            >
              {spalte.map((name, j) => (
                <div key={name} className={`group overflow-hidden ${masken[(i + j) % masken.length]}`}>
                  <Img
                    name={name}
                    alt="Hausgemachte Eiskreation aus der Chocolat Manufaktur"
                    className="tile-img aspect-[3/4] w-full object-cover"
                    sizes="(min-width:1024px) 400px, 50vw"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ————— Sonntagseis-Band: Gold-Akzent mit Uhr-Icon und Öffnungszeiten ————— */
function Sonntagseis() {
  return (
    <section className="relative overflow-hidden bg-cacao-950 py-24 lg:py-32">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={10} className="h-[115%]">
          <Img name="eis-banner-2" alt="" className="h-full w-full object-cover opacity-25" sizes="100vw" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950 via-cacao-950/55 to-cacao-950" />
        {/* Weicher Übergang in die Formate-Sektion */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#392718]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-cacao-950 shadow-lg shadow-gold-400/20">
              <Icon name="uhr" className="h-7 w-7" />
            </span>
            <SectionHead eyebrow="Sonntags geöffnet" dark>
              Sonntags gibt es <span className="accent-i">Eis</span>
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/80">
              Wenn es warm ist, öffnen wir unsere Eistheke auch am Sonntag — von 13.00 bis 17.00 Uhr. Wir freuen uns
              auf Sie!
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-4">
            <ButtonGold to="/kontakt">
              <Icon name="pin" className="h-4 w-4" />
              Anfahrt planen
            </ButtonGold>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <HoursCard dark />
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Formate: 8 Formen des Eisgenusses (Pop-in mit back.out) + Kurs-Verweis ————— */
function Formate() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)

  useEffect(() => {
    if (reduced || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.format-item',
        { scale: 0.5, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      )
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="relative overflow-hidden bg-[#392718] py-24 lg:py-32">
      {/* Halbierte Eiskugel als verspieltes Deko-Element */}
      <div className="pointer-events-none absolute -right-12 top-8 w-44 opacity-90 sm:w-60 lg:right-6" aria-hidden="true">
        <Parallax speed={14}>
          <img src="/images/menu/tile-eis.webp" alt="" loading="lazy" className="w-full rotate-12" />
        </Parallax>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Für jeden Anlass" dark center className="mb-5">
            Ihr Eis, in allen <span className="accent-i">Formen</span>
          </SectionHead>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto max-w-xl text-center leading-relaxed text-cream-200/80">
            Ob für die Hand, den Nachhauseweg oder die große Feier — unsere Eiskreationen gibt es:
          </p>
        </Reveal>

        <div ref={ref} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {eisformate.map((f) => (
            <div
              key={f}
              className="format-item flex items-center gap-3.5 rounded-2xl border border-cream-100/15 bg-cacao-950/45 px-5 py-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                <Icon name="check" className="h-4.5 w-4.5" />
              </span>
              <p className="text-sm font-medium text-cream-100">Eis {f}</p>
            </div>
          ))}
        </div>

        {/* Verweis auf den Speiseeiskurs */}
        <Reveal delay={0.1} className="mt-16">
          <div className="group grid overflow-hidden rounded-3xl border border-gold-400/30 bg-cacao-950/50 sm:grid-cols-[0.9fr_1.4fr]">
            <div className="relative min-h-56 overflow-hidden sm:min-h-full">
              <Img
                name="eis-becher-1"
                alt="Eisbecher mit hausgemachtem Eis aus der Manufaktur"
                className="tile-img absolute inset-0 h-full w-full object-cover"
                sizes="(min-width:640px) 40vw, 100vw"
              />
            </div>
            <div className="p-8 lg:p-12">
              <p className="eyebrow text-gold-300">Selbst Eis machen lernen</p>
              <h3 className="mt-3 text-2xl text-cream-100 sm:text-3xl">
                Der <span className="accent-i">Speiseeiskurs</span>
              </h3>
              <p className="mt-4 leading-relaxed text-cream-200/80">
                In unserem Speiseeiskurs lernen Sie alles rund um die Eisherstellung an haushaltsüblichen Maschinen —
                inklusive veganer Eisproduktion, Eispralinen, Eisdesserts und Eis am Stiel.
              </p>
              <div className="mt-7">
                <ButtonGold to="/kurse">
                  Zum Speiseeiskurs
                  <Icon name="pfeil" className="h-4 w-4" />
                </ButtonGold>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Weicher Übergang in den CTA-Banner */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cacao-950" aria-hidden="true" />
    </section>
  )
}

export default function Eis() {
  usePageMeta(
    'Eis',
    'Hausgemachtes Eis in Landshut: täglich wechselnde Sorten mit Früchten frisch vom Wochenmarkt, Milch der Familie Steckenbiller aus Salzdorf — sonntags bei warmem Wetter 13–17 Uhr geöffnet.'
  )
  return (
    <>
      <Hero />
      <SortenMarquee />
      <ZutatenStory />
      <Sonntagseis />
      <Formate />
      <Galerie />
      <CtaBanner bild="eis-banner-7" />
    </>
  )
}
