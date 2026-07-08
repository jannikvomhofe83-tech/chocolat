import { Link } from 'react-router-dom'
import { Img, Icon } from './ui.jsx'
import { kontakt, oeffnungszeiten } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-cacao-950 text-cream-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link to="/" className="mb-5 flex items-center gap-3">
            <Img name="logo" alt="Chocolat Manufaktur Logo" className="h-12 w-auto rounded-sm" sizes="90px" />
            <span className="font-display text-lg leading-tight text-cream-100">
              Chocolat <span className="accent-i">Manufaktur</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-cream-200/70">
            Das Zentrum des süßen Verlangens. Olaf und Inge Minet mit Team — vom exquisiten Dessert-Catering bis zu
            hausgemachten Eiskreationen.
          </p>
        </div>

        <div>
          <h2 className="eyebrow mb-5 text-gold-300">Öffnungszeiten</h2>
          <dl className="space-y-2.5 text-sm">
            {oeffnungszeiten.map((z) => (
              <div key={z.tag} className="flex flex-col">
                <dt className="font-medium text-cream-100">{z.tag}</dt>
                <dd className="text-cream-200/70">
                  {z.zeit}
                  {z.hinweis ? ` · ${z.hinweis}` : ''}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="eyebrow mb-5 text-gold-300">Besuchen Sie uns</h2>
          <address className="space-y-3 text-sm not-italic text-cream-200/80">
            <p className="flex items-start gap-2.5">
              <Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-400" />
              {kontakt.name}
              <br />
              {kontakt.strasse} · {kontakt.ort}
            </p>
            <p className="flex items-center gap-2.5">
              <Icon name="tel" className="h-4.5 w-4.5 shrink-0 text-gold-400" />
              <a href={kontakt.telefonHref} className="link-line">
                {kontakt.telefon}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Icon name="mail" className="h-4.5 w-4.5 shrink-0 text-gold-400" />
              <a href={`mailto:${kontakt.email}`} className="link-line break-all">
                {kontakt.email}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="eyebrow mb-5 text-gold-300">Entdecken</h2>
          <nav className="grid gap-2.5 text-sm" aria-label="Footer-Navigation">
            {[
              ['/manufaktur', 'Manufaktur & Pralinen'],
              ['/laden', 'Der Laden'],
              ['/aktuelles', 'Aktuelles'],
              ['/eis', 'Eis'],
              ['/desserts', 'Desserts & Catering'],
              ['/kurse', 'Kurse & Events'],
              ['/geschenke', 'Geschenke & Firmenkunden'],
              ['/gutscheine', 'Gutscheine'],
              ['/ueber-uns', 'Über uns'],
              ['/kontakt', 'Kontakt & Anfahrt'],
            ].map(([to, label]) => (
              <Link key={to} to={to} className="link-line w-fit text-cream-200/80 hover:text-cream-100">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-cream-200/50 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Chocolat Manufaktur & Laden, Landshut</p>
          <p className="text-gold-300/80">Freitag ist Zimtschnecken-Tag — bitte vorbestellen</p>
          <nav className="flex gap-5" aria-label="Rechtliches">
            <Link to="/impressum" className="link-line hover:text-cream-100">
              Impressum
            </Link>
            <Link to="/datenschutz" className="link-line hover:text-cream-100">
              Datenschutz
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
