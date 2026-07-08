import { usePageMeta } from '../lib/anim.jsx'
import { kontakt } from '../data/content.js'

const H2 = ({ children }) => <h2 className="mb-4 mt-12 font-display text-2xl text-cacao-900">{children}</h2>
const H3 = ({ children }) => <h3 className="mb-2 mt-8 font-display text-xl text-cacao-900">{children}</h3>
const P = ({ children }) => <p className="mt-3 leading-relaxed text-cacao-800">{children}</p>

/*
 * Grundlage: Datenschutzerklärung der Bestandsseite (Crawl 07/2026),
 * angepasst an die neue technische Umsetzung:
 *  – Schriften werden LOKAL gehostet (kein Google-Fonts-CDN)
 *  – keine Cookies, kein Tracking/Analyse
 *  – Google Maps nur nach aktiver Einwilligung (Zwei-Klick-Lösung)
 *  – Hosting & Formularverarbeitung über Netlify
 * Hinweis für den Kunden: vor Go-live final juristisch prüfen lassen.
 */
export default function Datenschutz() {
  usePageMeta('Datenschutz', 'Datenschutzerklärung der Chocolat Manufaktur & Laden, Landshut.')
  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
      <h1 className="text-4xl text-cacao-900 sm:text-5xl">Datenschutzerklärung</h1>

      <H2>1. Datenschutz auf einen Blick</H2>
      <H3>Allgemeine Hinweise</H3>
      <P>
        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten
        passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich
        identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie der unter diesem
        Text aufgeführten Datenschutzerklärung.
      </P>
      <H3>Datenerfassung auf unserer Website</H3>
      <P>
        <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong> Die Datenverarbeitung auf
        dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website
        entnehmen.
      </P>
      <P>
        <strong>Wie erfassen wir Ihre Daten?</strong> Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese
        mitteilen — z.&nbsp;B. Daten, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch beim
        Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.&nbsp;B.
        Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
      </P>
      <P>
        <strong>Wofür nutzen wir Ihre Daten?</strong> Die Daten werden erhoben, um eine fehlerfreie Bereitstellung der
        Website zu gewährleisten und Ihre Anfragen zu bearbeiten. Eine Analyse Ihres Nutzerverhaltens findet nicht
        statt; diese Website verwendet keine Analyse- oder Tracking-Tools und setzt keine Cookies.
      </P>
      <P>
        <strong>Welche Rechte haben Sie bezüglich Ihrer Daten?</strong> Sie haben jederzeit das Recht, unentgeltlich
        Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben
        außerdem ein Recht, die Berichtigung, Sperrung oder Löschung dieser Daten zu verlangen. Hierzu sowie zu
        weiteren Fragen können Sie sich jederzeit unter der im Impressum angegebenen Adresse an uns wenden. Des
        Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
      </P>

      <H2>2. Allgemeine Hinweise und Pflichtinformationen</H2>
      <H3>Datenschutz</H3>
      <P>
        Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre
        personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser
        Datenschutzerklärung.
      </P>
      <P>
        Wir weisen darauf hin, dass die Datenübertragung im Internet (z.&nbsp;B. bei der Kommunikation per E-Mail)
        Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht
        möglich.
      </P>
      <H3>Hinweis zur verantwortlichen Stelle</H3>
      <P>
        Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
      </P>
      <P>
        Olaf Minet
        <br />
        {kontakt.strasse}
        <br />
        {kontakt.ort}
        <br />
        Telefon: {kontakt.telefon}
        <br />
        E-Mail: {kontakt.email}
      </P>
      <H3>Widerruf Ihrer Einwilligung zur Datenverarbeitung</H3>
      <P>
        Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine
        bereits erteilte Einwilligung jederzeit widerrufen. Dazu reicht eine formlose Mitteilung per E-Mail an uns.
        Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
      </P>
      <H3>Widerspruchsrecht (Art. 21 DSGVO)</H3>
      <P>
        Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, haben Sie jederzeit
        das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, gegen die Verarbeitung Ihrer
        personenbezogenen Daten Widerspruch einzulegen. Die jeweilige Rechtsgrundlage, auf der eine Verarbeitung
        beruht, entnehmen Sie dieser Datenschutzerklärung.
      </P>
      <H3>Beschwerderecht bei der zuständigen Aufsichtsbehörde</H3>
      <P>
        Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde,
        insbesondere in dem Mitgliedstaat ihres gewöhnlichen Aufenthalts, ihres Arbeitsplatzes oder des Orts des
        mutmaßlichen Verstoßes zu.
      </P>
      <H3>Recht auf Datenübertragbarkeit</H3>
      <P>
        Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags
        automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format
        aushändigen zu lassen.
      </P>
      <H3>SSL- bzw. TLS-Verschlüsselung</H3>
      <P>
        Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw.
        TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von
        „http://“ auf „https://“ wechselt, und an dem Schloss-Symbol in Ihrer Browserzeile.
      </P>
      <H3>Auskunft, Sperrung, Löschung und Berichtigung</H3>
      <P>
        Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft
        über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der
        Datenverarbeitung und ggf. ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten.
      </P>

      <H2>3. Datenerfassung auf unserer Website</H2>
      <H3>Cookies</H3>
      <P>
        Diese Website setzt <strong>keine Cookies</strong> ein und verwendet keine Analyse- oder Marketing-Tools.
      </P>
      <H3>Hosting und Server-Log-Dateien</H3>
      <P>
        Diese Website wird bei Netlify, Inc. (San Francisco, USA) gehostet. Der Provider erhebt und speichert
        automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt:
        Browsertyp und -version, verwendetes Betriebssystem, Referrer-URL, Hostname des zugreifenden Rechners, Uhrzeit
        der Serveranfrage und IP-Adresse. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht
        vorgenommen. Die Erfassung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO — der Websitebetreiber hat ein
        berechtigtes Interesse an der technisch fehlerfreien Darstellung und der Optimierung seiner Website.
      </P>
      <H3>Kontakt- und Anfrageformulare</H3>
      <P>
        Wenn Sie uns per Formular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der
        von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen
        bei uns gespeichert. Die Übermittlung erfolgt technisch über unseren Hosting-Dienstleister Netlify. Diese
        Daten geben wir nicht ohne Ihre Einwilligung weiter.
      </P>
      <P>
        Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können diese
        Einwilligung jederzeit formlos per E-Mail widerrufen. Die eingegebenen Daten verbleiben bei uns, bis Sie uns
        zur Löschung auffordern, Ihre Einwilligung widerrufen oder der Zweck für die Datenspeicherung entfällt.
        Zwingende gesetzliche Bestimmungen — insbesondere Aufbewahrungsfristen — bleiben unberührt.
      </P>

      <H2>4. Plugins und Tools</H2>
      <H3>Lokale Schriftarten</H3>
      <P>
        Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten Web-Fonts, die <strong>lokal auf unserem
        Server</strong> gehostet werden. Eine Verbindung zu Servern von Google oder anderen Drittanbietern findet beim
        Laden der Schriften <strong>nicht</strong> statt.
      </P>
      <H3>Google Maps (Zwei-Klick-Lösung)</H3>
      <P>
        Auf unserer Kontaktseite bieten wir eine Karte des Dienstes Google Maps an. Anbieter ist Google Ireland
        Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die Karte wird <strong>erst nach Ihrem aktiven
        Klick</strong> auf „Karte laden“ eingebunden; erst dann werden Daten (u.&nbsp;a. Ihre IP-Adresse) an Google
        übertragen und ggf. auf Server in den USA übermittelt. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1
        lit. a DSGVO). Ohne Ihren Klick werden keine Daten an Google übertragen. Mehr Informationen finden Sie in der
        Datenschutzerklärung von Google: https://policies.google.com/privacy
      </P>
    </main>
  )
}
