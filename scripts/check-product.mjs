#!/usr/bin/env node
// Checks the three product pages in a real browser (serve the repo root on :4176 first):
// console errors, horizontal overflow, visible word count of <main> (range 600–800), schemes played
// after a scroll-through, and full-page screenshots at 1440 and 375 into shots/product/.
//   node scripts/check-product.mjs [desk autonomy trust]
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const BASE = 'http://localhost:4176/product/'
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['desk', 'autonomy', 'trust']
await mkdir('shots/product', { recursive: true })
const browser = await chromium.launch()
let bad = 0
for (const name of pages) {
  for (const width of [1440, 375]) {
    const p = await browser.newPage({ viewport: { width, height: 900 } })
    const errs = []
    p.on('console', m => m.type() === 'error' && errs.push(m.text()))
    p.on('pageerror', e => errs.push(e.message))
    await p.goto(BASE + name + '.html', { waitUntil: 'networkidle' })
    // Scroll through so every scheme gets its .is-playing, then let the longest one rest.
    const h = await p.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < h; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(120) }
    await p.waitForTimeout(6000)
    const r = await p.evaluate(() => {
      // Visible text only: hidden ledger rows/empty notes and inactive dial states are not counted.
      const live = document.querySelector('main')
      const words = (live.innerText || '').replace(/[·→›]/g, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length
      const schemes = [...live.querySelectorAll('svg.ap-scheme, [data-play]')]
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        words,
        played: schemes.filter(s => s.classList.contains('is-playing')).length,
        schemes: schemes.length,
      }
    })
    await p.evaluate(() => scrollTo(0, 0))
    await p.waitForTimeout(300)
    await p.screenshot({ path: `shots/product/${name}-${width}.png`, fullPage: true })
    const ok = !errs.length && r.overflow <= 0 && (width !== 1440 || (r.words >= 600 && r.words <= 800)) && r.played === r.schemes
    if (!ok) bad++
    console.log(`${ok ? 'ok ' : 'BAD'} ${name}@${width} words=${r.words} overflow=${r.overflow} played=${r.played}/${r.schemes}${errs.length ? ' errors=' + JSON.stringify(errs) : ''}`)
    await p.close()
  }
}
await browser.close()
process.exit(bad ? 1 : 0)
