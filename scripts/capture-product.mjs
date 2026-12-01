#!/usr/bin/env node
/**
 * capture-product.mjs — real product screenshots from the live prototype.
 *
 * Usage
 *   node scripts/capture-product.mjs              # every shot
 *   node scripts/capture-product.mjs desk video-editor   # only these (names below, -dark included)
 *
 * Each shot: a fresh browser context (Day 30 seed workspace), proactive feed switched off in the
 * saved state before the app reads it, 1440x900 @2x. Writes site/img/product/<name>.png (full screen)
 * and <name>-crop.png (the key component, cropped to its bounding box at pad 0, clipped to the
 * viewport), then a .webp of each when cwebp is on PATH.
 * The prototype's working name "Protopulse" in the rail is shown as "Agorapulse" (BRAND below).
 */
import { chromium } from 'playwright'
import { mkdir, stat } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const BASE = 'https://mbousendorfer.github.io/protopulse/'
const OUT = fileURLToPath(new URL('../site/img/product/', import.meta.url))
const BRAND = 'Agorapulse'
const VW = 1440, VH = 900, PAD = 0 // pad 0: the card's own border is the crop's edge (SITE-DIRECTION §3.5.1)

const clickRow = text => async p => { await p.locator('.day-rows li').filter({ hasText: text }).first().click(); await p.waitForTimeout(600) }

/** name, route, optional prep(page), crop(page) → Locator. */
const SHOTS = [
  { name: 'desk', route: '/', crop: p => p.locator('.today-grid') },
  { name: 'desk-brief', route: '/', crop: p => p.locator('.desk-band'), pad: 16 }, // pad 16: the band's bottom edge and corners sit outside its box at pad 0
  { name: 'desk-tabs', route: '/', crop: p => [p.locator('.day-bar'), p.locator('.day-list')] },
  { name: 'desk-detail', route: '/', crop: p => p.locator('.day-pane') },
  { name: 'desk-detail-creator', route: '/', prep: clickRow('A creator with 84k followers'), crop: p => p.locator('.day-pane') }, // the Desk page's one-item chapter: an Echo item, not the journalist again
  { name: 'desk-batch', route: '/', prep: async p => { await p.locator('.day-rows li:has(.day-stack)').first().click(); await p.waitForTimeout(600); await p.evaluate(() => document.querySelectorAll('*').forEach(e => { if (e.scrollTop) e.scrollTop = 0 })) ; await p.waitForTimeout(300) }, crop: p => p.locator('.day-pane') },
  { name: 'promotion-request', route: '/', prep: clickRow('answer complaints on her own'), crop: p => p.locator('.day-pane') },
  { name: 'focus-mode', route: '/', prep: async p => { await p.keyboard.press('f'); await p.waitForURL(/#\/focus/); await p.waitForTimeout(800) }, crop: p => p.locator('.focus-card').first() },
  { name: 'desk-signals', route: '/', prep: async p => { await p.locator('.day-bar .filter').filter({ hasText: 'Worth a look' }).click(); await p.waitForTimeout(600) }, crop: p => [p.locator('.day-bar'), p.locator('.day-list'), p.locator('.day-pane')] }, // the Worth a look pile: Iris's TikTok anomaly open
  { name: 'focus-queue', route: '/', prep: async p => { await p.keyboard.press('f'); await p.waitForURL(/#\/focus/); await p.waitForTimeout(800); await p.keyboard.press('j'); await p.waitForTimeout(800) }, crop: p => [p.locator('.focus-queue'), p.locator('.focus-card').first()], pad: 16 }, // Focus, J once: the numbered queue + item 2 (the broken strap)
  { name: 'inbox-stack', route: '/inbox', crop: p => p.locator('.ib-stack-wrap'), pad: 16 }, // not a card: 16px of app canvas so '1 of 13' and the key hints don't touch the frame
  { name: 'ideas-panel', route: '/publishing/ideas/idea-storm-snow', crop: p => p.locator('.sheet') },
  { name: 'plan-review', route: '/publishing/plan', crop: p => p.locator('.plan-head') },
  { name: 'calendar-week', route: '/publishing/calendar', crop: p => p.locator('.cal-bar + *') },
  { name: 'autonomy', route: '/agents/nova', prep: async p => { await p.getByRole('heading', { name: 'Autonomy', exact: true }).scrollIntoViewIfNeeded(); await p.mouse.wheel(0, 260); await p.waitForTimeout(400) }, crop: p => p.locator('.card').filter({ has: p.getByRole('heading', { name: 'Autonomy', exact: true }) }).last() },
  { name: 'video-clips', route: '/video', crop: p => p.locator('.vc-feature') },
  { name: 'video-editor', route: '/video/clips/clip-repair-strap', crop: p => [p.locator('.ed-transcript'), p.locator('.ed-stage'), p.locator('.ed-inspector')] },
  { name: 'listening-benchmark', route: '/listening/competitors', crop: p => p.locator('.stack.lg').first() },
  { name: 'strategy-campaign', route: '/strategy/campaigns/trail-week', crop: p => p.locator('.progress-card') },
  { name: 'insights-report', route: '/insights/reports/w47', crop: p => p.locator('.card.report') },
  { name: 'playbook-rules', route: '/agents/rules', crop: p => p.locator('section.card:has(.pb-rules)'), pad: 6 }, // pad 6: at pad 0 the card's rounded corners fall outside the crop; more catches the buttons above
  { name: 'activity', route: '/agents/activity', crop: p => p.locator('.card.ledger').first() },
  { name: 'chat', route: '/chats', prep: async p => { await p.locator('.chats-list li, .chats-list a').first().click(); await p.waitForTimeout(600) }, crop: p => p.locator('.chats-main') },
  { name: 'command', route: '/', prep: async p => { await p.keyboard.press('Meta+k'); await p.locator('.cmdk-input input').fill('How did TikTok do last week?'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500) }, crop: p => p.locator('.cmdk-modal'), pad: 0 },
  { name: 'desk-dark', route: '/', theme: 'dark', crop: p => p.locator('.today-grid') },
  { name: 'video-editor-dark', route: '/video/clips/clip-repair-strap', theme: 'dark', crop: p => [p.locator('.ed-transcript'), p.locator('.ed-stage'), p.locator('.ed-inspector')] },
]

async function settle(p) {
  await p.waitForLoadState('networkidle')
  await p.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(i => i.complete ? i.decode().catch(() => {}) : new Promise(r => { i.onload = i.onerror = r })))
  })
  // Videos: show a decoded frame, not a black box.
  await p.evaluate(() => Promise.all([...document.querySelectorAll('video')].map(v => v.readyState >= 2 ? 0 : new Promise(r => { v.addEventListener('loadeddata', r, { once: true }); setTimeout(r, 4000) }))))
  await p.waitForTimeout(500)
}

async function shoot(browser, s) {
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  await ctx.addInitScript(t => { try { localStorage.setItem('protopulse:theme', t) } catch {} }, s.theme ?? 'light')
  const p = await ctx.newPage()
  // First visit seeds the workspace; turn the proactive feed off, then load the real route.
  await p.goto(BASE + '#/', { waitUntil: 'networkidle' })
  await p.waitForFunction(() => !!localStorage.getItem('protopulse:state'))
  await p.evaluate(() => { const st = JSON.parse(localStorage.getItem('protopulse:state')); st.engine.live = false; localStorage.setItem('protopulse:state', JSON.stringify(st)) })
  await p.goto(BASE + '#' + s.route)
  await p.reload()
  await settle(p)
  if (s.prep) { await s.prep(p); await settle(p) }
  await p.evaluate(b => { const el = document.querySelector('.rail-brand b'); if (el) el.textContent = b }, BRAND)
  await p.mouse.move(VW - 2, VH - 2) // no stray hover states
  await p.waitForTimeout(200)

  await p.screenshot({ path: `${OUT}${s.name}.png` })
  // Crop = union of the target boxes, padded, clipped to the viewport.
  const boxes = await Promise.all([s.crop(p)].flat().map(l => l.first().boundingBox()))
  if (boxes.some(b => !b)) throw new Error(`${s.name}: crop target not found`)
  const pad = s.pad ?? PAD
  const x = Math.max(0, Math.min(...boxes.map(b => b.x)) - pad), y = Math.max(0, Math.min(...boxes.map(b => b.y)) - pad)
  const clip = { x, y, width: Math.min(VW, Math.max(...boxes.map(b => b.x + b.width)) + pad) - x, height: Math.min(VH, Math.max(...boxes.map(b => b.y + b.height)) + pad) - y }
  await p.screenshot({ path: `${OUT}${s.name}-crop.png`, clip })
  await ctx.close()
  return [`${s.name}.png`, `${s.name}-crop.png`]
}

const want = process.argv.slice(2)
const shots = want.length ? SHOTS.filter(s => want.includes(s.name)) : SHOTS
await mkdir(OUT, { recursive: true })
let cwebp = true
try { execFileSync('cwebp', ['-version'], { stdio: 'ignore' }) } catch { cwebp = false }

const browser = await chromium.launch()
let failed = 0
for (const s of shots) {
  try {
    for (const f of await shoot(browser, s)) {
      let line = `ok  ${f}  ${Math.round((await stat(OUT + f)).size / 1024)} KB`
      if (cwebp) {
        const w = f.replace(/\.png$/, '.webp')
        execFileSync('cwebp', ['-quiet', '-q', '86', '-m', '6', OUT + f, '-o', OUT + w])
        line += `  →  ${w} ${Math.round((await stat(OUT + w)).size / 1024)} KB`
      }
      console.log(line)
    }
  } catch (e) { failed++; console.error(`ERR ${s.name}: ${e.message.split('\n')[0]}`) }
}
await browser.close()
process.exit(failed ? 1 : 0)
