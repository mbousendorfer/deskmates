#!/usr/bin/env node
/**
 * build-social-product-data.mjs — the Product & features and Data & story social posts on the Social v3 kit
 * (BRAND.md §10.2.1, campaign/social/kit/README.md). Copy and alt text: copy/social-product-data.md.
 *
 *   node scripts/build-social-product-data.mjs                 # HTML in campaign/social/{product,data}/ + manifest
 *   node scripts/build-social-product-data.mjs --png           # + posters in campaign/png/social/{product,data}/ (+ contrast audit)
 *   node scripts/build-social-product-data.mjs --mp4           # + the seamless MP4 loops (each writes its poster PNG too)
 *   add post ids after the flag to build only those (e.g. --mp4 feature-plan number-14)
 *
 * Navy ground for both families (BRAND §10.2.1). Every single-image post is a PNG + an 8 s loop; carousels loop on
 * the cover only, inner slides are stills. The schemes of shared/scenes/ are rebuilt as HTML cards on tilted planes
 * (the "Feature or scheme" archetype), with their words (§8.3). Kit pieces come from social-kit.css; the few card
 * pieces the kit lacks (autonomy track, keycaps, charts, the plan grid, the clip frame, padlock, extra loop moves)
 * live in POST_CSS below, local to this family. Generated: edit this file, not the HTML.
 */
import { writeFile, mkdir, rm, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { ROOT, LEGAL, DEPT, NAME, head, mark, markSrc, netSprite, net, wordmark, renderPng, recordLoop, audit, close } from './lib-social.mjs'

const R = '../../../' // campaign/social/<dir>/ → repo root
const ORDER = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno']
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const f2 = n => (+n).toFixed(3).replace(/0+$/, '').replace(/\.$/, '')

/* ---------- Small pieces ---------- */
const img = (a, dark = false) => markSrc(a, { root: R, dark })
const lock = (a, label) => `<span class="sv-lock is-${a}"><img src="${img(a, true)}" alt=""><b>${label ?? NAME(a)}</b>${label ? '' : `<span>${DEPT[a]}</span>`}</span>`
const tile = (a, ts) => `<span class="sv-tile is-${a}"${ts ? ` style="--ts:${ts}px"` : ''}><img src="${img(a)}" alt=""></span>`
const mk = a => `<img class="sv-mk" src="${img(a)}" alt="">`
// a skeleton bar; `on` makes it write in at that phase
const sk = (l, first = false, on = null) => `<i class="sv-sk${first ? ' sv-sk--1' : ''}${on != null ? ' sv-write' : ''}" style="--l:${l}%${on != null ? `;--on:${f2(on)}` : ''}"></i>`
const stepAttr = on => on != null ? ` sv-step" style="--on:${f2(on)}` : ''
const padlock = () => `<svg class="c-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11V8.2a4 4 0 0 1 8 0V11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10.5" rx="2.6" fill="currentColor"/></svg>`
const book = () => `<svg class="c-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H18v15H6.5A1.5 1.5 0 0 0 5 19.5ZM5 19.5A1.5 1.5 0 0 0 6.5 21H18v-3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>`
const arrow = () => `<svg class="c-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const legal = `<p class="sv-legal">${LEGAL}</p>`
const g = (cls, s) => `<i class="sv-glow ${cls}" style="${s}"></i>`
const V = '<div class="sv-vignette"></div>'

/* ---------- Lights (BRAND §10.2.1 recipes) ---------- */
// Light centres stay above 68% of the height: the legal line and the counter sit on plain navy at the bottom.
// With a big mark, the lights sit off the mark (hs: 0, no hot core): the mark keeps only its faint bloom (BRAND §10.2.1)
const solo = (a, { x = 72, y = 66, s = 1400, hx = x, hy = y, hs = 560, sx = 0, sy = 2, ss = 1000 } = {}) => (y = Math.min(y, 68), hy = Math.min(hy, 66),
  g(`is-${a}`, `--x:${x}%;--y:${y}%;--s:${s}px;--a:.62;--dx:-40px;--dy:24px`) +
  (hs ? g(`sv-glow--hot is-${a}`, `--x:${hx}%;--y:${hy}%;--s:${hs}px;--a:.55;--b:90px;--ph:.3;--ds:1.12`) : '') +
  g('sv-glow--steel', `--x:${sx}%;--y:${Math.min(sy, 60)}%;--s:${ss}px;--a:.42;--ph:.6;--dx:30px;--dy:20px`) + V)
const pair = (a, b, { ax = 10, ay = 60, bx = 96, by = 92, s = 1150 } = {}) => (by = Math.min(by, 74), ay = Math.min(ay, 66),
  g(`is-${a}`, `--x:${ax}%;--y:${ay}%;--s:${s}px;--a:.62;--dx:40px`) +
  g(`is-${b}`, `--x:${bx}%;--y:${by}%;--s:${s}px;--a:.66;--ph:.5;--dx:-40px`) +
  g('sv-glow--steel', '--x:4%;--y:0%;--s:1000px;--a:.42;--ph:.25') + V)
const band = ({ x = 50, y = 70, s = 1800, r = 10, b = 70, style = '' } = {}) =>
  `<div class="sv-aurora" style="--x:${x}%;--y:${y}%;--s:${s}px;--r:${r}deg;--b:${b}px;--ap-glow-alpha:.42${style}">${ORDER.map((a, i) => `<i class="is-${a}" style="--ph:${f2(i / 6)}"></i>`).join('')}</div>`
const aurora = (o = {}) => band({ ...o, y: Math.min(o.y ?? 66, 68) }) + g('sv-glow--steel', '--x:6%;--y:2%;--s:1100px;--a:.42;--ph:.5') + V

/* ---------- Stage ---------- */
// One tilted plane holding one floating layer
const plane = (cls, z, fl, inner) => `<div class="sv-plane ${cls}"><div class="sv-z"${z === 'back' || z === 'front' ? ` data-z="${z}"` : ''} style="width:100%${typeof z === 'number' ? `;--z:${z}px` : ''}"><div class="sv-float" style="${fl}">${inner}</div></div></div>`
const bigMark = (a, cls, sig = .1) => `<div class="sv-mark sv-sig sv-hover is-${a} ${cls}" style="--sig:${sig}"><i class="sv-mark__glow"></i>${mark(a, { dark: true })}</div>`
const team = (size = 112, gap = 48) => `<div class="sv-team" style="--size:${size}px;--gap:${gap}px">${ORDER.map((a, i) => `<div class="sv-sig sv-hover is-${a}" style="--sig:${f2(.06 + i * .035)};--ph:${f2(i / 6)};--hy:-10px"><i class="sv-mark__glow"></i>${mark(a, { dark: true })}</div>`).join('')}</div>`
const card = (inner, cls = '', style = '') => `<div class="sv-card ${cls}"${style ? ` style="${style}"` : ''}>${inner}</div>`
const halo = a => `<i class="sv-halo is-${a}"></i>`

/* ---------- Card pieces the kit lacks (local to this family; canvas px on 1080-wide posts) ---------- */
const POST_CSS = `
  .t-word { font-family: var(--ap-font); font-weight: 600; } /* a time slot that holds a word (Evening): mono is for timestamps only */
  /* white cards on navy: the ADS electric blue for the one control, as on any light surface */
  .ap-navy .sv-card:not(.sv-card--night) { --ap-blue: #178DFE; --ap-blue-ink: #0E72D6; --agent-claire: #5D6A82; --agent-claire-wash: #EAECEF; --agent-claire-ink: #344563; }
  .ap-navy .sv-count { color: var(--ap-ink); } /* grey-10: the counter sits by the lights' lower edge */
  /* the one orange decision: the label in --ap-night-2 (the navy orange label), 5.3:1; white on orange-100 is 2.9:1 */
  .ap-navy .sv-card .sv-btn { color: var(--ap-night-2); }
  .sv-h { max-width: 936px; margin-top: 80px; }
  .sv-lead { margin-top: 26px; max-width: 880px; }
  .sv-legal { margin-top: auto; max-width: 560px; }
  .kick { display: flex; align-items: center; gap: 26px; margin-top: 64px; }
  .kick .sv-time { font-size: 30px; color: var(--ap-ink); }
  .kick + .sv-h { margin-top: 22px; }
  .you-pill { display: inline-flex; align-items: center; height: 1.5em; padding: 0 .6em; border-radius: 999px; background: var(--ap-night-3); color: var(--ap-ink); font-weight: 700; }
  .wn { font-size: var(--t-small); font-weight: 600; color: var(--ap-ink-2); }
  .wn-name { margin-top: 64px; font-size: var(--t-label); font-weight: 700; }
  .wn-name + .sv-h { margin-top: 14px; }
  .note { font-size: var(--t-small); color: var(--ap-ink-2); }

  .c-hd { display: flex; align-items: center; gap: 16px; padding-bottom: 16px; }
  .c-hd .sv-title { font-size: 30px; }
  .c-hd > .sv-pill, .c-hd > .end { margin-left: auto; }
  .c-who { display: flex; align-items: center; gap: 16px; }
  .c-who .sv-title { font-size: 28px; } .c-who .sv-meta { font-size: 21px; margin-top: 2px; }
  .c-who > .sv-pill { margin-left: auto; }
  .c-lines { display: grid; gap: 18px; margin-top: 24px; }
  .c-lines .sv-sk, .c-line .sv-sk { height: 14px; flex: none; }
  .c-line { display: flex; align-items: center; gap: 14px; }
  .sv-rows .sv-row { min-height: 80px; gap: 20px; }
  .sv-row .sv-net { width: 36px; height: 36px; }
  .sv-row .sv-mk { width: 32px; height: 32px; }
  .end { display: flex; align-items: center; justify-content: flex-end; gap: 12px; flex: none; margin-left: auto; }
  .c-lock { width: 30px; height: 30px; color: var(--ap-grey-80); flex: none; }
  .sv-pill { height: 40px; font-size: 21px; padding: 0 16px; }
  .sv-tick { width: 36px; height: 36px; }
  .sv-btn { height: 66px; padding: 0 28px; border-radius: 14px; font-size: 26px; }
  .c-btns { display: flex; gap: 14px; align-items: center; }
  .c-ghost { display: inline-flex; align-items: center; height: 66px; padding: 0 24px; border-radius: 14px; font-size: 26px; font-weight: 600; color: var(--ap-grey-100); white-space: nowrap; }
  .c-ghost--stroked { box-shadow: inset 0 0 0 2px var(--ap-grey-20); }
  .c-blue { display: inline-flex; align-items: center; gap: 12px; height: 58px; padding: 0 22px; border-radius: 12px; background: var(--ap-blue-ink); color: var(--ap-white); font-size: 24px; font-weight: 600; white-space: nowrap; } /* blue-150 fill: white label 4.8:1 */
  .c-q { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: var(--ap-blue-ink); color: var(--ap-white); font-size: 30px; font-weight: 700; flex: none; }
  .c-word { display: inline-block; height: 26px; width: 120px; border-radius: 6px; background: var(--wash); box-shadow: inset 0 -4px 0 var(--c); flex: none; }
  .c-old { display: inline-block; height: 14px; width: 110px; border-radius: 9px; background: var(--ap-grey-20); position: relative; flex: none; }
  .c-old::after { content: ""; position: absolute; left: -6px; right: -6px; top: 50%; height: 3px; margin-top: -1.5px; background: var(--ap-grey-80); border-radius: 2px; }
  .c-arrow { width: 30px; height: 30px; color: var(--ap-grey-80); flex: none; }
  .c-label { font-size: 24px; font-weight: 600; color: var(--ap-grey-80); white-space: nowrap; }
  .c-num { font-size: 64px; font-weight: 800; letter-spacing: -0.04em; line-height: 1; font-variant-numeric: tabular-nums; }
  .c-media { position: relative; height: 210px; margin-top: 22px; border-radius: 14px; background: var(--wash); }
  .c-media .sv-net { position: absolute; left: 16px; top: 16px; width: 36px; height: 36px; }

  /* autonomy track: Suggest · Draft · Act, a blue knob (the one control) */
  .c-steps { display: grid; grid-template-columns: repeat(3, 88px); justify-items: center; font-size: 20px; font-weight: 600; color: var(--ap-grey-80); margin-left: auto; }
  .c-track { position: relative; width: 264px; height: 34px; flex: none; margin-left: auto; }
  .c-track::before { content: ""; position: absolute; left: 44px; right: 44px; top: 50%; height: 6px; margin-top: -3px; border-radius: 3px; background: var(--ap-grey-10); }
  .c-track > i { position: absolute; top: 50%; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: var(--ap-grey-20); }
  .c-track > i:nth-child(1) { left: 44px; } .c-track > i:nth-child(2) { left: 132px; } .c-track > i:nth-child(3) { left: 220px; }
  .c-track > b { position: absolute; top: 50%; left: calc(44px + var(--pos) * 88px); width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: var(--ap-blue); box-shadow: 0 0 0 5px var(--ap-white); }
  .c-track--locked .c-lock { position: absolute; left: 117px; top: 50%; margin-top: -15px; }
  .c-track--locked::before { display: none; }

  /* the weekly plan: 7 × 2 posts, two lift out to dashed slots */
  .c-week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 12px; margin-top: 22px; }
  .c-cell { position: relative; aspect-ratio: 1 / 1.12; }
  .c-post { position: absolute; inset: 0; border-radius: 12px; background: var(--agent-atlas-wash); display: grid; align-content: space-between; padding: 12px; }
  .c-post .sv-net { width: 30px; height: 30px; }
  .c-post .sv-sk { height: 9px; background: var(--ap-white); }
  .c-slot { position: absolute; inset: 0; border-radius: 12px; border: 3px dashed var(--ap-grey-20); }

  /* a video frame and its timeline */
  .c-video { position: relative; height: 230px; border-radius: 14px; background: var(--agent-juno-dark-wash); overflow: hidden; }
  .c-video .sv-net { position: absolute; left: 18px; top: 18px; width: 38px; height: 38px; }
  .c-video .play { position: absolute; left: 50%; top: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; background: var(--ap-white); }
  .c-video .play::after { content: ""; position: absolute; left: 26px; top: 20px; border: 12px solid transparent; border-left: 18px solid var(--agent-juno-dark-wash); border-right: 0; }
  .c-tl { position: relative; height: 22px; margin-top: 22px; border-radius: 11px; background: var(--ap-grey-10); }
  .c-tl > i { position: absolute; top: 0; bottom: 0; border-radius: 11px; background: var(--agent-juno); }
  .c-tl > b { position: absolute; top: -10px; bottom: -10px; left: 0; width: 4px; margin-left: -2px; border-radius: 2px; background: var(--ap-grey-100); }
  .c-clip { width: 230px; height: 410px; padding: 12px; border-radius: 28px; display: grid; grid-template-rows: 1fr auto; gap: 14px; }
  .c-clip .vid { position: relative; border-radius: 18px; background: var(--agent-juno-dark-wash); overflow: hidden; }
  .c-clip .vid .sv-net { position: absolute; left: 14px; top: 14px; width: 36px; height: 36px; }
  .c-clip .cc { position: absolute; left: 18px; right: 18px; bottom: 20px; display: grid; justify-items: center; gap: 9px; }
  .c-clip .cc i { display: block; height: 12px; border-radius: 8px; background: var(--ap-white); }
  .c-clip .bar { height: 10px; margin: 0 6px 6px; border-radius: 9px; background: var(--ap-grey-10); position: relative; overflow: hidden; }
  .c-clip .bar i { position: absolute; inset: 0; border-radius: 9px; background: var(--agent-juno); }
  .c-clip .sv-pill { position: absolute; right: 12px; top: 14px; }

  /* keycaps (Averta: mono is for timestamps only) */
  .c-key { display: grid; place-items: center; width: 108px; height: 108px; padding: 0; border-radius: 24px; font-size: 46px; font-weight: 700; color: var(--ap-grey-100); }
  .c-key::after { content: ""; position: absolute; inset: auto 0 0; height: 8px; border-radius: 0 0 24px 24px; background: var(--ap-grey-20); }

  /* a 10 × 5 grid of approvals */
  .c-cells { display: grid; grid-template-columns: repeat(10, 1fr); gap: 10px; margin-top: 22px; }
  .c-cells > i { aspect-ratio: 1; border-radius: 8px; background: var(--c); }
  .c-cells > i.e { background: transparent; box-shadow: inset 0 0 0 2.5px var(--ap-grey-20); }
  .c-switch { display: flex; align-items: center; gap: 16px; font-size: 22px; font-weight: 600; color: var(--ap-grey-80); }
  .c-switch .t { position: relative; width: 96px; height: 50px; border-radius: 25px; background: var(--ap-grey-20); }
  .c-switch .t b { position: absolute; left: 5px; top: 5px; width: 40px; height: 40px; border-radius: 50%; background: var(--ap-white); }
  .c-switch .t .on { position: absolute; inset: 0; border-radius: 25px; background: var(--ap-blue); }

  /* charts */
  .c-chart { display: block; width: 100%; height: auto; overflow: visible; }
  .c-bars { display: grid; gap: 22px; margin-top: 26px; }
  .c-bar { display: grid; grid-template-columns: 40px 1fr; align-items: center; gap: 18px; }
  .c-bar .sv-net { width: 36px; height: 36px; }
  .c-bar .tr { position: relative; height: 22px; border-radius: 11px; background: var(--ap-grey-10); }
  .c-bar .tr > i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 11px; background: var(--c); }
  .c-bar .tr > b { position: absolute; top: -9px; bottom: -9px; width: 3px; border-radius: 2px; background: var(--ap-grey-100); }

  /* explain */
  .c-whycard .c-hd { gap: 18px; }
  .c-why { display: grid; gap: 26px; margin-top: 12px; }
  .c-why .ln { display: grid; grid-template-columns: 190px 1fr; align-items: center; gap: 18px; font-size: 25px; font-weight: 600; color: var(--ap-grey-80); }
  .c-why .ln b { color: var(--ap-grey-100); font-weight: 600; white-space: nowrap; }
  .c-why .ln .sv-sk { height: 14px; }
  .c-why .conf { position: relative; height: 16px; border-radius: 9px; background: var(--ap-grey-10); overflow: hidden; }
  .c-why .conf i { position: absolute; inset: 0 14% 0 0; border-radius: 9px; background: var(--c); }

  /* connectors on a plane */
  .wire { position: absolute; left: 0; top: 0; overflow: visible; }

  /* Loop moves the kit lacks: each lasts one period, repeats forever, negative delay (phases in [0, 1)) */
  @media (prefers-reduced-motion: no-preference) {
    .sv-loop .a-knob { animation: pd-knob var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .2) - 1) * var(--ap-loop)); }
    .sv-loop .a-press { animation: pd-press var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .3) - 1) * var(--ap-loop)); }
    .sv-loop .a-lift { animation: pd-lift var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .1) - 1) * var(--ap-loop)); }
    .sv-loop .a-reveal { animation: pd-reveal var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .12) - 1) * var(--ap-loop)); }
    .sv-loop .a-grow { transform-origin: left center; animation: pd-grow var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .12) - 1) * var(--ap-loop)); }
    .sv-loop .a-growy { transform-origin: center bottom; animation: pd-growy var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .12) - 1) * var(--ap-loop)); }
    .sv-loop .a-scan { animation: pd-scan var(--ap-loop) linear infinite; animation-delay: calc((var(--ph, 0) - 1) * var(--ap-loop)); }
    .sv-loop .a-switch { animation: pd-switch var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .3) - 1) * var(--ap-loop)); }
    .sv-loop .a-switchbg { animation: pd-switchbg var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .3) - 1) * var(--ap-loop)); }
    .sv-loop .a-key { animation: pd-key var(--ap-loop) linear infinite; animation-delay: calc((var(--on, .2) - 1) * var(--ap-loop)); }
    .sv-loop .a-ping { transform-box: fill-box; transform-origin: center; animation: pd-ping calc(var(--ap-loop) / 2) linear infinite; animation-delay: calc((var(--ph, 0) - 1) * var(--ap-loop)); }
  }
  /* a knob steps one stop right (Draft → Act) at --on, back 66% later */
  @keyframes pd-knob { 0% { translate: 0 0; animation-timing-function: var(--ap-spring); } 5%, 66% { translate: 88px 0; animation-timing-function: var(--ap-ease); } 72%, 100% { translate: 0 0; } }
  /* the orange press: scale .96, 120ms */
  @keyframes pd-press { 0% { scale: 1; } 1.5% { scale: .96; } 3%, 100% { scale: 1; } }
  /* in with the steps at --on, lifted out .2 later, back at the wrap */
  @keyframes pd-lift { 0% { opacity: 0; scale: .6; animation-timing-function: var(--ap-spring); } 4% { opacity: 1; scale: 1; } 20% { opacity: 1; translate: 0 0; animation-timing-function: var(--ap-ease); } 26%, 100% { opacity: 0; translate: 0 -40px; } }
  @keyframes pd-reveal { 0% { clip-path: inset(-20% 100% -20% -2%); animation-timing-function: var(--ap-ease); } 14% { clip-path: inset(-20% -2% -20% -2%); } 68% { opacity: 1; clip-path: inset(-20% -2% -20% -2%); animation-timing-function: var(--ap-ease); } 72%, 100% { opacity: 0; clip-path: inset(-20% -2% -20% -2%); } }
  @keyframes pd-grow { 0% { scale: 0 1; animation-timing-function: var(--ap-ease); } 10% { scale: 1 1; } 68% { scale: 1 1; opacity: 1; animation-timing-function: var(--ap-ease); } 72%, 100% { scale: 1 1; opacity: 0; } }
  @keyframes pd-growy { 0% { scale: 1 0; animation-timing-function: var(--ap-ease); } 10% { scale: 1 1; } 68% { scale: 1 1; opacity: 1; animation-timing-function: var(--ap-ease); } 72%, 100% { scale: 1 1; opacity: 0; } }
  @keyframes pd-scan { from { left: 0%; } to { left: 100%; } }
  @keyframes pd-switch { 0% { translate: 0 0; animation-timing-function: var(--ap-spring); } 5%, 66% { translate: 46px 0; animation-timing-function: var(--ap-ease); } 72%, 100% { translate: 0 0; } }
  @keyframes pd-switchbg { 0% { opacity: 0; } 5%, 66% { opacity: 1; } 72%, 100% { opacity: 0; } }
  @keyframes pd-key { 0% { translate: 0 0; } 1.5% { translate: 0 10px; } 3.5%, 100% { translate: 0 0; } }
  @keyframes pd-ping { 0% { scale: .4; opacity: .9; } 40%, 100% { scale: 2.6; opacity: 0; } }
`

/* ---------- Cards (scheme vocabulary, BRAND §8.3: one real line, a few labels, the rest skeleton) ---------- */

// Needs you: a count and rows of agent tiles; ons = phases at which each row's line writes in
const needsYou = (agents, { n = agents.length, ons = [], widths = [74, 58, 66, 70], row = '' } = {}) => card(`
  <div class="c-hd"><p class="sv-title">Needs you</p><span class="sv-pill">${n}</span></div>
  <div class="sv-rows">${agents.map((a, i) => `<div class="sv-row"${row}>${tile(a)}${sk(widths[i % 4], true, ons[i])}</div>`).join('')}</div>`)

// The Desk: three tabs, Needs you open
const desk = ({ on = .14 } = {}) => card(`
  <div class="c-hd"><p class="sv-title">Needs you</p><span class="sv-pill">3</span></div>
  <div class="sv-rows">${[['nova', 74], ['atlas', 58], ['echo', 66]].map(([a, l], i) => `<div class="sv-row${stepAttr(on + i * .04)}">${tile(a)}${sk(l, true)}<span class="sv-pill sv-pill--you">You</span></div>`).join('')}</div>
  <div class="sv-rows c-tabs">
    <div class="sv-row"><p class="sv-title">Worth a look</p>${sk(30)}</div>
    <div class="sv-row"><p class="sv-title">Good news</p>${sk(22)}</div>
  </div>`, 'c-desk')

// Incoming items, each routed to the agent who handles it
const incoming = ({ on = .1 } = {}) => card(`<div class="sv-rows">${[['instagram', 'nova'], ['tiktok', 'juno'], ['google', 'nova'], ['trustpilot', 'iris'], ['facebook', 'atlas'], ['linkedin', 'echo']].map(([n, a], i) =>
  `<div class="sv-row">${net(n)}${sk([62, 50, 70, 56, 64, 48][i], i % 3 === 0)}<span class="end${stepAttr(on + i * .025)}">${mk(a)}<span class="sv-tick"></span></span></div>`).join('')}</div>`, 'c-in')

// A draft: tile, name, department (or a label), a pill, skeleton
const draft = (a, { pill = 'Draft', lines = [92, 84, 70, 46], meta = DEPT[a] } = {}) => card(`
  <div class="c-who">${tile(a, 36)}<div><p class="sv-title">${NAME(a)}</p><p class="sv-meta is-${a}">${meta}</p></div>${pill ? `<span class="sv-pill">${pill}</span>` : ''}</div>
  <div class="c-lines">${lines.map((l, i) => sk(l, i === 0)).join('')}</div>`, 'c-draft')

// Why you're seeing this: rule, confidence, sources (the blue "?" is the control that opened it)
const why = (a, { on = .2, source = 'Order #48102 · Shopify', q = true } = {}) => card(`
  <div class="c-hd">${q ? '<span class="c-q">?</span>' : ''}<p class="sv-title">Why you’re seeing this</p></div>
  <div class="c-why">
    <p class="ln"><span>Rule</span>${sk(88, true)}</p>
    <p class="ln"><span>Confidence</span><span class="conf is-${a}"><i class="a-grow" style="--on:${on}"></i></span></p>
    <p class="ln"><span>Sources</span><b>${source}</b></p>
  </div>`, 'c-whycard')

// Batch: four of Nova's drafts, one button; the fifth waits with one word marked
const batch = ({ on = .12 } = {}) => card(`
  <div class="c-who">${tile('nova', 36)}<div><p class="sv-title">Nova</p><p class="sv-meta is-nova">Community</p></div><span class="sv-pill">4 ready</span></div>
  <div class="sv-rows" style="margin-top:14px">${['instagram', 'facebook', 'google', 'tiktok'].map((n, i) => `<div class="sv-row">${net(n)}${sk([70, 58, 76, 52][i], i === 0)}<span class="sv-tick${stepAttr(on + i * .03)}"></span></div>`).join('')}</div>
  <div style="margin-top:22px"><span class="sv-btn a-press" style="--on:.3">Send 4 ready</span></div>`, 'c-batch')
const fifth = () => card(`
  <div class="sv-row" style="min-height:0">${net('trustpilot')}${sk(60, true)}<span class="sv-pill">Draft</span></div>
  <div class="c-lines" style="margin-top:22px"><span class="c-line">${sk(30)}<span class="c-word is-nova"></span>${sk(26)}</span>${sk(72)}</div>`, 'c-fifth')

// Autonomy: Suggest · Draft · Act per action, two locked; Nova's knob steps to Act
const autonomy = ({ on = null } = {}) => card(`
  <div class="c-hd" style="padding-bottom:8px"><span class="c-steps"><span>Suggest</span><span>Draft</span><span>Act</span></span></div>
  <div class="sv-rows">${[['nova', 1, true], ['atlas', 1], ['iris', 2], ['echo', null], ['sage', 0], ['juno', null]].map(([a, pos, moves], i) =>
    `<div class="sv-row">${tile(a)}${sk([52, 60, 44, 56, 48, 40][i], i === 0)}${pos == null
      ? `<span class="c-track c-track--locked">${padlock()}</span>`
      : `<span class="c-track" style="--pos:${moves && on == null ? pos + 1 : pos}"><i></i><i></i><i></i><b${moves && on != null ? ` class="a-knob" style="--on:${on}"` : ''}></b></span>`}</div>`).join('')}</div>`, 'c-auto')
const sent = (a, on, n = 'instagram') => card(`<div class="sv-row" style="min-height:0">${tile(a)}${net(n)}${sk(54, true)}<span class="sv-pill sv-pill--ok${stepAttr(on)}">Sent</span></div>`, 'c-sent')
const always = (rows = 4, { on = .14 } = {}) => card(`
  <div class="c-hd">${padlock()}<p class="sv-title">Always you</p><span class="sv-pill sv-pill--you">You</span></div>
  <div class="sv-rows">${Array.from({ length: rows }, (_, i) => `<div class="sv-row">${sk([58, 44, 66, 50][i % 4], i === 0)}<span class="end${stepAttr(on + i * .04)}">${padlock()}</span></div>`).join('')}</div>`, 'c-always')

// The weekly plan: fourteen posts on five networks, two lift out to dashed slots
const PLAN = ['instagram', 'tiktok', 'linkedin', 'facebook', 'instagram', 'youtube', 'tiktok', 'linkedin', 'instagram', 'facebook', 'tiktok', 'youtube', 'instagram', 'linkedin']
const planBoard = ({ on = .08, lift = [5, 10], button = true } = {}) => card(`
  <div class="c-who">${tile('atlas', 36)}<div><p class="sv-title">Atlas</p><p class="sv-meta is-atlas">Publishing</p></div><span class="sv-pill">14 posts</span></div>
  <div class="c-week">${PLAN.map((n, i) => `<span class="c-cell">${lift.includes(i) ? '<span class="c-slot"></span>' : ''}<span class="c-post ${lift.includes(i) ? 'a-lift' : 'sv-step'}" style="--on:${f2(on + i * .011)}">${net(n)}${sk(80)}</span></span>`).join('')}</div>
  ${button ? '<div style="margin-top:26px"><span class="sv-btn a-press" style="--on:.32">Approve plan (12 of 14)</span></div>' : ''}`, 'c-plan')

// Playbook: one corrected word becomes a rule and reaches the next drafts
const correction = () => card(`
  <div class="c-who">${tile('nova', 36)}<div><p class="sv-title">Nova</p><p class="sv-meta is-nova">Community</p></div><span class="sv-pill">Draft</span></div>
  <div class="c-lines"><span class="c-line">${sk(24, true)}<span class="c-old"></span>${arrow()}<span class="c-word is-nova"></span></span>${sk(80)}${sk(56)}</div>`, 'c-draft')
const rule = ({ button = true } = {}) => card(`
  <div class="c-hd">${book()}<p class="sv-title">Playbook</p></div>
  <div class="c-lines" style="margin-top:6px">${sk(86, true)}<span class="c-line">${sk(34)}<span class="c-word is-nova"></span></span></div>
  ${button ? '<div style="margin-top:26px"><span class="sv-btn a-press" style="--on:.12">Add to Playbook</span></div>' : ''}`, 'c-rule')
const followed = (n, on = null) => card(`<div class="sv-row" style="min-height:0">${net(n)}${sk(46, true)}<span class="c-word is-nova" style="width:84px;height:22px"></span><span class="sv-tick${stepAttr(on)}"></span></div>`, 'c-follow')

// Clips: a long video, three moments, three vertical clips
const longVideo = ({ on = .1 } = {}) => card(`
  <div class="c-hd"><p class="sv-title">3 clips ready</p><span class="sv-tick end${stepAttr(.26)}"></span></div>
  <div class="c-video">${net('youtube')}<span class="play"></span></div>
  <div class="c-tl">${[[12, 9], [44, 7], [73, 10]].map(([l, w], i) => `<i class="a-grow" style="left:${l}%;width:${w}%;--on:${f2(on + i * .05)}"></i>`).join('')}<b class="a-scan"></b></div>`, 'c-long')
const clip = (n, { on = null, pill, ok = true, barOn = .14 } = {}) => card(`<div class="vid">${net(n)}<div class="cc"><i style="width:86%"></i><i style="width:54%"></i></div>${pill ? `<span class="sv-pill${ok ? ' sv-pill--ok' : ''}${stepAttr(on)}">${pill}</span>` : ''}</div><span class="bar"><i class="sv-write" style="--on:${f2(barOn)}"></i></span>`, 'c-clip')
const clipFan = (cls, clips) => `<div class="sv-plane ${cls}">${clips.map(([n, x, y, z, ph, o], i) => `
  <div class="sv-z"${typeof z === 'number' || z === 'mid' ? '' : ` data-z="${z}"`} style="left:${x}px;top:${y}px${typeof z === 'number' ? `;--z:${z}px` : ''}"><div class="sv-float" style="--fy:${-10 - i * 4}px;--ph:${ph}">${clip(n, o)}</div></div>`).join('')}</div>`

// Charts: a line drawn over a dashed baseline, a ping where it ends
const spark = (a, { on = .1, d = 'M0 150 C 60 146 100 152 160 144 S 260 148 300 140 S 360 136 400 120 S 450 30 520 22', base = 'M0 140 H520', end = [520, 22] } = {}) => `
  <svg class="c-chart is-${a}" viewBox="-12 -12 544 184" aria-hidden="true">
    <path d="${base}" stroke="var(--ap-grey-20)" stroke-width="3" stroke-dasharray="8 10" fill="none" stroke-linecap="round"/>
    <g class="a-reveal" style="--on:${f2(on)}"><path d="${d}" stroke="var(--c)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${end[0]}" cy="${end[1]}" r="10" fill="var(--c)"/></g>
    <circle class="a-ping" cx="${end[0]}" cy="${end[1]}" r="10" fill="none" stroke="var(--c)" stroke-width="3" style="--ph:${f2(on + .14)}"/>
  </svg>`
const signal = () => card(`<div class="c-hd">${tile('echo')}<p class="sv-title">Negative volume 3×</p></div>${spark('echo')}`, 'c-signal')
const moveCard = (a, on) => `<div class="sv-step" style="--on:${f2(on)}">${card(`<div class="sv-row" style="min-height:0">${tile(a)}${sk(70, true)}</div>`, 'c-move')}</div>`
const campaign = ({ on = .1 } = {}) => card(`
  <div class="c-hd">${tile('sage')}<p class="sv-title">Trail Week · TikTok at 118% of target</p></div>
  ${spark('sage', { on, d: 'M0 160 C 80 152 140 136 220 112 S 340 70 430 46', base: 'M0 160 L520 30', end: [430, 46] })}
  <div class="c-bars">
    <div class="c-bar is-sage">${net('instagram')}<span class="tr"><i class="a-grow" style="width:34.7%;--on:${f2(on + .08)}"></i><b style="left:84.7%"></b></span></div>
    <div class="c-bar is-sage">${net('tiktok')}<span class="tr"><i class="a-grow" style="width:100%;--on:${f2(on + .12)}"></i><b style="left:84.7%"></b></span></div>
  </div>`, 'c-camp')

// Morning brief: six lanes write into one brief
const brief = ({ on = .1 } = {}) => card(`
  <div class="c-hd">${tile('iris', 36)}<p class="sv-title">Morning brief</p><span class="sv-time end" style="font-size:24px;color:var(--ap-grey-80)">07:00</span></div>
  <div class="sv-rows">${ORDER.map((a, i) => `<div class="sv-row">${mk(a)}${sk([76, 60, 70, 52, 64, 46][i], i === 0, on + i * .03)}</div>`).join('')}</div>`, 'c-brief')

// Focus mode: Needs you counts 3 → 0; keycaps press in turn
const focus = () => card(`
  <div class="c-hd"><p class="sv-title">Needs you</p><span class="c-num end"><b class="sv-countfade" data-count="0" data-from="3" data-dur=".24" style="--on:.06;font-weight:inherit;display:inline-block">0</b></span></div>
  <div class="sv-row" style="min-height:0;margin-top:10px">${tile('nova')}${sk(70, true)}<span class="sv-tick${stepAttr(.26)}"></span></div>
  <div class="c-lines">${sk(88)}${sk(64)}</div>`, 'c-focus')
const keycaps = cls => `<div class="sv-plane ${cls}">${['A', 'E', 'R', 'S', 'C'].map((k, i) => `<div class="sv-z" style="left:${i * 150}px;top:${i % 2 ? 26 : 0}px;--z:${120 + i * 20}px"><div class="sv-float" style="--fy:${-8 - (i % 3) * 3}px;--ph:${f2(i / 5)}"><div class="sv-card c-key a-key" style="--on:${f2(.1 + i * .06)}">${k}</div></div></div>`).join('')}</div>`

// Promotion: 46 of 50 approved unchanged; the switch moves Draft → Act
const promotion = ({ on = .06 } = {}) => {
  const empty = [13, 27, 38, 44]
  return card(`
  <div class="c-who">${tile('nova', 36)}<p class="sv-title">46 of 50 approved unchanged</p></div>
  <div class="c-cells is-nova">${Array.from({ length: 50 }, (_, i) => empty.includes(i) ? '<i class="e"></i>' : `<i class="sv-step" style="--on:${f2(on + (i % 10) * .012 + Math.floor(i / 10) * .02)}"></i>`).join('')}</div>
  <div class="c-switch" style="margin-top:26px"><span>Draft</span><span class="t"><span class="on a-switchbg" style="--on:.24"></span><b class="a-switch" style="--on:.24"></b></span><span>Act</span></div>`, 'c-promo')
}
const answer = () => card(`<div class="c-btns"><span class="sv-btn a-press" style="--on:.36">Allow</span><span class="c-ghost c-ghost--stroked">Try for a week</span><span class="c-ghost">Not yet</span></div>`, 'c-answer')

// Undo: a sent post keeps its window
const undo = () => card(`
  <div class="c-who">${tile('atlas', 36)}<div><p class="sv-title">Atlas</p><p class="sv-meta is-atlas">Publishing</p></div><span class="sv-pill sv-pill--ok">Sent</span></div>
  <div class="c-media is-atlas">${net('instagram')}</div>
  <div class="c-lines">${sk(84, true)}${sk(60)}</div>
  <div style="margin-top:26px"><span class="c-blue"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/><path d="M12 3a9 9 0 0 1 8.2 12.7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>Undo · 9 min left</span></div>`, 'c-undo')

// Roles: the six route down to You, Claire and the team, in department order (no crossing)
const roles = () => `
  <svg class="wire" viewBox="0 0 900 560" width="900" height="560" aria-hidden="true">
    ${ORDER.map((a, i) => { const x = 75 + i * 150, to = [150, 150, 450, 450, 750, 750][i] + (i % 2 ? 40 : -40), d = `M${x} 140 C ${x} 230 ${to} 220 ${to} 300`; return `<path d="${d}" stroke="var(--agent-${a})" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${d}" pathLength="100" class="sv-pulse" stroke="var(--agent-${a}-dark-ink)" stroke-width="7" fill="none" stroke-linecap="round" style="--ph:${f2(i / 6)}"/>` }).join('')}
  </svg>
  <div class="r-tiles">${ORDER.map(a => `<span class="sv-tile" style="--ts:68px;--k:1.4;background:var(--agent-${a}-dark-wash)"><img src="${img(a, true)}" alt=""></span>`).join('')}</div>
  <div class="r-cards">
    ${card(`<span class="sv-pill sv-pill--you" style="height:52px;font-size:28px;padding:0 22px">You</span><div class="c-lines">${sk(80, true)}${sk(56)}</div>`)}
    ${card(`<span class="sv-tile is-claire" style="--ts:36px"><img src="${img('claire')}" alt=""></span><div class="c-lines">${sk(74, true)}${sk(50)}</div>`)}
    ${card(`<span class="r-av"><i>L</i><i>Y</i></span><div class="c-lines">${sk(68, true)}${sk(60)}</div>`)}
  </div>`
const ROLES_CSS = `
  .r-tiles { position: absolute; left: 0; top: 40px; width: 900px; display: grid; grid-template-columns: repeat(6, 150px); justify-items: center; }
  .r-tiles .sv-tile { border-radius: 26px; }
  .r-cards { position: absolute; left: 0; top: 300px; width: 900px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
  .r-cards .sv-card { display: grid; justify-items: center; padding: 30px 26px; }
  .r-cards .c-lines { width: 100%; }
  .r-av { display: flex; } .r-av i { display: grid; place-items: center; width: 54px; height: 54px; margin-left: -10px; border-radius: 50%; background: var(--ap-grey-10); box-shadow: 0 0 0 4px var(--ap-white); font-style: normal; font-size: 24px; font-weight: 700; } .r-av i:first-child { margin-left: 0; }`

// Ideas: eight open at most, Echo's stronger idea takes a slot
const ideas = ({ on = .14 } = {}) => card(`
  <div class="c-hd">${tile('atlas')}<p class="sv-title">Ideas · 8 open at most</p></div>
  <div class="c-ideas">${Array.from({ length: 8 }, (_, i) => i === 5
    ? `<span class="c-idea c-idea--new is-echo${stepAttr(on)}">${mk('echo')}${sk(70, true)}</span>`
    : `<span class="c-idea">${sk([70, 56, 64, 48, 60, 0, 52, 66][i], i % 3 === 0)}</span>`).join('')}</div>`, 'c-ideascard')
const IDEAS_CSS = `
  .c-ideas { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 8px; }
  .c-idea { display: flex; align-items: center; gap: 12px; height: 74px; padding: 0 18px; border-radius: 14px; box-shadow: inset 0 0 0 2px var(--ap-grey-20); }
  .c-idea .sv-sk { height: 12px; }
  .c-idea--new { background: var(--wash); box-shadow: inset 0 0 0 3px var(--c); }
  .c-idea--new .sv-sk { background: var(--ap-white); }`

// Handoff: Echo's trend, Atlas's draft, the person who decides
const trend = ({ on = .1 } = {}) => card(`<div class="c-who">${tile('echo', 36)}<div><p class="sv-title">Echo</p><p class="sv-meta is-echo">Spotted</p></div><span class="sv-pill sv-pill--agent is-echo">4× this week</span></div>
  <div style="margin-top:18px">${spark('echo', { on, d: 'M0 150 C 70 148 130 146 200 140 S 300 120 360 100 S 440 50 520 26', end: [520, 26] })}</div>`, 'c-trend')
const step = (a, label, lines) => card(`<div class="c-who">${tile(a, 36)}<div><p class="sv-title">${NAME(a)}</p><p class="sv-meta is-${a}">${label}</p></div></div><div class="c-lines">${lines.map((l, i) => sk(l, i === 0)).join('')}</div>`, 'c-step')
const youStep = (done, on = .26) => card(`<div class="c-who"><span class="sv-pill sv-pill--you" style="height:48px;font-size:26px;padding:0 20px">You</span><p class="sv-title">${done ? 'Approved' : 'Needs you'}</p>${done ? `<span class="sv-tick end${stepAttr(on)}"></span>` : ''}</div><div class="c-lines">${sk(70, true)}</div>`, 'c-step')
const HANDOFF_CSS = `
  .hs { left: 80px; top: 640px; width: 860px; height: 560px; --rx: 10deg; --ry: -14deg; --rz: 2deg; }
  .hs .sv-card { width: 370px; padding: 22px 24px 26px; }`
const handoffStage = cards => `<div class="sv-plane hs">
  <svg class="wire" viewBox="0 0 900 600" width="900" height="600" aria-hidden="true">
    <path d="M170 190 C 170 250 210 280 280 280" stroke="var(--agent-echo)" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M170 190 C 170 250 210 280 280 280" pathLength="100" class="sv-pulse" stroke="var(--agent-echo-dark-ink)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M450 390 C 450 440 470 465 500 465" stroke="var(--agent-atlas)" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M450 390 C 450 440 470 465 500 465" pathLength="100" class="sv-pulse" stroke="var(--agent-atlas-dark-ink)" stroke-width="7" fill="none" stroke-linecap="round" style="--ph:.25"/>
  </svg>
  ${cards.map(([x, y, z, ph, c]) => `<div class="sv-z" style="left:${x}px;top:${y}px;--z:${z}px"><div class="sv-float" style="--fy:-12px;--ph:${ph}">${c}</div></div>`).join('')}
</div>`

// The day: six agents, then you with nothing left. The rows stay put (the card is never empty, frame 0 included);
// each agent's line writes in down the day, then the evening tick lands.
const timeline = ({ on = .1 } = {}) => card(`<ul class="c-day">${[['07:00', 'iris'], ['07:30', 'sage'], ['07:41', 'nova'], ['08:30', 'juno'], ['09:10', 'atlas'], ['14:00', 'echo']].map(([t, a], i) =>
  `<li><span class="sv-time">${t}</span>${mk(a)}<b>${NAME(a)}</b>${sk([60, 50, 66, 44, 58, 52][i], i === 0, on + i * .03)}</li>`).join('')}
  <li><span class="sv-time t-word">Evening</span><span class="sv-pill sv-pill--you">You</span><span class="sv-tick end sv-step" style="--on:${f2(on + .19)}"></span></li></ul>`, 'c-daycard')
const DAY_CSS = `
  .c-day { display: grid; }
  .c-day li { display: flex; align-items: center; gap: 20px; min-height: 76px; font-size: 27px; }
  .c-day li + li { border-top: 1px solid var(--ap-grey-20); }
  .c-day .sv-time { width: 128px; flex: none; font-size: 26px; color: var(--ap-grey-80); }
  .c-day .sv-mk { width: 34px; height: 34px; }
  .c-day b { width: 92px; flex: none; font-weight: 700; }
  .c-day .sv-sk { height: 12px; }`

// Before / after: eight tabs, then one Desk
const tabs8 = () => ['instagram', 'tiktok', 'linkedin', 'facebook', 'youtube', 'x', 'google', 'trustpilot'].map((n, i) =>
  `<div class="sv-z" style="left:${(i % 2) * 70 + (i * 8)}px;top:${i * 62}px;--z:${-140 + (i % 3) * 70}px"><div class="sv-float" style="--fy:${-6 - (i % 3) * 4}px;--fx:${i % 2 ? 6 : -6}px;--ph:${f2(i / 8)}">${card(`<div class="sv-row" style="min-height:0">${net(n)}${sk([60, 44, 52, 70, 48, 56, 64, 40][i], true)}</div>`, 'sv-card--night c-tab')}</div></div>`).join('')
const deskTeam = ({ on = .2 } = {}) => card(`
  <div class="c-team">${ORDER.map(a => mk(a)).join('')}</div>
  <div class="c-hd" style="margin-top:22px"><p class="sv-title">Needs you</p><span class="sv-pill">3</span></div>
  <div class="sv-rows">${[['nova', 74], ['atlas', 58], ['echo', 66]].map(([a, l], i) => `<div class="sv-row">${tile(a)}${sk(l, true)}<span class="sv-tick${stepAttr(on + i * .04)}"></span></div>`).join('')}</div>`, 'c-deskteam')

// The demo: the one orange decision
const demo = () => card(`<div class="c-btns" style="gap:26px"><span class="sv-btn a-press" style="--on:.3">Try the demo</span><span class="c-url">mbousendorfer.github.io/protopulse</span></div>`, 'c-demo')
const CTA_CSS = `
  .c-demo { display: inline-block; padding: 26px 30px; }
  .c-url { font-size: 28px; font-weight: 600; color: var(--ap-grey-100); white-space: nowrap; }`

// Inbox rows (number-142): Nova answers, Sent pops in
const inbox = rows => card(`<div class="sv-rows">${rows.map(([n, on]) => `<div class="sv-row">${net(n)}${sk(62)}<span class="end" style="width:150px"><span class="${stepAttr(on).slice(1)}">${mk('nova')}</span><span class="sv-pill sv-pill--ok${stepAttr(on + .02)}">Sent</span></span></div>`).join('')}</div>`, 'c-inbox')

/* ---------- Document ---------- */
const doc = ({ title, cls, poster = .6, css = '', ground, stage, safe, count = '' }) => `<!doctype html>
<html lang="en">
<head>
${head({ root: R, title: esc(title) })}
<!-- Built by scripts/build-social-product-data.mjs on the Social v3 kit (campaign/social/kit/README.md). Copy:
     copy/social-product-data.md. Edit the generator, not this file. ?t=<ms> freezes a frame, ?poster the poster. -->
<style>${POST_CSS}${css}</style>
</head>
<body class="sv ap-navy${cls ? ' ' + cls : ''}" data-format="portrait" data-poster="${poster}">
${netSprite()}
<div class="sv-ground" aria-hidden="true">${ground}</div>
<div class="sv-stage" aria-hidden="true">${stage}</div>
<div class="sv-grain" aria-hidden="true"></div>
<div class="sv-safe">${safe}</div>${count ? `\n<span class="sv-count">${count}</span>` : ''}
</body>
</html>
`
const top = (right = '') => `<div class="sv-top">${wordmark()}${right}</div>`
// t-h / t-sub / t-num first in the class list: scripts/build-gallery.mjs reads the words on each image by them
const H = (h, size) => `<h1 class="t-h sv-h" style="font-size:${size}px">${esc(h)}</h1>`
const L = (s, style = '') => `<p class="t-sub sv-lead"${style ? ` style="${style}"` : ''}>${esc(s)}</p>`
const kick = (t, who) => `<p class="kick">${t ? `<span class="sv-time${/\d/.test(t) ? '' : ' t-word'}">${t}</span>` : ''}${who}</p>`
const youLock = label => `<span class="sv-lock"><span class="you-pill">You</span>${label ? `<b>${label}</b>` : ''}</span>`

/* ---------- The posts ---------- */
const P = []
const add = (dir, id, mp4, o) => P.push({ dir, id, mp4, html: doc(o) })

/* ===== Product & features · single posts (PNG + loop) ===== */

add('product', 'feature-desk', true, {
  title: 'The Desk · feature',
  css: `
  .in { left: 60px; top: 650px; width: 500px; --rx: 8deg; --ry: 18deg; --rz: -3deg; }
  .in .sv-card { padding: 6px 26px; } .in .sv-row { min-height: 70px; }
  .dk { left: 400px; top: 640px; width: 560px; --rx: 8deg; --ry: 18deg; --rz: -3deg; }
  .dk .sv-card { padding: 26px 28px 8px; } .dk .sv-row { min-height: 70px; }
  .dk .c-tabs { margin-top: 10px; border-top: 1px solid var(--ap-grey-20); }
  .dk .c-tabs .sv-row { min-height: 64px; } .dk .c-tabs .sv-title { font-size: 26px; width: 200px; flex: none; }`,
  ground: aurora({ x: 62, y: 70, s: 1900, r: 14 }),
  stage: plane('in', -220, '--fy:-12px;--ph:.2', incoming({ on: .1 })) + plane('dk', 60, '--fy:-16px;--fx:6px;--ph:.45', halo('nova') + desk({ on: .18 })),
  safe: `${top()}${H('One screen tells you what needs you.', 100)}${L('The Desk sorts the day into Needs you, Worth a look and Good news, each with its count.')}${legal}`,
})

add('product', 'feature-batch-undo', true, {
  title: 'Batch and Undo · feature', cls: 'is-nova',
  css: `
  .big { --size: 900px; left: 420px; top: -170px; --hy: -16px; }
  .bt { left: 64px; top: 200px; width: 600px; --rx: 8deg; --ry: 18deg; --rz: -3deg; }
  .bt .sv-card { padding: 30px 30px 34px; } .bt .sv-row { min-height: 72px; }
  .ff { left: 650px; top: 430px; width: 400px; --rx: 8deg; --ry: 18deg; --rz: -3deg; }
  .ff .sv-card { padding: 26px 26px 30px; }
  .who { margin-top: auto; }
  .who + .sv-h { margin-top: 24px; }
  .sv-legal { margin-top: 36px; }`,
  ground: solo('nova', { x: 20, y: 24, s: 1300, hs: 0, sx: 100, sy: 96 }),
  stage: bigMark('nova', 'big') + plane('ff', -80, '--fy:-10px;--ph:.6', fifth()) + plane('bt', 60, '--fy:-14px;--ph:.15', batch({ on: .12 })),
  safe: `${top()}<p class="who">${lock('nova')}</p>${H('Four replies, one click, one Undo.', 100)}${L('Nova groups the drafts she is sure of. The fifth has one word to check, so it waits for you.')}${legal}`,
})

add('product', 'feature-autonomy', true, {
  title: 'Suggest, Draft or Act · feature',
  css: `
  .sv-h { margin-top: 72px; }
  .au { left: 110px; top: 690px; width: 760px; --rx: 10deg; --ry: -16deg; --rz: 3deg; }
  .au .sv-card { padding: 20px 30px 8px; } .au .sv-row { min-height: 60px; }
  .se { left: 520px; top: 1010px; width: 480px; --rx: 10deg; --ry: -16deg; --rz: 3deg; }
  .se .sv-card { padding: 22px 24px; }`,
  ground: aurora({ x: 66, y: 72, s: 1800, r: 12 }),
  stage: plane('au', -40, '--fy:-12px;--ph:.2', autonomy({ on: .16 })) + plane('se', 'front', '--fy:-16px;--ph:.5', halo('nova') + sent('nova', .24)),
  safe: `${top()}${H('Suggest, Draft or Act. You choose, per action.', 96)}${L('Each agent goes as far as you allow, and you can take it back. Press, legal and pricing stay with you.')}${legal}`,
})

add('product', 'feature-explain', true, {
  title: 'Every action says why · feature', cls: 'is-nova',
  css: `
  .df { left: 70px; top: 150px; width: 640px; --rx: -8deg; --ry: 16deg; --rz: -3deg; }
  .df .sv-card { padding: 32px 34px 40px; }
  .wy { left: 300px; top: 410px; width: 690px; --rx: -8deg; --ry: 16deg; --rz: -3deg; }
  .wy .sv-card { padding: 32px 34px 36px; }
  .sv-h { margin-top: auto; }
  .sv-legal { margin-top: 36px; }`,
  ground: solo('nova', { x: 40, y: 34, hx: 52, hy: 36, sx: 100, sy: 100 }),
  stage: plane('df', 'back', '--fy:-12px', draft('nova')) + plane('wy', 'front', '--fy:-18px;--ph:.35', why('nova', { on: .16 })),
  safe: `${top()}${H('Every action says why.', 112)}${L('Which agent, which Playbook rule, how sure it is, and the sources it read.')}${legal}`,
})

add('product', 'feature-plan', true, {
  title: 'The weekly plan · feature', cls: 'is-atlas',
  css: `
  .pl { left: 120px; top: 650px; width: 860px; --rx: 16deg; --ry: -10deg; --rz: 3deg; }
  .pl .sv-card { padding: 26px 28px 28px; }`,
  ground: solo('atlas', { x: 66, y: 76, hx: 58, hy: 70, hs: 620, sx: 0, sy: 0 }),
  stage: plane('pl', -60, '--fy:-14px;--ph:.2', halo('atlas') + planBoard({ on: .08 })),
  safe: `${top(lock('atlas'))}${H('Approve the week, not forty posts.', 100)}${L("Atlas drafts next week's plan on Thursday. In the Fernway demo: 14 posts, 2 taken out, 12 approved at once.")}${legal}`,
})

add('product', 'feature-playbook', true, {
  title: 'The Playbook · feature', cls: 'is-nova',
  css: `
  .co { left: 50px; top: 630px; width: 580px; --rx: 10deg; --ry: 18deg; --rz: -3deg; }
  .co .sv-card { padding: 28px 30px 34px; }
  .ru { left: 500px; top: 720px; width: 500px; --rx: 10deg; --ry: 18deg; --rz: -3deg; }
  .ru .sv-card { padding: 28px 30px 32px; }
  .fo { left: 130px; top: 930px; width: 460px; --rx: 10deg; --ry: 18deg; --rz: -3deg; }
  .fo .sv-float { display: grid; gap: 14px; } .fo .sv-card { padding: 18px 22px; }`,
  ground: solo('nova', { x: 66, y: 72, hx: 70, hy: 66, sx: 0, sy: 0 }),
  stage: plane('co', -40, '--fy:-10px', correction()) + plane('fo', -60, '--fy:-8px;--ph:.5', ['instagram', 'facebook', 'google'].map((n, i) => followed(n, .2 + i * .04)).join('')) + plane('ru', 120, '--fy:-16px;--ph:.3', halo('nova') + rule()),
  safe: `${top()}${H('Correct it once. The team remembers.', 100)}${L("One edit becomes a Playbook rule. Nova's next three drafts follow it.")}${legal}`,
})

add('product', 'feature-clips', true, {
  title: 'Clips · feature', cls: 'is-juno',
  css: `
  .big { --size: 520px; left: -170px; top: 600px; --hy: -14px; }
  .sv-h { margin-top: 76px; }
  .lv { left: 380px; top: 600px; width: 600px; --rx: 8deg; --ry: -18deg; --rz: 3deg; }
  .lv .sv-card { padding: 24px 26px 30px; } .lv .c-video { height: 200px; }
  .cl { left: 420px; top: 830px; width: 640px; height: 360px; --rx: 8deg; --ry: -18deg; --rz: 3deg; }
  .cl .c-clip { width: 196px; height: 330px; padding: 10px; border-radius: 24px; gap: 12px; }`,
  ground: solo('juno', { x: 60, y: 46, s: 1300, hs: 0, sx: 100, sy: 0 }),
  stage: bigMark('juno', 'big') + plane('lv', 'back', '--fy:-10px', longVideo({ on: .1 })) +
    clipFan('cl', [['tiktok', 0, 40, 0, .5, { barOn: .2 }], ['instagram', 200, 20, 40, .25, { barOn: .24 }], ['youtube', 400, 0, 80, 0, { barOn: .24, pill: 'Ready', on: .26 }]]),
  safe: `${top(lock('juno'))}${H('Your long video, cut into clips.', 100)}${L('Juno finds the moments, captions them and frames one version per network. A customer on screen waits for a signed release.', 'font-size:38px')}${legal}`,
})

add('product', 'feature-signal', true, {
  title: 'Signals · feature', cls: 'is-echo',
  css: `
  .big { --size: 700px; left: 625px; top: 545px; --hy: -14px; }
  .sg { left: 70px; top: 610px; width: 620px; --rx: 8deg; --ry: 18deg; --rz: -3deg; }
  .sg .sv-card { padding: 28px 30px 26px; }
  .mv { left: 480px; top: 820px; width: 450px; --rx: 8deg; --ry: 18deg; --rz: -3deg; }
  .mv .sv-float { display: grid; gap: 14px; } .mv .sv-card { padding: 18px 22px; }`,
  ground: solo('echo', { x: 44, y: 50, s: 1300, hs: 0, sx: 0, sy: 0 }),
  stage: bigMark('echo', 'big', .16) + plane('sg', -60, '--fy:-10px', signal()) + plane('mv', 100, '--fy:-14px;--ph:.4', [['nova', .18], ['atlas', .22], ['echo', .26]].map(([a, on]) => moveCard(a, on)).join('')),
  safe: `${top(lock('echo'))}${H('Echo brings you the conclusion.', 104)}${L('When negative mentions run at 3× the usual rate, she raises it with three moves ready.')}${legal}`,
})

add('product', 'whats-new-focus', true, {
  title: "What's new · Focus mode",
  css: `
  .fc { left: 120px; top: 640px; width: 640px; --rx: 12deg; --ry: -14deg; --rz: 3deg; }
  .fc .sv-card { padding: 30px 32px 36px; }
  .ky { left: 170px; top: 990px; width: 800px; height: 200px; --rx: 12deg; --ry: -14deg; --rz: 3deg; }`,
  ground: aurora({ x: 56, y: 72, s: 1700, r: 10 }),
  stage: plane('fc', 'back', '--fy:-12px;--ph:.15', focus()) + keycaps('ky'),
  safe: `${top('<span class="wn">What’s new</span>')}<p class="wn-name">Focus mode</p>${H('Only what needs you, one at a time.', 100)}${L('Press F. A approves, E edits, R rejects, S snoozes, C asks Claire.')}${legal}`,
})

add('product', 'whats-new-promotion', true, {
  title: "What's new · Agents ask for more", cls: 'is-nova',
  css: `
  .big { --size: 620px; left: 680px; top: 600px; --hy: -12px; }
  .pr { left: 70px; top: 650px; width: 620px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .pr .sv-card { padding: 26px 28px 28px; }
  .an { left: 380px; top: 990px; width: 640px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .an .sv-card { padding: 20px; display: inline-block; }
  .sv-lead { font-size: 36px; }`,
  ground: solo('nova', { x: 48, y: 56, s: 1200, hs: 0, sx: 0, sy: 0 }),
  stage: bigMark('nova', 'big', .2) + plane('pr', -40, '--fy:-10px', promotion()) + plane('an', 100, '--fy:-14px;--ph:.4', answer()),
  safe: `${top('<span class="wn">What’s new</span>')}<p class="wn-name">Agents ask for more</p>${H('Nova asks before she does more.', 100)}${L('In the Fernway demo, 46 of her last 50 complaint replies went out unchanged. You answer Allow, Try for a week or Not yet.')}${legal}`,
})

/* ===== How Agorapulse v2 works · 8 slides (the cover loops) ===== */
const inner = (dir, id, o) => add(dir, id, false, o)
const HOWN = 8
// 01 = the reference cover (campaign/social/kit/reference/how-it-works-cover.html), same staging
add('product', 'how-it-works-01', true, {
  title: 'How Agorapulse v2 works · cover',
  css: `
  .sv-lead { max-width: 720px; font-size: 42px; }
  .desk1 { left: 250px; top: 590px; width: 700px; --rx: 12deg; --ry: -16deg; --rz: 3deg; }
  .desk1 .sv-card { padding: 26px 30px 12px; }
  .team { left: 40px; top: 1000px; width: 1100px; --rx: 18deg; --ry: -16deg; --rz: -2deg; }`,
  ground: aurora({ x: 50, y: 64, s: 1800, r: 12 }),
  stage: `<div class="sv-plane team"><div class="sv-z" style="--z:80px">${team(112, 48)}</div></div>` +
    plane('desk1', 'back', '--fy:-14px;--ph:.2', needsYou(['nova', 'atlas', 'echo'], { ons: [.2, .24, .28] })),
  safe: `${top()}${H('How Agorapulse v2 works.', 116)}${L('Six agents run the routine. You make the calls.')}${legal}`,
  count: `1 of ${HOWN}`,
})
inner('product', 'how-it-works-02', {
  title: 'How Agorapulse v2 works · 2 of 8',
  css: `
  .ro { left: 90px; top: 640px; width: 900px; height: 560px; --rx: 14deg; --ry: -12deg; --rz: 2deg; }${ROLES_CSS}`,
  ground: aurora({ x: 50, y: 66, s: 1800, r: 8 }),
  stage: `<div class="sv-plane ro"><div class="sv-z" style="width:900px;height:560px">${roles()}</div></div>`,
  safe: `${top()}${H('Six agents. They report to you.', 104)}${L('Nova, Atlas, Iris, Echo, Sage and Juno each own one department. Claire signs off on the hard calls.')}${legal}`,
  count: `2 of ${HOWN}`,
})
inner('product', 'how-it-works-03', {
  title: 'How Agorapulse v2 works · 3 of 8',
  css: `
  .dk { left: 220px; top: 620px; width: 640px; --rx: 10deg; --ry: -16deg; --rz: 3deg; }
  .dk .c-tabs { margin-top: 10px; border-top: 1px solid var(--ap-grey-20); }
  .dk .c-tabs .sv-row { min-height: 72px; } .dk .c-tabs .sv-title { font-size: 26px; width: 210px; flex: none; }`,
  ground: aurora({ x: 54, y: 74, s: 1800, r: 10 }),
  stage: plane('dk', 0, '--fy:-14px', halo('atlas') + desk()),
  safe: `${top()}${H('One screen tells you what needs you.', 100)}${L('The Desk: Needs you, Worth a look, Good news. One item at a time.')}${legal}`,
  count: `3 of ${HOWN}`,
})
inner('product', 'how-it-works-04', {
  title: 'How Agorapulse v2 works · 4 of 8',
  css: `
  .au { left: 150px; top: 630px; width: 780px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .au .sv-card { padding: 22px 30px 10px; } .au .sv-row { min-height: 72px; }`,
  ground: aurora({ x: 56, y: 76, s: 1800, r: 6 }),
  stage: plane('au', 0, '--fy:-12px', autonomy()),
  safe: `${top()}${H('You set how far each one goes.', 104)}${L('Suggest, Draft or Act, per action. Some actions are always you.')}${legal}`,
  count: `4 of ${HOWN}`,
})
// 05 = the reference inner slide (campaign/social/kit/reference/how-it-works-05.html), same staging
inner('product', 'how-it-works-05', {
  title: 'How Agorapulse v2 works · 5 of 8', cls: 'is-nova',
  css: `
  .sv-h { margin-top: 80px; }
  .df { left: 60px; top: 600px; width: 680px; --rx: 10deg; --ry: 16deg; --rz: -4deg; }
  .df .sv-card { padding: 32px 34px 40px; }
  .wy { left: 300px; top: 850px; width: 640px; --rx: 8deg; --ry: 12deg; --rz: -2deg; }
  .wy .sv-card { padding: 32px 34px; }`,
  ground: solo('nova', { x: 26, y: 66, s: 1300, hx: 40, hy: 62, hs: 520, sx: 0, sy: 0 }),
  stage: plane('df', 'back', '--fy:-12px', draft('nova')) + plane('wy', 'front', '--fy:-18px;--ph:.35', why('nova', { q: false })),
  safe: `${top(lock('nova'))}${H('Every action says why.', 112)}${L('The agent, the Playbook rule, a confidence score and the sources.')}${legal}`,
  count: `5 of ${HOWN}`,
})
inner('product', 'how-it-works-06', {
  title: 'How Agorapulse v2 works · 6 of 8', cls: 'is-atlas',
  css: `
  .un { left: 100px; top: 600px; width: 600px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .un .sv-card { padding: 30px 32px 32px; }
  .al { left: 520px; top: 860px; width: 420px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .al .sv-card { padding: 24px 26px 6px; }`,
  ground: solo('atlas', { x: 62, y: 66, hx: 56, hy: 64, sx: 100, sy: 0 }),
  stage: plane('un', 'back', '--fy:-12px', undo()) + plane('al', 'front', '--fy:-16px;--ph:.4', always(2)),
  safe: `${top()}${H('What can be undone shows its window.', 100)}${L("Undo · 9 min left. What can't be undone says so before you click.")}${legal}`,
  count: `6 of ${HOWN}`,
})
inner('product', 'how-it-works-07', {
  title: 'How Agorapulse v2 works · 7 of 8', cls: 'is-nova',
  css: `
  .ru { left: 80px; top: 620px; width: 600px; --rx: 10deg; --ry: -16deg; --rz: 3deg; }
  .ru .sv-card { padding: 28px 30px 32px; }
  .fo { left: 460px; top: 850px; width: 500px; --rx: 10deg; --ry: -16deg; --rz: 3deg; }
  .fo .sv-float { display: grid; gap: 16px; } .fo .sv-card { padding: 20px 24px; }`,
  ground: aurora({ x: 50, y: 76, s: 1800, r: 10 }),
  stage: plane('ru', 0, '--fy:-10px', rule({ button: false })) + plane('fo', 80, '--fy:-14px;--ph:.4', ['instagram', 'facebook', 'google'].map(n => followed(n)).join('')),
  safe: `${top()}${H('Correct it once. The team remembers.', 100)}${L('Your edits become Playbook rules that every agent follows.')}${legal}`,
  count: `7 of ${HOWN}`,
})
const ctaSlide = (dir, id, h, sub, count) => inner(dir, id, {
  title: `${h} · ${count}`,
  css: `
  .team { left: 60px; top: 700px; width: 1000px; --rx: 16deg; --ry: -14deg; --rz: -2deg; }
  .dm { left: 150px; top: 960px; width: 820px; --rx: 12deg; --ry: -14deg; --rz: 2deg; }${CTA_CSS}`,
  ground: aurora({ x: 50, y: 66, s: 1900, r: 12 }),
  stage: `<div class="sv-plane team"><div class="sv-z" style="--z:40px">${team(120, 46)}</div></div>` + plane('dm', 'front', '--fy:-12px', demo()),
  safe: `${top()}${H(h, 104)}${L(sub)}${legal}`,
  count,
})
ctaSlide('product', 'how-it-works-08', 'Meet your team in the Fernway demo.', 'A full workspace for a fictional outdoor brand. Nothing to install.', `8 of ${HOWN}`)

/* ===== Data & story · demo numbers (PNG + loop; the number counts up) ===== */
const counter = (num, attrs) => `<b class="sv-countfade" ${attrs} style="--on:.04;font-weight:inherit;display:inline-block">${num}</b>`
const numberPost = (id, { agent, num, attrs, sub, ground, stage, css = '' }) => add('data', id, true, {
  title: `${num} · ${NAME(agent)} · Fernway demo number`, cls: `is-${agent}`,
  css: `
  .num { margin-top: 84px; margin-left: -10px; }
  .sub { margin-top: 40px; max-width: 720px; font-size: 46px; font-weight: 600; line-height: 1.16; letter-spacing: -0.015em; }
  .foot2 { margin-top: auto; }
  .sv-legal { margin-top: 24px; }${css}`,
  ground, stage,
  safe: `${top('<span class="sv-small">Fernway demo workspace</span>')}
    <p class="t-num sv-num num">${counter(num, attrs)}</p>
    <p class="t-sub sub">${esc(sub)}</p>
    <p class="foot2">${lock(agent)}</p>
    ${legal}`,
})
const NUMLIGHT = a => solo(a, { x: 86, y: 70, s: 1300, hx: 80, hy: 68, sx: 0, sy: 6, ss: 1200 })

numberPost('number-142', {
  agent: 'nova', num: '142', attrs: 'data-count="142"',
  sub: 'conversations handled overnight by Nova. Four need you this morning.',
  css: `
  .ib { left: 380px; top: 770px; width: 600px; --rx: 8deg; --ry: -20deg; --rz: 4deg; }
  .ib .sv-card { padding: 6px 28px; } .ib .sv-row { min-height: 70px; }
  .ny { left: 640px; top: 960px; width: 380px; --rx: 8deg; --ry: -20deg; --rz: 4deg; }
  .ny .sv-card { padding: 24px 26px 8px; }`,
  ground: NUMLIGHT('nova'),
  stage: plane('ib', 'back', '--fy:-12px;--ph:.1', inbox([['instagram', .12], ['facebook', .15], ['tiktok', .18], ['google', .21], ['trustpilot', .24]])) +
    plane('ny', 80, '--fy:-18px;--ph:.4', halo('nova') + needsYou(['nova', 'nova', 'nova', 'nova'], { n: 4, widths: [70, 56, 64, 48], row: ' style="min-height:56px"' })),
})
numberPost('number-14', {
  agent: 'atlas', num: '14', attrs: 'data-count="14"',
  sub: "posts on 5 networks in next week's plan. Atlas drafted it on Thursday; Sam approved 12.",
  css: `
  .pl { left: 400px; top: 750px; width: 620px; --rx: 18deg; --ry: -18deg; --rz: 4deg; }
  .pl .sv-card { padding: 24px 26px 26px; } .pl .c-week { gap: 10px; } .pl .c-post { padding: 9px; } .pl .c-post .sv-net { width: 26px; height: 26px; }
  .pl .sv-btn { height: 58px; font-size: 23px; padding: 0 22px; }`,
  ground: NUMLIGHT('atlas'),
  stage: plane('pl', 0, '--fy:-14px;--ph:.2', halo('atlas') + planBoard({ on: .1 })),
})
numberPost('number-64', {
  agent: 'iris', num: '6.4%', attrs: 'data-count="6.4" data-decimals="1" data-suffix="%"',
  sub: 'engagement rate on the Storm Jacket carousel after 20 hours, three times the account average. Iris flagged it.',
  css: `
  .sub { font-size: 42px; }
  .ca { left: 360px; top: 760px; width: 400px; --rx: 8deg; --ry: -20deg; --rz: 4deg; }
  .ca .sv-card { padding: 14px; }
  .ca .c-media { margin-top: 0; height: 340px; }
  .ca .dots { display: flex; justify-content: center; gap: 10px; margin: 18px 0 8px; } .ca .dots i { width: 12px; height: 12px; border-radius: 50%; background: var(--ap-grey-20); } .ca .dots i:first-child { background: var(--agent-iris); }
  .ch { left: 670px; top: 850px; width: 400px; --rx: 8deg; --ry: -20deg; --rz: 4deg; }
  .ch .sv-card { padding: 26px 28px 30px; }
  .ch .cols { display: grid; grid-template-columns: 1fr 1fr; align-items: end; gap: 26px; height: 220px; margin-top: 18px; padding: 0 16px; border-bottom: 2px solid var(--ap-grey-20); }
  .ch .cols i { display: block; border-radius: 12px 12px 0 0; }`,
  ground: NUMLIGHT('iris'),
  stage: plane('ca', 'back', '--fy:-12px;--ph:.15', card(`<div class="c-media is-iris">${net('instagram')}</div><div class="dots"><i></i><i></i><i></i><i></i></div>`)) +
    plane('ch', 'front', '--fy:-16px;--ph:.45', halo('iris') + card(`<div class="c-who">${tile('iris')}<p class="sv-title">3× the account average</p></div><div class="cols"><i class="a-growy" style="height:32%;background:var(--ap-grey-20);--on:.1"></i><i class="a-growy" style="height:96%;background:var(--agent-iris);--on:.14"></i></div>`)),
})
// 48k = the reference big number (campaign/social/kit/reference/number-48k.html), same staging
numberPost('number-48k', {
  agent: 'juno', num: '48k', attrs: 'data-count="48" data-suffix="k"',
  sub: 'views on TikTok for the repair clip Juno cut from a long video.',
  css: `
  .sub { max-width: 700px; }
  .clips { left: 300px; top: 710px; width: 780px; height: 600px; --rx: 8deg; --ry: -22deg; --rz: 4deg; }
  .clips .c-clip { width: 272px; height: 484px; padding: 14px; border-radius: 30px; gap: 16px; }`,
  ground: g('is-juno', '--x:80%;--y:70%;--s:1400px;--a:.7;--dx:-50px;--dy:-20px') + g('sv-glow--hot is-juno', '--x:76%;--y:66%;--s:560px;--a:.55;--b:90px;--ph:.3') + g('sv-glow--steel', '--x:0%;--y:6%;--s:1200px;--a:.42;--ph:.6') + V,
  stage: clipFan('clips', [['youtube', 0, 60, 'back', .5, { barOn: .14 }], ['instagram', 230, 30, 'mid', .25, { barOn: .2 }], ['tiktok', 450, 0, 'front', 0, { barOn: .26, pill: 'Sent', on: .28 }]]),
})

/* ===== A day with the team · 8 slides (the cover loops) ===== */
const DAYN = 8
add('data', 'day-01', true, {
  title: 'A day with the team · cover',
  css: `
  .sv-lead { max-width: 820px; }
  .tl { left: 150px; top: 620px; width: 760px; --rx: 12deg; --ry: -16deg; --rz: 3deg; }
  .tl .sv-card { padding: 8px 32px; }${DAY_CSS}`,
  ground: aurora({ x: 54, y: 74, s: 1900, r: 12 }),
  stage: plane('tl', 0, '--fy:-14px;--ph:.2', timeline({ on: .08 })),
  safe: `${top()}${H('A day with the team.', 116)}${L('One day in the Fernway demo workspace, from the 07:00 brief to the evening.')}${legal}`,
  count: `1 of ${DAYN}`,
})
inner('data', 'day-02', {
  title: 'A day with the team · 07:00 Iris', cls: 'is-iris',
  css: `
  .br { left: 100px; top: 700px; width: 620px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .br .sv-card { padding: 26px 30px 10px; } .br .sv-row { min-height: 60px; }
  .st { left: 600px; top: 860px; width: 360px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .st .sv-card { padding: 26px 28px; display: grid; gap: 22px; }
  .st .r { display: flex; align-items: center; gap: 16px; } .st .c-num { font-size: 56px; }`,
  ground: solo('iris', { x: 46, y: 78, hx: 50, hy: 76, sx: 100, sy: 0 }),
  stage: plane('br', 'back', '--fy:-12px', brief()) + plane('st', 60, '--fy:-16px;--ph:.4', card(`<p class="r">${tile('nova')}<span class="c-num">142</span><span class="c-label">handled</span></p><p class="r"><span class="sv-pill sv-pill--you">You</span><span class="c-num">4</span><span class="c-label">need you</span></p>`)),
  safe: `${top()}${kick('07:00', lock('iris'))}${H('Iris writes the brief before you arrive.', 96)}${L('Nova handled 142 conversations on her own. Four need you this morning.')}${legal}`,
  count: `2 of ${DAYN}`,
})
inner('data', 'day-03', {
  title: 'A day with the team · 07:30 Sage', cls: 'is-sage',
  css: `
  .cp { left: 140px; top: 690px; width: 760px; --rx: 10deg; --ry: -16deg; --rz: 3deg; }
  .cp .sv-card { padding: 28px 32px 34px; }`,
  ground: solo('sage', { x: 60, y: 80, hx: 56, hy: 76, sx: 0, sy: 0 }),
  stage: plane('cp', 0, '--fy:-14px', halo('sage') + campaign()),
  safe: `${top()}${kick('07:30', lock('sage'))}${H('Trail Week, day 2: Instagram is behind.', 96)}${L('Instagram is at 41% of its target, TikTok at 118%. Sage asks: move 2 posts to TikTok?')}${legal}`,
  count: `3 of ${DAYN}`,
})
inner('data', 'day-04', {
  title: 'A day with the team · 07:41 Nova', cls: 'is-nova',
  css: `
  .df { left: 60px; top: 620px; width: 640px; --rx: 10deg; --ry: 16deg; --rz: -4deg; }
  .df .sv-card { padding: 30px 32px 36px; }
  .wy { left: 340px; top: 830px; width: 620px; --rx: 8deg; --ry: 12deg; --rz: -2deg; }
  .wy .sv-card { padding: 30px 32px; }`,
  ground: solo('nova', { x: 30, y: 76, s: 1300, hx: 40, hy: 72, hs: 520, sx: 100, sy: 0 }),
  stage: plane('df', 'back', '--fy:-12px', draft('nova', { lines: [90, 80, 52] })) + plane('wy', 'front', '--fy:-18px;--ph:.35', why('nova', { q: false })),
  safe: `${top()}${kick('07:41', lock('nova'))}${H('Nova drafts a reply to a broken strap.', 96)}${L('A 3-week-old Ridge 28L, Order #48102 attached. Complaints start on Draft, so it waits for you.')}${legal}`,
  count: `4 of ${DAYN}`,
})
inner('data', 'day-05', {
  title: 'A day with the team · 08:30 Juno', cls: 'is-juno',
  css: `
  .cl { left: 180px; top: 680px; width: 780px; height: 500px; --rx: 8deg; --ry: -20deg; --rz: 4deg; }`,
  ground: solo('juno', { x: 70, y: 78, hx: 66, hy: 74, sx: 0, sy: 0 }),
  stage: clipFan('cl', [['instagram', 0, 40, 'back', 0, {}], ['youtube', 250, 20, 'mid', .25, {}], ['tiktok', 500, 0, 'front', .5, { pill: 'Held', ok: false }]]),
  safe: `${top()}${kick('08:30', lock('juno'))}${H('Juno holds one clip of three.', 104)}${L('Hugo is on screen without a signed release. The other two wait for your review.')}${legal}`,
  count: `5 of ${DAYN}`,
})
inner('data', 'day-06', {
  title: 'A day with the team · 09:10 Atlas', cls: 'is-atlas',
  css: `
  .df { left: 80px; top: 720px; width: 580px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .df .sv-card { padding: 28px 30px 34px; }
  .al { left: 520px; top: 820px; width: 420px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .al .sv-card { padding: 22px 26px 4px; } .al .sv-row { min-height: 60px; }`,
  ground: solo('atlas', { x: 66, y: 66, hx: 62, hy: 64, sx: 100, sy: 0 }),
  stage: plane('df', 'back', '--fy:-12px', card(`<div class="c-who">${tile('atlas', 36)}<div><p class="sv-title">Atlas</p><p class="sv-meta is-atlas">Publishing</p></div><span class="sv-pill">Draft</span></div><div class="c-lines">${sk(88, true)}<span class="c-line">${sk(54)}${padlock()}</span>${sk(70)}</div>`)) +
    plane('al', 40, '--fy:-16px;--ph:.4', always(4)),
  safe: `${top()}${kick('09:10', lock('atlas'))}${H('“I can’t mention the Ridge 40L: it isn’t announced.”', 88)}${L('Atlas refuses the line and says why. Nothing changed in the draft.')}${legal}`,
  count: `6 of ${DAYN}`,
})
inner('data', 'day-07', {
  title: 'A day with the team · 14:00 Echo',
  css: HANDOFF_CSS,
  ground: pair('echo', 'atlas', { ax: 14, ay: 60, bx: 92, by: 92 }),
  stage: handoffStage([[0, 0, -120, 0, trend()], [270, 190, 0, .3, step('atlas', 'Drafted', [84, 92, 50])], [490, 380, 90, .6, youStep(false)]]),
  safe: `${top()}${kick('14:00', lock('echo'))}${H('Echo hands a trend to Atlas.', 104)}${L('The “packing my bag” format grew 4× this week. Atlas drafts a Ridge version for you.')}${legal}`,
  count: `7 of ${DAYN}`,
})
inner('data', 'day-08', {
  title: 'A day with the team · Evening',
  css: `
  .ev { left: 230px; top: 690px; width: 620px; --rx: 12deg; --ry: -14deg; --rz: 3deg; }
  .ev .sv-card { padding: 36px 40px 44px; display: grid; justify-items: start; gap: 22px; }
  .ev .c-num { font-size: 132px; }
  .ev .sv-tick { width: 64px; height: 64px; }`,
  ground: g('sv-glow--steel', '--x:60%;--y:60%;--s:1200px;--a:.45') + band({ x: 56, y: 80, s: 1600, r: -6, b: 80, style: ';opacity:.5' }) + V,
  stage: plane('ev', 0, '--fy:-14px', card(`<div class="c-hd" style="width:100%;padding:0"><p class="sv-title">Needs you</p><span class="sv-tick end"></span></div><span class="c-num">0</span>${sk(70)}`)),
  safe: `${top()}${kick('Evening', youLock())}${H('Nothing needs you right now.', 104)}${L('Your agents will tap you when something does.')}${legal}`,
  count: `8 of ${DAYN}`,
})

/* ===== Before / after (PNG + loop) ===== */
add('data', 'before-after', true, {
  title: 'Before and after · Fernway demo',
  css: `
  .tb { left: 30px; top: 690px; width: 440px; height: 600px; --rx: 8deg; --ry: 18deg; --rz: -3deg; }
  .tb .c-tab { width: 320px; padding: 20px 22px; }
  .tb .c-tab .sv-net { width: 44px; height: 44px; padding: 6px; border-radius: 10px; background: var(--ap-white); } /* each tab's icon on a white chip: the X and TikTok glyphs are black */
  .dt { left: 520px; top: 680px; width: 500px; --rx: 8deg; --ry: -16deg; --rz: 3deg; }
  .dt .sv-card { padding: 28px 30px 10px; }
  .c-team { display: flex; gap: 22px; } .c-team .sv-mk { width: 38px; height: 38px; }
  .foot { display: flex; justify-content: space-between; margin-top: auto; }
  .sv-legal { margin-top: 20px; }`,
  ground: g('sv-glow--steel', '--x:18%;--y:66%;--s:900px;--a:.45') + band({ x: 82, y: 78, s: 1100, r: -12, b: 60 }) + g('sv-glow--steel', '--x:4%;--y:0%;--s:1000px;--a:.42;--ph:.5') + V,
  stage: `<div class="sv-plane tb">${tabs8()}</div>` + plane('dt', 'front', '--fy:-16px;--ph:.3', halo('nova') + deskTeam()),
  safe: `${top()}${H('Eight tabs before the first call. Now one Desk.', 100)}${L("Sam's morning in the Fernway demo: three decisions, each with its reason.")}
    <p class="foot"><span class="note">8 tabs</span><span class="note">3 decisions · Fernway demo workspace</span></p>${legal}`,
})

/* ===== Spotted by Echo → drafted by Atlas → approved by Sam · 6 slides (the cover loops) ===== */
const HON = 6
add('data', 'handoff-01', true, {
  title: 'Spotted by Echo, drafted by Atlas, approved by Sam · cover',
  css: `${HANDOFF_CSS}
  .sv-h { margin-top: 72px; }
  .hs { top: 650px; }`,
  ground: pair('echo', 'atlas', { ax: 12, ay: 58, bx: 92, by: 94 }),
  stage: handoffStage([[0, 0, -120, 0, step('echo', 'Spotted', [90, 64])], [270, 190, 0, .3, step('atlas', 'Drafted', [84, 92, 50])], [490, 380, 90, .6, youStep(false)]]),
  safe: `${top()}${H('Spotted by Echo → drafted by Atlas → approved by Sam.', 96)}${L('One trend, three hands, one card. From the Fernway demo workspace.')}${legal}`,
  count: `1 of ${HON}`,
})
inner('data', 'handoff-02', {
  title: 'Handoff · 2 of 6 · Spotted by Echo', cls: 'is-echo',
  css: `${IDEAS_CSS}
  .id { left: 130px; top: 700px; width: 720px; --rx: 10deg; --ry: 16deg; --rz: -3deg; }
  .id .sv-card { padding: 26px 28px 30px; }`,
  ground: pair('echo', 'atlas', { ax: 30, ay: 74, bx: 100, by: 98, s: 1200 }),
  stage: plane('id', 0, '--fy:-14px', halo('echo') + ideas()),
  safe: `${top()}${kick('', lock('echo', 'Spotted by Echo'))}${H('The “packing my bag” format grew 4× this week.', 92)}${L("Echo brings it to Atlas's ideas, with the number that proves it.")}${legal}`,
  count: `2 of ${HON}`,
})
inner('data', 'handoff-03', {
  title: 'Handoff · 3 of 6 · Drafted by Atlas', cls: 'is-atlas',
  css: `${HANDOFF_CSS}
  .hs { top: 630px; }`,
  ground: pair('echo', 'atlas', { ax: 10, ay: 58, bx: 86, by: 90 }),
  stage: handoffStage([[0, 0, -120, 0, trend()], [270, 190, 0, .3, step('atlas', 'Drafted', [84, 92, 50])], [490, 380, 90, .6, youStep(false)]]),
  safe: `${top()}${kick('', lock('atlas', 'Drafted by Atlas'))}${H('Atlas drafts a Ridge version.', 104)}${L("It takes Iris's best time for Instagram and lands in Needs you. Nothing goes out until you confirm.")}${legal}`,
  count: `3 of ${HON}`,
})
inner('data', 'handoff-04', {
  title: 'Handoff · 4 of 6 · Needs you', cls: 'is-atlas',
  css: `
  .df { left: 60px; top: 620px; width: 640px; --rx: 10deg; --ry: 16deg; --rz: -4deg; }
  .df .sv-card { padding: 30px 32px 36px; }
  .wy { left: 340px; top: 830px; width: 620px; --rx: 8deg; --ry: 12deg; --rz: -2deg; }
  .wy .sv-card { padding: 30px 32px; }`,
  ground: pair('echo', 'atlas', { ax: 6, ay: 52, bx: 50, by: 90, s: 1200 }),
  stage: plane('df', 'back', '--fy:-12px', draft('atlas', { meta: 'Drafted', lines: [90, 80, 52] })) + plane('wy', 'front', '--fy:-18px;--ph:.35', why('atlas', { q: false, source: 'Echo · 4× this week' })),
  safe: `${top()}${kick('', youLock('Needs you'))}${H('The card says who did what, and why.', 96)}${L('Spotted by Echo → drafted by Atlas → needs you. With the sources and a confidence score.')}${legal}`,
  count: `4 of ${HON}`,
})
inner('data', 'handoff-05', {
  title: 'Handoff · 5 of 6 · Approved by Sam',
  css: `${HANDOFF_CSS}
  .hs { top: 630px; }`,
  ground: pair('echo', 'atlas', { ax: 8, ay: 58, bx: 90, by: 92 }),
  stage: handoffStage([[0, 0, -120, 0, step('echo', 'Spotted', [90, 64])], [270, 190, 0, .3, step('atlas', 'Drafted', [84, 92, 50])], [490, 380, 90, .6, youStep(true)]]),
  safe: `${top()}${kick('', '<span class="sv-lock"><span class="sv-tick" style="width:1.3em;height:1.3em;--k:1.3"></span><b>Approved by Sam</b></span>')}${H('Sam approves it in one click.', 104)}${L('Atlas schedules the post. Each step keeps its Undo while it can be undone.')}${legal}`,
  count: `5 of ${HON}`,
})
ctaSlide('data', 'handoff-06', 'Every handoff stays on the card.', 'Try it in the Fernway demo.', `6 of ${HON}`)

/* ---------- Write, manifest, render ---------- */
const OUT = resolve(ROOT, 'campaign/social')
const PNG = resolve(ROOT, 'campaign/png/social')
for (const dir of ['product', 'data']) {
  await mkdir(resolve(OUT, dir), { recursive: true })
  for (const f of await readdir(resolve(OUT, dir))) if (f.endsWith('.html')) await rm(resolve(OUT, dir, f))
}
const manifest = []
for (const p of P) {
  await writeFile(resolve(OUT, p.dir, `${p.id}.html`), p.html)
  manifest.push({ html: `${p.dir}/${p.id}.html`, out: `../png/social/${p.dir}/${p.id}.png`, ...(p.mp4 ? { mp4: `../png/social/${p.dir}/${p.id}.mp4` } : {}), width: 1080, height: 1350, scale: 1 })
}
await writeFile(resolve(OUT, 'manifest-product-data.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`${P.length} posts (${P.filter(p => p.mp4).length} loops) → campaign/social/{product,data}/ · manifest campaign/social/manifest-product-data.json`)

// Renders that no longer belong to a post (or a loop) are removed
const keep = new Set(P.flatMap(p => [`${p.dir}/${p.id}.png`, ...(p.mp4 ? [`${p.dir}/${p.id}.mp4`] : [])]))
for (const dir of ['product', 'data']) for (const f of await readdir(resolve(PNG, dir)).catch(() => []))
  if (!keep.has(`${dir}/${f}`)) { await rm(resolve(PNG, dir, f), { recursive: true, force: true }); console.log(`rm  campaign/png/social/${dir}/${f}`) }

const only = process.argv.slice(2).filter(a => !a.startsWith('--'))
const pick = P.filter(p => !only.length || only.includes(p.id))
let bad = 0
try {
  if (process.argv.includes('--png')) for (const p of pick) {
    const html = resolve(OUT, p.dir, `${p.id}.html`)
    await renderPng({ html, out: resolve(PNG, p.dir, `${p.id}.png`), width: 1080, height: 1350 })
    bad += await audit({ html, width: 1080, height: 1350 })
  }
  if (process.argv.includes('--mp4')) for (const p of pick.filter(p => p.mp4))
    bad += await recordLoop({ html: resolve(OUT, p.dir, `${p.id}.html`), out: resolve(PNG, p.dir, `${p.id}.mp4`), width: 1080, height: 1350 })
} finally { await close() }
if (bad) process.exitCode = 1
