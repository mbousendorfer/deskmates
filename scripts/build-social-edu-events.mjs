#!/usr/bin/env node
/**
 * build-social-edu-events.mjs — Social v3 (BRAND.md §10.2.1): the Education & opinion, Events & community and Agents
 * families, built on the kit (campaign/social/kit/, scripts/lib-social.mjs). Patterns follow
 * scripts/build-social-reference.mjs.
 *
 *   node scripts/build-social-edu-events.mjs                 # HTML in campaign/social/{education,events,agents}/ + manifest
 *   node scripts/build-social-edu-events.mjs --png [ids]     # + PNGs (poster frame) in campaign/png/social/<family>/ + contrast audit
 *   node scripts/build-social-edu-events.mjs --mp4 [ids]     # + the seamless MP4 loops and their poster PNGs
 *   node scripts/build-social-edu-events.mjs --clean         # delete renders in those folders that no post produces
 *   ids: post ids like ladder-01 or instagram-nova (any number)
 *
 * Words: copy/social-edu-events.md (captions, alt text). Edit here, not in the generated HTML.
 * Bases by family (BRAND.md §10.2.1): education and events on light (sv--light), agents on navy (ap-navy); quotes
 * alternate; profile surfaces on navy (archetype table).
 *
 * Local additions to the kit (kept in LOCAL below, not in the kit): formats launch 1200 × 1200, avatar 400 × 400 and
 * banner 2560 × 1440 (type sizes from §10.2.1 by proportion); the story's unsafe bands; a line that draws in the loop
 * (.draw, periodic like the kit's steps); the team row with names (.r6) and the org chart; card pieces (segmented
 * control, 50-square grid, key caps, limits rows, week grid, clips); the orange button label in --ap-night-2 on every
 * ground (white on orange is 2.9:1 and fails the 4.5:1 body rule measured by the audit).
 */
import { writeFile, mkdir, readdir, unlink } from 'node:fs/promises'
import { resolve, dirname, join } from 'node:path'
import { ROOT, LEGAL, DEPT, NAME, head, mark, markSrc, netSprite, net, wordmark, renderPng, recordLoop, audit, close } from './lib-social.mjs'

const OUT = resolve(ROOT, 'campaign/social')
const PNG = resolve(ROOT, 'campaign/png/social')
const R = '../../../' // campaign/social/<family>/ → repo root
const ORDER = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno']

const AG = {
  nova: { own: 'On her own', a: 'Shipping questions, spam, shipping refunds up to €15', b: 'Complaints, exchanges and reviews, with the reply drafted', c: ['Always you', 'Press, legal, safety, injuries'], quote: 'I’ll answer the shipping questions. The journalist is yours.', ig: ['I’ll answer the shipping questions.', 'The journalist is yours.'] },
  atlas: { own: 'On its own', a: 'Moving a post to a better slot the same day', b: 'Next week’s plan, recycled winners, drafts for empty slots', c: ['Always you', 'Anything that names a competitor'], quote: 'I can’t mention the Ridge 40L: it isn’t announced.', ig: ['Your week, drafted by Thursday.', 'You approve it once.'] },
  iris: { own: 'On her own', a: 'The morning brief at 07:00, alerts when a number moves', b: 'The weekly report before it goes to your boss', c: ['Never', 'Shares numbers beyond you and your approver'], quote: 'The brief is on your Desk at 07:00. I report to you. Literally.', ig: ['The brief lands at 07:00.', 'Before your coffee does.'] },
  echo: { own: 'On her own', a: 'Tagging mentions, flagging competitor moves', b: 'Trends for Atlas, negative spikes, creators worth a look', c: ['Always you', 'Any public answer to a competitor'], quote: 'I read the feed so you get the conclusion.', ig: ['I read the feed.', 'You get the conclusion.'] },
  sage: { own: 'On its own', a: 'Moving campaign tasks between agents', b: 'Campaign plans with one number goal, cadence changes', c: ['Always you', 'The editorial pillars'], quote: 'Give me the goal. I’ll give you the plan, and who does what.', ig: ['Give me the goal.', 'I’ll give you the plan.'] },
  juno: { own: 'On her own', a: 'Caption fixes, framing, the brand kit', b: 'Clips with the reason for each, language versions, hook trials', c: ['Always you', 'Changing words in someone’s voice'], quote: 'Your 52-minute live, cut into clips. Each one comes with its reason.', ig: ['One video in.', 'Clips for every network out.'] },
}

/* ---------- Local CSS: additions to the kit for these families (see header) ---------- */
const LOCAL = `
  .sv { --u: calc(var(--k) * 1px); }
  .sv[data-format="launch"] { --w: 1200; --h: 1200; --m: 80px; --t-display: 112px; --t-lead: 38px; --t-label: 30px; --t-small: 26px; --t-legal: 20px; --t-wm: 36px; --ap-depth-perspective: 1900px; }
  .sv[data-format="avatar"] { --w: 400; --h: 400; --m: 0px; --t-wm: 52px; }
  .sv[data-format="banner"] { --w: 2560; --h: 1440; --m: 0px; --t-display: 76px; --t-lead: 34px; --t-small: 28px; --t-legal: 24px; --t-wm: 56px; --ap-depth-perspective: 4200px; }
  .sv[data-format="story"] .sv-safe { top: 250px; bottom: 340px; }
  .sv--light .sv-legal, .sv--light .sv-count { color: var(--ap-grey-100); }
  .sv .sv-btn { color: var(--ap-night-2); }
  .sv-legal { max-width: 620px; }
  .ap-navy .soft { color: var(--ap-ink-2); }
  .sv.ap-navy.ink-legal .sv-legal { color: var(--ap-ink); } /* legal line over an aurora edge: grey-40 drops under 4.5:1 */
  .sv-top { min-height: 56px; }
  .sv-top .sv-lock { font-size: 30px; }

  /* text layer pieces */
  .kicker { font-size: var(--t-label); font-weight: 600; color: var(--ap-grey-80); }
  .ap-navy .kicker { color: var(--ap-ink-2); }
  .handle { font-size: var(--t-small); font-weight: 600; color: var(--ap-grey-80); }
  .cta { display: flex; align-items: center; gap: 28px; }
  .cta .sv-btn { --k: 1.6; height: 72px; font-size: 28px; padding: 0 30px; border-radius: 16px; }
  .cta .note { font-size: var(--t-small); font-weight: 600; color: var(--ap-grey-100); }
  .ap-navy .cta .note { color: var(--ap-ink); }

  /* the team row with names, and the org chart (BRAND.md §6.3: department order, never a circle, never with Claire) */
  .r6 { display: flex; gap: var(--gap); transform-style: preserve-3d; }
  .r6i { position: relative; width: var(--size); height: var(--size); flex: none; }
  .r6i > .sv-hover { position: absolute; inset: 0; }
  .r6i svg { position: relative; width: 100%; height: 100%; overflow: visible; }
  .r6i .sv-mark__glow { filter: blur(calc(var(--size) * .16)); opacity: .5; }
  .r6n { position: absolute; top: calc(100% + var(--size) * .26); left: 50%; translate: -50% 0; text-align: center; white-space: nowrap; line-height: 1.15; }
  .r6n b { display: block; font-size: var(--nm); font-weight: 700; }
  .r6n span { display: block; margin-top: .2em; font-size: calc(var(--nm) * .8); font-weight: 600; } /* grey-100 / grey-10: agent ink over the aurora is under 4.5:1 */
  .org { position: relative; }
  .org-top { position: absolute; left: 0; right: 0; top: 0; display: flex; justify-content: center; align-items: center; }
  .you { display: inline-flex; align-items: center; height: 2.1em; padding: 0 1.05em; border-radius: 99px; font-weight: 700; background: var(--ap-grey-100); color: var(--ap-white); }
  .ap-navy .you { background: var(--ap-ink); color: var(--ap-night); }
  .claire { position: absolute; left: calc(50% + var(--cl, 110px)); display: inline-flex; align-items: center; gap: .5em; white-space: nowrap; line-height: 1.15; font-size: calc(var(--nm) * .95); }
  .claire img { width: 1.8em; height: 1.8em; }
  .claire b { display: block; font-weight: 700; } .claire i { display: block; font-style: normal; font-weight: 600; font-size: .8em; color: var(--ap-grey-80); }
  .ap-navy .claire i { color: var(--ap-ink); }
  .org-w { position: absolute; left: 0; top: 0; overflow: visible; }
  .org-w .w { fill: none; stroke: var(--ap-grey-20); stroke-width: 2.5; stroke-linejoin: round; }
  .ap-navy .org-w .w { stroke: rgba(214, 218, 224, .22); }
  .org-w .sv-pulse { fill: none; stroke: var(--c); stroke-width: 5; stroke-linecap: round; }
  .ap-navy .org-w .sv-pulse { stroke: var(--ink); }

  /* card pieces (sizes follow --k through --u) */
  .c { display: grid; gap: calc(14 * var(--u)); }
  .who { display: flex; align-items: center; gap: calc(12 * var(--u)); }
  .who .sv-tile { --ts: 36px; }
  .who > .end { margin-left: auto; }
  .sv-card { --u: calc(var(--k) * 1px); }
  .sk { display: grid; gap: calc(10 * var(--u)); }
  .sk .sv-sk { height: calc(9 * var(--u)); }
  .rs { display: flex; align-items: center; justify-content: flex-end; gap: calc(8 * var(--u)); flex: none; width: calc(100 * var(--u)); }
  .ghost { display: inline-flex; align-items: center; height: calc(36 * var(--u)); padding: 0 calc(14 * var(--u)); border-radius: calc(10 * var(--u)); border: calc(1.5 * var(--u)) solid var(--ap-grey-20); font-size: calc(15 * var(--u)); font-weight: 600; color: var(--ap-grey-100); white-space: nowrap; }
  .sv-card .sv-btn { height: calc(36 * var(--u)); font-size: calc(15 * var(--u)); padding: 0 calc(14 * var(--u)); }
  .btns { display: flex; gap: calc(10 * var(--u)); align-items: center; }
  .ico { width: calc(22 * var(--u)); height: calc(22 * var(--u)); flex: none; color: var(--ap-grey-100); }
  .g50 { display: grid; grid-template-columns: repeat(10, 1fr); gap: calc(5 * var(--u)); }
  .g50 i { display: block; aspect-ratio: 1; border-radius: calc(4 * var(--u)); background: var(--c); }
  .g50 i.e { background: var(--ap-grey-10); }
  .seg { position: relative; display: inline-flex; gap: calc(2 * var(--u)); padding: calc(3 * var(--u)); border-radius: 99px; background: var(--ap-grey-10); margin-left: auto; flex: none; }
  .seg > span { position: relative; display: grid; place-items: center; height: calc(26 * var(--u)); padding: 0 calc(11 * var(--u)); border-radius: 99px; font-size: calc(13 * var(--u)); font-weight: 600; color: var(--ap-grey-100); }
  .seg > span.on { background: var(--ap-grey-100); color: var(--ap-white); }
  .chart { display: block; width: 100%; height: auto; overflow: visible; }
  .chart .base { stroke: var(--ap-grey-20); stroke-width: 2; }
  .chart .ln { fill: none; stroke: var(--c); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
  .chart .tgt { stroke: var(--ap-grey-80); stroke-width: 2; stroke-dasharray: 6 6; }
  .chart .bar { fill: var(--ap-grey-20); } .chart .bar.on { fill: var(--c); }
  .chart .dot { fill: var(--c); }
  .chart text { font-family: var(--ap-font); font-size: 13px; font-weight: 600; fill: var(--ap-grey-100); }
  .keys { display: flex; gap: calc(10 * var(--u)); }
  .key { display: grid; justify-items: center; gap: calc(6 * var(--u)); font-size: calc(12 * var(--u)); font-weight: 600; color: var(--ap-grey-80); }
  .key b { display: grid; place-items: center; width: calc(40 * var(--u)); height: calc(40 * var(--u)); border-radius: calc(9 * var(--u)); border: calc(1.5 * var(--u)) solid var(--ap-grey-20); font-size: calc(18 * var(--u)); font-weight: 700; color: var(--ap-grey-100); }
  .q-in { font-size: calc(23 * var(--u)); font-weight: 700; line-height: 1.3; letter-spacing: -0.01em; text-wrap: pretty; }
  .unsure { text-decoration: underline; text-decoration-color: var(--ap-amber); text-decoration-thickness: calc(3 * var(--u)); text-underline-offset: calc(6 * var(--u)); }
  .note { font-size: calc(13 * var(--u)); font-weight: 600; color: var(--ap-grey-80); }
  .lim { display: flex; align-items: center; gap: calc(12 * var(--u)); font-size: calc(15 * var(--u)); font-weight: 600; color: var(--ap-grey-100); }
  .lim b { font-weight: 700; white-space: nowrap; }
  .arrow { width: calc(18 * var(--u)); height: calc(18 * var(--u)); flex: none; color: var(--ap-grey-80); }
  .wk { display: grid; grid-template-columns: repeat(7, 1fr); gap: calc(6 * var(--u)); }
  .wk > div { display: grid; gap: calc(6 * var(--u)); align-content: start; }
  .wk p { font-size: calc(12 * var(--u)); font-weight: 600; color: var(--ap-grey-80); text-align: center; }
  .wk span { display: grid; place-items: center; height: calc(34 * var(--u)); border-radius: calc(8 * var(--u)); background: var(--ap-grey-10); }
  .wk span .sv-net { width: calc(16 * var(--u)); height: calc(16 * var(--u)); }
  .wk span.open { background: transparent; border: calc(1.5 * var(--u)) dashed var(--ap-grey-20); }
  .tabs { display: flex; gap: calc(18 * var(--u)); border-bottom: 1px solid var(--ap-grey-20); }
  .tabs span { padding-bottom: calc(10 * var(--u)); font-size: calc(14 * var(--u)); font-weight: 600; color: var(--ap-grey-80); white-space: nowrap; }
  .tabs span.on { color: var(--ap-grey-100); font-weight: 700; box-shadow: inset 0 calc(-2.5 * var(--u)) 0 var(--ap-grey-100); }
  .tab8 { display: flex; align-items: center; gap: calc(10 * var(--u)); }
  .tab8 .sv-net { width: calc(22 * var(--u)); height: calc(22 * var(--u)); }
  .clip { width: calc(110 * var(--u)); height: calc(196 * var(--u)); padding: calc(8 * var(--u)); display: grid; grid-template-rows: 1fr auto; gap: calc(8 * var(--u)); }
  .clip .vid { position: relative; border-radius: calc(10 * var(--u)); background: var(--agent-juno-dark-wash); overflow: hidden; }
  .clip .vid .sv-net { position: absolute; left: calc(8 * var(--u)); top: calc(8 * var(--u)); }
  .clip .cc { position: absolute; left: calc(10 * var(--u)); right: calc(10 * var(--u)); bottom: calc(12 * var(--u)); display: grid; justify-items: center; gap: calc(5 * var(--u)); }
  .clip .cc i { display: block; height: calc(6 * var(--u)); border-radius: 9px; background: var(--ap-white); }
  .clip .bar { height: calc(5 * var(--u)); border-radius: 9px; background: var(--ap-grey-10); position: relative; overflow: hidden; }
  .clip .bar i { position: absolute; inset: 0; border-radius: 9px; background: var(--agent-juno); }
  .tl { position: relative; height: calc(30 * var(--u)); border-radius: calc(8 * var(--u)); background: var(--ap-grey-10); }
  .tl i { position: absolute; top: 0; bottom: 0; border-radius: calc(8 * var(--u)); background: var(--c); }

  /* a line that draws once per loop: in at --on, out with the steps (68% later); periodic like the kit's steps */
  .draw { stroke-dasharray: 1 1; stroke-dashoffset: 0; }
  @media (prefers-reduced-motion: no-preference) {
    .sv-loop .draw { animation: lx-draw var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .12) - 1) * var(--ap-loop)); }
  }
  @keyframes lx-draw {
    0% { stroke-dashoffset: 1; opacity: 1; animation-timing-function: var(--ap-ease); }
    14% { stroke-dashoffset: 0; }
    68% { stroke-dashoffset: 0; opacity: 1; animation-timing-function: var(--ap-ease); }
    72% { stroke-dashoffset: 0; opacity: 0; }
    72.1%, 100% { stroke-dashoffset: 1; opacity: 0; }
  }
`

/* ---------- Pieces ---------- */
const lock = (a, dark) => `<span class="sv-lock is-${a}"><img src="${markSrc(a, { root: R, dark })}" alt=""><b>${NAME(a)}</b><span>${DEPT[a]}</span></span>`
const tileImg = (a, ts) => `<span class="sv-tile is-${a}"${ts ? ` style="--ts:${ts}px"` : ''}><img src="${markSrc(a, { root: R })}" alt=""></span>`
const mk = a => `<img class="sv-mk" src="${markSrc(a, { root: R })}" alt="">`
const legal = `<p class="sv-legal">${LEGAL}</p>`
const count = (n, of) => `<span class="sv-count">${n} of ${of}</span>`
const step = (on, html, cls = '') => `<span class="sv-step ${cls}" style="--on:${on}">${html}</span>`
const sk = (...ls) => `<div class="sk">${ls.map((l, i) => `<i class="sv-sk${i ? '' : ' sv-sk--1'}" style="--l:${l}%"></i>`).join('')}</div>`
const who = (a, title, meta, right = '') => `<div class="who">${tileImg(a)}<div><p class="sv-title">${title}</p><p class="sv-meta is-${a}">${meta}</p></div>${right ? `<span class="end">${right}</span>` : ''}</div>`
const ICO = {
  lock: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
}

// A floating card on its own plane (one lean per post: pass the same signs to every card of a post)
const card = ({ x, y, dy, ov, fit, k, w, rx = 10, ry = 16, rz = -3, z, zpx, fy = -14, fx = 0, ph = 0, halo = '', cls = '', body }) =>
  `<div class="sv-plane"${dy != null ? ` data-dy="${dy}"` : ''}${ov != null ? ` data-ov="${ov}"` : ''}${fit ? ' data-fit' : ''} style="left:${x}px;top:${y ?? 0}px;width:${w}px;--rx:${rx}deg;--ry:${ry}deg;--rz:${rz}deg"><div class="sv-z"${z ? ` data-z="${z}"` : ''} style="width:100%${zpx != null ? `;--z:${zpx}px` : ''}"><div class="sv-float" style="--fy:${fy}px;--fx:${fx}px;--ph:${ph}">${halo ? `<i class="sv-halo is-${halo}"></i>` : ''}<div class="sv-card ${cls}"${k ? ` style="--k:${k}"` : ''}>${body}</div></div></div></div>`

// The six in department order, with names under them when there is room
const row6 = ({ dark, size = 104, gap = 44, nm = 0, uid = '', sig = .06 }) => `<div class="r6" style="--size:${size}px;--gap:${gap}px;--nm:${nm}px">${ORDER.map((a, i) =>
  `<div class="r6i is-${a}"><div class="sv-sig sv-hover" style="--sig:${(sig + i * .035).toFixed(3)};--ph:${(i / 6).toFixed(3)};--hy:-10px"><i class="sv-mark__glow"></i>${mark(a, { dark, uid })}</div>${nm ? `<p class="r6n"><b>${NAME(a)}</b><span>${DEPT[a]}</span></p>` : ''}</div>`).join('')}</div>`

// The org chart: You on top, Claire beside You, the six below; pulses run up the connectors to You (they report to you)
function org({ dark, size = 104, gap = 44, nm = 24, you = 30, drop = 64, uid = '' }) {
  const W = 6 * size + 5 * gap, top = Math.round(you * 2.1), bus = top + drop, rowY = bus + drop * .8
  const cx = i => i * (size + gap) + size / 2
  const wires = ORDER.map((a, i) => `M${cx(i)} ${rowY - 6}V${bus}H${W / 2}V${top}`)
  return `<div class="org" style="width:${W}px;height:${rowY + size + nm * 2.8}px;--nm:${nm}px;--cl:${you * 2}px">
    <svg class="org-w" width="${W}" height="${rowY}" viewBox="0 0 ${W} ${rowY}" aria-hidden="true">${wires.map(d => `<path class="w" d="${d}"/>`).join('')}${wires.map((d, i) => `<path class="sv-pulse is-${ORDER[i]}" d="${d}" pathLength="100" style="--ph:${(i / 6).toFixed(3)};--n:1"/>`).join('')}</svg>
    <div class="org-top" style="height:${top}px"><span class="you" style="font-size:${you}px">You</span><span class="claire"><img src="${markSrc('claire', { root: R, dark })}" alt=""><span><b>Claire</b><i>Head of Brand</i></span></span></div>
    <div style="position:absolute;left:0;top:${rowY}px">${row6({ dark, size, gap, nm, uid })}</div>
  </div>`
}

/* ---------- Lights (BRAND.md §10.2.1 recipes) ---------- */
const glow = (a, { x, y, s, e, al, b, ph = 0, dx = 40, dy = -28, ds, hot, steel }) =>
  `<i class="sv-glow${hot ? ' sv-glow--hot' : ''}${steel ? ' sv-glow--steel' : ''}${a ? ` is-${a}` : ''}" style="--x:${x}%;--y:${y}%;--s:${s}px${e ? `;--e:${e}` : ''}${al != null ? `;--a:${al}` : ''}${b ? `;--b:${b}px` : ''};--ph:${ph};--dx:${dx}px;--dy:${dy}px${ds ? `;--ds:${ds}` : ''}"></i>`
// one agent on navy: base large, hot core smaller (keep text off it), steel counter-light opposite. On light: the agent's
// -light alone at full strength (it is already a pastel), behind the cards, so the rest of the ground stays canvas; no
// -tint core (BRAND.md §10.2.1)
const solo = (a, dark, { x = 70, y = 72, s = 1400, cx, cy, cs, sx = 0, sy = 4, extra = '' } = {}) => dark
  ? glow(a, { x, y, s, al: .62, dx: -40, dy: 30 }) + glow(a, { x: cx ?? x, y: cy ?? y, s: cs ?? Math.round(s * .4), al: .55, b: 90, ph: .25, ds: 1.12, hot: 1 })
    + glow('', { x: sx, y: sy, s: 1000, al: .4, ph: .6, dx: 30, dy: 20, steel: 1 }) + extra + '<div class="sv-vignette"></div>'
  : glow(a, { x, y, s, al: 1, b: 90, dx: -40, dy: 30 }) + extra
// the team light: the six in department order on a tilted band, restrained (α .42 on navy, half --ap-glow-alpha-light
// on canvas, set in the kit), never a second hot band: a breath of the six, not a rainbow
const aurora = (dark, { x = 50, y = 72, s = 1800, r = -10, b = 70, steel = [6, 2], al = dark ? .42 : 0 } = {}) =>
  `<div class="sv-aurora" style="--x:${x}%;--y:${y}%;--s:${s}px;--r:${r}deg;--b:${b}px${al ? `;--ap-glow-alpha:${al}` : ''}">${ORDER.map((a, i) => `<i class="is-${a}" style="--ph:${(i / 6).toFixed(3)}"></i>`).join('')}</div>`
  + (dark ? glow('', { x: steel[0], y: steel[1], s: 1100, al: .42, ph: .5, steel: 1 }) + '<div class="sv-vignette"></div>' : '')

/* ---------- Card bodies (the scheme vocabulary, BRAND.md §8.3: one real line plus labels) ---------- */
const B = {
  inbox: (rows = [['instagram', 1, .13], ['tiktok', 1, .17], ['linkedin', 0], ['facebook', 1, .21], ['youtube', 0]]) =>
    rows.map(([n, done, on]) => `<div class="sv-row">${net(n)}<i class="sv-sk${done ? '' : ' sv-sk--1'}" style="--l:${done ? 62 : 80}%"></i><span class="rs">${done ? `${step(on, mk('nova'))}${step((on + .02).toFixed(2), 'Sent', 'sv-pill sv-pill--ok')}` : ''}</span></div>`).join(''),
  needs: (n = 'linkedin', on = .26) => `<p class="sv-title">Needs you</p><div class="sv-row">${net(n)}<i class="sv-sk sv-sk--1" style="--l:70%"></i>${step(on, 'Always you', 'sv-pill sv-pill--you')}</div>`,
  draft: a => `${who(a, NAME(a), DEPT[a], '<span class="sv-pill">Draft</span>')}${sk(92, 84, 70, 46)}`,
  why: () => `<p class="sv-title">Why you’re seeing this</p>
    <div class="why"><p>Rule</p><i class="sv-sk" style="--l:88%"></i><p>Confidence</p><span class="conf"><i class="sv-write" style="--on:.2"></i></span><p>Sources</p><b>Order #48102 · Shopify</b></div>`,
  msgs: (nets = ['instagram', 'facebook', 'tiktok', 'instagram']) => nets.map((n, i) => `<div class="sv-row">${net(n)}<i class="sv-sk${i ? '' : ' sv-sk--1'}" style="--l:${[74, 60, 68, 52][i]}%"></i>${step((.12 + i * .03).toFixed(2), mk('nova'))}</div>`).join(''),
  batch: () => `${who('nova', '4 similar replies', 'Nova · Draft')}${sk(90, 76)}<div class="btns">${step(.26, 'Send 4 ready', 'sv-btn')}<span class="ghost">Review</span></div>`,
  published: () => `${who('atlas', 'Atlas', 'Published')}${[['instagram', .14], ['tiktok', .18], ['linkedin', .22]].map(([n, on]) => `<div class="sv-row">${net(n)}<i class="sv-sk" style="--l:70%"></i>${step(on, 'Sent', 'sv-pill sv-pill--ok')}</div>`).join('')}`,
  undo: () => `<p class="sv-title">Activity</p><div class="sv-row">${mk('atlas')}<i class="sv-sk sv-sk--1" style="--l:60%"></i><span class="ghost">Undo</span><span class="note">9 min left</span></div>`,
  grid50: (a = 'nova') => `<div><p class="sv-title">46 of 50 approved unchanged</p><p class="note">Nova’s complaint replies · Fernway demo</p></div><div class="g50 is-${a}">${Array.from({ length: 50 }, (_, i) => `<i${i >= 46 ? ' class="e"' : ''}></i>`).join('')}</div>`,
  ask: () => `<p class="sv-title">Complaint replies</p><div class="who"><span class="sv-pill">Draft</span>${ICO.arrow}<span class="sv-pill sv-pill--agent is-nova">Act</span></div><div class="btns">${step(.24, 'Allow', 'sv-btn')}<span class="ghost">Try for a week</span><span class="ghost">Not yet</span></div>`,
  locked: rows => `<div class="who">${ICO.lock}<p class="sv-title">Always you</p></div>${rows.map(([a, t], i) => `<div class="sv-row">${a === 'you' ? '<span class="sv-pill sv-pill--you">You</span>' : tileImg(a)}<span class="sv-text">${t}</span>${step((.14 + i * .04).toFixed(2), ICO.lock, 'push')}</div>`).join('')}`,
  you: (dark) => `<div class="who"><span class="sv-pill sv-pill--you">You</span><span class="claire-in">${tileImg('claire')}<span><b>Claire</b><i>Head of Brand</i></span></span></div>`,
  autonomy: () => [['echo', 'Competitor moves', 0], ['nova', 'Complaint replies', 1], ['atlas', 'Moving a post', 2]].map(([a, t, on], i) =>
    `<div class="sv-row">${tileImg(a)}<span class="sv-text">${t}</span><span class="seg">${['Suggest', 'Draft', 'Act'].map((s, j) => `<span${j === on ? ' class="on"' : ''}>${s}</span>`).join('')}</span>${step((.14 + i * .05).toFixed(2), '', 'sv-tick')}</div>`).join(''),
  spike: (title = 'Competitor price cut', meta = 'Echo · Spotted') => `${who('echo', title, meta)}<svg class="chart is-echo" viewBox="0 0 320 120" aria-hidden="true"><line class="base" x1="0" y1="112" x2="320" y2="112"/><polyline class="ln draw" pathLength="1" style="--on:.1" points="0,96 40,92 80,98 120,90 160,94 200,88 232,30 262,84 290,88 320,86"/><circle class="dot sv-step" style="--on:.22;transform-origin:232px 30px" cx="232" cy="30" r="8"/></svg>`,
  moves: () => `${who('echo', '3 moves ready', 'Echo · Suggest')}${['nova', 'atlas', 'echo'].map((a, i) => `<div class="sv-row">${tileImg(a)}<i class="sv-sk${i ? '' : ' sv-sk--1'} sv-write" style="--l:${[80, 66, 72][i]}%;--on:${(.16 + i * .04).toFixed(2)}"></i></div>`).join('')}`,
  bars: (title = 'Reach, last 7 days', meta = 'Fernway demo') => `<div><p class="sv-title">${title}</p><p class="note">${meta}</p></div><svg class="chart is-iris" viewBox="0 0 320 130" aria-hidden="true"><line class="base" x1="0" y1="126" x2="320" y2="126"/>${[52, 64, 48, 70, 62, 76, 112].map((h, i) => `<rect class="bar${i === 6 ? ' on sv-step' : ''}" ${i === 6 ? 'style="--on:.16;transform-origin:center bottom;transform-box:fill-box" ' : ''}x="${i * 46 + 4}" y="${124 - h}" width="34" height="${h}" rx="6"/>`).join('')}</svg>`,
  brief: (n = 4) => `<div class="who">${tileImg('iris')}<div><p class="sv-title">Morning brief</p><p class="sv-meta is-iris">Iris · <span class="sv-time">07:00</span></p></div></div>${sk(94, 86, 58)}<div class="who"><span class="sv-pill">Needs you ${n}</span>${step(.24, 'Ready', 'sv-pill sv-pill--ok')}</div>`,
  tabs: () => `<div class="tabs"><span class="on">Needs you 3</span><span>Worth a look</span><span>Good news</span></div>${['nova', 'atlas', 'echo'].map((a, i) => `<div class="sv-row">${tileImg(a)}<i class="sv-sk${i ? '' : ' sv-sk--1'}" style="--l:${[78, 64, 70][i]}%"></i>${step((.14 + i * .04).toFixed(2), '', 'sv-tick')}</div>`).join('')}`,
  done: () => `<div class="who"><p class="sv-title">Needs you</p><span class="sv-pill">0</span></div>${['nova', 'iris', 'echo'].map((a, i) => `<div class="sv-row">${tileImg(a)}<i class="sv-sk" style="--l:${[70, 56, 64][i]}%"></i>${step((.12 + i * .05).toFixed(2), '', 'sv-tick')}</div>`).join('')}`,
  keys: () => `<p class="sv-title">Focus</p><div class="keys">${[['A', 'Approve'], ['E', 'Edit'], ['R', 'Reject'], ['S', 'Snooze'], ['C', 'Claire']].map(([k, w]) => `<span class="key"><b>${k}</b>${w}</span>`).join('')}</div>`,
  quote: (html, note) => `${who('nova', 'Nova', 'Community')}<p class="q-in">${html}</p><p class="note">${note}</p>`,
  limits: () => `<div class="who">${tileImg('nova')}<div><p class="sv-title">Limits</p><p class="note">Nova · Fernway demo</p></div></div><div class="sv-row lim">${ICO.lock}Public replies<b>200 a day</b></div><div class="sv-row lim">${ICO.lock}Refunds<b>€300 a day</b></div>`,
  approved: () => `${who('atlas', 'Counter-post', 'Atlas · Draft', step(.2, 'Approved', 'sv-pill sv-pill--ok'))}${sk(90, 80, 52)}`,
  claire: () => `<div class="who">${tileImg('claire')}<div><p class="sv-title">Claire</p><p class="note">Head of Brand</p></div><span class="end">${step(.26, '', 'sv-tick')}</span></div><p class="q-in">Go. Keep it short.</p>`,
  suggestion: () => `${who('atlas', 'Counter-post', 'Atlas · Suggestion')}${sk(88, 76, 50)}<div class="who"><span class="sv-pill sv-pill--you">You</span><span class="note">publish it</span></div>`,
  holding: () => `${who('nova', 'Holding reply', 'Nova · Sent', step(.2, 'Sent', 'sv-pill sv-pill--ok'))}${sk(84, 60)}<div class="who">${ICO.arrow}<span class="sv-pill sv-pill--you">You</span><span class="note">with the context</span></div>`,
  tab8: (n, i) => `<div class="tab8">${net(n)}<i class="sv-sk${i ? '' : ' sv-sk--1'}" style="--l:${60 + (i * 7) % 30}%"></i></div>`,
  desk3: () => `<div class="who"><p class="sv-title">Needs you</p><span class="sv-pill">3</span></div>${['nova', 'atlas', 'echo'].map((a, i) => `<div class="sv-row">${tileImg(a)}<i class="sv-sk sv-sk--1 sv-write" style="--l:${[74, 58, 70][i]}%;--on:${(.2 + i * .05).toFixed(2)}"></i></div>`).join('')}`,
  week: () => `<div class="who">${tileImg('atlas')}<div><p class="sv-title">Next week</p><p class="sv-meta is-atlas">Atlas · Draft</p></div></div><div class="wk">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => `<div><p>${d}</p>${[['instagram', 'tiktok'], ['linkedin', 'instagram'], ['facebook', 'youtube'], ['tiktok', 'instagram'], ['linkedin', 'facebook'], ['instagram', 'tiktok'], ['youtube', 'instagram']][i].map((n, j) => `<span class="sv-step" style="--on:${(.1 + (i * 2 + j) * .012).toFixed(3)}">${net(n)}</span>`).join('')}${i === 4 ? '<span class="open"></span>' : ''}</div>`).join('')}</div>`,
  plan: () => `<div><p class="sv-title">14 posts · 5 networks</p><p class="note">Next week · Fernway demo</p></div><div class="btns">${step(.28, 'Approve plan', 'sv-btn')}<span class="ghost">Open</span></div>`,
  handoff: () => `${who('echo', 'Trend', 'Echo · Spotted')}${sk(86, 62)}<div class="who">${ICO.arrow}${step(.24, `${mk('atlas')}<span>To Atlas</span>`, 'sv-pill sv-pill--agent is-atlas to')}</div>`,
  target: () => `<div class="who">${tileImg('sage')}<div><p class="sv-title">Trail Week</p><p class="note">Goal · Fernway demo</p></div></div><svg class="chart is-sage" viewBox="0 0 320 130" aria-hidden="true"><line class="base" x1="0" y1="126" x2="320" y2="126"/><line class="tgt" x1="0" y1="40" x2="320" y2="40"/><text x="0" y="30">Goal</text><polyline class="ln draw" pathLength="1" style="--on:.12" points="0,118 50,108 100,100 150,84 200,70 250,48 300,26"/><circle class="dot sv-step" style="--on:.26;transform-origin:300px 26px" cx="300" cy="26" r="8"/></svg>`,
  owners: () => `${who('sage', 'Campaign plan', 'Sage · Draft')}${['atlas', 'nova', 'juno'].map((a, i) => `<div class="sv-row">${tileImg(a)}<i class="sv-sk sv-write" style="--l:${[76, 62, 70][i]}%;--on:${(.18 + i * .04).toFixed(2)}"></i></div>`).join('')}`,
  timeline: () => `<div class="who">${tileImg('juno')}<div><p class="sv-title">52-minute live</p><p class="sv-meta is-juno">Juno · 3 moments</p></div></div><div class="tl is-juno">${[[12, 7, .12], [46, 6, .16], [78, 8, .2]].map(([l, w, on]) => `<i class="sv-step" style="left:${l}%;width:${w}%;--on:${on}"></i>`).join('')}</div><div class="sv-rows">${[['06:14', .14], ['24:02', .18], ['40:37', .22]].map(([t, on], i) => `<div class="sv-row"><span class="sv-time">${t}</span><i class="sv-sk${i ? '' : ' sv-sk--1'} sv-write" style="--l:${[78, 64, 70][i]}%;--on:${on}"></i>${step((on + .04).toFixed(2), 'Reason', 'sv-pill')}</div>`).join('')}</div>`,
  clips: () => `<div class="clips">${['youtube', 'instagram', 'tiktok'].map((n, i) => `<div class="clip"><div class="vid">${net(n)}<div class="cc"><i style="width:86%"></i><i style="width:54%"></i></div></div><span class="bar"><i class="sv-write" style="--on:${(.16 + i * .05).toFixed(2)}"></i></span></div>`).join('')}</div>`,
  agenda: (rows) => rows.map(([t, a, what]) => `<div class="sv-row"><span class="sv-time">${t}</span>${a ? tileImg(a) : '<span class="you-s">You</span>'}<span>${what}</span></div>`).join(''),
}
// piece styles that only make sense with the bodies above
const CARDCSS = `
  .why { display: grid; grid-template-columns: calc(112 * var(--u)) 1fr; align-items: center; gap: calc(14 * var(--u)) calc(12 * var(--u)); font-size: calc(15 * var(--u)); font-weight: 600; }
  .why p { color: var(--ap-grey-80); } .why b { font-weight: 600; color: var(--ap-grey-100); }
  .why .conf { height: calc(10 * var(--u)); border-radius: 9px; background: var(--ap-grey-10); position: relative; overflow: hidden; }
  .why .conf i { position: absolute; inset: 0 14% 0 0; border-radius: 9px; background: var(--agent-nova); }
  .claire-in { display: inline-flex; align-items: center; gap: calc(10 * var(--u)); line-height: 1.15; }
  .claire-in b { display: block; font-size: calc(15 * var(--u)); font-weight: 700; } .claire-in i { display: block; font-style: normal; font-size: calc(12 * var(--u)); font-weight: 600; color: var(--ap-grey-80); }
  .push { margin-left: auto; display: grid; place-items: center; }
  .sv-pill.to { gap: calc(6 * var(--u)); } .sv-pill.to .sv-mk { width: calc(16 * var(--u)); height: calc(16 * var(--u)); }
  .clips { display: flex; gap: calc(10 * var(--u)); }
  .clip { border-radius: calc(12 * var(--u)); background: var(--ap-grey-05, var(--ap-canvas)); }
  .you-s { flex: none; width: calc(30 * var(--u)); text-align: center; font-size: calc(13 * var(--u)); font-weight: 700; }
  .sv-row .sv-time { flex: none; width: 3.4em; color: var(--ap-grey-80); }
`

/* ---------- The document ---------- */
const P = []
const doc = ({ title, cls, format, poster = .6, css = '', ground, stage = '', safe, extra = '' }) => `<!doctype html>
<html lang="en">
<head>
${head({ root: R, title })}
<!-- Built by scripts/build-social-edu-events.mjs with the Social v3 kit (campaign/social/kit/README.md). Edit the generator. -->
<style>${LOCAL}${CARDCSS}${css}</style>
</head>
<body class="sv ${cls}" data-format="${format}" data-poster="${poster}">
${netSprite()}
<div class="sv-ground" aria-hidden="true">${ground}</div>
<div class="sv-stage" aria-hidden="true">${stage}</div>
<div class="sv-grain" aria-hidden="true"></div>
<div class="sv-safe">${safe}</div>${extra}
<script>/* layout (local): cards with data-dy sit under the text block (bottom of .sv-lead + dy), data-ov puts a card
  over the previous one's bottom by ov px; then the data-dy cards move as one so the lowest projected bottom sits 56px above
  .limit (or the legal line); a data-fit card only moves up, to clear it by 28px; back cards that would then reach
  the text slide down under the front card. Measured on the projected (3D) boxes. */
document.fonts.ready.then(() => {
  const q = s => document.querySelector(s), box = el => el.getBoundingClientRect(), cardOf = p => p.querySelector('.sv-card')
  const a = q('.sv-safe .sv-lead'), lim = q('.sv-safe .limit') || q('.sv-legal')
  let prev = 0
  if (a) for (const p of document.querySelectorAll('[data-dy]')) { p.style.top = (p.dataset.ov != null ? prev - +p.dataset.ov : box(a).bottom + +p.dataset.dy) + 'px'; prev = box(cardOf(p)).bottom }
  const fit = (sel, gap, down) => { const ps = [...document.querySelectorAll(sel)]; if (!ps.length) return; let d = Math.max(...ps.map(p => box(cardOf(p)).bottom)) - (box(lim).top - gap); if (!down) d = Math.max(0, d); for (const p of ps) p.style.top = (parseFloat(p.style.top) - d) + 'px' }
  fit('[data-dy]', 56, true); fit('[data-fit]', 28, false)
  // the back cards never run under the text: if the stack is too tall, they slide further under the front card
  const ds = [...document.querySelectorAll('[data-dy]')]
  if (a && ds.length > 1) { const v = box(a).bottom + 24 - Math.min(...ds.map(p => box(cardOf(p)).top)); if (v > 0) for (const p of ds.slice(0, -1)) p.style.top = (parseFloat(p.style.top) + v) + 'px' }
})</script>
</body>
</html>
`
const SIZE = { portrait: [1080, 1350], square: [1080, 1080], story: [1080, 1920], wide: [1600, 900], launch: [1200, 1200], cover: [1128, 191], avatar: [400, 400], banner: [2560, 1440] }
const add = (path, { mp4 = false, format, ...o }) => {
  const [w, h] = SIZE[format]
  P.push({ path, id: path.split('/')[1], w, h, mp4, html: doc({ format, ...o }) })
}

/* ---------- Education & opinion: carousels (1080 × 1350, light) ----------
   Covers (n = 1): display 104, lead, one or two cards in depth over the team row (or the lead agent's big mark),
   MP4 loop. Inner slides: lockup top-right, display 92, lead, two cards stacked in depth on the lead agent's light. */
const H = (h, sub, { hs, ls } = {}) => `<h1 class="t-h sv-h"${hs ? ` style="font-size:${hs}px"` : ''}>${h}</h1>${sub ? `<p class="t-sub sv-lead"${ls ? ` style="font-size:${ls}px"` : ''}>${sub}</p>` : ''}`

function inner(key, series, n, of, s) {
  const a = s.agent, L = s.lean ?? (n % 2 ? 1 : -1)
  const lights = a ? solo(a, false, { x: L > 0 ? 38 : 62, y: 68, s: 1300 }) : aurora(false, { y: 74, s: 1800, r: -8 * L })
  add(`education/${key}-0${n}.html`, {
    format: 'portrait', title: `${series} · ${n} of ${of}`, cls: `sv--light${a ? ` is-${a}` : ''}`,
    css: `.sv-h { margin-top: 64px; font-size: 92px; max-width: 920px; } .sv-lead { margin-top: 24px; max-width: 880px; } .sv-legal { margin-top: auto; }${s.css || ''}`,
    ground: lights,
    stage: s.cards(L),
    safe: `<div class="sv-top">${wordmark()}${a ? lock(a, false) : `<span class="kicker">${series}</span>`}</div>${H(s.h, s.sub, s)}${legal}`,
    extra: count(n, of),
  })
}
function cover(key, series, of, s) {
  add(`education/${key}-01.html`, {
    format: 'portrait', mp4: true, title: `${series} · 1 of ${of}`, cls: `sv--light${s.agent ? ` is-${s.agent}` : ''}`,
    css: `.sv-h { margin-top: 72px; font-size: 104px; max-width: 940px; } .sv-lead { margin-top: 26px; max-width: 840px; font-size: 42px; } .sv-legal { margin-top: auto; }${s.css || ''}`,
    ground: s.ground, stage: s.stage,
    safe: `<div class="sv-top">${wordmark()}${s.agent ? lock(s.agent, false) : ''}</div>${H(s.h, s.sub, s)}${legal}`,
    extra: count(1, of),
  })
}
function end(path, title, n, of, h, sub, { format = 'portrait', mp4 = false } = {}) {
  add(path, {
    format, mp4, title: `${title} · ${n} of ${of}`, cls: 'sv--light',
    css: `.sv-h { margin-top: 64px; font-size: 104px; max-width: 940px; } .sv-lead { margin-top: 24px; max-width: 880px; } .cta { margin-top: auto; } .sv-legal { margin-top: 36px; }
      .chart-pl { left: 80px; top: 650px; width: 920px; --rx: 16deg; --ry: -8deg; --rz: 1deg; }`,
    ground: aurora(false, { y: 74, s: 1900, r: -8 }),
    stage: `<div class="sv-plane chart-pl"><div class="sv-z" style="--z:40px">${org({ dark: false, size: 104, gap: 46, nm: 24, you: 30 })}</div></div>`,
    safe: `<div class="sv-top">${wordmark()}</div>${H(h, sub)}<div class="cta"><span class="sv-btn">Try the live demo</span><span class="note">Link in the post</span></div>${legal}`,
    extra: count(n, of),
  })
}

// A pair of cards for an inner slide: back card (the work) and front card (what it means), leaning with L
const pair = (L, back, front, { by = 36, ov = 120, bw = 620, fw = 580, k = 1.85 } = {}) =>
  card({ x: L > 0 ? 50 : 1030 - bw, dy: by, k, w: bw, rx: 10, ry: 16 * L, rz: -3 * L, zpx: -160, fy: -12, body: back.body, cls: `c ${back.cls || ''}` })
  + card({ x: L > 0 ? 930 - fw : 150, dy: 0, ov, k, w: fw, rx: 8, ry: 12 * L, rz: -2 * L, zpx: 110, fy: -18, ph: .35, body: front.body, cls: `c ${front.cls || ''}` })
const one = (L, c, { dy = 60, w = 760, x, k = 2 } = {}) => card({ x: x ?? (L > 0 ? 100 : 220), dy, k, w, rx: 10, ry: 14 * L, rz: -2 * L, fy: -14, body: c.body, cls: `c ${c.cls || ''}` })

const SERIES = {
  ladder: ['The autonomy ladder', 7],
  autopilot: ['Why judgement calls come to you', 6],
  morning: ['Your morning is eight tabs', 6],
  checklist: ['Before you let an agent reply', 6],
}

function education() {
  /* The autonomy ladder */
  let [S, N] = SERIES.ladder
  cover('ladder', S, N, {
    h: 'The autonomy ladder: Suggest, Draft, Act.', sub: 'Every action an agent takes has one of three settings. You pick it, one action at a time.',
    ground: aurora(false, { y: 86, s: 1900, r: -10 }),
    stage: card({ x: 150, y: 690, w: 780, rx: 14, ry: -14, rz: 2, z: 'back', fy: -14, ph: .2, cls: 'c', body: B.autonomy() })
      + `<div class="sv-plane" style="left:84px;top:1050px;width:1000px;--rx:18deg;--ry:-14deg;--rz:-2deg"><div class="sv-z" style="--z:80px">${row6({ dark: false, size: 100, gap: 54 })}</div></div>`,
  })
  const L1 = [
    { agent: 'echo', h: 'Suggest: the agent proposes, you do it.', sub: 'Echo spots a competitor’s price cut and has three moves ready. You publish one, or none.',
      cards: L => pair(L, { body: B.spike() }, { body: B.moves() }, { k: 1.6 }) },
    { agent: 'nova', h: 'Draft: the agent prepares, you approve.', sub: 'Nova drafts the replies. Send 4 ready sends the ones she is sure of, and nothing else.',
      cards: L => pair(L, { body: B.msgs(), cls: 'sv-rows' }, { body: B.batch() }) },
    { agent: 'atlas', h: 'Act: the agent does it, within its limits.', sub: 'Atlas publishes and logs it in Activity. You can take it back while Undo shows its time.',
      cards: L => pair(L, { body: B.published() }, { body: B.undo() }) },
    { agent: 'nova', h: 'Agents ask to move up, with evidence.', sub: 'In the Fernway demo, you approved 46 of Nova’s last 50 complaint replies unchanged. You answer Allow, Try for a week or Not yet.',
      cards: L => pair(L, { body: B.grid50() }, { body: B.ask() }, { bw: 480, fw: 600 }) },
    { agent: 'atlas', h: 'Some actions stay with you.', sub: 'Press and safety for Nova, anything naming a competitor for Atlas, the editorial pillars for Sage.',
      cards: L => one(L, { body: B.locked([['nova', 'Press and safety'], ['atlas', 'Naming a competitor'], ['sage', 'The editorial pillars']]) }, { w: 700 }) },
  ]
  L1.forEach((s, i) => inner('ladder', S, i + 2, N, s))
  end('education/ladder-07.html', S, 7, 7, 'You set each action. You can take it back.', 'Run a Tuesday morning at Fernway, a fictional outdoor brand, with all six agents. In your browser, no sign-up.')

  /* Why judgement calls come to you */
  ;[S, N] = SERIES.autopilot
  cover('autopilot', S, N, {
    h: 'Why judgement calls come to you.', sub: 'Our six agents do the routine. Every call with judgement in it comes to a person.',
    ground: aurora(false, { y: 86, s: 1900, r: 8 }),
    stage: card({ x: 80, y: 640, w: 560, rx: 12, ry: 16, rz: -3, z: 'back', fy: -12, cls: 'c', body: B.approved() })
      + card({ x: 470, y: 800, w: 470, rx: 10, ry: 12, rz: -2, z: 'mid', fy: -18, ph: .35, cls: 'c', body: B.claire() })
      + `<div class="sv-plane" style="left:100px;top:1060px;width:1000px;--rx:18deg;--ry:16deg;--rz:2deg"><div class="sv-z" style="--z:60px">${row6({ dark: false, size: 96, gap: 56 })}</div></div>`,
  })
  ;[
    { agent: 'nova', h: 'Risky actions start on Draft.', sub: 'New workspaces start on Cautious. Each draft shows its reason, its rule, a confidence score and its sources.',
      cards: L => pair(L, { body: B.draft('nova') }, { body: B.why() }, { fw: 600 }) },
    { agent: 'atlas', h: 'Some actions never leave a person.', sub: '“Naming a competitor in public is always your call.” Atlas drafts the counter-post as a suggestion. You publish it.',
      cards: L => pair(L, { body: B.suggestion() }, { body: B.locked([['atlas', 'Naming a competitor in public']]) }, { fw: 600 }) },
    { agent: 'nova', h: 'Agents step back on their own.', sub: 'When you undo their work, they go back to drafting.',
      cards: L => one(L, { body: B.quote('“You undid 2 of my shipping refunds today. I’ll go back to drafting them until you say otherwise.”', 'Nova in the Fernway demo workspace') }, { w: 820, x: L > 0 ? 80 : 180 }) },
    { h: 'Limits sit on top of every setting.', sub: 'In the Fernway demo, Nova sends 200 public replies a day at most and refunds €300 a day at most.',
      cards: L => pair(L, { body: B.limits() }, { body: B.locked([['you', 'Press, legal, safety'], ['claire', 'What needs Claire']]) }, { bw: 520, fw: 500, k: 1.7 }) },
  ].forEach((s, i) => inner('autopilot', S, i + 2, N, s))
  end('education/autopilot-06.html', S, 6, 6, 'They report to you.', 'Run a Tuesday morning at Fernway, a fictional outdoor brand, and see what reaches you. In your browser, no sign-up.')

  /* Your morning is eight tabs */
  ;[S, N] = SERIES.morning
  const tabs8 = ['instagram', 'tiktok', 'linkedin', 'facebook', 'youtube', 'x', 'google', 'trustpilot']
  cover('morning', S, N, {
    h: 'Your morning is eight tabs.', sub: 'Inbox, calendar, reports, then a look at what the competition did overnight. Here is the same morning on one screen.',
    css: '.tabcard { padding: calc(12 * var(--u)) calc(16 * var(--u)); }',
    ground: aurora(false, { y: 88, s: 1900, r: -8 }),
    stage: `<div class="sv-plane" style="left:60px;top:700px;width:420px;--rx:12deg;--ry:18deg;--rz:-3deg">${tabs8.map((n, i) => `<div class="sv-z" style="left:${i * 14}px;top:${i * 50}px;width:100%;--z:${-300 + i * 40}px"><div class="sv-float" style="--fy:${-6 - i}px;--ph:${(i / 8).toFixed(3)}"><div class="sv-card tabcard">${B.tab8(n, i)}</div></div></div>`).join('')}</div>`
      + card({ x: 480, y: 760, w: 520, rx: 10, ry: 14, rz: -2, z: 'front', fy: -18, ph: .4, cls: 'c', body: B.desk3() }),
  })
  ;[
    { agent: 'iris', h: 'Iris writes the brief at 07:00.', sub: 'In the Fernway demo: Nova handled 142 conversations on her own overnight. Four need you this morning.',
      cards: L => pair(L, { body: B.bars('Conversations, overnight') }, { body: B.brief(4) }) },
    { h: 'The Desk sorts the day into three tabs.', sub: 'Needs you, Worth a look, Good news. Each tab shows its count, and one item opens at a time.',
      cards: L => one(L, { body: B.tabs() }, { w: 720 }) },
    { agent: 'nova', h: 'Similar items arrive as one batch.', sub: 'Send 4 ready sends only the replies Nova is sure of. One batch writes one line in Activity, with one Undo.',
      cards: L => pair(L, { body: B.msgs(['facebook', 'instagram', 'instagram', 'tiktok']), cls: 'sv-rows' }, { body: B.batch() }) },
    { h: 'Focus shows what needs you, one at a time.', sub: 'A approves, E edits, R rejects, S snoozes, C asks Claire. F opens Focus.',
      cards: L => pair(L, { body: B.done() }, { body: B.keys() }, { fw: 520 }) },
  ].forEach((s, i) => inner('morning', S, i + 2, N, s))
  end('education/morning-06.html', S, 6, 6, 'Ten minutes, then your first call.', 'Sam’s Tuesday at Fernway, a fictional outdoor brand, runs in your browser. No sign-up.')

  /* A checklist before you let an agent reply */
  ;[S, N] = SERIES.checklist
  cover('checklist', S, N, {
    agent: 'nova', h: 'A checklist before you let an agent reply.', sub: 'Four questions to ask any tool that writes to your customers, and how Nova answers each one.',
    css: '.sv-h { font-size: 96px; } .sv-lead { font-size: 40px; max-width: 760px; } .big { left: 500px; top: 690px; --size: 760px; --sig: .08; --hy: -16px; }',
    ground: solo('nova', false, { x: 26, y: 62, s: 1400 }),
    stage: `<div class="sv-mark sv-sig sv-hover is-nova big"><i class="sv-mark__glow"></i>${mark('nova')}</div>`
      + card({ x: 60, dy: 40, w: 560, rx: 10, ry: 18, rz: -4, z: 'mid', fy: -14, ph: .15, cls: 'c sv-rows', body: B.inbox() }),
  })
  ;[
    { agent: 'nova', h: 'Can you see why it wrote that?', sub: 'Each draft shows Nova’s reason, the Playbook rule, a confidence score and the sources, like Order #48102 · Shopify.',
      cards: L => pair(L, { body: B.draft('nova') }, { body: B.why() }, { fw: 600 }) },
    { agent: 'nova', h: 'Does it say which word it isn’t sure of?', sub: 'Nova underlines the passage and says why, before you send.',
      cards: L => one(L, { body: B.quote('“Léa wrote <span class="unsure">GR20</span> but tagged the Tour du Mont Blanc in her story. Check before sending.”', 'Nova in the Fernway demo workspace') }, { w: 820, x: L > 0 ? 80 : 180 }) },
    { agent: 'nova', h: 'Are some topics off limits?', sub: 'Press, legal, safety and injuries always go to a person. Nova routes the message with context and a holding reply.',
      cards: L => pair(L, { body: B.locked([['nova', 'Press and legal'], ['nova', 'Safety and injuries']]) }, { body: B.holding() }, { fw: 540, ov: 30, k: 1.7 }) },
    { agent: 'nova', h: 'Does it ask before it does more?', sub: 'Complaint replies start on Draft. In the Fernway demo, Nova asks for more after 46 of 50 were approved unchanged.',
      cards: L => pair(L, { body: B.grid50() }, { body: B.ask() }, { bw: 480, fw: 600 }) },
  ].forEach((s, i) => inner('checklist', S, i + 2, N, s))
  end('education/checklist-06.html', S, 6, 6, 'Four yeses before an agent replies for you.', 'Put the questions to Nova in the Fernway demo, a fictional outdoor brand. In your browser, no sign-up.')

  /* Brand quote cards (1080 × 1080): the quote at display size at the bottom, signed by the wordmark; above it, in depth,
     what the line is about (the team row, or the card that proves it) on the team light or the leading agent's light */
  const QS = [
    { q: 'Agorapulse used to be your tool. Now it’s your team.', dark: true, px: 104,
      ground: aurora(true, { x: 54, y: 26, s: 2100, r: -10, b: 90, steel: [0, 100] }),
      stage: `<div class="sv-plane" style="left:84px;top:170px;width:920px;--rx:18deg;--ry:-14deg;--rz:1deg"><div class="sv-z" style="--z:40px">${row6({ dark: true, size: 112, gap: 50, uid: 'q1' })}</div></div>` },
    { q: 'Nothing goes out until you confirm.', dark: false, px: 112, cls: ' is-nova',
      ground: solo('nova', false, { x: 64, y: 22, s: 1300 }),
      stage: card({ x: 60, y: 70, w: 520, k: 1.5, rx: 10, ry: 16, rz: -3, z: 'back', fy: -12, cls: 'c sv-rows', body: B.msgs() })
        + card({ x: 470, y: 190, w: 520, k: 1.6, rx: 8, ry: 12, rz: -2, z: 'front', fy: -18, ph: .35, cls: 'c', body: B.batch() }) },
    { q: 'Your agents handle the routine and bring you the decisions, with the reason and an Undo.', dark: true, px: 84,
      ground: aurora(true, { x: 50, y: 18, s: 2100, r: 8, b: 90, steel: [0, 100] }),
      stage: card({ x: 50, y: 60, w: 600, k: 1.55, rx: 10, ry: -14, rz: 2, fy: -12, cls: 'c', body: B.why() })
        + card({ x: 560, y: 230, w: 470, k: 1.6, rx: 8, ry: -12, rz: 2, z: 'front', fy: -18, ph: .35, cls: 'c', body: B.undo() }) },
  ]
  QS.forEach(({ q, dark, px, cls = '', ground, stage }, i) => add(`education/quote-0${i + 1}.html`, {
    format: 'square', title: `Quote card ${i + 1}`, cls: (dark ? 'ap-navy' : 'sv--light') + cls,
    css: `.q { margin-top: auto; font-size: ${px}px; font-weight: 800; letter-spacing: -0.035em; line-height: 1.04; text-wrap: balance; max-width: 920px; }
      .by { margin-top: 40px; } .sv-legal { margin-top: 20px; }`,
    ground, stage,
    safe: `<p class="q">“${q}”</p><p class="by">${wordmark()}</p>${legal}`,
  }))

  /* X post 1600 × 900: the autonomy ladder (light, text left, the card right) */
  add('education/x-autonomy-ladder.html', {
    format: 'wide', title: 'The autonomy ladder · X', cls: 'sv--light',
    css: `.sv-h { margin-top: 56px; font-size: 80px; max-width: 700px; } .sv-lead { margin-top: 24px; max-width: 640px; } .sv-legal { margin-top: auto; }`,
    ground: aurora(false, { x: 78, y: 70, s: 1800, r: -14 }),
    stage: card({ x: 720, y: 290, w: 800, k: 1.9, rx: 12, ry: -16, rz: 2, fy: -14, cls: 'c', body: B.autonomy() }),
    safe: `<div class="sv-top">${wordmark()}</div>${H('The autonomy ladder: Suggest, Draft, Act.', 'Every action an agent takes has one of three settings. You pick it, one action at a time.')}${legal}`,
  })
  /* X post 1600 × 900: a Fernway number (navy, Nova; the number counts up in the loop) */
  add('education/x-number-142.html', {
    format: 'wide', mp4: true, title: '142 · Nova · Fernway demo number', cls: 'ap-navy is-nova',
    css: `.num { margin-top: 40px; margin-left: -8px; } .sub { margin-top: 28px; max-width: 700px; font-size: 40px; font-weight: 600; line-height: 1.18; letter-spacing: -0.015em; }
      .foot { margin-top: auto; } .sv-legal { margin-top: 20px; }`,
    ground: solo('nova', true, { x: 82, y: 60, s: 1500, cx: 80, cy: 58, sx: 0, sy: 0 }),
    stage: card({ x: 930, y: 150, w: 560, rx: 10, ry: -18, rz: 3, z: 'back', fy: -12, cls: 'c sv-rows', body: B.inbox() })
      + card({ x: 1000, y: 560, w: 500, rx: 8, ry: -14, rz: 2, z: 'front', fy: -18, ph: .4, cls: 'c', body: B.needs('linkedin') }),
    safe: `<div class="sv-top">${wordmark()}<span class="handle" style="color:var(--ap-ink-2)">Fernway demo workspace</span></div>
      <p class="t-num sv-num num"><b class="sv-countfade" data-count="142" style="--on:.04;font-weight:inherit;display:inline-block">142</b></p>
      <p class="sub">conversations Nova handled on her own overnight. Four need you this morning.</p>
      <p class="foot">${lock('nova', true)}</p>${legal}`,
  })
}

/* ---------- Events & community (light) ---------- */
const EV = { what: 'Launch webinar', title: 'A Tuesday morning with six agents.', when: 'Tuesday 14 March 2028 · 17:00 CET', where: 'Online, 45 minutes. We run the Fernway demo live and take your questions.' }
const AGENDA = [['17:00', 'iris', 'The 07:00 brief and the Desk'], ['17:15', 'nova', 'Suggest, Draft and Act on live replies'], ['17:30', null, 'Your questions']]
const tiles6 = (ts = 30) => `<span class="tiles">${ORDER.map(a => tileImg(a, ts)).join('')}</span>`
const EVCSS = `
  .kind { font-size: var(--t-label); font-weight: 600; color: var(--ap-grey-80); }
  .when { font-size: 34px; font-weight: 700; letter-spacing: -0.01em; }
  .tiles { display: flex; gap: 10px; } .tiles .sv-tile { --k: 1.6; }
  .ag .sv-card { padding: calc(2 * var(--u)) calc(20 * var(--u)); }
  .ag .sv-row { min-height: calc(54 * var(--u)); gap: calc(14 * var(--u)); font-size: calc(17 * var(--u)); font-weight: 600; }
  .ag .sv-row + .sv-row { border-top: 2px solid var(--ap-grey-20); }
  .ag .sv-tile { --ts: 30px; }`

function events() {
  add('events/webinar-square.html', {
    format: 'square', mp4: true, title: 'Launch webinar · square', cls: 'sv--light',
    css: EVCSS + `.kind { margin-top: 44px; } .sv-h { margin-top: 12px; font-size: 90px; max-width: 900px; } .when { margin-top: 22px; }
      .ag { left: 150px; top: 520px; width: 800px; --rx: 20deg; --ry: -10deg; --rz: 2deg; }
      .foot { margin-top: auto; display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
      .where { max-width: 520px; font-size: 26px; font-weight: 600; line-height: 1.3; }
      .reg { display: grid; justify-items: end; gap: 16px; font-size: 26px; font-weight: 600; white-space: nowrap; } .sv-legal { margin-top: 20px; max-width: none; }`,
    ground: aurora(false, { y: 80, s: 1700, r: -8, b: 40 }),
    stage: `<div class="sv-plane ag"><div class="sv-z" style="width:100%"><div class="sv-float" style="--fy:-12px"><div class="sv-card sv-rows">${B.agenda(AGENDA)}</div></div></div></div>`,
    safe: `<div class="sv-top">${wordmark()}<span class="handle">@agorapulse</span></div><p class="kind">${EV.what}</p><h1 class="t-h sv-h">${EV.title}</h1><p class="when">${EV.when}</p>
      <div class="foot"><p class="where">${EV.where}</p><div class="reg">${tiles6()}Register: link in the post</div></div>${legal}`,
  })
  // the story loops: the agenda floats, the six below it play their signatures (the team you meet on the day)
  add('events/webinar-story.html', {
    format: 'story', mp4: true, title: 'Launch webinar · story', cls: 'sv--light',
    css: EVCSS + `.kind { margin-top: 64px; } .sv-h { margin-top: 14px; font-size: 104px; } .when { margin-top: 28px; font-size: 40px; } .where { margin-top: 18px; font-size: 34px; font-weight: 600; line-height: 1.3; max-width: 860px; }
      .ag { left: 110px; top: 950px; width: 860px; --rx: 20deg; --ry: -10deg; --rz: 2deg; }
      .team { left: 96px; top: 1290px; width: 900px; --rx: 16deg; --ry: -10deg; --rz: 1deg; }
      .sv-legal { margin-top: auto; max-width: none; }`,
    ground: aurora(false, { y: 66, s: 2100, r: -10, b: 50 }),
    stage: `<div class="sv-plane ag"><div class="sv-z" style="width:100%"><div class="sv-float" style="--fy:-12px"><div class="sv-card sv-rows">${B.agenda(AGENDA)}</div></div></div></div>`
      + `<div class="sv-plane team"><div class="sv-z" style="--z:60px">${row6({ dark: false, size: 104, gap: 50, nm: 22, uid: 'ws' })}</div></div>`,
    safe: `<div class="sv-top">${wordmark()}<span class="handle">@agorapulse</span></div><p class="kind">${EV.what}</p><h1 class="t-h sv-h">${EV.title}</h1><p class="when">${EV.when}</p><p class="where">${EV.where}</p>${legal}`,
  })
  add('events/webinar-linkedin-event.html', {
    format: 'wide', title: 'Launch webinar · LinkedIn event cover', cls: 'sv--light',
    css: EVCSS + `.kind { margin-top: 56px; } .sv-h { margin-top: 12px; font-size: 80px; max-width: 760px; } .when { margin-top: 24px; } .where { margin-top: 14px; max-width: 640px; font-size: 26px; font-weight: 600; line-height: 1.3; }
      .ag { left: 830px; top: 300px; width: 700px; --rx: 16deg; --ry: -14deg; --rz: 2deg; } .ag .sv-card { --k: 1.9; --u: 1.9px; } .ag .sv-row { font-size: calc(15 * var(--u)); }
      .side { position: absolute; right: 0; bottom: 0; display: grid; justify-items: end; gap: 16px; font-size: 26px; font-weight: 600; } .sv-legal { margin-top: auto; }`,
    ground: aurora(false, { x: 70, y: 74, s: 1900, r: -10, b: 50 }),
    stage: `<div class="sv-plane ag"><div class="sv-z" style="width:100%"><div class="sv-float" style="--fy:-12px"><div class="sv-card sv-rows">${B.agenda(AGENDA)}</div></div></div></div>`,
    safe: `${wordmark()}<p class="kind">${EV.what}</p><h1 class="t-h sv-h">${EV.title}</h1><p class="when">${EV.when}</p><p class="where">${EV.where}</p>${legal}<div class="side">${tiles6()}Register: link in the post</div>`,
  })

  // Countdown: the four day cells on a plane seen from above over the restrained team light; today pops, the event day carries the team
  const DAYS = ['Sat 11', 'Sun 12', 'Mon 13', 'Tue 14']
  ;[['countdown-3-days', '3 days to go.', 0], ['countdown-tomorrow', 'Tomorrow.', 2], ['countdown-today', 'Today.', 3]].forEach(([id, big, now]) => add(`events/${id}.html`, {
    format: 'square', mp4: true, title: `Countdown · ${big}`, cls: 'sv--light',
    css: EVCSS + `.big { margin-top: 56px; font-size: 150px; font-weight: 800; letter-spacing: -0.045em; line-height: .95; }
      .rest { margin-top: 18px; font-size: 40px; font-weight: 700; letter-spacing: -0.015em; }
      .days { left: 90px; top: 560px; width: 900px; --rx: 22deg; --ry: -8deg; --rz: 2deg; }
      .days .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
      .day { display: grid; align-content: space-between; gap: 14px; height: 250px; padding: 22px; }
      .day.past { background: transparent; box-shadow: none; border: 2px dashed var(--ap-grey-20); }
      .day p { font-size: 28px; font-weight: 700; } .day.past p { font-weight: 600; }
      .day .sv-pill { justify-self: start; height: 40px; font-size: 21px; padding: 0 16px; }
      .day .sv-time { font-size: 22px; color: var(--ap-grey-80); }
      .day .t3 { display: grid; grid-template-columns: repeat(3, 34px); gap: 6px; } .day .t3 .sv-tile { --k: 1; --ts: 34px; }
      .foot { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; font-size: 26px; font-weight: 600; line-height: 1.3; } .foot p:last-child { white-space: nowrap; }
      .sv-legal { margin-top: 18px; max-width: none; }`,
    ground: aurora(false, { y: 78, s: 1800, r: -8, b: 44 }),
    stage: `<div class="sv-plane days"><div class="sv-z" style="width:100%"><div class="grid">${DAYS.map((d, i) => `<div class="sv-float" style="--fy:${-8 - i * 3}px;--ph:${(i / 4).toFixed(2)}"><div class="sv-card day${i < now ? ' past' : ''}"><p>${d}</p>${i === now ? step(.14, 'Today', 'sv-pill sv-pill--you') : ''}${i === 3 ? `<div style="display:grid;gap:10px"><span class="sv-time">17:00 CET</span><span class="t3">${ORDER.map((a, j) => `<span class="sv-step" style="--on:${(.18 + j * .02).toFixed(2)}">${tileImg(a, 34)}</span>`).join('')}</span></div>` : ''}</div></div>`).join('')}</div></div></div>`,
    safe: `<div class="sv-top">${wordmark()}<span class="handle">@agorapulse</span></div><p class="big">${big}</p><p class="rest">${now === 3 ? '17:00 CET · ' : ''}${EV.title}</p>
      <div class="foot"><p>Online, 45 minutes, live from the Fernway demo.</p><p>Register: link in the post.</p></div>${legal}`,
  }))

  add('events/ama-square.html', {
    format: 'square', title: 'AMA · square', cls: 'sv--light',
    css: EVCSS + `.kind { margin-top: 44px; } .sv-h { margin-top: 12px; font-size: 90px; max-width: 900px; } .when { margin-top: 22px; } .where { margin-top: 10px; font-size: 26px; font-weight: 600; color: var(--ap-grey-100); }
      .ag { left: 130px; top: 590px; width: 820px; --rx: 20deg; --ry: 10deg; --rz: -2deg; }
      .ag .sv-row b { flex: none; width: calc(96 * var(--u)); font-weight: 700; }
      .foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; font-size: 26px; font-weight: 600; } .sv-legal { margin-top: 18px; max-width: none; }`,
    ground: aurora(false, { y: 82, s: 1800, r: 8, b: 44 }),
    stage: `<div class="sv-plane ag"><div class="sv-z" style="width:100%"><div class="sv-float" style="--fy:-12px"><div class="sv-card sv-rows">${[['Autonomy', 'who sets Suggest, Draft and Act'], ['Limits', 'what always stays with a person'], ['The demo', 'how we built Fernway’s Tuesday']].map(([b, t]) => `<div class="sv-row"><b>${b}</b><span>${t}</span></div>`).join('')}</div></div></div></div>`,
    safe: `<div class="sv-top">${wordmark()}<span class="handle">@agorapulse</span></div><p class="kind">Ask me anything</p><h1 class="t-h sv-h">Ask the team behind the agents.</h1><p class="when">Thursday 23 March 2028 · 17:00 CET</p><p class="where">LinkedIn Live, 45 minutes, with the Agorapulse product and design team.</p>
      <div class="foot">${tiles6()}<span>Questions in the comments</span></div>${legal}`,
  })

  // Profile surfaces (navy, archetype "Profile and covers")
  add('events/linkedin-company-cover.html', {
    format: 'cover', title: 'LinkedIn company cover', cls: 'ap-navy ink-legal',
    css: `.sv-safe { left: 300px; flex-direction: row; align-items: center; justify-content: space-between; gap: 32px; }
      .txt { display: grid; gap: 8px; } .sv-h { font-size: 30px; letter-spacing: -0.02em; line-height: 1.1; } .sv-legal { max-width: 340px; color: var(--ap-ink); }
      .team { left: 700px; top: 66px; width: 420px; --rx: 10deg; --ry: -18deg; } .team .r6i .sv-mark__glow { filter: blur(10px); }`,
    ground: aurora(true, { x: 82, y: 62, s: 760, r: -6, b: 30, steel: [30, 0] }).replace('--s:1100px', '--s:500px'),
    stage: `<div class="sv-plane team"><div class="sv-z">${row6({ dark: true, size: 44, gap: 22 })}</div></div>`,
    safe: `<div class="txt">${wordmark()}<p class="t-h sv-h">A team that reports to you.</p>${legal}</div>`,
  })
  add('events/youtube-banner.html', {
    format: 'banner', title: 'YouTube banner', cls: 'ap-navy ink-legal',
    css: `.sv-safe { left: 507px; right: 507px; top: 509px; bottom: 509px; flex-direction: row; align-items: center; justify-content: space-between; gap: 56px; }
      .txt { display: grid; gap: 20px; max-width: 820px; } .sv-h { font-size: 64px; line-height: 1.04; } .sv-legal { max-width: 560px; color: var(--ap-ink); }
      .team { left: 1400px; top: 650px; width: 650px; --rx: 12deg; --ry: -16deg; }`,
    ground: aurora(true, { x: 66, y: 50, s: 2600, r: -8, b: 110, steel: [12, 10], al: .42 }),
    stage: `<div class="sv-plane team"><div class="sv-z" style="--z:40px">${row6({ dark: true, size: 80, gap: 34, nm: 19 })}</div></div>`,
    safe: `<div class="txt">${wordmark()}<p class="t-h sv-h">A team that reports to you.</p>${legal}</div>`,
  })
  add('events/profile-avatar.html', {
    format: 'avatar', title: 'Profile picture', cls: 'ap-navy',
    css: `.sv-safe { inset: 0; align-items: center; justify-content: center; gap: 12px; } .sv-wm .v2 { margin-left: 0; font-size: .7em; }
      .two { display: grid; justify-items: center; gap: 14px; }`,
    ground: glow('', { x: 20, y: 10, s: 520, al: .5, steel: 1 }) + glow('', { x: 90, y: 100, s: 420, al: .3, steel: 1, ph: .5 }) + '<div class="sv-vignette"></div>',
    safe: `<div class="two"><span class="sv-wm"><span class="a">agora</span><span class="p">pulse</span></span><span class="sv-wm" style="font-size:40px"><span class="v2">v2</span></span></div>`,
  })
}

/* ---------- Agents (navy) ---------- */
// Instagram agent cards follow the Agent card archetype (nova-card): the mark at 940px cropped top-right, the agent's
// work in front of it, then what goes to you; lockup, the line as display, its second sentence in grey-40.
const IG = {
  nova: { a: { body: B.inbox(), cls: 'sv-rows', w: 560 }, b: { body: B.needs('linkedin'), w: 520 } },
  atlas: { a: { body: B.week(), w: 600 }, b: { body: B.plan(), w: 500 } },
  iris: { a: { body: B.bars('Reach, last 7 days'), w: 560 }, b: { body: B.brief(4), w: 520 } },
  echo: { a: { body: B.spike('Mentions', 'Echo · Fernway demo'), w: 580 }, b: { body: B.handoff(), w: 500 } },
  sage: { a: { body: B.target(), w: 580 }, b: { body: B.owners(), w: 500 } },
  juno: { a: { body: B.timeline(), w: 580 }, b: { body: B.clips(), w: 420, cls: 'cl' } },
}
const MARKPOS = { nova: [380, -150], atlas: [360, -170], iris: [400, -150], echo: [380, -170], sage: [380, -150], juno: [380, -160] }

function agents() {
  for (const a of ORDER) {
    const { a: A, b: Bc } = IG[a], [mx, my] = MARKPOS[a]
    add(`agents/instagram-${a}.html`, {
      format: 'portrait', mp4: true, title: `${NAME(a)} · ${DEPT[a]} · agent card`, cls: `ap-navy is-${a}`,
      css: `.who-l { margin-top: auto; } .sv-h { margin-top: 28px; max-width: 940px; font-size: 100px; }
        .lead2 { margin-top: 18px; font-size: 54px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.05; color: var(--ap-ink-2); }
        .big { left: ${mx}px; top: ${my}px; --size: 940px; --sig: .1; --hy: -18px; } .sv-legal { margin-top: 40px; }
        .cl { padding: calc(10 * var(--u)); }`,
      // the agent's light sits behind the cards, off the mark: the mark's corner stays navy, the mark keeps only its bloom
      ground: glow(a, { x: 18, y: 22, s: 1400, al: .44, dx: 40, dy: 30 })
        + glow(a, { x: 0, y: 104, s: 1000, al: .2, ph: .5 }) + glow('', { x: 0, y: 12, s: 900, al: .36, ph: .7, dx: 30, dy: 20, steel: 1 }) + '<div class="sv-vignette"></div>',
      stage: `<div class="sv-mark sv-sig sv-hover is-${a} big"><i class="sv-mark__glow"></i>${mark(a, { dark: true })}</div>`
        + card({ x: 56, y: 250, w: A.w, rx: 10, ry: 18, rz: -4, z: 'mid', fy: -14, ph: .15, cls: `c ${A.cls || ''}`, body: A.body })
        + card({ x: 970 - Bc.w, y: 640, fit: 1, w: Bc.w, rx: 8, ry: 14, rz: -3, z: 'front', fy: -20, fx: 6, ph: .4, cls: `c ${Bc.cls || ''}`, body: Bc.body }),
      safe: `<div class="sv-top">${wordmark()}</div><p class="who-l limit">${lock(a, true)}</p><h1 class="t-h sv-h">${AG[a].ig[0]}</h1><p class="t-sub lead2">${AG[a].ig[1]}</p>${legal}`,
    })
  }

  // Meet the team (LinkedIn document, 8 slides)
  add('agents/meet-the-team-01.html', {
    format: 'portrait', mp4: true, title: 'Meet the team · 1 of 8', cls: 'ap-navy',
    css: `.sv-h { margin-top: 80px; font-size: 112px; max-width: 920px; } .sv-lead { margin-top: 28px; max-width: 760px; color: var(--ap-ink-2); font-size: 42px; } .sv-legal { margin-top: auto; }
      .chart-pl { left: 70px; top: 700px; width: 940px; --rx: 18deg; --ry: -12deg; --rz: 1deg; }`,
    ground: aurora(true, { y: 70, s: 1900, r: -12, b: 70, al: .42 }),
    stage: `<div class="sv-plane chart-pl"><div class="sv-z" style="--z:60px">${org({ dark: true, size: 108, gap: 44, nm: 24, you: 32 })}</div></div>`,
    safe: `<div class="sv-top">${wordmark()}</div><h1 class="t-h sv-h">Your new team reports to you.</h1><p class="t-sub sv-lead">Six agents, one department each. Swipe to meet them.</p>${legal}`,
    extra: count(1, 8),
  })
  ORDER.forEach((a, i) => {
    const g = AG[a]
    add(`agents/meet-the-team-0${i + 2}.html`, {
      format: 'portrait', title: `Meet the team · ${i + 2} of 8`, cls: `ap-navy is-${a}`,
      css: `.big { left: 560px; top: ${a === 'atlas' ? -70 : -110}px; --size: ${a === 'atlas' ? 540 : 640}px; }
        .id { margin-top: 64px; } .nm { font-size: 116px; font-weight: 800; letter-spacing: -0.035em; line-height: 1; } .dp { margin-top: 12px; font-size: 40px; font-weight: 600; color: var(--ink); }
        .q { margin-top: 96px; font-size: 72px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.08; text-wrap: balance; max-width: 940px; }
        .job { margin-top: auto; display: grid; }
        .job > div { display: grid; grid-template-columns: 220px 1fr; gap: 24px; padding: 24px 0; align-items: baseline; border-top: 1px solid var(--ap-line); }
        .job span { font-size: 26px; font-weight: 600; color: var(--ap-ink-2); } .job p { font-size: 32px; font-weight: 600; line-height: 1.28; }
        .sv-legal { margin-top: 28px; }`,
      ground: glow(a, { x: 58, y: 50, s: 1300, al: .38, dx: 40, dy: 30 })
        + glow('', { x: 0, y: 70, s: 1100, al: .4, ph: .6, steel: 1 }) + '<div class="sv-vignette"></div>',
      stage: `<div class="sv-mark sv-hover is-${a} big"><i class="sv-mark__glow"></i>${mark(a, { dark: true })}</div>`,
      safe: `<div class="sv-top">${wordmark()}</div>
        <div class="id"><p class="nm">${NAME(a)}</p><p class="dp">${DEPT[a]}</p></div>
        <p class="q">“${g.quote}”</p>
        <div class="job"><div><span>${g.own}</span><p>${g.a}</p></div><div><span>Brings you</span><p>${g.b}</p></div><div><span>${g.c[0]}</span><p>${g.c[1]}</p></div></div>${legal}`,
      extra: count(i + 2, 8),
    })
  })
  add('agents/meet-the-team-08.html', {
    format: 'portrait', title: 'Meet the team · 8 of 8', cls: 'ap-navy',
    css: `.sv-h { margin-top: 64px; font-size: 112px; max-width: 940px; } .sv-lead { margin-top: 24px; max-width: 880px; color: var(--ap-ink-2); } .cta { margin-top: auto; } .sv-legal { margin-top: 36px; }
      .chart-pl { left: 70px; top: 640px; width: 940px; --rx: 16deg; --ry: 10deg; --rz: -1deg; }`,
    ground: aurora(true, { y: 64, s: 1900, r: 10, b: 70, al: .42 }),
    stage: `<div class="sv-plane chart-pl"><div class="sv-z" style="--z:40px">${org({ dark: true, size: 104, gap: 46, nm: 24, you: 30 })}</div></div>`,
    safe: `<div class="sv-top">${wordmark()}</div><h1 class="t-h sv-h">They report to you.</h1><p class="t-sub sv-lead">Run a Tuesday morning with all six at Fernway, a fictional outdoor brand. It’s in your browser, no sign-up.</p>
      <div class="cta"><span class="sv-btn">Try the live demo</span><span class="note">Link in the post</span></div>${legal}`,
    extra: count(8, 8),
  })

  // Launch: 1200 × 1200 post, 1080 × 1920 story, 1600 × 900 X post. The org chart in depth over the team aurora.
  const LAUNCH = { h: 'They report to you.', sub: 'Six AI agents run your social media, one department each. You lead them, and Claire approves what needs her.' }
  add('agents/launch.html', {
    format: 'launch', mp4: true, title: 'Launch post', cls: 'ap-navy ink-legal',
    css: `.sv-h { margin-top: 64px; font-size: 120px; } .sv-lead { margin-top: 26px; max-width: 920px; color: var(--ap-ink-2); } .sv-legal { margin-top: auto; }
      .chart-pl { left: 90px; top: 640px; width: 1020px; --rx: 18deg; --ry: -10deg; --rz: 1deg; }`,
    ground: aurora(true, { y: 72, s: 2100, r: -10, b: 80, al: .42 }),
    stage: `<div class="sv-plane chart-pl"><div class="sv-z" style="--z:60px">${org({ dark: true, size: 116, gap: 52, nm: 25, you: 32 })}</div></div>`,
    safe: `<div class="sv-top">${wordmark()}<span class="kicker">A 2028 product concept</span></div><h1 class="t-h sv-h">${LAUNCH.h}</h1><p class="t-sub sv-lead">${LAUNCH.sub}</p>${legal}`,
  })
  add('agents/story-launch.html', {
    format: 'story', mp4: true, title: 'Launch story', cls: 'ap-navy ink-legal',
    css: `.sv-h { margin-top: 72px; font-size: 128px; max-width: 900px; } .sv-lead { margin-top: 30px; max-width: 900px; color: var(--ap-ink-2); } .sv-legal { margin-top: auto; }
      .chart-pl { left: 90px; top: 1000px; width: 900px; --rx: 20deg; --ry: -12deg; --rz: 1deg; }`,
    ground: aurora(true, { y: 64, s: 2300, r: -12, b: 90, al: .42 }),
    stage: `<div class="sv-plane chart-pl"><div class="sv-z" style="--z:60px">${org({ dark: true, size: 104, gap: 42, nm: 23, you: 32 })}</div></div>`,
    safe: `<div class="sv-top">${wordmark()}</div><h1 class="t-h sv-h">${LAUNCH.h}</h1><p class="t-sub sv-lead">${LAUNCH.sub}</p>${legal}`,
  })
  add('agents/x-launch.html', {
    format: 'wide', title: 'Launch · X', cls: 'ap-navy ink-legal',
    css: `.sv-h { margin-top: 64px; font-size: 96px; max-width: 640px; } .sv-lead { margin-top: 26px; max-width: 600px; color: var(--ap-ink-2); } .sv-legal { margin-top: auto; }
      .chart-pl { left: 740px; top: 290px; width: 800px; --rx: 14deg; --ry: -18deg; --rz: 2deg; }`,
    ground: aurora(true, { x: 72, y: 60, s: 2000, r: -14, b: 80, steel: [0, 0], al: .42 }),
    stage: `<div class="sv-plane chart-pl"><div class="sv-z" style="--z:40px">${org({ dark: true, size: 92, gap: 38, nm: 21, you: 28 })}</div></div>`,
    safe: `<div class="sv-top">${wordmark()}<span class="kicker" style="margin-right:auto;margin-left:24px"></span></div><h1 class="t-h sv-h">${LAUNCH.h}</h1><p class="t-sub sv-lead">${LAUNCH.sub}</p>${legal}`,
  })
}

/* ---------- Write, render, clean ---------- */
education(); events(); agents()
for (const p of P) { await mkdir(dirname(join(OUT, p.path)), { recursive: true }); await writeFile(join(OUT, p.path), p.html) }
const manifest = P.map(p => ({ html: p.path, out: `../png/social/${p.path.replace(/\.html$/, '.png')}`, width: p.w, height: p.h, scale: 1, ...(p.mp4 ? { mp4: `../png/social/${p.path.replace(/\.html$/, '.mp4')}` } : {}) }))
await writeFile(join(OUT, 'manifest-edu-events.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`${P.length} posts (${P.filter(p => p.mp4).length} with a loop) → campaign/social/{education,events,agents}/ + manifest-edu-events.json`)

const args = process.argv.slice(2), only = args.filter(a => !a.startsWith('--'))
const pick = P.filter(p => !only.length || only.includes(p.id.replace(/\.html$/, '')))
let bad = 0
try {
  if (args.includes('--png')) for (const p of pick) {
    const html = join(OUT, p.path)
    await renderPng({ html, out: join(PNG, p.path.replace(/\.html$/, '.png')), width: p.w, height: p.h })
    bad += await audit({ html, width: p.w, height: p.h })
  }
  if (args.includes('--mp4')) for (const p of pick.filter(p => p.mp4))
    bad += await recordLoop({ html: join(OUT, p.path), out: join(PNG, p.path.replace(/\.html$/, '.mp4')), width: p.w, height: p.h })
} finally { await close() }
if (args.includes('--clean')) {
  const keep = new Set(P.flatMap(p => [p.path.replace(/\.html$/, '.png'), ...(p.mp4 ? [p.path.replace(/\.html$/, '.mp4')] : [])]))
  for (const fam of ['education', 'events', 'agents']) {
    for (const f of await readdir(join(PNG, fam))) if (!keep.has(`${fam}/${f}`)) { await unlink(join(PNG, fam, f)); console.log(`deleted campaign/png/social/${fam}/${f}`) }
    for (const f of await readdir(join(OUT, fam))) if (f.endsWith('.html') && !P.some(p => p.path === `${fam}/${f}`)) { await unlink(join(OUT, fam, f)); console.log(`deleted campaign/social/${fam}/${f}`) }
  }
}
if (bad) process.exitCode = 1
