import { useState } from 'react'
import { Img, Icon, ButtonGold, ButtonGhost } from './ui.jsx'
import { Reveal, Parallax, SplitHeadline } from '../lib/anim.jsx'
import { kontakt, oeffnungszeiten } from '../data/content.js'

/* ————— Unterseiten-Hero mit Parallax-Bild ————— */
export function PageHero({ bild, eyebrow, title, accent = [], text, children }) {
  return (
    <section className="relative flex min-h-[62svh] items-end overflow-hidden bg-cacao-950 pb-16 pt-36">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={8} className="h-[112%]">
          <Img name={bild} alt="" className="h-full w-full object-cover opacity-60" sizes="100vw" eager />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-cacao-950 via-cacao-950/45 to-cacao-950/25" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {eyebrow && (
          <Reveal>
            <p className="eyebrow mb-4 text-gold-300">{eyebrow}</p>
          </Reveal>
        )}
        <SplitHeadline text={title} accent={accent} className="max-w-3xl text-4xl text-cream-100 sm:text-5xl lg:text-6xl" />
        {text && (
          <Reveal delay={0.35}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200/85">{text}</p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.45} className="mt-8 flex flex-wrap gap-4">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  )
}

/* ————— Abschluss-CTA: Besuch statt Warenkorb ————— */
export function CtaBanner({ bild = 'laden-aussen' }) {
  return (
    <section className="relative overflow-hidden bg-cacao-950">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax speed={10} className="h-[115%]">
          <Img name={bild} alt="" className="h-full w-full object-cover opacity-35" sizes="100vw" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-cacao-950/90 via-cacao-950/70 to-cacao-950/90" />
      </div>
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <Reveal>
          <p className="eyebrow mb-4 text-gold-300">Neustadt 442 · Landshut</p>
          <h2 className="text-3xl text-cream-100 sm:text-4xl lg:text-5xl">
            Am schönsten schmeckt es <span className="accent-i">vor Ort</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-cream-200/80">
            Schauen Sie uns über die Schulter, probieren Sie sich durch die Theke — wir freuen uns auf Ihren Besuch in
            der gläsernen Manufaktur.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-9 flex flex-wrap justify-center gap-4">
          <ButtonGold to="/kontakt">
            <Icon name="pin" className="h-4 w-4" />
            Anfahrt & Öffnungszeiten
          </ButtonGold>
          <ButtonGhost href={kontakt.telefonHref} dark>
            <Icon name="tel" className="h-4 w-4" />
            {kontakt.telefon}
          </ButtonGhost>
        </Reveal>
      </div>
    </section>
  )
}

/* ————— DSGVO: Google Maps erst nach Klick laden ————— */
export function TwoClickMap() {
  const [loaded, setLoaded] = useState(false)
  const q = encodeURIComponent(`${kontakt.name}, ${kontakt.strasse}, ${kontakt.ort}`)

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-cacao-900/10 bg-cream-200 lg:aspect-auto lg:h-full lg:min-h-105">
      {loaded ? (
        <iframe
          title="Karte: Chocolat Manufaktur, Neustadt 442, Landshut"
          src={`https://www.google.com/maps?q=${q}&output=embed&hl=de`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
          <Icon name="pin" className="h-10 w-10 text-gold-600" />
          <p className="font-display text-xl text-cacao-900">
            {kontakt.strasse}, {kontakt.ort}
          </p>
          <p className="max-w-xs text-sm text-cacao-700">
            Beim Laden der Karte werden Daten an Google übertragen. Details in unserer{' '}
            <a href="/datenschutz" className="link-line font-medium">
              Datenschutzerklärung
            </a>
            .
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <ButtonGold type="button" onClick={() => setLoaded(true)}>
              Karte laden
            </ButtonGold>
            <ButtonGhost href={kontakt.maps} target="_blank" rel="noopener noreferrer">
              Route in Google Maps
            </ButtonGhost>
          </div>
        </div>
      )}
    </div>
  )
}

/* ————— Öffnungszeiten-Block ————— */
export function HoursCard({ dark = false }) {
  return (
    <div
      className={`rounded-2xl border p-7 ${
        dark ? 'border-cream-100/15 bg-cacao-900/60 text-cream-100' : 'border-cacao-900/10 bg-cream-50 text-cacao-900'
      }`}
    >
      <div className="mb-5 flex items-center gap-3">
        <Icon name="uhr" className={`h-6 w-6 ${dark ? 'text-gold-300' : 'text-gold-600'}`} />
        <h3 className="font-display text-xl">Öffnungszeiten</h3>
      </div>
      <dl className="space-y-3 text-sm">
        {oeffnungszeiten.map((z) => (
          <div key={z.tag} className="flex items-baseline justify-between gap-4">
            <dt className="font-medium">{z.tag}</dt>
            <dd className={`text-right ${dark ? 'text-cream-200/75' : 'text-cacao-700'}`}>
              {z.zeit}
              {z.hinweis && <span className="block text-xs opacity-75">{z.hinweis}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/* ————— Netlify-Formular-Helfer ————— */
export function encodeForm(data) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

export function Field({ label, name, type = 'text', required = false, as = 'input', children, ...rest }) {
  const Tag = as
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-cacao-900">
        {label}
        {required && (
          <span className="text-gold-600" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      <Tag
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        required={required}
        className="w-full min-w-0 min-h-11 rounded-lg border border-cacao-900/20 bg-white px-4 py-2.5 text-cacao-900 placeholder:text-cacao-400 focus:border-gold-500"
        {...rest}
      >
        {children}
      </Tag>
    </div>
  )
}

export function FormStatus({ status }) {
  if (status === 'ok')
    return (
      <p role="status" className="flex items-center gap-2 rounded-lg bg-[#e8f0e2] px-4 py-3 text-sm font-medium text-[#2f5220]">
        <Icon name="check" className="h-5 w-5" />
        Vielen Dank! Ihre Nachricht ist bei uns eingegangen — wir melden uns zeitnah.
      </p>
    )
  if (status === 'error')
    return (
      <p role="alert" className="rounded-lg bg-[#f7e3e1] px-4 py-3 text-sm font-medium text-[#8c2b22]">
        Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder rufen Sie uns an: {kontakt.telefon}.
      </p>
    )
  return null
}
