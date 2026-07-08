/* QA-Durchlauf: Screenshots aller Seiten in 3 Breakpoints + Konsolen-Fehler */
import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'
import os from 'node:os'

const BASE = 'http://localhost:4318'
const OUT = 'qa'
const executablePath = `${os.homedir()}/Library/Caches/ms-playwright/chromium_headless_shell-1223/chrome-headless-shell-mac-x64/chrome-headless-shell`

const pages = [
  ['home', '/'],
  ['manufaktur', '/manufaktur'],
  ['eis', '/eis'],
  ['kurse', '/kurse'],
  ['geschenke', '/geschenke'],
  ['ueber-uns', '/ueber-uns'],
  ['kontakt', '/kontakt'],
  ['impressum', '/impressum'],
  ['datenschutz', '/datenschutz'],
]
const sizes = [
  ['mobile', 375, 720],
  ['tablet', 768, 900],
  ['desktop', 1440, 900],
]

await mkdir(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath })
const errors = []

for (const [sName, w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  page.on('console', (m) => m.type() === 'error' && errors.push(`[${sName}] ${page.url()} → ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`[${sName}] ${page.url()} → PAGEERROR ${e.message}`))

  for (const [name, path] of pages) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(900)
    /* Horizontal-Scroll-Check */
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    if (overflow > 1) errors.push(`[${sName}] ${path} → HORIZONTAL OVERFLOW ${overflow}px`)
    await page.screenshot({ path: `${OUT}/${name}-${sName}.png`, fullPage: name !== 'home' })
    if (name === 'home') {
      /* Home zusätzlich: full page (Showcase-Pin macht fullPage lang) */
      await page.screenshot({ path: `${OUT}/${name}-${sName}-full.png`, fullPage: true })
    }
  }

  /* Interaktionen nur auf Desktop testen */
  if (sName === 'desktop') {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.click('button[aria-controls="mega-menu"]')
    await page.waitForTimeout(600)
    await page.screenshot({ path: `${OUT}/mega-menu.png` })
    /* Showcase mittig anscrollen */
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.42))
    await page.waitForTimeout(1200)
    await page.screenshot({ path: `${OUT}/showcase-mid.png` })
  }
  if (sName === 'mobile') {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.click('button[aria-label="Menü öffnen"]')
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${OUT}/mobile-menu.png` })
  }
  await ctx.close()
}

/* Reduced-Motion-Smoke */
const rmCtx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
const rmPage = await rmCtx.newPage()
rmPage.on('pageerror', (e) => errors.push(`[reduced] PAGEERROR ${e.message}`))
await rmPage.goto(BASE + '/', { waitUntil: 'networkidle' })
await rmPage.screenshot({ path: `${OUT}/home-reduced-motion.png`, fullPage: true })
await rmCtx.close()

await browser.close()
console.log(errors.length ? `FEHLER (${errors.length}):\n` + errors.join('\n') : '✓ Keine Konsolen-/Overflow-Fehler')
