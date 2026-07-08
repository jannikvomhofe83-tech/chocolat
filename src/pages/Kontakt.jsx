import { useState } from 'react'
import { Icon, ButtonGold, SectionHead } from '../components/ui.jsx'
import { Reveal, usePageMeta } from '../lib/anim.jsx'
import { PageHero, TwoClickMap, HoursCard, Field, FormStatus, encodeForm } from '../components/shared.jsx'
import { kontakt } from '../data/content.js'

function KontaktForm() {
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
        body: encodeForm({ 'form-name': 'kontakt', ...data }),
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
    <form
      name="kontakt"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="grid min-w-0 gap-5 rounded-2xl border border-cacao-900/10 bg-cream-50 p-7 sm:p-9"
    >
      <input type="hidden" name="form-name" value="kontakt" />
      <p className="hidden">
        <label>
          Bitte nicht ausfüllen: <input name="bot-field" />
        </label>
      </p>
      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <Field label="Ihr Name" name="name" required autoComplete="name" placeholder="Vor- und Nachname" />
        <Field label="Ihre E-Mail-Adresse" name="email" type="email" required autoComplete="email" placeholder="ihre@mail.de" />
      </div>
      <Field label="Betreff" name="betreff" placeholder="Worum geht es?" />
      <Field
        label="Ihre Nachricht"
        name="nachricht"
        as="textarea"
        rows="5"
        required
        placeholder="Catering, Geschenke, Gutscheine, Kurse — wir helfen gern weiter."
      />
      <FormStatus status={status} />
      <ButtonGold type="submit" disabled={sending} className="justify-self-start disabled:cursor-wait disabled:opacity-60">
        {sending ? 'Wird gesendet …' : 'Nachricht senden'}
      </ButtonGold>
      <p className="text-xs text-cacao-600">
        Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Angaben zur Bearbeitung der Anfrage zu. Details:{' '}
        <a href="/datenschutz" className="link-line font-medium">
          Datenschutz
        </a>
        .
      </p>
    </form>
  )
}

export default function Kontakt() {
  usePageMeta(
    'Kontakt & Anfahrt',
    'Chocolat Manufaktur & Laden, Neustadt 442, 84028 Landshut. Telefon 0871 31 985-26. Öffnungszeiten: Di–Fr 9–18 Uhr, Sa 9–16 Uhr.'
  )
  return (
    <>
      <PageHero
        bild="laden-aussen-markise"
        eyebrow="Neustadt 442 · 84028 Landshut"
        title="Kommen Sie auf einen Besuch vorbei"
        accent={['Besuch']}
        text="Mitten in der Landshuter Neustadt — mit gläserner Manufaktur, Eistheke und Hundeparkplatz vor der Tür."
      />

      {/* Kontakt-Karten */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal stagger={0.08} className="grid gap-5 sm:grid-cols-3">
          <a
            href={kontakt.telefonHref}
            className="group rounded-2xl border border-cacao-900/10 bg-cream-50 p-7 transition-shadow hover:shadow-lg"
          >
            <Icon name="tel" className="mb-4 h-7 w-7 text-gold-600" />
            <h2 className="font-display text-xl text-cacao-900">Anrufen</h2>
            <p className="mt-1.5 text-cacao-700">{kontakt.telefon}</p>
            <p className="mt-0.5 text-sm text-cacao-600">Fax {kontakt.fax}</p>
          </a>
          <a
            href={`mailto:${kontakt.email}`}
            className="group rounded-2xl border border-cacao-900/10 bg-cream-50 p-7 transition-shadow hover:shadow-lg"
          >
            <Icon name="mail" className="mb-4 h-7 w-7 text-gold-600" />
            <h2 className="font-display text-xl text-cacao-900">Schreiben</h2>
            <p className="mt-1.5 break-all text-cacao-700">{kontakt.email}</p>
            <p className="mt-0.5 text-sm text-cacao-600">Wir antworten zeitnah</p>
          </a>
          <a
            href={kontakt.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-cacao-900/10 bg-cream-50 p-7 transition-shadow hover:shadow-lg"
          >
            <Icon name="pin" className="mb-4 h-7 w-7 text-gold-600" />
            <h2 className="font-display text-xl text-cacao-900">Vorbeikommen</h2>
            <p className="mt-1.5 text-cacao-700">
              {kontakt.strasse}, {kontakt.ort}
            </p>
            <p className="mt-0.5 text-sm text-cacao-600">Route in Google Maps öffnen</p>
          </a>
        </Reveal>
      </section>

      {/* Karte + Öffnungszeiten */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <TwoClickMap />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5">
            <HoursCard />
            <div className="rounded-2xl border border-gold-400/40 bg-gold-400/10 p-6 text-sm leading-relaxed text-cacao-800">
              <p className="font-semibold">Gut zu wissen</p>
              <ul className="mt-2 space-y-1.5">
                <li>· Sonntagseis nur an warmen Tagen — aktuelle Zeiten gern telefonisch erfragen</li>
                <li>· Freitag ist Zimtschnecken-Tag (bitte vorbestellen)</li>
                <li>· Hundeparkplatz vor dem Laden</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Formular */}
      <section className="bg-cream-200/60 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Reveal>
            <SectionHead eyebrow="Kontaktformular">
              Schreiben Sie <span className="accent-i">uns</span>
            </SectionHead>
            <p className="mt-6 leading-relaxed text-cacao-700">
              Ob Catering-Anfrage, Firmengeschenke, Gutscheine oder eine verrückte Idee — wir freuen uns auf Ihre
              Nachricht. Für Kurstermine wenden Sie sich am besten direkt telefonisch an Herrn Minet.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <KontaktForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
