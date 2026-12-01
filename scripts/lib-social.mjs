#!/usr/bin/env node
/**
 * lib-social.mjs — the social kit v3 helpers (BRAND.md §10.2.1, campaign/social/kit/README.md).
 *
 * Build helpers (strings for your generator):
 *   head({ root, title })        <head> links: tokens, components, the kit CSS, kit.js
 *   mark(id, { dark, uid })      a mark's motion SVG inlined (the file from shared/marks, recoloured to its on-dark base
 *                                when dark), decorative, ready for .sv-sig loop signatures. id: nova…juno, claire
 *   markSrc(id, { root, dark, tile })   path to a static mark file (img src)
 *   netSprite(ids) / net(id, cls)       network glyphs from shared/scenes/networks.svg as a <symbol> sprite + <use>
 *   wordmark()                   the live-text lockup (wordmark + v2 pill)
 *   LEGAL, DEPT, NAME
 *
 * Output:
 *   renderPng({ html, out, width, height, scale = 1, t })      PNG at 1x (or 2x), frozen at the poster frame (or t ms)
 *   recordLoop({ html, out, width, height, fps = 30, crf = 18 })  seamless MP4 of exactly one period + its poster PNG
 *                                (same basename, .png), checks that the last frame + 1 equals the first
 *   auditContrast(page, { times })   text contrast against the pixels actually behind each text box
 *
 * CLI:
 *   node scripts/lib-social.mjs png   <file.html> <out.png> <w> <h> [scale]
 *   node scripts/lib-social.mjs mp4   <file.html> <out.mp4> <w> <h>
 *   node scripts/lib-social.mjs audit <file.html> <w> <h>
 */
import { readFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { resolve, dirname, relative } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const LEGAL = 'Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.'
export const DEPT = { nova: 'Community', atlas: 'Publishing', iris: 'Insights', echo: 'Listening', sage: 'Strategy', juno: 'Video', claire: 'Head of Brand' }
export const NAME = a => a[0].toUpperCase() + a.slice(1)
const read = p => readFileSync(resolve(ROOT, p), 'utf8')

/* ---------- Build helpers ---------- */
export const rootFrom = htmlFile => (relative(dirname(resolve(htmlFile)), ROOT) || '.') + '/'

export const head = ({ root, title }) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${title}</title>
<link rel="stylesheet" href="${root}shared/tokens.css">
<link rel="stylesheet" href="${root}shared/components.css">
<link rel="stylesheet" href="${root}campaign/social/kit/social-kit.css">
<script src="${root}campaign/social/kit/kit.js" defer></script>`

const fill = file => read(file).match(/(?:fill|stroke)="(#[0-9A-Fa-f]{6})"/)[1]
export function mark(id, { dark = false, uid = '' } = {}) {
  let svg = read(`shared/marks/${id}-motion.svg`).trim()
  if (dark) svg = svg.split(fill(`shared/marks/${id}.svg`)).join(fill(`shared/marks/${id}-on-dark.svg`))
  if (uid) svg = svg.replace(/id="([^"]+)"/g, `id="$1-${uid}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${uid})`)
  return svg.replace(/<title>[^<]*<\/title>/, '').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"')
}
export const markSrc = (id, { root = '', dark = false, tile = false } = {}) => `${root}shared/marks/${id}${tile ? '-tile' : ''}${dark ? '-on-dark' : ''}.svg`

export function netSprite(ids = ['instagram', 'tiktok', 'linkedin', 'facebook', 'youtube', 'x', 'google', 'trustpilot']) {
  const src = read('shared/scenes/networks.svg')
  const syms = ids.map(n => {
    const m = src.match(new RegExp(`<symbol id="networks-g-${n}"[\\s\\S]*?</symbol>`))
    if (!m) throw new Error(`no network glyph ${n}`)
    return m[0].replace(`id="networks-g-${n}"`, `id="sv-net-${n}"`).replace(/class="[^"]*"/g, '')
  })
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${syms.join('')}</defs></svg>`
}
export const net = (id, cls = 'sv-net') => `<svg class="${cls}" aria-hidden="true"><use href="#sv-net-${id}"/></svg>`
export const wordmark = () => '<span class="sv-wm"><span class="a">agora</span><span class="p">pulse</span><span class="v2">v2</span></span>'

/* ---------- Browser ---------- */
let _browser
async function browser() {
  if (!_browser) { const { chromium } = await import('playwright'); _browser = await chromium.launch() }
  return _browser
}
export async function close() { if (_browser) await _browser.close(); _browser = null }

async function open({ html, width, height, scale = 1 }) {
  const b = await browser()
  const ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: 'no-preference' })
  const page = await ctx.newPage()
  page.on('pageerror', e => console.warn(`  [${html}] page error: ${e.message}`))
  await page.goto(pathToFileURL(resolve(html)).href, { waitUntil: 'networkidle', timeout: 60_000 })
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(i => i.complete ? i.decode().catch(() => {}) : new Promise(r => { i.onload = i.onerror = r })))
  })
  await page.waitForFunction(() => window.SV && document.getAnimations().length >= 0)
  return { page, ctx }
}

const seek = (page, t) => page.evaluate(t => window.SV.seek(t), t)

/* ---------- PNG ---------- */
export async function renderPng({ html, out, width, height, scale = 1, t }) {
  const { page, ctx } = await open({ html, width, height, scale })
  try {
    const at = t ?? await page.evaluate(() => window.SV.poster())
    await seek(page, at)
    await mkdir(dirname(resolve(out)), { recursive: true })
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width, height } })
    console.log(`ok  ${relative(ROOT, resolve(out))}  ${width}x${height}@${scale}x  t=${Math.round(at)}ms`)
  } finally { await ctx.close() }
}

/* ---------- Contrast against the actual pixels ----------
   For each text box: hide all text, screenshot, and take the background pixel that is worst for that text (the
   99th-percentile luminance for light text, the 1st for dark text). The wordmark is a logo and is skipped. Display text (>= 48px on the canvas) needs 3:1,
   everything else 4.5:1 (BRAND.md §12; posts are seen at ~40% size, so the display threshold starts at 48px). */
export async function auditContrast(page, { times } = {}) {
  const ts = times ?? [await page.evaluate(() => window.SV.poster())]
  const worst = new Map()
  for (const t of ts) {
    await seek(page, t)
    const boxes = await page.evaluate(() => {
      const out = []
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      const seen = new Set()
      while (walk.nextNode()) {
        const n = walk.currentNode, el = n.parentElement
        if (!n.textContent.trim() || seen.has(el) || el.closest('svg, title, .sv-wm')) continue
        seen.add(el)
        const cs = getComputedStyle(el)
        if (cs.visibility === 'hidden' || +cs.opacity === 0) continue
        let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity
        if (o < 0.99) continue // mid-fade: judged at rest
        const range = document.createRange(); range.selectNodeContents(n)
        const r = range.getBoundingClientRect()
        if (r.width < 2 || r.height < 2) continue
        out.push({ text: n.textContent.trim().slice(0, 48), color: cs.color, size: parseFloat(cs.fontSize), weight: +cs.fontWeight, x: r.x, y: r.y, w: r.width, h: r.height })
      }
      return out
    })
    await page.addStyleTag({ content: '*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important} #sv-audit-hide{}' })
    const png = await page.screenshot({ type: 'png' })
    await page.evaluate(() => document.querySelectorAll('style').forEach(s => s.textContent.includes('sv-audit-hide') && s.remove()))
    const res = await page.evaluate(async ({ b64, boxes }) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode()
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height
      const g = c.getContext('2d'); g.drawImage(img, 0, 0)
      const k = img.width / innerWidth
      const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) }
      const L = (r, gg, bb) => 0.2126 * lin(r) + 0.7152 * lin(gg) + 0.0722 * lin(bb)
      const parse = s => s.match(/[\d.]+/g).map(Number)
      return boxes.map(b => {
        const [r, gg, bb] = parse(b.color), lt = L(r, gg, bb)
        // the inner 80% of the box: a tilted line's bounding box takes in its neighbours at the corners
        const x0 = Math.max(0, Math.floor((b.x + b.w * .1) * k)), y0 = Math.max(0, Math.floor((b.y + b.h * .1) * k))
        const w = Math.max(1, Math.min(c.width - x0, Math.ceil(b.w * .8 * k))), h = Math.max(1, Math.min(c.height - y0, Math.ceil(b.h * .8 * k)))
        const d = g.getImageData(x0, y0, w, h).data, ls = []
        for (let i = 0; i < d.length; i += 4 * 3) ls.push(L(d[i], d[i + 1], d[i + 2]))
        ls.sort((a, z) => a - z)
        const lightText = lt > (ls[ls.length >> 1] ?? 0)
        const bg = lightText ? ls[Math.floor(ls.length * 0.99)] : ls[Math.floor(ls.length * 0.01)]
        const ratio = (Math.max(lt, bg) + 0.05) / (Math.min(lt, bg) + 0.05)
        const need = b.size >= 48 ? 3 : 4.5
        return { text: b.text, size: b.size, ratio: Math.round(ratio * 100) / 100, need, ok: ratio >= need }
      })
    }, { b64: png.toString('base64'), boxes })
    for (const r of res) { const prev = worst.get(r.text); if (!prev || r.ratio < prev.ratio) worst.set(r.text, { ...r, t: Math.round(t) }) }
  }
  return [...worst.values()]
}

const report = (name, rows) => {
  const bad = rows.filter(r => !r.ok)
  const min = rows.reduce((m, r) => Math.min(m, r.ratio / r.need), Infinity)
  console.log(`    contrast ${bad.length ? 'FAIL' : 'ok'} · ${rows.length} text boxes · tightest ${rows.filter(r => r.ratio / r.need === min).map(r => `"${r.text}" ${r.ratio}:1 (needs ${r.need})`)[0] ?? ''}`)
  for (const r of bad) console.log(`      FAIL "${r.text}" ${r.size}px ${r.ratio}:1 < ${r.need}:1 at t=${r.t}ms`)
  return bad.length
}

export async function audit({ html, width, height, samples = 6 }) {
  const { page, ctx } = await open({ html, width, height })
  try {
    const p = await page.evaluate(() => window.SV.period())
    const times = [await page.evaluate(() => window.SV.poster()), ...Array.from({ length: samples }, (_, i) => (p * i) / samples)]
    return report(html, await auditContrast(page, { times }))
  } finally { await ctx.close() }
}

// Largest per-channel difference between two screenshots (0 = identical), computed in the page
async function pixelDiff(page, a, b) {
  return page.evaluate(async ([a, b]) => {
    const load = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data }
    const [x, y] = await Promise.all([load(a), load(b)])
    let max = 0; for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); if (d > max) max = d }
    return { max }
  }, [a.toString('base64'), b.toString('base64')])
}

/* ---------- Seamless loop MP4 ----------
   Seeks the page clock to each frame of one period (frame i at i/fps s, i = 0 … N-1, N = period × fps) and pipes the
   frames to ffmpeg (H.264, yuv420p, faststart, no sound). Frame N would equal frame 0, so the loop is seamless;
   the recorder checks it by comparing the frame at t = period with frame 0, and warns about any animation whose
   duration does not divide the period. Writes <out>.mp4 and the poster <out>.png (the poster frame, 1x). */
export async function recordLoop({ html, out, width, height, fps = 30, crf = 18, contrast = true }) {
  const { page, ctx } = await open({ html, width, height })
  try {
    const p = await page.evaluate(() => window.SV.period())
    const N = Math.round((p / 1000) * fps)
    const odd = await page.evaluate(p => document.getAnimations().map(a => {
      const t = a.effect.getComputedTiming()
      return { name: a.animationName || a.id, d: t.duration, it: t.iterations, delay: a.effect.getTiming().delay }
    }).filter(a => a.it !== Infinity || a.delay > 0 || Math.abs(p / a.d - Math.round(p / a.d)) > 1e-3), p)
    for (const a of odd) console.warn(`    warn: animation ${a.name} (${a.d}ms × ${a.it}, delay ${a.delay}ms) is not periodic: durations divide the period, delays are negative (phases in [0, 1))`)

    await seek(page, 0); const first = await page.screenshot({ type: 'png' })
    await seek(page, p); const wrap = await page.screenshot({ type: 'png' })
    const diff = await pixelDiff(page, first, wrap)
    const seamless = diff.max <= 6 // rasterisation noise on blurred lights stays within a few levels

    await mkdir(dirname(resolve(out)), { recursive: true })
    // H.264 4:2:0 needs even sides: an odd side (LinkedIn 1200 × 627) gets one row of the edge colour (1200 × 628)
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
      '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2:0:0,fillborders=bottom=' + (height % 2) + ':mode=smear', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-tune', 'grain', '-pix_fmt', 'yuv420p', '-r', String(fps),
      '-movflags', '+faststart', '-an', resolve(out)], { stdio: ['pipe', 'inherit', 'inherit'] })
    const done = new Promise((ok, ko) => ff.on('close', c => c ? ko(new Error(`ffmpeg exit ${c}`)) : ok()))
    ff.stdin.on('error', () => {}) // ffmpeg's own exit code reports the failure
    // frame 0 is the poster frame, so a player's first frame (or a network's auto thumbnail) is the full post
    const t0 = await page.evaluate(() => window.SV.poster())
    for (let i = 0; i < N; i++) {
      await seek(page, (t0 + (i * 1000) / fps) % p)
      const buf = await page.screenshot({ type: 'png' })
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r))
    }
    ff.stdin.end(); await done

    const poster = await page.evaluate(() => window.SV.poster())
    await seek(page, poster)
    const png = resolve(out).replace(/\.mp4$/, '.png')
    await page.screenshot({ path: png, clip: { x: 0, y: 0, width, height } })
    console.log(`ok  ${relative(ROOT, resolve(out))}  ${width}x${height} ${fps}fps ${(p / 1000).toFixed(1)}s (${N} frames) · seamless ${seamless ? 'yes' : 'NO'} (max Δ ${diff.max}) · poster ${relative(ROOT, png)} t=${Math.round(poster)}ms`)
    let bad = seamless ? 0 : 1
    if (contrast) bad += report(html, await auditContrast(page, { times: [poster, ...Array.from({ length: 6 }, (_, i) => (p * i) / 6)] }))
    return bad
  } finally { await ctx.close() }
}

/* ---------- CLI ---------- */
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, file, a, b, c, d] = process.argv.slice(2)
  let bad = 0
  try {
    if (cmd === 'png') { await renderPng({ html: file, out: a, width: +b, height: +c, scale: +(d ?? 1) }); bad = await audit({ html: file, width: +b, height: +c }) }
    else if (cmd === 'mp4') bad = await recordLoop({ html: file, out: a, width: +b, height: +c })
    else if (cmd === 'audit') bad = await audit({ html: file, width: +a, height: +b })
    else { console.error('usage: node scripts/lib-social.mjs png|mp4|audit …  (see the header)'); process.exitCode = 2 }
  } finally { await close() }
  if (bad) process.exitCode = 1
}
