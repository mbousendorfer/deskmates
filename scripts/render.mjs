#!/usr/bin/env node
/**
 * render.mjs — screenshot local HTML files at an exact size (social posts, banners, OOH, email previews).
 *
 * Usage
 *   node scripts/render.mjs png <file.html> <out.png> <width> <height> [scale=2]
 *   node scripts/render.mjs batch <manifest.json>
 *
 * Manifest: [{ "html": "campaign/social/post-1.html", "out": "campaign/social/out/post-1.png",
 *              "width": 1080, "height": 1350, "scale": 1 }, ...]
 * Paths in a manifest resolve against the manifest's folder. Output folders are created.
 * The page is captured at exactly width x height CSS px (x scale device pixels), clipped to the
 * viewport, after network idle, document.fonts.ready and every <img> has decoded.
 * Output format follows the extension: .png, or .jpg/.jpeg (quality 90).
 * Optional per job: "transparent": true keeps the page background transparent (marks for email);
 * "fullPage": true captures the whole page height instead of clipping to height (email previews).
 */
import { chromium } from 'playwright'
import { mkdir, readFile, access } from 'node:fs/promises'
import { dirname, resolve, extname } from 'node:path'
import { pathToFileURL } from 'node:url'

async function shoot(browser, { html, out, width, height, scale = 2, transparent = false, fullPage = false }) {
  const w = Number(width), h = Number(height), s = Number(scale)
  if (!html || !out || !(w > 0) || !(h > 0) || !(s > 0)) throw new Error(`bad job: ${JSON.stringify({ html, out, width, height, scale })}`)
  await access(html)
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: s })
  const page = await ctx.newPage()
  page.on('pageerror', e => console.warn(`  [${html}] page error: ${e.message}`))
  try {
    await page.goto(pathToFileURL(resolve(html)).href, { waitUntil: 'networkidle', timeout: 45_000 })
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map(img => img.complete ? img.decode().catch(() => {}) : new Promise(r => { img.onload = img.onerror = r })))
    })
    await page.waitForTimeout(150) // one more paint after late layout
    await mkdir(dirname(resolve(out)), { recursive: true })
    const ext = extname(out).toLowerCase()
    const type = ext === '.jpg' || ext === '.jpeg' ? 'jpeg' : 'png'
    await page.screenshot({ path: out, type, ...(type === 'jpeg' ? { quality: 90 } : {}), ...(fullPage ? { fullPage: true } : { clip: { x: 0, y: 0, width: w, height: h } }), omitBackground: !!transparent, animations: 'disabled' })
    console.log(`ok  ${out}  ${w}x${h}@${s}x`)
  } finally {
    await ctx.close()
  }
}

const [cmd, ...args] = process.argv.slice(2)
let jobs
if (cmd === 'png' && args.length >= 4) {
  const [html, out, width, height, scale] = args
  jobs = [{ html, out, width, height, scale: scale ?? 2 }]
} else if (cmd === 'batch' && args.length === 1) {
  const base = dirname(resolve(args[0]))
  const list = JSON.parse(await readFile(args[0], 'utf8'))
  if (!Array.isArray(list)) throw new Error('manifest must be a JSON array')
  jobs = list.map(j => ({ ...j, html: resolve(base, j.html), out: resolve(base, j.out) }))
} else {
  console.error('usage:\n  node scripts/render.mjs png <file.html> <out.png> <width> <height> [scale=2]\n  node scripts/render.mjs batch <manifest.json>')
  process.exit(2)
}

const browser = await chromium.launch()
let failed = 0
for (const job of jobs) {
  try { await shoot(browser, job) } catch (e) { failed++; console.error(`ERR ${job.out}: ${e.message}`) }
}
await browser.close()
process.exit(failed ? 1 : 0)
