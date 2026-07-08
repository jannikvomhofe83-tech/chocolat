# Chocolat Manufaktur — Website-Relaunch

Brand-Experience-Website (ohne Shop) für die Chocolat Manufaktur, Neustadt 442, 84028 Landshut.
React + Vite + Tailwind CSS 4 + GSAP/ScrollTrigger + Lenis. Deployment-ready für Netlify.

## Befehle

```bash
npm install          # Abhängigkeiten
npm run dev          # Dev-Server (localhost:5173)
npm run build        # Produktions-Build → dist/
npm run preview      # Build lokal testen
npm run images       # public/images/original/* → WebP (w1600/w800/w400)
node scripts/qa.mjs  # Browser-QA: Screenshots 375/768/1440 + Fehler-Checks (Preview auf :4318 nötig)
```

## Struktur

```
public/images/original/   Bildmaterial der Bestandsseite (sprechend benannt, 121 Stk.)
public/images/w*/         optimierte WebP-Varianten (per npm run images generiert)
public/fonts/             Fraunces + Inter lokal (DSGVO — kein Google-CDN)
src/data/content.js       ZENTRALES Content-Inventar (verifiziert gg. Bestandsseite 07/2026)
src/lib/anim.jsx          Lenis + ScrollTrigger, Reveal/Parallax/Counter/SplitHeadline
src/components/           Header (Mega-Menü), Footer, PralinenShowcase (Signature), shared
src/pages/                Home, Manufaktur, Eis, Kurse, Geschenke, UeberUns, Kontakt, Rechtliches
crawl/                    Roh-Crawl der Bestandsseite (Quelle der Texte)
qa/                       QA-Screenshots
```

## Wichtige Entscheidungen

- **Kein Shop:** alle CTAs führen zu Besuch/Anfahrt, Telefon, Kurs-Anfrage oder Kontaktformular.
- **Signature-Feature:** `PralinenShowcase.jsx` — scroll-gepinnter Gewürzpralinen-Durchlauf,
  Aroma-Farbwelten (Chili/Safran/Balsamico/Kardamom) färben den Sektionshintergrund um.
  Bei `prefers-reduced-motion`: statische Panels ohne Pinning.
- **Hero-„Video":** Ken-Burns-Crossfade über 4 Fotos (kein echtes Videomaterial vorhanden).
  Sobald ein Manufaktur-Video existiert: in `src/pages/Home.jsx` → `Hero()` ein `<video>` einsetzen.
- **Formulare:** Netlify Forms (`kontakt`, `kursanfrage`) — statische Definitionen in `index.html`,
  Submits per fetch. Im Netlify-Dashboard unter „Forms" aktivieren/Benachrichtigung einrichten.
- **DSGVO:** Fonts lokal, keine Cookies/Tracking, Google Maps als Zwei-Klick-Lösung.
  Datenschutzerklärung wurde von der Bestandsseite übernommen und an den neuen Stack angepasst
  (lokale Fonts, Netlify-Hosting, Zwei-Klick-Maps) — **vor Go-live juristisch prüfen lassen**.
- Corona-bedingte Hinweise der Bestandsseite wurden bewusst nicht übernommen.

## Deployment (Netlify)

`netlify.toml` liegt bei (Build-Command, SPA-Redirect, Cache-Header).
Repo verbinden oder `netlify deploy --prod` — publish dir: `dist`.

## Offene Punkte für die Redaktion

- Echte Kundenstimmen (z. B. Google-Rezensionen) einholen → Proof-Slider auf der Startseite erweitern.
- Professionelles Video/Neuaufnahmen für Hero & Showcase (aktuelle Bilder stammen von der Bestandsseite, tlw. 2015).
- Kurstermine: aktuell „nach telefonischer Vereinbarung" (wie Bestandsseite).
