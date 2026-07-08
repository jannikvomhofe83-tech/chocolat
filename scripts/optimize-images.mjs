/**
 * Konvertiert alle Originalbilder zu WebP in responsiven Größen.
 * Quellen:  public/images/original/*.{jpg,png}
 * Ausgabe:  public/images/w1600|w800|w400/<name>.webp
 */
import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'public/images/original'
const SIZES = [1600, 800, 400]

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f))

for (const w of SIZES) await mkdir(`public/images/w${w}`, { recursive: true })

let done = 0
await Promise.all(
  files.map(async (f) => {
    const name = f.replace(/\.(jpe?g|png)$/i, '')
    const input = sharp(path.join(SRC, f)).rotate()
    const meta = await input.metadata()
    for (const w of SIZES) {
      const out = `public/images/w${w}/${name}.webp`
      await input
        .clone()
        .resize({ width: Math.min(w, meta.width ?? w), withoutEnlargement: true })
        .webp({ quality: w >= 1600 ? 78 : 74 })
        .toFile(out)
    }
    done++
  })
)
console.log(`✓ ${done} Bilder → WebP (${SIZES.map((s) => `w${s}`).join(', ')})`)
