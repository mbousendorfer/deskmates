#!/usr/bin/env node
// The six agent pages (Web v7, brand/AGENTS-BLOCKS.md §3): hero, handles, feature (the one wash), day, autonomy, works,
// faq, close. One block library, a per-agent config (order, variant, captures, schemes). Copy: copy/site.md
// (`# agents/<id>.html`, one text fence per section, read verbatim). Styles: site/pages.css (.p-agent-*).
//   node scripts/build-agent-template.mjs        (also called by scripts/build-agent-pages.mjs)
// Idempotent. Writes agents/<id>.html, then stamps the shell and inlines the schemes.
import { readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const ROOT = '../'
const DEMO = 'https://mbousendorfer.github.io/protopulse/'
const SITE = 'https://mbousendorfer.github.io/deskmates/'
const AGENTS = [
  ['nova', 'Nova', 'Community'], ['atlas', 'Atlas', 'Publishing'], ['iris', 'Iris', 'Insights'],
  ['echo', 'Echo', 'Listening'], ['sage', 'Sage', 'Strategy'], ['juno', 'Juno', 'Video'],
].map(([id, name, dept]) => ({ id, name, dept }))
const NAMES = ['Nova', 'Atlas', 'Iris', 'Echo', 'Sage', 'Juno']
const byName = Object.fromEntries(AGENTS.map(a => [a.name, a]))
const IMG = `${ROOT}site/img/product/`

// Captures that carry their own card edge draw no frame; the others get 1px grey-20 (brand/AGENTS-BLOCKS.md §1.1).
const OWN_EDGE = new Set(['desk-batch', 'desk-detail-creator', 'autonomy', 'promotion-request', 'playbook-rules', 'plan-review', 'insights-report', 'strategy-campaign', 'video-clips', 'command'])

// Per agent: the blocks 2 to 6 in order (id, variant, ground), the hero capture, the feature's captures and discs.
// A disc is [number, x%, y%] on its capture.
const CFG = {
  nova: {
    hero: { img: 'inbox-stack', full: true, cut: 520 },
    blocks: [['handles', 'split', 'white', { scheme: 'dept-nova' }], ['feature', 'batch', 'wash'], ['day', 'scene', 'canvas'], ['autonomy', '', 'white'], ['works', 'rows', 'canvas']],
    feature: { img: 'desk-batch', discs: [[1, 94, 19], [2, 90, 76], [3, 41, 15]] },
    close: 'promotion',
  },
  atlas: {
    hero: { img: 'plan-review', cut: false },
    blocks: [['feature', 'week', 'wash'], ['handles', 'split-flip', 'white', { img: 'ideas-panel', cut: 560 }], ['autonomy', '', 'canvas'], ['day', 'scene', 'white'], ['works', 'cells', 'canvas']],
    feature: { img: 'calendar-week' },
    close: 'plan',
  },
  iris: {
    hero: { img: 'desk-signals', cut: false },
    blocks: [['feature', 'brief', 'wash'], ['day', 'rail', 'white'], ['handles', 'split-flip', 'canvas', { img: 'command' }], ['works', 'rows', 'white'], ['autonomy', '', 'canvas']],
    feature: { strip: 'desk-brief', stripDiscs: [[1, 45, 34]], img: 'insights-report', discs: [[2, 96, 41], [3, 23, 89]] },
    close: 'brief',
  },
  echo: {
    hero: { img: 'listening-benchmark', cut: 520 },
    blocks: [['handles', 'split', 'white', { scheme: 'dept-echo' }], ['feature', 'signal', 'wash'], ['works', 'chain', 'canvas'], ['day', 'scene', 'white'], ['autonomy', '', 'canvas']],
    feature: { img: 'desk-detail-creator', scheme: 'signal', discs: [[1, 83, 33], [2, 82, 61], [3, 58, 86]] },
    close: 'handoff',
  },
  sage: {
    hero: { img: 'strategy-campaign', full: true, cut: 520 },
    blocks: [['handles', 'split-flip', 'white', { scheme: 'dept-sage' }], ['autonomy', '', 'canvas'], ['feature', 'campaign', 'wash'], ['day', 'rail', 'white'], ['works', 'rows', 'canvas']],
    feature: { img: 'strategy-campaign', discs: [[1, 14, 10], [2, 30, 62], [3, 85, 9]] },
    close: 'roles',
  },
  juno: {
    hero: { img: 'video-editor', full: true, cut: 520 },
    blocks: [['day', 'scene', 'white'], ['feature', 'clips', 'wash'], ['handles', 'wide', 'canvas'], ['autonomy', '', 'white'], ['works', 'cells', 'canvas']],
    feature: { img: 'video-clips', scheme: 'clip', discs: [[1, 42, 20], [2, 54, 53], [3, 31, 80]] },
    close: 'playbook',
  },
}

const deck = await readFile('copy/site.md', 'utf8')
const shell = await readFile('site/SHELL.md', 'utf8')
const shellBlock = name => shell.match(new RegExp('```html shell:' + name + '\\n([\\s\\S]*?)\\n```'))[1].replaceAll('{root}', ROOT)
const NAV = shellBlock('nav'), FOOTER = shellBlock('footer')

/* ---------- Copy: each "## Section" holds one text fence, then optional Alt lines ---------- */
function agentCopy (id) {
  const start = deck.indexOf(`\n# agents/${id}.html\n`)
  if (start < 0) throw new Error(`copy/site.md has no "# agents/${id}.html"`)
  const end = deck.indexOf('\n---\n', start)
  const out = {}
  for (const part of deck.slice(start, end < 0 ? undefined : end).split('\n## ').slice(1)) {
    const name = part.slice(0, part.indexOf('\n')).trim()
    const fence = part.match(/```text\n([\s\S]*?)\n```/)
    const alts = [...part.matchAll(/^Alts?(?: \([a-z]+\))?: (.*)$/gm)].flatMap(m => m[1].split(/" \/ "/)).map(s => s.replace(/^"|"$/g, ''))
    out[name] = { lines: fence ? fence[1].split('\n') : part.split('\n').slice(1).filter(Boolean), alts, raw: part }
  }
  return out
}
const metaOf = c => ({ title: c.Meta.raw.match(/- Title: (.*)/)[1], description: c.Meta.raw.match(/- Description: (.*)/)[1] })

/* ---------- Text helpers ---------- */
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const t = s => esc(s).replaceAll('&quot;', '"')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’')
const bold = (text, n = 1) => { // **lead** of a list line: up to the first comma or colon, a few explicit exceptions
  const ex = { 'Dubbing in French': 'Dubbing', 'Clips of 15 to 60': 'Clips of 15 to 60 seconds', 'Recuts for': 'Recuts', 'The pillars and weekly': 'The pillars and weekly cadence' }
  const k = Object.keys(ex).find(k => text.startsWith(k))
  const lead = k ? ex[k] : (text.match(/^[^,:]{2,44}(?=[,:])/) || [''])[0]
  return lead ? text.replace(lead, `**${lead}**`) : text
}

/* ---------- Parts ---------- */
const markImg = id => `<img class="mark" src="${ROOT}shared/marks/${id}.svg" alt="" width="20" height="20">`
const tile = (id, size = '') => `<span class="tile${size ? ' tile--' + size : ''} is-${id}" aria-hidden="true">${markImg(id)}</span>`
const PEOPLE = '<span class="tile p-agent-people" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>'
const tileFor = n => byName[n] ? tile(byName[n].id) : n === 'Claire' ? tile('claire') : PEOPLE
const icon = (name, cls = '') => `<svg class="ic${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`
const demoBtn = label => `<a class="btn btn--primary" href="${DEMO}" target="_blank" rel="noopener">${label}${icon('out', 'ic--out')}<span class="sr">(opens in a new tab)</span></a>`
const scene = (name, cls = '') => `<div class="scene ${cls}" aria-hidden="true"><!-- scene:${name} --><!-- /scene --></div>`
const size = async name => { const b = await readFile(`site/img/product/${name}.png`); return { w: b.readUInt32BE(16) / 2, h: b.readUInt32BE(20) / 2 } }
const disc = ([n, x, y]) => `<span class="p-agent-disc" style="--x:${x}%;--y:${y}%" aria-hidden="true">${n}</span>`

// A capture on its stage: crop at its natural width at most, 1px edge unless it draws its own, numbered discs on it.
async function cap (name, alt, { discs = [], wide = false, max } = {}) {
  const { w, h } = await size(`${name}-crop`)
  const cls = `p-agent-cap${OWN_EDGE.has(name) ? ' is-own' : ''}${wide ? ' p-agent-cap--wide' : ''}`
  return `<figure class="${cls}" style="--w:${max ?? w}px"><img src="${IMG}${name}-crop.webp" width="${w * 2}" height="${h * 2}" loading="lazy" decoding="async" alt="${esc(alt)}">${discs.map(disc).join('')}</figure>`
}

// "1 Label. Rest of the sentence." → { n, label, rest }
const points = lines => lines.map(l => { const m = l.match(/^(\d) (.+?\.) (.*)$/); return { n: +m[1], label: m[2], rest: m[3] } })
const pointsList = (lines, cls = 'p-agent-points') => `<ol class="${cls}" role="list">${points(lines).map(p => `<li><span class="p-agent-n" aria-hidden="true">${p.n}</span><p><b>${t(p.label)}</b> ${t(p.rest)}</p></li>`).join('')}</ol>`
const factsList = lines => `<ul class="p-agent-facts" role="list">${points(lines).map(p => `<li><b>${t(p.label)}</b> ${t(p.rest)}</li>`).join('')}</ul>`

/* ---------- Blocks ---------- */
const sec = (block, ground, inner, extra = '') => {
  const cls = { white: '', canvas: ' section--canvas', wash: ' section--wash' }[ground]
  return `<section class="section${cls} p-agent-${block}${extra}" id="p-agent-${block}" aria-labelledby="p-agent-${block}-h">\n${inner}\n</section>`
}
const head = (block, h, lead, cls = '') => `<div class="p-agent-head ${cls}"><h2 class="h2" id="p-agent-${block}-h">${t(h)}</h2>${lead ? `<p class="lead">${t(lead)}</p>` : ''}</div>`

async function hero (a, c) {
  const [was, big, lead, fact] = c.Hero.lines
  const { img, full, cut } = CFG[a.id].hero
  const nat = await size(full ? img : `${img}-crop`)
  const src = `${IMG}${img}${full ? '' : '-crop'}.webp`
  const cls = `p-agent-hero-cap${OWN_EDGE.has(img) && !full ? ' is-own' : ''}`
  return `<section class="p-hero p-agent-hero" id="p-agent-hero" aria-labelledby="p-agent-hero-h">
  <div class="wrap p-hero-head">
    <h1 class="p-hero-h" id="p-agent-hero-h"><span class="p-hero-was">${t(was)}</span> ${t(big)}</h1>
    <div class="p-hero-aside">
      <p class="p-agent-lockup"><span class="tile tile--lg is-${a.id}" aria-hidden="true">${markImg(a.id)}</span><span><span class="p-agent-name">${a.name}</span><span class="p-agent-dept">${a.dept}</span></span></p>
      <p class="lead">${t(lead)}</p>
      <div class="actions">${demoBtn('Try the live demo')}<a class="btn btn--secondary" href="./">See all six</a></div>
      <p class="note p-hero-fact">${t(fact)}</p>
    </div>
  </div>
  <div class="p-hero-stage">
    <div class="wrap">
      <div class="p-hero-fig">
        <div class="p-agent-hero-cut${cut ? ' is-cut' : ''}"${cut ? ` style="--cut:${cut}px"` : ''}>
          <img class="${cls}" style="--w:${nat.w}px" src="${src}" width="${nat.w * 2}" height="${nat.h * 2}" loading="eager" fetchpriority="high" decoding="async" alt="${esc(c.Hero.alts[0])}">
        </div>
      </div>
    </div>
  </div>
</section>`
}

async function handles (a, c, variant, ground, o) {
  const items = c.Handles.lines.slice(1).map(l => `<li>${t(bold(l))}</li>`).join('')
  const h = `<h2 class="h2" id="p-agent-handles-h">${t(c.Handles.lines[0])}</h2>`
  if (variant === 'wide') return sec('handles', ground, `  <div class="wrap p-agent-grid">
    <div class="p-agent-handles-head">${h}</div>
    <ul class="p-agent-handles-list is-wide" role="list">${items}</ul>
  </div>`, ' is-wide')
  const visual = o.scheme
    ? scene(o.scheme, 'p-agent-stage p-agent-stage--scheme')
    : `<div class="p-agent-stage p-agent-stage--cap${o.cut ? ' is-cut' : ''}">${await cap(o.img, c.Handles.alts[0], { max: o.cut ?? undefined })}</div>`
  return sec('handles', ground, `  <div class="wrap p-agent-grid">
    <div class="p-agent-handles-text">${h}<ul class="p-agent-handles-list" role="list">${items}</ul></div>
    ${visual}
  </div>`, variant === 'split-flip' ? ' is-flip' : '')
}

async function feature (a, c, kind) {
  const f = CFG[a.id].feature, L = c.Feature.lines, alts = c.Feature.alts
  const h = head('feature', L[0], L[1])
  const pts = L.slice(2)
  const alt = i => alts[i] ?? alts[0]
  let inner
  if (kind === 'batch') inner = `<div class="wrap p-agent-grid">
    <div class="p-agent-feature-text">${h}${pointsList(pts)}</div>
    <div class="p-agent-feature-cap">${await cap(f.img, alt(0), { discs: f.discs })}</div>
  </div>`
  if (kind === 'campaign') inner = `<div class="wrap p-agent-grid">
    <div class="p-agent-feature-cap">${await cap(f.img, alt(0), { discs: f.discs })}</div>
    <div class="p-agent-feature-text">${h}${pointsList(pts)}</div>
  </div>`
  if (kind === 'week') inner = `<div class="wrap p-agent-grid">
    ${h}
    <div class="p-agent-feature-wide">${await cap(f.img, alt(0), { wide: true })}</div>
    ${factsList(pts)}
  </div>`
  if (kind === 'brief') inner = `<div class="wrap p-agent-grid">
    ${h}
    <div class="p-agent-feature-wide">${await cap(f.strip, alt(0), { wide: true, discs: f.stripDiscs })}</div>
    <div class="p-agent-feature-cap is-report">${await cap(f.img, alt(1), { discs: f.discs, max: 692 })}</div>
    <div class="p-agent-feature-text is-points">${pointsList(pts)}</div>
  </div>`
  if (kind === 'signal') inner = `<div class="wrap p-agent-grid">
    ${h}
    ${scene(f.scheme, 'p-agent-feature-scene')}
    <div class="p-agent-feature-cap">${await cap(f.img, alt(0), { discs: f.discs })}</div>
    ${pointsList(pts, 'p-agent-points is-row')}
  </div>`
  if (kind === 'clips') inner = `<div class="wrap p-agent-grid">
    ${h}
    <div class="p-agent-feature-wide">${await cap(f.img, alt(0), { wide: true, discs: f.discs })}</div>
    ${scene(f.scheme, 'p-agent-feature-scene')}
    <div class="p-agent-feature-text is-points">${pointsList(pts)}</div>
  </div>`
  return sec('feature', 'wash', '  ' + inner, ` p-agent-feature--${kind}`)
}

function day (a, c, kind, ground) {
  const [h, line, ...moments] = c.Day.lines
  const parsed = moments.map(m => { const [, time, text] = m.match(/^((?:\w{3} )?\d\d:\d\d) (.*)$/); return { time, text } })
  const header = head('day', h, line)
  if (kind === 'scene') return sec('day', ground, `  <div class="wrap">
    ${header}
    <div class="p-agent-day-stage" aria-hidden="true"><div class="p-agent-day-scroll"><!-- scene:agent-${a.id}-day --><!-- /scene --></div></div>
    <ol class="sr" role="list">${parsed.map(m => `<li><time>${esc(m.time)}</time> ${t(m.text)}</li>`).join('')}</ol>
  </div>`)
  return sec('day', ground, `  <div class="wrap">
    ${header}
    <ol class="p-agent-rail" role="list">${parsed.map(m => `<li><time>${esc(m.time)}</time><p>${t(m.text)}</p></li>`).join('')}</ol>
  </div>`)
}

function autonomy (a, c, ground) {
  const L = c.Autonomy.lines
  const rows = L.filter(l => l.startsWith('|')).map(l => l.slice(1, -1).split('|').map(s => s.trim()))
  const lastRow = L.findLastIndex(l => l.startsWith('|'))
  const limitsAt = L.indexOf('Limits')
  const lockedHead = L[lastRow + 1], locked = L.slice(lastRow + 2, limitsAt), limits = L.slice(limitsAt + 1)
  const isLock = /always yours/i.test(lockedHead)
  const entry = l => { const m = l.match(/^(.+?\.) (.*)$/); return m && !/starts on/.test(l.split('. ')[0]) ? `<div><dt>${t(m[1])}</dt><dd>${t(m[2])}</dd></div>` : `<div><dd>${t(l)}</dd></div>` }
  return sec('autonomy', ground, `  <div class="wrap p-agent-grid">
    ${head('autonomy', L[0], L[1])}
    <table class="p-agent-table">
      <caption class="sr">${a.name}’s actions, their risk and the step each starts on</caption>
      <thead><tr><th scope="col">Action</th><th scope="col" class="n">Risk</th><th scope="col" class="n">Starts on</th></tr></thead>
      <tbody>${rows.map(([act, risk, st]) => `<tr><th scope="row">${t(act)}</th><td class="n">${risk}</td><td class="n"><span class="pill${st === 'Act' ? ' pill--agent' : ''}">${st}</span></td></tr>`).join('')}</tbody>
    </table>
    <div class="p-agent-side">
      <div class="p-agent-locked">
        <h3 class="h4">${isLock ? icon('lock') : ''}${t(lockedHead)}</h3>
        <dl>${locked.map(entry).join('')}</dl>
      </div>
      <h3 class="h4 p-agent-limits-h">Limits</h3>
      <ul class="p-agent-limits" role="list">${limits.map(l => `<li>${t(l)}</li>`).join('')}</ul>
    </div>
  </div>`)
}

function works (a, c, kind, ground) {
  const [h, quote, ...lines] = c.Works.lines
  const who = text => [...new Set([...text.matchAll(/\b(Nova|Atlas|Iris|Echo|Sage|Juno|Claire|Léo|Yanis)\b/g)].map(m => m[1]))].filter(n => n !== a.name)
  const lead = text => text.replace(/^(Léo and Yanis|Nova|Atlas|Iris|Echo|Sage|Juno|Claire)\b/, '**$1**')
  const tiles = text => `<span class="p-agent-tiles" aria-hidden="true">${who(text).map(tileFor).join('')}</span>`
  const q = `<blockquote class="p-agent-quote">${tile(a.id)}<p>${t(quote)}</p></blockquote>`
  if (kind === 'rows') return sec('works', ground, `  <div class="wrap p-agent-grid">
    <div class="p-agent-works-head">${head('works', h, '')}${q}</div>
    <ul class="p-agent-works-rows" role="list">${lines.map(l => `<li>${tiles(l)}<p>${t(lead(l))}</p></li>`).join('')}</ul>
  </div>`)
  if (kind === 'cells') return sec('works', ground, `  <div class="wrap p-agent-grid">
    ${head('works', h, '')}
    <blockquote class="p-agent-quote is-note">${tile(a.id)}<p>${t(quote)}</p></blockquote>
    <ul class="p-agent-works-cells is-${lines.length}" role="list">${lines.map(l => `<li>${tiles(l)}<p>${t(lead(l))}</p></li>`).join('')}</ul>
  </div>`)
  const [steps, note] = [lines.slice(0, 3), lines[3]]
  return sec('works', ground, `  <div class="wrap p-agent-grid">
    ${head('works', h, '')}
    <ol class="p-agent-chain" role="list">${steps.map(l => `<li><span class="p-agent-chain-node">${tiles(l)}<span class="p-agent-chain-line"></span>${icon('arrow')}</span><p>${t(lead(l))}</p></li>`).join('')}</ol>
    ${q.replace('p-agent-quote', 'p-agent-quote is-chain')}
    <p class="note p-agent-works-note">${t(note)}</p>
  </div>`)
}

function faq (a, c) {
  const [h, ...qa] = c.Faq.lines
  const items = []
  for (let i = 0; i < qa.length; i += 2) items.push([qa[i], qa[i + 1]])
  return `<section class="section p-faq p-agent-faq" id="p-agent-faq" aria-labelledby="p-agent-faq-h">
  <div class="wrap p-faq-grid">
    <h2 class="h2 p-faq-h" id="p-agent-faq-h">${t(h)}</h2>
    <div class="p-faq-acc" data-acc>
${items.map(([q, ans], i) => `      <div class="acc__item${i ? '' : ' is-open'}">
        <h3><button class="acc__btn" type="button" aria-expanded="${i ? 'false' : 'true'}" aria-controls="p-agent-faq-p${i + 1}"><span class="p-faq-q">${t(q)}</span>${icon('plus')}</button></h3>
        <div class="acc__panel" id="p-agent-faq-p${i + 1}"><div><p>${t(ans)}</p></div></div>
      </div>`).join('\n')}
    </div>
  </div>
</section>`
}

function close (a, c) {
  const [h, lead, , note] = c.Close.lines
  const next = AGENTS[(AGENTS.indexOf(a) + 1) % 6]
  return `<section class="section section--navy ap-navy section--loose b-close" id="b-close" aria-labelledby="b-close-h">
  <div class="wrap b-close-grid">
    <div class="b-close-head">
      <img class="b-close-team" src="${ROOT}shared/marks/team-on-dark.svg" width="408" height="48" alt="">
      <h2 class="h1" id="b-close-h">${t(h)}</h2>
    </div>
    <div class="b-close-text">
      <p class="lead">${t(lead)}</p>
      <div class="actions">
        ${demoBtn('Try the live demo')}
        <a class="btn btn--secondary" href="${next.id}.html">Next: ${next.name}</a>
      </div>
      <p class="note">${t(note)}</p>
    </div>
    <div class="scene b-close-stage"><!-- scene:${CFG[a.id].close} --><!-- /scene --></div>
  </div>
</section>`
}

const page = ({ id, title, description, preload, body }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}agents/${id}.html">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Agorapulse v2">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}agents/${id}.html">
<meta property="og:image" content="${SITE}site/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${ROOT}site/img/favicon.svg">
<link rel="apple-touch-icon" href="${ROOT}site/img/apple-touch-icon.png">
<script>document.documentElement.classList.add('js')</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap">
<link rel="preload" as="image" href="${preload}" media="(min-width: 1200px)">
<link rel="stylesheet" href="${ROOT}shared/tokens.css">
<link rel="stylesheet" href="${ROOT}shared/components.css">
<link rel="stylesheet" href="${ROOT}site/styles.css">
<link rel="stylesheet" href="${ROOT}site/viz.css">
<link rel="stylesheet" href="${ROOT}site/blocks/close.css">
<link rel="stylesheet" href="${ROOT}site/pages.css">
<script src="${ROOT}site/main.js" defer></script>
<script src="${ROOT}site/viz.js" defer></script>
</head>
<body>
<!-- Generated by scripts/build-agent-template.mjs from copy/site.md: edit the deck or the generator, not this file. -->
<!-- shell:nav -->
${NAV}
<!-- /shell:nav -->
<main id="main" class="is-${id}">

${body}

</main>
<!-- shell:footer -->
${FOOTER}
<!-- /shell:footer -->
</body>
</html>
`

export async function buildAgentPages () {
  const files = []
  for (const a of AGENTS) {
    const c = agentCopy(a.id), cfg = CFG[a.id]
    const parts = [await hero(a, c)]
    for (const [block, variant, ground, o] of cfg.blocks) {
      if (block === 'handles') parts.push(await handles(a, c, variant, ground, o))
      if (block === 'feature') parts.push(await feature(a, c, variant))
      if (block === 'day') parts.push(day(a, c, variant, ground))
      if (block === 'autonomy') parts.push(autonomy(a, c, ground))
      if (block === 'works') parts.push(works(a, c, variant, ground))
    }
    parts.push(faq(a, c), close(a, c))
    const h = cfg.hero
    const preload = `${IMG}${h.img}${h.full ? '' : '-crop'}.webp`
    const file = `agents/${a.id}.html`
    await writeFile(file, page({ id: a.id, ...metaOf(c), preload, body: parts.join('\n\n') }))
    files.push(file)
  }
  execFileSync('node', ['scripts/shell.mjs', ...files], { stdio: 'inherit' })
  execFileSync('node', ['scripts/inline-agents.mjs', ...files], { stdio: 'inherit' })
  return files
}

if (import.meta.url === `file://${process.argv[1]}`) await buildAgentPages()
