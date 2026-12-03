#!/usr/bin/env node
// Previews one home block alone (contract: brand/HOME-BLOCKS.md §3). Writes <dir>/<id>.html (the home head with this
// block's CSS, a <base> to the repo so every relative path resolves, the shell nav, the block with its schemes
// inlined, site/main.js + site/viz.js), then screenshots it full page at 1440 and 375 after scrolling it through and
// waiting 6 s, to <dir>/<id>-1440.png and <dir>/<id>-375.png. Prints the page's visible word count (nav included: about 10 words; hidden tab panels excluded) and page errors.
// `footer` previews the shell footer from site/SHELL.md.
//   node scripts/block-preview.mjs <id> [--dir <folder>] [--width 1024]   (repeat --width for more sizes)
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { ROOT, head, shell, inline } from './build-home.mjs'

const args = process.argv.slice(2)
const id = args[0]
if (!id || id.startsWith('-')) { console.error('usage: node scripts/block-preview.mjs <id> [--dir <folder>] [--width <px>]…'); process.exit(2) }
const opt = name => args.flatMap((a, i) => a === name ? [args[i + 1]] : [])
const dir = resolve(opt('--dir')[0] ?? '/private/tmp/claude-502/-Users-matthieu-bousendorfer-code-protopulse--claude-worktrees-relaxed-mestorf-27a5e1/a8462eb2-7e99-4b08-b1b0-64350dad4a39/scratchpad/blocks/preview')
const widths = [1440, 375, ...opt('--width').map(Number)]

const frag = resolve(ROOT, `site/blocks/${id}.html`)
const css = await access(resolve(ROOT, `site/blocks/${id}.css`)).then(() => [`site/blocks/${id}.css`], () => [])
const base = `<base href="${pathToFileURL(ROOT).href}">`
const page = (await head(css)).replace('<head>', `<head>\n${base}`)
const out = resolve(dir, `${id}.html`)
await mkdir(dir, { recursive: true })
// The footer is no block file: it lives in site/SHELL.md, so `footer` previews the shell footer under an empty main.
const body = id === 'footer' ? ['<main id="main"></main>', await shell('footer')] : ['<main id="main">', (await readFile(frag, 'utf8')).trim(), '</main>']
await writeFile(out, [page, '<body>', await shell('nav'), ...body, '</body>', '</html>', ''].join('\n'))
inline(out)

const browser = await chromium.launch()
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 })
  const p = await ctx.newPage()
  p.on('pageerror', e => console.warn(`  page error: ${e.message}`))
  p.on('requestfailed', r => console.warn(`  missing: ${r.url()}`))
  await p.goto(pathToFileURL(out).href, { waitUntil: 'networkidle' })
  const h = await p.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= h; y += 300) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(100) }
  await p.evaluate(() => scrollTo(0, 0))
  await p.waitForTimeout(6000)
  const png = resolve(dir, `${id}-${w}.png`)
  await p.screenshot({ path: png, fullPage: true })
  const info = await p.evaluate(() => ({
    words: (document.body.innerText.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%€$×-]*/gu) || []).length,
    overflow: document.documentElement.scrollWidth > innerWidth,
    height: document.body.offsetHeight,
  }))
  console.log(`${png}  page ${info.height}px tall (nav included) · ${info.words} words visible${info.overflow ? ' · HORIZONTAL OVERFLOW' : ''}`)
  await ctx.close()
}
await browser.close()
