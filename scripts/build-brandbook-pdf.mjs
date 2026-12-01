#!/usr/bin/env node
/**
 * build-brandbook-pdf.mjs — brandbook/brandbook.pdf, every brandbook page in nav order in one A4
 * landscape PDF, one section per page (print CSS in brandbook/brandbook.css), schemes and marks at rest.
 *
 *   node scripts/build-brandbook-pdf.mjs
 *
 * Serves the repo over http (the brandbook fetches its SVGs, which file:// blocks), opens the overview, appends the
 * <main> of every other page and its page styles, re-runs brandbook.js, then prints with reduced motion, so every
 * scheme, mark and template shows its end state. Needs network for Averta (jsDelivr).
 */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { join, extname, dirname, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PAGES = ['index', 'foundations', 'agents', 'schemes', 'web', 'product', 'marketing', 'social']
const OUT = join(ROOT, 'brandbook/brandbook.pdf')
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.mp4': 'video/mp4' }

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')
  try { res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(await readFile(join(ROOT, path))) }
  catch { res.writeHead(404).end() }
}).listen(0, '127.0.0.1')
await new Promise(r => server.once('listening', r))
const base = `http://127.0.0.1:${server.address().port}/brandbook/`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1300, height: 900 }, reducedMotion: 'reduce' })
page.on('pageerror', e => console.warn('page error:', e.message))
await page.goto(base + 'index.html', { waitUntil: 'networkidle' })
await page.evaluate(async ({ pages, base }) => {
  const main = document.querySelector('main.bb-main')
  const wrap = nodes => { const d = document.createElement('div'); d.className = 'bb-doc'; d.append(...nodes); return d }
  main.append(wrap([...main.childNodes]))
  for (const p of pages.slice(1)) {
    const doc = new DOMParser().parseFromString(await (await fetch(base + p + '.html')).text(), 'text/html')
    doc.querySelectorAll('head style').forEach(s => document.head.append(s))
    const m = doc.querySelector('main.bb-main')
    m.querySelectorAll('[id]').forEach(el => { el.id = `${p}-${el.id}` })
    main.append(wrap([...m.childNodes]))
  }
  document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; i.decoding = 'sync' })
  // what brandbook.js does on load, for the appended pages: inline the animated SVGs (shown at rest)
  await Promise.all([...main.querySelectorAll('[data-svg]')].filter(el => !el.querySelector('svg')).map(async el => {
    const r = await fetch(new URL(el.dataset.svg, base + 'index.html')); if (r.ok) el.innerHTML = await r.text()
  }))
}, { pages: PAGES, base })
await page.waitForLoadState('networkidle')
await page.evaluate(async () => {
  await document.fonts.ready
  await Promise.all([...document.images].map(i => i.complete ? i.decode().catch(() => {}) : new Promise(r => { i.onload = i.onerror = r })))
})
// Template frames: a scaled iframe does not survive pagination, so each template is shot at its own size and the
// iframe swapped for the image.
const frames = await page.evaluate(() => [...document.querySelectorAll('.bb-frame iframe')].map(f => {
  const cs = getComputedStyle(f.parentElement)
  return { src: f.src, w: parseFloat(cs.getPropertyValue('--w')), h: parseFloat(cs.getPropertyValue('--h')), title: f.title }
}))
const shots = []
for (const f of frames) {
  const p = await browser.newPage({ viewport: { width: f.w, height: f.h }, reducedMotion: 'reduce' })
  await p.goto(f.src, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(200)
  shots.push(`data:image/png;base64,${(await p.screenshot({ animations: 'disabled' })).toString('base64')}`)
  await p.close()
}
await page.evaluate(({ frames, shots }) => [...document.querySelectorAll('.bb-frame iframe')].forEach((f, i) => {
  const img = document.createElement('img'); img.src = shots[i]; img.alt = frames[i].title
  img.style.cssText = 'display:block;width:100%;height:100%'
  f.replaceWith(img)
}), { frames, shots })
// Videos print as their poster (no player chrome over the post), and campaign renders go in as 900px JPEGs: a
// 1080px PNG per example would put tens of MB in the PDF for no visible gain at print size.
await page.evaluate(async () => {
  for (const v of document.querySelectorAll('video[poster]')) {
    const img = document.createElement('img'); img.src = v.poster; img.width = v.width; img.height = v.height; img.alt = v.getAttribute('aria-label') || ''
    v.replaceWith(img)
  }
  await Promise.all([...document.images].filter(i => /\/campaign\/png\//.test(i.src)).map(async i => {
    if (!i.complete) await new Promise(r => { i.onload = i.onerror = r })
    if (!i.naturalWidth) return
    const k = Math.min(1, 900 / i.naturalWidth), c = document.createElement('canvas')
    c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k)
    c.getContext('2d').drawImage(i, 0, 0, c.width, c.height)
    i.src = c.toDataURL('image/jpeg', .86); await i.decode().catch(() => {})
  }))
})
await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' })
await page.waitForTimeout(500)
await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: true, scale: 0.78 }) // lays out at about 1300px: desktop grids, not the tablet stack
await browser.close()
server.close()
console.log(`wrote ${OUT}`)
