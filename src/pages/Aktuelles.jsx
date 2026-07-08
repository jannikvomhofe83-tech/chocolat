import { Img, Icon, ButtonGhost, SectionHead } from '../components/ui.jsx'
import { Reveal, Parallax, SplitHeadline, usePageMeta } from '../lib/anim.jsx'

/* Inhalte 1:1 von chocolat-manufaktur.de/aktuelles — nur diese drei Beiträge + Social. */

function Hero() {
  return (
    <section className="grain relative flex min-h-[55svh] items-end overflow-hidden bg-cacao-950 pb-16 pt-36">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={8} className="h-[112%]">
          <Img name="laden-aussen" alt="" className="h-full w-full object-cover opacity-55" sizes="100vw" eager />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-cacao-950/90 via-cacao-950/40 to-cacao-950/30" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4 flex items-center gap-3 text-gold-300">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            Neuigkeiten aus der Manufaktur
          </p>
        </Reveal>
        <SplitHeadline text="Aktuelles" accent={['Aktuelles']} className="text-5xl text-cream-100 sm:text-6xl lg:text-7xl" />
      </div>
    </section>
  )
}

/* ————— Beitrag 1: Ab nach Paris ————— */
function Paris() {
  return (
    <section className="relative overflow-hidden bg-cacao-900 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cacao-950 to-transparent" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHead eyebrow="Or Noir Atelier · Cacao Barry" dark>
              Ab nach <span className="accent-i">Paris</span> …
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/85">
              Das Or Noir Schokoladenatelier bietet die einzigartige Möglichkeit, Kuvertüren nach den eigenen
              Vorstellungen zu kreieren. Ob fruchtig-süß, mit bitteren Akzenten oder mit einer kräftigen Kakaonote —
              die Komposition des Geschmacksprofils bleibt einzig und allein dem kreativen Geist des Schöpfers
              überlassen.
            </p>
            <p className="mt-4 leading-relaxed text-cream-200/70">
              Olaf und Inge Minet haben bereits eine Vision von ihrer eigenen Rezeptur — und machten sich auf den Weg
              nach Paris, um sie Wirklichkeit werden zu lassen.
            </p>
          </Reveal>
        </div>
        <Reveal stagger={0.12} className="grid grid-cols-2 gap-4">
          <div className="group overflow-hidden rounded-t-full rounded-b-2xl">
            <Img name="paris-atelier-3" alt="Olaf und Inge Minet im Or Noir Atelier in Paris" className="tile-img aspect-[3/4] w-full object-cover" sizes="(min-width:1024px) 300px, 45vw" />
          </div>
          <div className="group mt-10 overflow-hidden rounded-t-full rounded-b-2xl">
            <Img name="paris-atelier-5" alt="Verkostung der eigenen Kuvertüre im Atelier" className="tile-img aspect-[3/4] w-full object-cover" sizes="(min-width:1024px) 300px, 45vw" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Beitrag 2: Kino-Event ————— */
const kinoBilder = ['event-kino-005', 'event-kino-020', 'event-kino-033', 'event-kino-047', 'event-kino-064', 'event-kino-078']

function KinoEvent() {
  return (
    <section className="relative overflow-hidden bg-cream-100 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <Reveal>
            <SectionHead eyebrow="21. Oktober 2018 · City Center Landshut">
              Das große <span className="accent-i">Kino-Event</span>
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cacao-700">
              Am Sonntag, 21.10.2018, fand das große Kino-Event im City Center Landshut statt. Auch hier unterstützte
              uns Anna Schaffelhuber mit ihrer Anwesenheit — wann bekommt man schon so eine umfangreiche
              Goldmedaillensammlung zu sehen? Außerdem freuten wir uns, durch unsere Spendenaktion jemandem eine ganz
              besondere Überraschung machen zu können. Vielen Dank für Ihre Unterstützung!
            </p>
          </Reveal>
        </div>
        <Reveal stagger={0.07} y={40} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {kinoBilder.map((b) => (
            <div key={b} className="group w-64 shrink-0 snap-start overflow-hidden rounded-2xl sm:w-72">
              <Img name={b} alt="Impression vom Kino-Event im City Center Landshut" className="tile-img aspect-[3/4] w-full object-cover" sizes="288px" />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ————— Beitrag 3: Gold für Chocolat ————— */
function Gold() {
  return (
    <section className="relative overflow-hidden bg-cacao-950 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 mx-auto w-full max-w-md lg:order-1">
          <div className="group overflow-hidden rounded-t-full rounded-b-3xl border border-gold-400/40 p-3">
            <div className="overflow-hidden rounded-t-full rounded-b-2xl">
              <Img name="auszeichnung-suesser-stern-1" alt="Der prämierte Laden der Chocolat Manufaktur" className="tile-img aspect-[3/4] w-full object-cover" sizes="(min-width:1024px) 440px, 90vw" />
            </div>
          </div>
          <span className="absolute -right-2 top-6 flex rotate-3 items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cacao-950 shadow-lg sm:right-2">
            <Icon name="stern" className="h-4 w-4" /> Gold 2015
          </span>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionHead eyebrow="Süsser Stern · SWEETS GLOBAL NETWORK" dark>
              Gold für <span className="accent-i">Chocolat</span> …
            </SectionHead>
            <p className="mt-6 text-lg leading-relaxed text-cream-200/85">
              Gold in der Kategorie „schönstes Süßwarengeschäft 2015“ in Deutschland für Chocolat Manufaktur und
              Laden.
            </p>
            <p className="mt-4 leading-relaxed text-cream-200/70">
              SWEETS GLOBAL NETWORK, der internationale Süßwarenhandelsverband, prämiert jährlich die beste
              Süßwarenabteilung mit dem Branchenpreis SÜSSER STERN.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ————— Social: Facebook & Instagram ————— */
function Social() {
  return (
    <section className="bg-cream-200/60 py-20">
      <Reveal className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Icon name="herz" className="mx-auto mb-5 h-9 w-9 text-gold-600" />
        <h2 className="text-3xl text-cacao-900 sm:text-4xl">
          Immer auf dem <span className="accent-i">Laufenden</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-cacao-700">
          Informationen von „heute und gestern“ finden Sie auch immer auf unseren Social-Media-Kanälen.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonGhost href="https://www.facebook.com/chocolatmanufaktur" target="_blank" rel="noopener noreferrer">
            Facebook
            <Icon name="pfeil" className="h-4 w-4 -rotate-45" />
          </ButtonGhost>
          <ButtonGhost href="https://www.instagram.com/chocolatmanufaktur" target="_blank" rel="noopener noreferrer">
            Instagram
            <Icon name="pfeil" className="h-4 w-4 -rotate-45" />
          </ButtonGhost>
        </div>
      </Reveal>
    </section>
  )
}

export default function Aktuelles() {
  usePageMeta(
    'Aktuelles',
    'Neuigkeiten der Chocolat Manufaktur Landshut: eigene Kuvertüre aus dem Or Noir Atelier Paris, das Kino-Event mit Anna Schaffelhuber und Gold beim Süßen Stern 2015.'
  )
  return (
    <>
      <Hero />
      <Paris />
      <KinoEvent />
      <Gold />
      <Social />
    </>
  )
}
