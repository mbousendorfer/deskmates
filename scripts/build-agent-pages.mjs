#!/usr/bin/env node
// Builds agents/index.html and the six agent pages from copy/site.md (verbatim), site/SHELL.md (nav + footer),
// shared/marks (motion marks, inlined) and shared/scenes (schemes, inlined). Idempotent: re-run after any change
// to the copy deck, the shell, a mark or a scheme.   node scripts/build-agent-pages.mjs
// Page styles: site/agents.css. Page behaviour: site/agents.js (mark signatures) + site/main.js (nav, schemes).
import { readFile, writeFile, mkdir } from 'node:fs/promises'

const ROOT = '../'
const DEMO = 'https://mbousendorfer.github.io/protopulse/'
const SITE = 'https://mbousendorfer.github.io/deskmates/'
const AGENTS = [
  ['nova', 'Nova', 'Community'], ['atlas', 'Atlas', 'Publishing'], ['iris', 'Iris', 'Insights'],
  ['echo', 'Echo', 'Listening'], ['sage', 'Sage', 'Strategy'], ['juno', 'Juno', 'Video'],
].map(([id, name, dept]) => ({ id, name, dept }))
const byName = Object.fromEntries(AGENTS.map(a => [a.name, a]))

const deck = await readFile('copy/site.md', 'utf8')
const shell = await readFile('site/SHELL.md', 'utf8')

/* ---------- Copy deck parsing ---------- */
const pageBlock = file => {
  const start = deck.indexOf(`\n# ${file}\n`)
  if (start < 0) throw new Error(`copy/site.md has no "# ${file}"`)
  const end = deck.indexOf('\n---\n', start)
  return deck.slice(start, end < 0 ? undefined : end)
}
// One deck section ("## Hero") as an ordered list of items: field, list (nested one level) or table.
const parseSection = text => {
  const items = []
  for (const line of text.split('\n')) {
    let m
    if ((m = line.match(/^- \*\*([^*]+):\*\*\s*(.*)$/) || line.match(/^- (Title|Description): (.*)$/))) items.push(m[2] ? { key: m[1], value: m[2] } : { key: m[1], list: [] })
    else if ((m = line.match(/^ {2}- (.*)$/))) items.at(-1).list.push({ text: m[1], sub: [] })
    else if ((m = line.match(/^ {4}- (.*)$/))) items.at(-1).list.at(-1).sub.push(m[1])
    else if (line.startsWith('|')) {
      if (/^\|[-| ]+\|$/.test(line)) continue
      const cells = line.slice(1, -1).split('|').map(s => s.trim())
      const last = items.at(-1)
      if (last?.rows) last.rows.push(cells); else items.push({ head: cells, rows: [] })
    }
  }
  return items
}
const sections = file => {
  const out = {}
  for (const part of pageBlock(file).split('\n## ').slice(1)) {
    const nl = part.indexOf('\n')
    out[part.slice(0, nl).trim()] = parseSection(part.slice(nl))
  }
  return out
}
const field = (items, key, nth = 0) => items.filter(i => i.key === key)[nth]?.value
const list = (items, key) => items.find(i => i.key === key)?.list ?? []
const tables = items => items.filter(i => i.rows)

/* ---------- Text helpers ---------- */
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
// Copy deck → HTML text: bold, curly quotes and apostrophes, arrows kept.
const t = s => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”')
  .replace(/'/g, '’')

/* ---------- Assets ---------- */
const svgCache = {}
const file = async p => (svgCache[p] ??= (await readFile(p, 'utf8')).trim())
let motionN = 0
// A mark's motion signature, inlined and decorative (the name is always written beside it).
// Each copy gets its own mask id so a page can hold the same agent's signature more than once.
const motion = async (id, cls = '') => {
  const n = ++motionN
  return (await file(`shared/marks/${id}-motion.svg`))
    .replace(/<title>[^<]*<\/title>/, '')
    .replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"')
    .replace('class="mark-motion', `class="mark-motion${cls ? ' ' + cls : ''}`)
    .replaceAll(`m-${id}-cut`, `m-${id}-cut-${n}`)
}
const scene = async name => `<!-- scene:${name} -->${await file(`shared/scenes/${name}.svg`)}<!-- /scene -->`
const markImg = (id, size = 20, variant = '') => `<img class="mark" src="${ROOT}shared/marks/${id}${variant}.svg" alt="" width="${size}" height="${size}">`
const tile = (id, size = '') => `<span class="tile${size ? ' tile--' + size : ''} is-${id}">${markImg(id)}</span>`
const icon = (name, cls = '') => `<svg class="ic${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`
const demoBtn = (label = 'Try the live demo') => `<a class="btn btn--primary" href="${DEMO}" target="_blank" rel="noopener">${label}${icon('out', 'ic--out')}<span class="sr">(opens in a new tab)</span></a>`

/* ---------- Shell ---------- */
const block = name => shell.match(new RegExp('```html shell:' + name + '\\n([\\s\\S]*?)\\n```'))[1]
const nav = block('nav').replaceAll('{root}', ROOT)
const footer = block('footer').replaceAll('{root}', ROOT)

const page = ({ path, title, description, body }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Agorapulse v2">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}site/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${ROOT}site/img/favicon.svg">
<link rel="apple-touch-icon" href="${ROOT}site/img/apple-touch-icon.png">
<link rel="stylesheet" href="${ROOT}shared/tokens.css">
<link rel="stylesheet" href="${ROOT}shared/components.css">
<link rel="stylesheet" href="${ROOT}site/styles.css">
<link rel="stylesheet" href="${ROOT}site/agents.css">
<script src="${ROOT}site/main.js" defer></script>
<script src="${ROOT}site/agents.js" defer></script>
</head>
<body>
<!-- Generated by scripts/build-agent-pages.mjs from copy/site.md: edit the deck or the generator, not this file. -->
<!-- shell:nav -->
${nav}
<!-- /shell:nav -->
<main id="main">
${body}
</main>
<!-- shell:footer -->
${footer}
<!-- /shell:footer -->
</body>
</html>
`
const meta = s => ({ title: field(s.Meta, 'Title'), description: field(s.Meta, 'Description') })

/* ---------- agents/index.html ---------- */
async function overview () {
  const s = sections('agents/index.html')
  const cards = await Promise.all(list(s['2 · The six'], 'Cards').map(async c => {
    const [, name, dept, job] = c.text.match(/^\*\*(\w+) · (\w+)\*\* · (.*)$/)
    const a = byName[name]
    const bullets = c.sub.slice(0, -1), more = c.sub.at(-1)
    return `<li><a class="card team-card acard is-${a.id}" href="${a.id}.html" data-sig>
          <span class="tile tile--lg">${await motion(a.id)}</span>
          <h3 class="team-card__name">${name}</h3>
          <span class="team-card__dept">${dept}</span>
          <p class="team-card__role">${t(job)}</p>
          <ul class="acard__list" role="list">${bullets.map(b => `<li>${t(b)}</li>`).join('')}</ul>
          <span class="link acard__more">${t(more)}${icon('arrow')}</span>
        </a></li>`
  }))
  const intro = s['1 · Intro'], hand = s['3 · How they hand off'], claire = s['4 · Claire'], cta = s['5 · CTA']
  const body = `  <section class="hero ov-hero" aria-labelledby="ov-h">
    <div class="wrap">
      <div class="ov-hero__head enter">
        <h1 class="h1" id="ov-h">${t(field(intro, 'Headline'))}</h1>
        <p class="lead">${t(field(intro, 'Body'))}</p>
      </div>
      <ul class="ov-grid" role="list" data-sig-group>
        ${cards.join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="section section--canvas" aria-labelledby="hand-h">
    <div class="wrap feature">
      <div class="feature__text">
        <h2 class="h2 h2--md" id="hand-h">${t(field(hand, 'Headline'))}</h2>
        <p class="lead">${t(field(hand, 'Body'))}</p>
        <ol class="steps" role="list">${list(hand, 'Bullets').map(b => `<li>${t(b.text)}</li>`).join('')}</ol>
      </div>
      <div class="stage">${await scene('handoff')}</div>
    </div>
  </section>

  <section class="section" aria-labelledby="claire-h">
    <div class="wrap feature feature--flip">
      <div class="feature__text">
        <span class="lockup lockup--dept is-claire">${tile('claire')}<span><b>Claire</b><small>Head of Brand</small></span></span>
        <h2 class="h2 h2--md" id="claire-h">${t(field(claire, 'Headline'))}</h2>
        <p class="lead">${t(field(claire, 'Body'))}</p>
      </div>
      <div class="stage">${await scene('claire')}</div>
    </div>
  </section>

${closing({ h: field(cta, 'Headline'), lead: field(cta, 'Body'), current: null, secondary: `<a class="btn btn--secondary" href="${ROOT}pricing.html">See pricing</a>` })}`
  return page({ path: 'agents/', ...meta(s), body })
}

/* ---------- Closing navy band: the team strip, the one orange action, prev / next ---------- */
function closing ({ h, lead, current, secondary = '' }) {
  const i = AGENTS.findIndex(a => a.id === current)
  const strip = AGENTS.map(a => {
    const here = a.id === current
    return `<li><a class="strip__a is-${a.id}" href="${a.id}.html"${here ? ' aria-current="page"' : ''}><span class="tile">${markImg(a.id, 24, '-on-dark')}</span><span><b>${a.name}</b><small>${a.dept}</small></span></a></li>`
  }).join('')
  const team = i < 0 ? '' : `
      <ul class="strip" role="list" aria-label="The team">${strip}</ul>`
  const pn = i < 0 ? '' : (() => {
    const prev = AGENTS[(i + 5) % 6], next = AGENTS[(i + 1) % 6]
    return `
      <nav class="pn" aria-label="Previous and next agent">
        <a class="pn__a" href="${prev.id}.html" rel="prev"><svg class="ic pn__back" aria-hidden="true"><use href="#i-arrow"/></svg><span><small>Previous</small><b>${prev.name}</b></span></a>
        <a class="pn__a pn__a--next" href="${next.id}.html" rel="next"><span><small>Next</small><b>${next.name}</b></span>${icon('arrow')}</a>
      </nav>`
  })()
  return `  <section class="section ap-navy closing" aria-labelledby="close-h">
    <div class="wrap">
      <div class="head">
        <h2 class="h2" id="close-h">${t(h)}</h2>
        ${lead ? `<p class="lead">${t(lead)}</p>` : ''}
        <div class="actions">${demoBtn()}${secondary}</div>
      </div>
${team}${pn}
    </div>
  </section>`
}

/* ---------- agents/<id>.html ---------- */
const STEP = { Suggest: 0, Draft: 1, Act: 2 }
const stepCell = v => `<span class="step" style="--i:${STEP[v]}"><span class="step__track" aria-hidden="true"><i></i><i></i><i></i></span>${v}</span>`

async function agentPage (a) {
  const s = sections(`agents/${a.id}.html`)
  // The closing band reuses the overview's call to action (copy/site.md, agents/index.html § 5).
  const cta = sections('agents/index.html')['5 · CTA']
  const hero = s.Hero, day = s.Day, auto = s.Autonomy, guard = s.Guardrails, works = s['Works with']
  const [main, locked] = tables(auto)
  const lockedHeading = field(auto, 'Heading', 1)
  const isLocked = /always yours/i.test(lockedHeading)

  // "Works with": the bold names lead each line; agents and Claire show their wash tile.
  const who = text => [...text.matchAll(/\*\*([^*]+)\*\*/g)].map(m => m[1])
  const whoTiles = names => names.map(n => {
    if (byName[n]) return tile(byName[n].id, 'sm')
    if (n === 'Claire') return tile('claire', 'sm')
    return `<span class="tile tile--sm people" aria-hidden="true">${n.split(' and ').map(p => p[0]).join('')}</span>`
  }).join('')

  const body = `  <section class="ahero is-${a.id}" aria-labelledby="a-h">
    <div class="wrap">
      <div class="ahero__panel">
        <div class="ahero__grid enter">
          <div class="ahero__title">
            <p class="ahero__kicker">${await motion(a.id, 'ahero__mark')}<span>${t(field(hero, 'Kicker'))}</span></p>
            <h1 class="h1 ahero__h" id="a-h">${t(field(hero, 'Headline'))}</h1>
          </div>
          <div class="ahero__aside">
            <p class="lead">${t(field(hero, 'Body'))}</p>
            <figure class="quote">
              <blockquote><p>${t(field(hero, 'Quote'))}</p></blockquote>
              <figcaption>${markImg(a.id, 20)}${a.name}</figcaption>
            </figure>
            <div class="actions">${demoBtn(field(hero, 'CTA'))}</div>
          </div>
        </div>
        <div class="stage ahero__stage ahero__stage--day">${await scene(`agent-${a.id}-day`)}</div>
        <div class="stage ahero__stage ahero__stage--dept">${await scene(`dept-${a.id}`)}</div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="handles-h">
    <div class="wrap split">
      <h2 class="h2 h2--md split__h" id="handles-h">${t(field(s.Handles, 'Heading'))}</h2>
      <ul class="checks is-${a.id}" role="list">${list(s.Handles, 'Bullets').map(b => `<li>${icon('check')}<span>${t(b.text)}</span></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section section--canvas" aria-labelledby="day-h">
    <div class="wrap split">
      <div class="split__h">
        <h2 class="h2 h2--md" id="day-h">${t(field(day, 'Heading'))}</h2>
        <p class="note">${t(field(day, 'Line'))}</p>
      </div>
      <ol class="timeline is-${a.id}" role="list">${list(day, 'Moments').map(m => {
        const [, time, text] = m.text.match(/^\*\*([^*]+)\*\* · (.*)$/)
        return `<li><time class="num">${esc(time)}</time><p>${t(text)}</p></li>`
      }).join('')}</ol>
    </div>
  </section>

  <section class="section" aria-labelledby="auto-h">
    <div class="wrap">
      <div class="head head--start">
        <h2 class="h2 h2--md" id="auto-h">${t(field(auto, 'Heading'))}</h2>
        <p class="lead">${t(field(auto, 'Line'))}</p>
      </div>
      <div class="auto">
        <table class="atable">
          <thead><tr>${main.head.map((h, i) => `<th scope="col"${i ? ' class="atable__n"' : ''}>${h}</th>`).join('')}</tr></thead>
          <tbody>${main.rows.map(([act, risk, step]) => `<tr><th scope="row">${t(act)}</th><td class="atable__n">${risk}</td><td class="atable__n">${stepCell(step)}</td></tr>`).join('')}</tbody>
        </table>
        <div class="yours${isLocked ? ' is-locked' : ''}">
          <h3 class="yours__h">${isLocked ? icon('lock') : ''}${t(lockedHeading)}</h3>
          <dl>${locked.rows.map(([act, why]) => `<div><dt>${t(act)}</dt><dd>${t(why)}</dd></div>`).join('')}</dl>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--canvas" aria-label="${a.name}'s limits and handoffs">
    <div class="wrap pair">
      <div>
        <h2 class="h2 h2--md" id="guard-h">${t(field(guard, 'Heading'))}</h2>
        <ul class="limits" role="list">${list(guard, 'Bullets').map(b => `<li>${t(b.text)}</li>`).join('')}</ul>
      </div>
      <div>
        <h2 class="h2 h2--md" id="works-h">${t(field(works, 'Heading'))}</h2>
        <ul class="works${list(works, 'Bullets').some(b => who(b.text).length > 1) ? ' works--two' : ''}" role="list">${list(works, 'Bullets').map(b => `<li><span class="works__tiles">${whoTiles(who(b.text))}</span><p>${t(b.text)}</p></li>`).join('')}</ul>
      </div>
    </div>
  </section>

${closing({ h: field(cta, 'Headline'), lead: field(cta, 'Body'), current: a.id })}`
  return page({ path: `agents/${a.id}.html`, ...meta(s), body })
}

await mkdir('agents', { recursive: true })
await writeFile('agents/index.html', await overview())
console.log('agents/index.html')
for (const a of AGENTS) {
  await writeFile(`agents/${a.id}.html`, await agentPage(a))
  console.log(`agents/${a.id}.html`)
}
