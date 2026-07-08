import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Img, Icon, ButtonGold } from './ui.jsx'
import { kategorien, kontakt } from '../data/content.js'

const navLinks = [
  { to: '/aktuelles', label: 'Aktuelles' },
  { to: '/laden', label: 'Laden' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/kontakt', label: 'Kontakt' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const megaRef = useRef(null)
  const { pathname } = useLocation()
  const overHero = pathname === '/' && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Menüs bei Routenwechsel schließen */
  useEffect(() => {
    setMega(false)
    setMobile(false)
  }, [pathname])

  /* Mega-Menü: Escape + Klick außerhalb */
  useEffect(() => {
    if (!mega) return
    const onKey = (e) => e.key === 'Escape' && setMega(false)
    const onClick = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) setMega(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onClick)
    }
  }, [mega])

  /* Body-Scroll sperren, wenn Mobile-Menü offen */
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : ''
    return () => (document.documentElement.style.overflow = '')
  }, [mobile])

  const tone = overHero && !mega && !mobile ? 'text-cream-100' : 'text-cream-100'
  const bg =
    scrolled || mega || mobile || pathname !== '/'
      ? 'bg-cacao-950/95 shadow-lg shadow-cacao-950/30 backdrop-blur-md'
      : 'bg-gradient-to-b from-cacao-950/70 to-transparent'

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-100 transition-all duration-300 ${bg}`} ref={megaRef}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Chocolat Manufaktur — Startseite">
          <img
            src="/images/logo-hero.png"
            alt="Chocolat Manufaktur & Laden"
            width="2260"
            height="920"
            fetchpriority="high"
            className="h-12 w-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]"
          />
        </Link>

        {/* Desktop-Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
          <button
            type="button"
            aria-expanded={mega}
            aria-controls="mega-menu"
            onClick={() => setMega((v) => !v)}
            className={`group flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors hover:bg-cream-100/10 ${tone} ${mega ? 'bg-cream-100/10' : ''}`}
          >
            Sortiment
            <Icon name="chevron" className={`h-4 w-4 transition-transform duration-200 ${mega ? 'rotate-180' : ''}`} />
          </button>
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors hover:bg-cream-100/10 ${tone} ${
                  isActive ? 'text-gold-300' : ''
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <ButtonGold href={kontakt.telefonHref} className="!px-5 !py-2.5 !text-xs">
            <Icon name="tel" className="h-4 w-4" />
            {kontakt.telefon}
          </ButtonGold>
        </div>

        {/* Mobile-Toggle */}
        <button
          type="button"
          className={`flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 lg:hidden ${tone}`}
          aria-expanded={mobile}
          aria-label={mobile ? 'Menü schließen' : 'Menü öffnen'}
          onClick={() => setMobile((v) => !v)}
        >
          <span className={`h-0.5 w-6 rounded bg-current transition-transform duration-200 ${mobile ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 rounded bg-current transition-opacity duration-200 ${mobile ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 rounded bg-current transition-transform duration-200 ${mobile ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* ————— Mega-Menü mit Bildkacheln ————— */}
      <div
        id="mega-menu"
        className={`hidden overflow-hidden border-t border-cream-100/10 transition-[max-height,opacity] duration-400 ease-out lg:block ${
          mega ? 'max-h-[420px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-6 gap-4 px-8 py-7">
          {kategorien.map((k, i) => (
            <Link
              key={k.slug}
              to={k.slug}
              tabIndex={mega ? 0 : -1}
              className="group relative overflow-hidden rounded-xl"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <Img name={k.bild} alt="" className="tile-img h-full w-full object-cover" sizes="220px" />
              </div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-cacao-950/85 via-cacao-950/20 to-transparent p-3.5">
                <span className="text-sm font-semibold leading-snug text-cream-100 transition-colors group-hover:text-gold-300">
                  {k.titel}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </header>

      {/* ————— Mobile-Menü (außerhalb des Headers: backdrop-blur erzeugt sonst
             einen Containing Block, der position:fixed relativ zum Header auflöst) ————— */}
      <div
        className={`fixed inset-0 top-18 z-90 flex flex-col overflow-y-auto bg-cacao-950 px-6 pb-10 pt-6 transition-[opacity,transform] duration-300 lg:hidden ${
          mobile ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <p className="eyebrow mb-3 text-gold-300">Sortiment</p>
        <div className="mb-6 grid grid-cols-2 gap-3">
          {kategorien.map((k) => (
            <Link key={k.slug} to={k.slug} tabIndex={mobile ? 0 : -1} className="group relative overflow-hidden rounded-lg">
              <div className="aspect-[16/10] overflow-hidden">
                <Img name={k.bild} alt="" className="h-full w-full object-cover" sizes="45vw" />
              </div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-cacao-950/85 to-transparent p-3">
                <span className="text-sm font-semibold text-cream-100">{k.titel}</span>
              </div>
            </Link>
          ))}
        </div>
        <nav className="flex flex-col divide-y divide-cream-100/10" aria-label="Mobile Navigation">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              tabIndex={mobile ? 0 : -1}
              className={({ isActive }) =>
                `py-4 font-display text-2xl ${isActive ? 'text-gold-300' : 'text-cream-100'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <ButtonGold href={kontakt.telefonHref} className="mt-8 w-full" tabIndex={mobile ? 0 : -1}>
          <Icon name="tel" className="h-4 w-4" />
          {kontakt.telefon}
        </ButtonGold>
      </div>
    </>
  )
}
