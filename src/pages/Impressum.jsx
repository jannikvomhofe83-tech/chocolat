import { usePageMeta } from '../lib/anim.jsx'
import { kontakt } from '../data/content.js'

/* Inhalte übernommen von chocolat-manufaktur.de/impressum (Stand: Crawl 07/2026) */
export default function Impressum() {
  usePageMeta('Impressum', 'Impressum der Chocolat Manufaktur & Laden, Olaf Minet, Neustadt 442, 84028 Landshut.')
  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
      <h1 className="text-4xl text-cacao-900 sm:text-5xl">Impressum</h1>

      <section className="prose-legal mt-10 space-y-8 leading-relaxed text-cacao-800">
        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Angaben gemäß § 5 TMG</h2>
          <p>
            Olaf Minet
            <br />
            Chocolat Manufaktur & Laden
            <br />
            {kontakt.strasse}
            <br />
            {kontakt.ort}
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Kontakt</h2>
          <p>
            Telefon: {kontakt.telefon}
            <br />
            Telefax: {kontakt.fax}
            <br />
            E-Mail: <a href={`mailto:${kontakt.email}`} className="link-line font-medium">{kontakt.email}</a>
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Umsatzsteuer</h2>
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: DE 248167374</p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Streitschlichtung</h2>
          <p>
            Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht bereit oder verpflichtet, an
            Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den
            allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
            verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
            forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>
          <p className="mt-3">
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen
            bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer
            konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir
            diese Inhalte umgehend entfernen.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben.
            Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten
            Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten
            wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
            Zeitpunkt der Verlinkung nicht erkennbar.
          </p>
          <p className="mt-3">
            Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer
            Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links
            umgehend entfernen.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen
            Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
            Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
          </p>
          <p className="mt-3">
            Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter
            beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
            Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden
            von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-2xl text-cacao-900">Quellenangaben für die verwendeten Bilder und Grafiken</h2>
          <p>
            Harry Zdera — www.harry-zdera.de
            <br />
            Fotostudio Hackl — www.foto-hackl.de
          </p>
        </div>
      </section>
    </main>
  )
}
