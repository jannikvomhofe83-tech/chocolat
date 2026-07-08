import { useLayoutEffect, useRef } from 'react'
import { Img, Icon, ButtonGold, ButtonGhost, SectionHead } from '../components/ui.jsx'
import { Reveal, Parallax, SplitHeadline, usePageMeta, usePrefersReducedMotion, gsap } from '../lib/anim.jsx'
import { CtaBanner } from '../components/shared.jsx'
import { kontakt, laden } from '../data/content.js'

/* ————— Hero: Fullscreen im Landing-Stil, Dessert im Goldlicht ————— */
function Hero() {
  return (
    <section className="grain relative flex min-h-svh items-end overflow-hidden bg-cacao-950 pb-28 pt-40">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={9} className="h-[112%]">
          <Img
            name="dessert-2"
            alt=""
            eager
            className="h-full w-full object-cover opacity-65"
            sizes="100vw"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-cacao-950/75 via-cacao-950/25 to-cacao-950/60" />
        {/* Großer Fade in die braune Klassiker-Sektion darunter */}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Manufaktur · Desserts & Catering
          </p>
        </Reveal>
        <SplitHeadline
          text="Desserts, die Feste versüßen"
          accent={['versüßen']}
          className="max-w-4xl text-4xl text-cream-100 sm:text-6xl lg:text-7xl"
        />
        <Reveal delay={0.4}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">
            Täglich frische Desserts aus der gläsernen Manufaktur — von Mousse au chocolat bis zur
            Hochzeitstorte nach Maß. Und freitags duftet es nach Zimtschnecken.
          </p>
        </Reveal>
        <Reveal delay={0.5} className="mt-9 flex flex-wrap gap-4">
          <ButtonGold href={kontakt.telefonHref}>
            <Icon name="tel" className="h-4 w-4" />
            {kontakt.telefon}
          </ButtonGold>
          <ButtonGhost to="/kontakt" dark>
            Catering anfragen
          </ButtonGhost>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Dessert-Klassiker: Bogenfenster mit Pop-in-Stagger (back.out) ————— */
const klassiker = [
  {
    bild: 'dessert-1',
    name: 'Mousse au chocolat',
    text: 'Der Klassiker der Süßspeisenküche — aus edelster Schokolade, täglich frisch geschlagen.',
  },
  {
    bild: 'dessert-3',
    name: 'Panna cotta',
    text: 'Zartes Sahnedessert, in der Manufaktur zubereitet und frisch in der Theke.',
  },
  {
    bild: 'dessert-4',
    name: 'Creme Caramel',
    text: 'Klassisch gestürzt, mit feiner Karamellnote — ein Dessert wie aus dem Bilderbuch.',
  },
]

function Klassiker() {
  const wrapRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !wrapRef.current) return
    const el = wrapRef.current
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.dessert-card', el)
      gsap.set(cards, { y: 90, scale: 0.7, autoAlpha: 0, rotation: (i) => (i % 2 ? 4 : -4) })
      gsap.to(cards, {
        y: 0,
        scale: 1,
        rotation: 0,
        autoAlpha: 1,
        duration: 0.9,
        stagger: 0.16,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: el, start: 'top 74%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="relative overflow-hidden bg-cacao-900 pb-36 pt-20 lg:pt-24">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Täglich frisch" dark center className="mb-4">
            Unsere Dessert-<span className="accent-i">Klassiker</span>
          </SectionHead>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mb-14 max-w-xl text-center leading-relaxed text-cream-200/80">
            Eine große Auswahl an frischen Desserts wird täglich in der Manufaktur hergestellt —
            schauen Sie uns dabei gern über die Schulter.
          </p>
        </Reveal>

        <div
          ref={wrapRef}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-12"
        >
          {klassiker.map((k) => (
            <div key={k.name} className="dessert-card group w-[72vw] shrink-0 snap-center text-center sm:w-auto">
              {/* Bogenfenster mit Goldrahmen */}
              <div className="overflow-hidden rounded-t-full rounded-b-2xl border border-gold-400/35 p-2.5">
                <div className="overflow-hidden rounded-t-full rounded-b-xl">
                  <Img
                    name={k.bild}
                    alt={k.name}
                    className="tile-img aspect-[3/4] w-full object-cover"
                    sizes="(min-width:640px) 30vw, 72vw"
                  />
                </div>
              </div>
              <h3 className="mt-6 font-display text-2xl text-cream-100">{k.name}</h3>
              <p className="mx-auto mt-2.5 max-w-xs text-sm leading-relaxed text-cream-200/75">{k.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Großer Fade in die dunkle Schokoladenkuchen-Sektion */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cacao-950" aria-hidden="true" />
    </section>
  )
}

/* ————— Schokoladenkuchen-Story: Parallax + scrub-Schriftzug ————— */
function Schokoladenkuchen() {
  const secRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !secRef.current) return
    const el = secRef.current
    const ctx = gsap.context(() => {
      const word = el.querySelector('.kuchen-word')
      if (word) {
        gsap.fromTo(
          word,
          { xPercent: 6 },
          {
            xPercent: -16,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
          }
        )
      }
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={secRef} className="relative overflow-hidden bg-cacao-950 py-24 lg:py-32">
      {/* Riesiger Schriftzug, wandert beim Scrollen quer durchs Bild */}
      <div
        className="kuchen-word pointer-events-none absolute left-0 top-6 whitespace-nowrap font-display text-[19vw] leading-none text-cream-100/[0.045]"
        aria-hidden="true"
      >
        Schokoladenkuchen
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="overflow-hidden rounded-2xl">
          <Parallax speed={8}>
            <Img
              name="manufaktur-quer-7"
              alt="Frisch gebackener Schokoladenkuchen aus der Manufaktur"
              className="aspect-[4/3] w-full scale-110 object-cover"
              sizes="(min-width:1024px) 600px, 100vw"
            />
          </Parallax>
        </div>
        <div>
          <Reveal>
            <SectionHead eyebrow="Täglich frisch aus dem Ofen" dark>
              Immer eine <span className="accent-i">Sünde</span> wert
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/80">
              Unser Schokoladenkuchen kommt täglich duftend aus dem Ofen — und wird anschließend in
              beste belgische Schokolade getunkt.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 leading-relaxed text-cream-200/60">
              Auf Wunsch beschriften wir Kuchen und Schokoladentafeln individuell — nach Ihren ganz
              persönlichen, gern auch ausgefallenen Wünschen.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8">
            <ButtonGhost to="/manufaktur" dark>
              Mehr aus der Manufaktur
              <Icon name="pfeil" className="h-4 w-4" />
            </ButtonGhost>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— Hochzeitstorten & Catering: helle Kontrast-Pause mit Torten-Deko ————— */
const cateringPunkte = [
  'Hochzeitstorten nach Maß — abgestimmt auf Ihren großen Tag',
  'Süßes, exquisites Dessert-Catering für Feiern und Events',
  'Individuelle Beschriftungen von Tafeln und Kuchen',
]

function Catering() {
  const secRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !secRef.current) return
    const el = secRef.current
    const ctx = gsap.context(() => {
      const deco = el.querySelector('.torte-deco')
      if (deco) {
        gsap.fromTo(
          deco,
          { y: -30, rotation: -8 },
          {
            y: 70,
            rotation: 9,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        )
      }
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={secRef} className="relative overflow-hidden bg-cream-100 py-24 lg:py-32">
      {/* Halbierte Torten-Praline als schwebendes Deko-Element */}
      <img
        src="/images/menu/tile-torte.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="torte-deco pointer-events-none absolute -right-14 -top-8 w-52 sm:w-64 lg:-right-8 lg:w-80"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHead eyebrow="Hochzeitstorten & Catering">
              Süß gefeiert — von der <span className="accent-i">Torte</span> bis zum Dessertbuffet
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cacao-700">
              Olaf Minet, gelernter Koch, bietet vom exquisiten Dessert-Catering bis zu hausgemachten
              Eiskreationen alles, was das Naschherz begehrt — für Hochzeiten, Feiern und Events.
            </p>
          </Reveal>
          <Reveal as="ul" stagger={0.1} className="mt-8 space-y-4">
            {cateringPunkte.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400 text-cacao-950">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                <span className="leading-relaxed text-cacao-700">{p}</span>
              </li>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-4">
            <ButtonGold href={kontakt.telefonHref}>
              <Icon name="tel" className="h-4 w-4" />
              Telefonisch anfragen
            </ButtonGold>
            <ButtonGhost to="/kontakt">Anfrage senden</ButtonGhost>
          </Reveal>
        </div>

        {/* Bild + Porträt-Karte Olaf Minet */}
        <div className="relative pb-14">
          <div className="overflow-hidden rounded-2xl">
            <Parallax speed={7}>
              <Img
                name="manufaktur-quer-4"
                alt="Süße Handarbeit in der gläsernen Manufaktur"
                className="aspect-[4/3] w-full scale-110 object-cover"
                sizes="(min-width:1024px) 600px, 100vw"
              />
            </Parallax>
          </div>
          <Reveal
            delay={0.2}
            className="absolute bottom-0 left-3 flex items-center gap-4 rounded-full border border-cacao-900/10 bg-cream-50 py-3 pl-3 pr-7 shadow-xl shadow-cacao-900/15 sm:left-6"
          >
            <Img
              name="olaf-minet"
              alt="Olaf Minet, gelernter Koch und Chocolatier"
              className="h-18 w-18 rounded-full object-cover"
              sizes="72px"
            />
            <div>
              <p className="font-display text-lg leading-tight text-cacao-900">Olaf Minet</p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-gold-600">
                Gelernter Koch & Chocolatier
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— Zimtschnecken-Freitag: dunkles Band mit Sticker-Badge ————— */
function Zimtschnecken() {
  const secRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !secRef.current) return
    const el = secRef.current
    const ctx = gsap.context(() => {
      const badge = el.querySelector('.zimt-badge')
      if (badge) {
        gsap.fromTo(
          badge,
          { scale: 0, rotation: -16, autoAlpha: 0 },
          {
            scale: 1,
            rotation: -4,
            autoAlpha: 1,
            duration: 0.7,
            ease: 'back.out(2.2)',
            scrollTrigger: { trigger: el, start: 'top 68%', once: true },
          }
        )
      }
    }, el)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={secRef} className="relative overflow-hidden bg-[#392718] py-24 lg:py-28">
      {/* Weicher Anschluss nach unten in die helle Anfrage-Sektion */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cacao-900/60 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-16">
        {/* Rundes Bildfenster mit Sticker */}
        <div className="group relative mx-auto w-64 sm:w-80">
          <div className="overflow-hidden rounded-full border border-gold-400/40 p-2.5">
            <div className="overflow-hidden rounded-full">
              <Img
                name="zimtschnecken-2"
                alt="Frische Zimtschnecken aus der Manufaktur"
                className="tile-img aspect-square w-full object-cover"
                sizes="(min-width:640px) 320px, 256px"
              />
            </div>
          </div>
          <span className="zimt-badge absolute -top-3 left-1/2 flex w-max -translate-x-1/2 -rotate-2 items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-bold text-cacao-950 shadow-lg shadow-cacao-950/40 sm:-left-6 sm:top-6 sm:translate-x-0">
            <Icon name="stern" className="h-3.5 w-3.5" />
            Freitag ist Zimtschneckentag!
          </span>
        </div>

        <div className="text-center lg:text-left">
          <Reveal>
            <SectionHead eyebrow="Aus einer Kundenidee geboren" dark className="mx-auto lg:mx-0">
              Freitags duftet es nach <span className="accent-i">Zimt</span>
            </SectionHead>
            <p className="mt-6 leading-relaxed text-cream-200/85">
              Wir gehen gern auf verrückte Kundenideen und -wünsche ein — so entstand auch unser
              Zimtschnecken-Freitag. {laden.zimtschnecken}
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <ButtonGold href={kontakt.telefonHref}>
              <Icon name="tel" className="h-4 w-4" />
              Jetzt vorbestellen
            </ButtonGold>
            <ButtonGhost to="/kontakt" dark>
              Öffnungszeiten & Kontakt
            </ButtonGhost>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— Anfrage-CTA: Telefon groß + Weg zum Formular ————— */
function Anfrage() {
  return (
    <section className="bg-cream-200/60 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <SectionHead eyebrow="Ihre Anfrage" center>
            Lassen Sie uns über Ihr <span className="accent-i">Fest</span> sprechen
          </SectionHead>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-cacao-700">
            Ob Hochzeitstorte, Dessert-Catering oder eine individuelle Beschriftung — wir beraten Sie
            gern persönlich und finden die passende süße Idee für Ihren Anlass.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10">
          <a
            href={kontakt.telefonHref}
            className="group inline-flex cursor-pointer items-center gap-4 font-display text-3xl text-cacao-900 sm:gap-5 sm:text-5xl"
          >
            <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-gold-400 text-cacao-950 shadow-lg shadow-gold-400/30 transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
              <Icon name="tel" className="h-6 w-6 sm:h-7 sm:w-7" />
            </span>
            <span className="link-line">{kontakt.telefon}</span>
          </a>
        </Reveal>
        <Reveal delay={0.25} className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonGold to="/kontakt">
            Zum Kontaktformular
            <Icon name="pfeil" className="h-4 w-4" />
          </ButtonGold>
        </Reveal>
      </div>
    </section>
  )
}

export default function Desserts() {
  usePageMeta(
    'Desserts & Catering',
    'Täglich frische Desserts aus der gläsernen Manufaktur in Landshut: Mousse au chocolat, Panna cotta & Creme Caramel. Hochzeitstorten nach Maß, exquisites Dessert-Catering und Zimtschnecken-Freitag.'
  )
  return (
    <>
      <Hero />
      <Klassiker />
      <Schokoladenkuchen />
      <Catering />
      <Zimtschnecken />
      <Anfrage />
      <CtaBanner bild="laden-innen" />
    </>
  )
}
