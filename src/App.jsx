import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { SmoothScroll, usePageMeta } from './lib/anim.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'

/* Unterseiten route-basiert splitten (Bundle klein halten) */
const Manufaktur = lazy(() => import('./pages/Manufaktur.jsx'))
const Eis = lazy(() => import('./pages/Eis.jsx'))
const Kurse = lazy(() => import('./pages/Kurse.jsx'))
const Desserts = lazy(() => import('./pages/Desserts.jsx'))
const Aktuelles = lazy(() => import('./pages/Aktuelles.jsx'))
const Laden = lazy(() => import('./pages/Laden.jsx'))
const Gutscheine = lazy(() => import('./pages/Gutscheine.jsx'))
const Geschenke = lazy(() => import('./pages/Geschenke.jsx'))
const UeberUns = lazy(() => import('./pages/UeberUns.jsx'))
const Kontakt = lazy(() => import('./pages/Kontakt.jsx'))
const Impressum = lazy(() => import('./pages/Impressum.jsx'))
const Datenschutz = lazy(() => import('./pages/Datenschutz.jsx'))

function NotFound() {
  usePageMeta('Seite nicht gefunden')
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-cacao-950 px-5 text-center">
      <p className="font-display text-8xl text-gold-400">404</p>
      <h1 className="mt-4 text-3xl text-cream-100">Diese Seite ist uns zerlaufen</h1>
      <p className="mt-3 max-w-md text-cream-200/70">
        Wie Eis in der Sonne. Aber keine Sorge — das Süße ist nur einen Klick entfernt.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex cursor-pointer items-center rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-cacao-950 transition-colors hover:bg-gold-300"
      >
        Zur Startseite
      </Link>
    </main>
  )
}

function PageFallback() {
  return <div className="min-h-svh bg-cream-100" aria-hidden="true" />
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <a href="#main" className="skip-link">
          Zum Inhalt springen
        </a>
        <Header />
        <div id="main">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/manufaktur" element={<Manufaktur />} />
              <Route path="/eis" element={<Eis />} />
              <Route path="/kurse" element={<Kurse />} />
              <Route path="/desserts" element={<Desserts />} />
              <Route path="/aktuelles" element={<Aktuelles />} />
              <Route path="/laden" element={<Laden />} />
              <Route path="/gutscheine" element={<Gutscheine />} />
              <Route path="/geschenke" element={<Geschenke />} />
              <Route path="/ueber-uns" element={<UeberUns />} />
              <Route path="/kontakt" element={<Kontakt />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/datenschutz" element={<Datenschutz />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
      </SmoothScroll>
    </BrowserRouter>
  )
}
