#!/usr/bin/env node
// Site check: every page of the sales site (not brandbook/) in a real browser, at 1440, 768 and 375.
// Serve the repo root first (python3 -m http.server 4178), then:
//   node scripts/check-site.mjs            # all checks + screenshots into campaign/png/site/<page>-<width>.png
//   node scripts/check-site.mjs --no-shots
//   PORT=4178 node scripts/check-site.mjs home pricing
// Checks: console errors and failed requests, horizontal scroll, visible word count of <main> against the
// copy deck's range (details opened, scheme text excluded), schemes play once and come to rest, reduced motion
// runs no animation, nav dropdowns by mouse, keyboard and the mobile sheet, smallest scheme text shown on phones.
// The static half (links, shell identity) is scripts/check-links.mjs.
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const BASE = `http://127.0.0.1:${process.env.PORT || 4178}/`
const AGENTS = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno']
const PAGES = [
  ['home', 'index.html', [900, 1100]],
  ['pricing', 'pricing.html', [700, 900]],
  ...['desk', 'autonomy', 'trust'].map(p => [`product-${p}`, `product/${p}.html`, [600, 800]]),
  ['agents', 'agents/', [300, 400]],
  ...AGENTS.map(a => [`agents-${a}`, `agents/${a}.html`, [400, 500]]),
]
const args = process.argv.slice(2)
const shots = !args.includes('--no-shots')
const only = args.filter(a => !a.startsWith('--'))
const pages = only.length ? PAGES.filter(([n]) => only.includes(n)) : PAGES
const WIDTHS = [1440, 768, 375]
if (shots) await mkdir('campaign/png/site', { recursive: true })

const browser = await chromium.launch()
let bad = 0
const fail = (name, msg) => { bad++; console.log(`  FAIL ${name}: ${msg}`) }

async function scrollThrough(p) {
  const h = await p.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < h; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(90) }
}

for (const [name, path, [lo, hi]] of pages) {
  console.log(`${name} (${path})`)
  for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' })
    const p = await ctx.newPage()
    const errs = []
    p.on('console', m => m.type() === 'error' && errs.push(m.text()))
    p.on('pageerror', e => errs.push(e.message))
    p.on('requestfailed', r => errs.push('request failed ' + r.url()))
    p.on('response', r => r.status() >= 400 && errs.push(`${r.status()} ${r.url()}`))
    await p.goto(BASE + path, { waitUntil: 'networkidle' })
    await scrollThrough(p)
    await p.waitForTimeout(8500) // longest feature scheme: 8 s, then rest
    const r = await p.evaluate(() => {
      const main = document.querySelector('main')
      // Motion first: opening the FAQ below starts its answers' entrance.
      const playable = [...document.querySelectorAll('svg.ap-scene, [data-play]')].filter(el => el.getClientRects().length)
      const unplayed = playable.filter(el => !el.classList.contains('is-playing')).map(el => el.id || el.getAttribute('class') || el.tagName)
      const running = document.getAnimations().filter(a => a.playState === 'running' && !(a instanceof CSSTransition))
        .map(a => `${a.animationName || 'anim'} on ${a.effect?.target?.getAttribute?.('class') || a.effect?.target?.tagName}`)
      main.querySelectorAll('details').forEach(d => { d.dataset.wasOpen = d.open; d.open = true })
      // Words a visitor reads: main's rendered text minus scheme text (svg, html schemes, aria-hidden art).
      // visibility, not display: hiding with display would restart every animation inside.
      const hide = [...main.querySelectorAll('svg, [aria-hidden="true"], .hs, [role="img"]')]
      hide.forEach(el => { el.dataset.vis = el.style.visibility; el.style.visibility = 'hidden' })
      const words = main.innerText.replace(/[·→›×]/g, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length
      hide.forEach(el => { el.style.visibility = el.dataset.vis; delete el.dataset.vis })
      main.querySelectorAll('details').forEach(d => { d.open = d.dataset.wasOpen === 'true' })
      // Smallest scheme text as displayed (svg text: font-size × scale of its svg).
      let minText = Infinity, minWhere = ''
      document.querySelectorAll('main svg text').forEach(t => {
        const svg = t.ownerSVGElement; if (!svg || !t.getClientRects().length || !t.textContent.trim()) return
        const vb = svg.viewBox.baseVal; if (!vb || !vb.width) return
        const box = svg.getBoundingClientRect(); if (!box.width) return
        const px = parseFloat(getComputedStyle(t).fontSize) * Math.min(box.width / vb.width, box.height / vb.height)
        if (px < minText) { minText = px; minWhere = svg.getAttribute('class')?.split(' ').find(c => c.startsWith('sc-')) || svg.id }
      })
      // Anything wider than the viewport (the culprit of a sideways scroll)
      const wide = [...document.querySelectorAll('body *')].filter(el => {
        const b = el.getBoundingClientRect(); if (!b.width) return false
        let a = el.parentElement; while (a && a !== document.body) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') return false; a = a.parentElement }
        return b.right > innerWidth + 1 || b.left < -1
      }).slice(0, 3).map(el => el.tagName.toLowerCase() + '.' + [...el.classList].join('.'))
      return { overflow: document.documentElement.scrollWidth - innerWidth, words, unplayed, running, minText: Math.round(minText * 10) / 10, minWhere, wide, h1: document.querySelectorAll('h1').length }
    })
    const tag = `${name}@${width}`
    if (errs.length) fail(tag, 'console/network ' + JSON.stringify([...new Set(errs)]))
    if (r.overflow > 0) fail(tag, `horizontal scroll ${r.overflow}px ${JSON.stringify(r.wide)}`)
    if (r.h1 !== 1) fail(tag, `${r.h1} h1`)
    if (width === 1440 && (r.words < lo || r.words > hi)) fail(tag, `words ${r.words} outside ${lo}-${hi}`)
    if (r.unplayed.length) fail(tag, 'not played ' + JSON.stringify(r.unplayed))
    if (r.running.length) fail(tag, 'still moving after 8.5 s ' + JSON.stringify(r.running.slice(0, 4)))
    console.log(`  ${tag} words=${r.words} overflow=${r.overflow} minSchemeText=${r.minText}px (${r.minWhere})`)

    if (width === 1440) {
      // Mouse: hover opens Product; keyboard: Enter on Agents opens, Esc closes and returns focus.
      await p.evaluate(() => scrollTo(0, 0))
      const prod = p.locator('[data-dd] > .nav__link').first()
      await prod.hover(); await p.waitForTimeout(350)
      if (await prod.getAttribute('aria-expanded') !== 'true') fail(tag, 'hover does not open Product')
      await p.mouse.move(700, 800); await p.waitForTimeout(500)
      if (await prod.getAttribute('aria-expanded') !== 'false') fail(tag, 'Product stays open after the pointer leaves')
      const ag = p.locator('[data-dd] > .nav__link').nth(1)
      await ag.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250)
      if (await ag.getAttribute('aria-expanded') !== 'true') fail(tag, 'Enter does not open Agents')
      await p.keyboard.press('Tab')
      const inDd = await p.evaluate(() => !!document.activeElement.closest('#dd-agents'))
      if (!inDd) fail(tag, 'Tab after opening Agents does not enter the dropdown')
      await p.keyboard.press('Escape'); await p.waitForTimeout(200)
      const back = await p.evaluate(() => document.activeElement.getAttribute('aria-controls'))
      if (await ag.getAttribute('aria-expanded') !== 'false' || back !== 'dd-agents') fail(tag, 'Esc does not close Agents and return focus')
    }
    if (width === 375) {
      await p.evaluate(() => scrollTo(0, 0))
      const t = p.locator('[data-menu-toggle]')
      await t.click(); await p.waitForTimeout(350)
      const open = await p.evaluate(() => ({ sheet: getComputedStyle(document.querySelector('[data-menu]')).display, inert: document.querySelector('main').inert }))
      if (open.sheet === 'none' || !open.inert) fail(tag, 'Menu does not open the sheet ' + JSON.stringify(open))
      const ag = p.locator('[data-dd] > .nav__link').nth(1)
      await ag.click(); await p.waitForTimeout(300)
      const vis = await p.locator('#dd-agents a').first().isVisible()
      if (!vis) fail(tag, 'Agents accordion does not show its links')
      if (shots) await p.screenshot({ path: `campaign/png/site/menu-375.png` })
      // First Esc folds the open accordion, the second closes the sheet and returns focus to Menu.
      await p.keyboard.press('Escape'); await p.waitForTimeout(150); await p.keyboard.press('Escape'); await p.waitForTimeout(300)
      const focusBack = await p.evaluate(() => document.activeElement.hasAttribute('data-menu-toggle'))
      if (await t.getAttribute('aria-expanded') !== 'false' || !focusBack) fail(tag, 'Esc does not close the sheet')
    }
    if (shots) {
      await p.evaluate(() => { scrollTo(0, 0); document.activeElement?.blur() })
      await p.mouse.move(0, 0)
      await p.waitForTimeout(400)
      await p.screenshot({ path: `campaign/png/site/${name}-${width}.png`, fullPage: true })
    }
    await ctx.close()
  }
  // Reduced motion: nothing animates, at the phone width where most of the page is scheme.
  const ctx = await browser.newContext({ viewport: { width: 375, height: 900 }, reducedMotion: 'reduce' })
  const p = await ctx.newPage()
  await p.goto(BASE + path, { waitUntil: 'networkidle' })
  await scrollThrough(p)
  await p.waitForTimeout(400)
  const moving = await p.evaluate(() => document.getAnimations().filter(a => !(a instanceof CSSTransition) && a.playState === 'running' && (a.effect?.getComputedTiming().duration || 0) > 1).map(a => a.animationName || 'waapi'))
  if (moving.length) fail(`${name}@reduce`, 'animations under reduced motion ' + JSON.stringify([...new Set(moving)]))
  await ctx.close()
}
await browser.close()
console.log(bad ? `${bad} failure(s)` : 'all pages pass')
process.exit(bad ? 1 : 0)
