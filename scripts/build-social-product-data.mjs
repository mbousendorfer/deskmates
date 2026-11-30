#!/usr/bin/env node
/**
 * build-social-product-data.mjs — the Product & features and Data & story social posts (copy/social-product-data.md).
 *
 *   node scripts/build-social-product-data.mjs          # HTML in campaign/social/{product,data}/ + manifest
 *   node scripts/build-social-product-data.mjs --png    # + PNGs via scripts/render.mjs into campaign/png/social/{product,data}/
 *   node scripts/build-social-product-data.mjs --mp4    # + the three animated posts (Playwright recordVideo → ffmpeg H.264)
 *
 * Every post copies a brandbook template: its <style> block is read from the template file as is
 * (social-carousel-slide.html, social-whats-new.html), then a few layout rules for the inline scheme stage are added.
 * Schemes are inlined from shared/scenes/ (never redrawn); marks come from shared/marks/. Run from the repo root.
 */
import { readFile, writeFile, mkdir, rm, readdir } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..')
const R = '../../../' // from campaign/social/<dir>/ to the repo root
const LEGAL = 'Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.'
const DEPT = { nova: 'Community', atlas: 'Publishing', iris: 'Insights', echo: 'Listening', sage: 'Strategy', juno: 'Video' }
const NAME = a => a[0].toUpperCase() + a.slice(1)
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const styleOf = async f => (await readFile(resolve(ROOT, 'brandbook/templates', f), 'utf8')).match(/<style>([\s\S]*?)<\/style>/)[1]
const TPL = { slide: await styleOf('social-carousel-slide.html'), whatsnew: await styleOf('social-whats-new.html') }

// Additions for a scheme on its stage (BRAND.md §8.1: the SVG is transparent, the stage carries the ground).
const ADD = `
  /* Post additions (build-social-product-data.mjs): one inline scheme fills the stage, scaled to fit */
  .stage.sv { flex: 1 1 0; min-height: 0; margin-top: 48px; padding: 0; display: grid; place-items: center; overflow: hidden; position: relative; grid-template-columns: minmax(0, 1fr); }
  .stage.sv > svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
  .copy { margin-top: 72px; }
  .story .t-sub { margin-top: 0; font-size: var(--sub); font-weight: 400; max-width: none; }
  .ap-navy .t-h, .ap-navy .t-sub { color: var(--ap-ink); }
  .kick { display: flex; align-items: center; gap: 28px; }
  .kick time { font-family: var(--ap-font-mono); font-size: var(--small); font-weight: 500; color: var(--ap-grey-80); font-variant-numeric: tabular-nums; }
  .ap-navy .kick time { color: var(--ap-ink-2); }
  .t-lock b { color: var(--ap-grey-100); }
  .ap-navy .t-lock b { color: var(--ap-ink); }
  .you { display: inline-flex; align-items: center; height: 1.6em; padding: 0 0.6em; border-radius: 999px; background: var(--ap-grey-10); color: var(--ap-grey-100); font-weight: 700; }
  .ap-navy .you { background: var(--ap-night-3); color: var(--ap-ink); }
  .t-lock span.you { color: var(--ap-grey-100); } .ap-navy .t-lock span.you { color: var(--ap-ink); }
`

/* ---------- Pieces ---------- */
const mark = (a, dark) => `${R}shared/marks/${a}${dark ? '-on-dark' : ''}.svg`
const lock = (a, dark, label) => `<span class="t-lock is-${a}"><img src="${mark(a, dark)}" alt=""><b>${label ?? NAME(a)}</b>${label ? '' : `<span>${DEPT[a]}</span>`}</span>`
const wm = '<span class="t-wm"><span class="a">agora</span><span class="p">pulse</span><span class="v2">v2</span></span>'
const scene = async name => (await readFile(resolve(ROOT, 'shared/scenes', `${name}.svg`), 'utf8')).trim()
  .replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" ')
// The library draws `explain` on a Nova reply; the handoff story needs it on Atlas's draft. Swap the mark and its colour
// classes (both agents' classes ship in every scheme's <style>), never the drawing. Paths are shared/marks/{nova,atlas}.svg.
const NOVA_D = /<path class="f-nova([^"]*)" d="M8 4H16[^"]*" fill-rule="evenodd"([^>]*)\/>/g
const ATLAS = (cls, rest) => `<path class="f-atlas${cls}" d="M20 3.05C20.8 2.8 21.25 3.25 20.95 4.05L16.1 17.25C15.85 17.95 14.9 18 14.6 17.3L12.1 11.9 6.75 9.45C6.05 9.15 6.1 8.2 6.85 7.95Z" fill-rule="evenodd"${rest}/><path class="wr s-atlas" d="M3.5 20.5C4.25 17 6.5 14.75 9.75 14.25"/>`
const asAtlas = svg => svg.replace(NOVA_D, (_, cls, rest) => ATLAS(cls.replace('nova', 'atlas'), rest))
  .replace(/\b(w|f|t|i|s)-nova\b/g, '$1-atlas').replace(/why Nova did it/g, 'why Atlas drafted it')

// HTML scheme pieces (templates.css: .t-tile, .tick, .t-btn) for the few frames the library has no scheme for.
const PIECES = `
  .chain { display: grid; grid-template-columns: auto 1fr auto 1fr auto; align-items: center; width: 100%; padding: 0 64px; }
  .chain .t-tile { width: 128px; height: 128px; }
  .chain .ln { height: 3px; border-radius: 3px; margin: 0 -2px; position: relative; }
  .chain .ln::after { content: ""; position: absolute; right: -4px; top: 50%; width: 10px; height: 10px; margin-top: -5px; border-radius: 50%; background: inherit; }
  .chain .node { display: grid; justify-items: center; gap: 22px; }
  .chain .node small { font-size: 24px; font-weight: 600; color: var(--ap-ink-2); }
  .chain .me { display: grid; place-items: center; width: 128px; height: 128px; border-radius: 25%; background: var(--ap-night-3); position: relative; }
  .chain .me .you { font-size: 26px; }
  .chain .me .tick { position: absolute; right: -14px; top: -14px; width: 48px; height: 48px; --k: 1.6; box-shadow: 0 0 0 6px var(--ap-night-2); }
  .chain .pill { height: 40px; padding: 0 16px; font-size: 22px; border-radius: 999px; background: var(--ap-night-3); color: var(--ap-ink); }
  .steps { list-style: none; display: grid; gap: 0; width: 100%; padding: 8px 56px; }
  .steps li { display: grid; grid-template-columns: 132px 52px 1fr; align-items: center; gap: 20px; padding: 26px 0; border-top: 1px solid var(--ap-line); font-size: 30px; }
  .steps li:first-child { border-top: 0; }
  .steps time { font-family: var(--ap-font-mono); font-size: 28px; font-weight: 500; color: var(--ap-ink-2); font-variant-numeric: tabular-nums; }
  .steps img { width: 44px; height: 44px; }
  .steps b { font-weight: 700; } .steps span { color: var(--ap-ink-2); }
  .cta { display: grid; justify-items: start; gap: 40px; width: 100%; padding: 0 64px; }
  .cta .url { font-size: 30px; font-weight: 600; }
`
const chain = (stage) => `<div class="chain">
  <div class="node is-echo"><span class="t-tile" style="background:var(--agent-echo-dark-wash)"><img src="${mark('echo', 1)}" alt=""></span><small>Spotted</small></div>
  <span class="ln" style="background:var(--agent-echo-dark)"></span>
  <div class="node is-atlas"><span class="t-tile" style="background:var(--agent-atlas-dark-wash)"><img src="${mark('atlas', 1)}" alt=""></span><small>Drafted</small></div>
  <span class="ln" style="background:var(--agent-atlas-dark)"></span>
  <div class="node"><span class="me"><span class="you">You</span>${stage === 'done' ? '<span class="tick"></span>' : ''}</span>${stage === 'done' ? '<span class="pill">Approved</span>' : '<small>Needs you</small>'}</div>
</div>`

const DAY = [
  ['07:00', 'iris', 'writes the morning brief'],
  ['07:30', 'sage', 'checks Trail Week, day 2'],
  ['07:41', 'nova', 'drafts a complaint reply'],
  ['08:30', 'juno', 'holds one clip of three'],
  ['09:10', 'atlas', 'refuses a line, with the reason'],
  ['14:00', 'echo', 'hands a trend to Atlas'],
]
const steps = () => `<ul class="steps">${DAY.map(([t, a, what]) => `<li class="is-${a}"><time>${t}</time><img src="${mark(a, 1)}" alt=""><p><b>${NAME(a)}</b> <span>${what}</span></p></li>`).join('')}<li><time>Evening</time><span></span><p><b>You</b> <span>nothing left that needs you</span></p></li></ul>`

const cta = (dark) => `<div class="cta"><img src="${R}shared/marks/${dark ? 'team-on-dark' : 'team'}.svg" alt="Nova, Atlas, Iris, Echo, Sage and Juno" style="width:560px;height:auto"><span class="t-btn" style="--k:1.55">Try the demo</span><span class="url">mbousendorfer.github.io/protopulse</span></div>`

/* ---------- The posts ---------- */
// kind: feature (product, white) · slide (carousel, product or data) · number (data template block) · whatsnew
const P = []
const add = p => P.push(p)

// Product & features: one post per feature (1080 × 1350)
const F = [
  ['desk', 'desk-triage', null, 'One screen tells you what needs you.', 'The Desk sorts the day into Needs you, Worth a look and Good news, each with its count.'],
  ['batch-undo', 'desk-batch', 'nova', 'Four replies, one click, one Undo.', 'Nova groups the drafts she is sure of. The fifth has one word to check, so it waits for you.'],
  ['autonomy', 'autonomy-dial', null, 'Suggest, Draft or Act. You choose, per action.', 'Each agent goes as far as you allow, and you can take it back. Press, legal and pricing stay with you.'],
  ['explain', 'explain', null, 'Every action says why.', 'Which agent, which Playbook rule, how sure it is, and the sources it read.'],
  ['plan', 'plan', 'atlas', 'Approve the week, not forty posts.', "Atlas drafts next week's plan on Thursday. In the Fernway demo: 14 posts, 2 taken out, 12 approved at once."],
  ['playbook', 'playbook', null, 'Correct it once. The team remembers.', "One edit becomes a Playbook rule. Nova's next three drafts follow it."],
  ['clips', 'clip', 'juno', 'Your long video, cut into clips.', 'Juno finds the moments, captions them and frames one version per network. A customer on screen waits for a signed release.'],
  ['signal', 'signal', 'echo', 'Echo brings you the conclusion.', 'When negative mentions run at 3× the usual rate, she raises it with three moves ready.'],
]
F.forEach(([id, sc, agent, h, sub]) => add({ dir: 'product', id: `feature-${id}`, kind: 'feature', fam: 'product', scene: sc, agent, h, sub }))

// How Agorapulse v2 works · 8 slides
const HOW = [
  ['hero-desk', null, 'How Agorapulse v2 works.', 'Six agents run the routine. You make the calls.'],
  ['roles', null, 'Six agents. They report to you.', 'Nova, Atlas, Iris, Echo, Sage and Juno each own one department. Claire signs off on the hard calls.'],
  ['desk-triage', null, 'One screen tells you what needs you.', 'The Desk: Needs you, Worth a look, Good news. One item at a time.'],
  ['autonomy-dial', null, 'You set how far each one goes.', 'Suggest, Draft or Act, per action. Some actions are always you.'],
  ['explain', null, 'Every action says why.', 'The agent, the Playbook rule, a confidence score and the sources.'],
  ['undo', null, 'What can be undone shows its window.', 'Undo · 9 min left. What can\'t be undone says so before you click.'],
  ['playbook', null, 'Correct it once. The team remembers.', 'Your edits become Playbook rules that every agent follows.'],
  [null, null, 'Meet your team in the Fernway demo.', 'A full workspace for a fictional outdoor brand. Nothing to install.'],
]
HOW.forEach(([sc, agent, h, sub], i) => add({ dir: 'product', id: `how-it-works-${String(i + 1).padStart(2, '0')}`, kind: 'slide', fam: 'product', scene: sc, html: sc ? null : cta(false), agent, h, sub, count: `${i + 1} of ${HOW.length}` }))

// What's new · the template's two filled examples
add({ dir: 'product', id: 'whats-new-focus', kind: 'whatsnew', scene: 'focus-mode', agent: null, name: 'Focus mode', h: 'Only what needs you, one at a time.', sub: 'Press F. A approves, E edits, R rejects, S snoozes, C asks Claire.' })
add({ dir: 'product', id: 'whats-new-promotion', kind: 'whatsnew', scene: 'promotion', agent: 'nova', name: 'Agents ask for more', h: 'Nova asks before she does more.', sub: 'In the Fernway demo, 46 of her last 50 complaint replies went out unchanged. You answer Allow, Try for a week or Not yet.' })

// Data & story: four demo numbers (template data block, word for word)
const N = [
  ['142', 'nova', 'conversations handled overnight by Nova. Four need you this morning.'],
  ['14', 'atlas', "posts on 5 networks in next week's plan. Atlas drafted it on Thursday; Sam approved 12."],
  ['6.4%', 'iris', 'engagement rate on the Storm Jacket carousel after 20 hours, three times the account average. Iris flagged it.'],
  ['48k', 'juno', 'views on TikTok for the repair clip Juno cut from a long video.'],
]
N.forEach(([num, agent, sub]) => add({ dir: 'data', id: `number-${num.replace(/\W/g, '')}`, kind: 'number', fam: 'data', num, agent, sub }))

// A day with the team · 8 slides
const DAYS = [
  [null, null, null, 'A day with the team.', 'One day in the Fernway demo workspace, from the 07:00 brief to the evening.', steps()],
  ['07:00', 'iris', 'brief', 'Iris writes the brief before you arrive.', 'Nova handled 142 conversations on her own. Four need you this morning.'],
  ['07:30', 'sage', 'campaign', 'Trail Week, day 2: Instagram is behind.', 'Instagram is at 41% of its target, TikTok at 118%. Sage asks: move 2 posts to TikTok?'],
  ['07:41', 'nova', 'explain', 'Nova drafts a reply to a broken strap.', 'A 3-week-old Ridge 28L, Order #48102 attached. Complaints start on Draft, so it waits for you.'],
  ['08:30', 'juno', 'clip', 'Juno holds one clip of three.', 'Hugo is on screen without a signed release. The other two wait for your review.'],
  ['09:10', 'atlas', 'locked', '“I can’t mention the Ridge 40L: it isn’t announced.”', 'Atlas refuses the line and says why. Nothing changed in the draft.'],
  ['14:00', 'echo', 'handoff', 'Echo hands a trend to Atlas.', 'The “packing my bag” format grew 4× this week. Atlas drafts a Ridge version for you.'],
  ['Evening', null, 'focus-mode', 'Nothing needs you right now.', 'Your agents will tap you when something does.'],
]
DAYS.forEach(([t, agent, sc, h, sub, html], i) => add({ dir: 'data', id: `day-${String(i + 1).padStart(2, '0')}`, kind: 'slide', fam: 'data', time: t, agent, scene: sc, html, h, sub, count: `${i + 1} of ${DAYS.length}`, you: t === 'Evening' }))

// Before / after
add({ dir: 'data', id: 'before-after', kind: 'feature', fam: 'data', scene: 'before-after', agent: null, h: 'Eight tabs before the first call. Now one Desk.', sub: "Sam's morning in the Fernway demo: three decisions, each with its reason.", note: true })

// Spotted by Echo → drafted by Atlas → approved by Sam · 6 slides
const HO = [
  [null, null, 'Spotted by Echo → drafted by Atlas → approved by Sam.', 'One trend, three hands, one card. From the Fernway demo workspace.', chain('wait')],
  ['ideas', ['echo', 'Spotted by Echo'], 'The “packing my bag” format grew 4× this week.', "Echo brings it to Atlas's ideas, with the number that proves it."],
  ['handoff', ['atlas', 'Drafted by Atlas'], 'Atlas drafts a Ridge version.', "It takes Iris's best time for Instagram and lands in Needs you. Nothing goes out until you confirm."],
  ['explain', ['you', 'Needs you'], 'The card says who did what, and why.', 'Spotted by Echo → drafted by Atlas → needs you. With the sources and a confidence score.'],
  [null, ['done', 'Approved by Sam'], 'Sam approves it in one click.', 'Atlas schedules the post. Each step keeps its Undo while it can be undone.', chain('done')],
  [null, null, 'Every handoff stays on the card.', 'Try it in the Fernway demo.', cta(true)],
]
HO.forEach(([sc, step, h, sub, html], i) => add({ dir: 'data', id: `handoff-${String(i + 1).padStart(2, '0')}`, kind: 'slide', fam: 'data', scene: sc, swap: sc === 'explain', step, html, h, sub, count: `${i + 1} of ${HO.length}` }))

/* ---------- HTML ---------- */
async function page(p) {
  const dark = p.fam === 'data'
  const fam = p.kind === 'whatsnew' ? 'product' : p.fam
  const stage = p.scene ? (p.swap ? asAtlas(await scene(p.scene)) : await scene(p.scene)) : p.html
  let right = '', kick = '', body = '', css = ADD
  if (p.kind === 'whatsnew') right = '<span class="t-small wn">What\'s new</span>'
  else if (p.agent && !p.time && p.kind !== 'number') right = lock(p.agent, dark)
  if (p.time) kick = `<p class="kick"><time>${p.time}</time>${p.agent ? lock(p.agent, dark) : p.you ? '<span class="t-lock"><span class="you">You</span></span>' : ''}</p>`
  if (p.step) {
    const [who, label] = p.step
    kick = `<p class="kick">${who === 'you' ? `<span class="t-lock"><span class="you">You</span><b>${label}</b></span>` : who === 'done' ? `<span class="t-lock"><span class="tick" style="width:1.6em;height:1.6em;--k:1.4"></span><b>${label}</b></span>` : lock(who, dark, label)}</p>`
  }
  if (!p.scene) css += PIECES

  if (p.kind === 'number') {
    body = `<section class="fam" data-fam="data">
    <p class="t-num">${p.num}</p>
    <p class="t-sub">${esc(p.sub)}</p>
    <div class="foot"><span class="t-lock is-${p.agent}" style="font-size:30px"><img src="${mark(p.agent, 1)}" alt=""><b>${NAME(p.agent)}</b><span>${DEPT[p.agent]}</span></span><span class="t-note">Fernway demo workspace</span></div>
  </section>`
  } else if (p.kind === 'whatsnew') {
    body = `<section class="fam" data-fam="product">
    <div class="copy">
      <p class="t-small wn-name">${esc(p.name)}</p>
      <h1 class="t-h">${esc(p.h)}</h1>
      <p class="t-sub">${esc(p.sub)}</p>
    </div>
    <div class="stage sv">${stage}</div>
    <div class="foot">${p.agent ? lock(p.agent, false) : '<span></span>'}<span class="t-note">Fernway demo workspace</span></div>
  </section>`
  } else {
    body = `<section class="fam${dark ? ' story' : ''}" data-fam="${fam}">
    <div class="copy">${kick}<h1 class="t-h">${esc(p.h)}</h1><p class="t-sub">${esc(p.sub)}</p></div>
    <div class="stage sv">${stage}</div>${p.note ? '\n    <div class="foot" style="padding-top:28px"><span></span><span class="t-note">Fernway demo workspace</span></div>' : ''}
  </section>`
  }
  const tpl = p.kind === 'whatsnew' ? 'social-whats-new.html' : 'social-carousel-slide.html'
  const title = p.kind === 'number' ? `${p.num} · ${NAME(p.agent)}` : p.h.replace(/"/g, '')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080, height=1350">
<title>${esc(title)} · ${p.id}</title>
<!-- Built by scripts/build-social-product-data.mjs from brandbook/templates/${tpl}. Copy: copy/social-product-data.md.
     Edit the generator, not this file. ?play=1 plays the scheme once (used to record the animated posts). -->
<link rel="stylesheet" href="${R}shared/tokens.css">
<link rel="stylesheet" href="${R}shared/components.css">
<link rel="stylesheet" href="${R}brandbook/templates/templates.css">
<style>${p.kind === 'whatsnew' ? TPL.whatsnew : TPL.slide}${css}</style>
</head>
<body data-family="${fam}" data-agent="${p.agent && DEPT[p.agent] ? p.agent : 'nova'}"${dark ? ' data-ground="navy"' : ''}>
<div class="safe">
  <div class="top">${wm}${right}</div>
  ${body}
  <p class="t-legal" style="margin-top:28px${p.count ? ';max-width:700px' : ''}">${LEGAL}</p>
</div>${p.count ? `\n<span class="t-count" style="right:72px;bottom:72px">${p.count}</span>\n<span class="unsafe" style="right:0;bottom:0;width:220px;height:96px"></span>` : ''}
<script src="${R}brandbook/templates/templates.js"></script>
<script>if (/[?&]play\\b/.test(location.search)) setTimeout(() => document.querySelectorAll('svg.ap-scheme').forEach(s => s.classList.add('is-playing')), 600)</script>
</body>
</html>
`
}

/* ---------- Write ---------- */
const OUT = resolve(ROOT, 'campaign/social')
const manifest = []
for (const dir of ['product', 'data']) {
  await mkdir(resolve(OUT, dir), { recursive: true })
  for (const f of await readdir(resolve(OUT, dir))) if (f.endsWith('.html')) await rm(resolve(OUT, dir, f))
}
for (const p of P) {
  await writeFile(resolve(OUT, p.dir, `${p.id}.html`), await page(p))
  manifest.push({ html: `${p.dir}/${p.id}.html`, out: `../png/social/${p.dir}/${p.id}.png`, width: 1080, height: 1350, scale: 1 })
}
const MAN = resolve(OUT, 'manifest-product-data.json')
await writeFile(MAN, JSON.stringify(manifest, null, 2) + '\n')
console.log(`${P.length} posts → campaign/social/{product,data}/ · manifest ${MAN.replace(ROOT + '/', '')}`)

if (process.argv.includes('--png')) execFileSync('node', [resolve(ROOT, 'scripts/render.mjs'), 'batch', MAN], { stdio: 'inherit' })

/* ---------- Animated posts: record the scheme playing once, then hold its end state ---------- */
const MOTION = ['feature-batch-undo', 'feature-plan', 'feature-autonomy']
if (process.argv.includes('--mp4')) {
  const { chromium } = await import('playwright')
  const tmp = resolve(ROOT, 'campaign/png/social/product/.rec')
  await mkdir(tmp, { recursive: true })
  const browser = await chromium.launch()
  for (const id of MOTION) {
    const ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, recordVideo: { dir: tmp, size: { width: 1080, height: 1350 } } })
    const page = await ctx.newPage()
    const t0 = Date.now()
    await page.goto(pathToFileURL(resolve(OUT, 'product', `${id}.html`)).href, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    // freeze the scheme on its first frame, hold it, then play once; the cut starts on the frozen frame
    const dur = await page.evaluate(() => {
      const s = document.querySelector('svg.ap-scheme'); s.classList.add('is-playing')
      const anims = s.getAnimations({ subtree: true }); anims.forEach(a => a.pause())
      return Math.max(...anims.map(a => a.effect.getComputedTiming().endTime))
    })
    await page.waitForTimeout(150)
    const lead = (Date.now() - t0) / 1000
    const hold = 3000, still = 400
    await page.waitForTimeout(still)
    await page.evaluate(() => document.querySelector('svg.ap-scheme').getAnimations({ subtree: true }).forEach(a => a.play()))
    await page.waitForTimeout(dur + hold + 200)
    const video = page.video(); await ctx.close()
    const webm = await video.path()
    const len = Math.min(10, Math.max(6, (still + dur + hold) / 1000))
    const out = resolve(ROOT, `campaign/png/social/product/${id}.mp4`)
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-ss', String(lead), '-i', webm, '-t', String(len),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', '-an', out])
    console.log(`ok  ${out.replace(ROOT + '/', '')}  ${len.toFixed(1)}s (scheme ${(dur / 1000).toFixed(1)}s + ${hold / 1000}s hold)`)
  }
  await browser.close()
  await rm(tmp, { recursive: true, force: true })
}
