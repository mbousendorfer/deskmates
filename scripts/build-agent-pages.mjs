#!/usr/bin/env node
// Builds agents/index.html and the six agent pages (Web v4, brand/SITE-DIRECTION.md §2.5 and §2.6) from copy/site.md
// (verbatim), site/SHELL.md (nav + footer) and the product captures in site/img/product/. Idempotent: re-run after any
// change to the deck, the shell or a capture.   node scripts/build-agent-pages.mjs
// Styles: site/styles.css (class API at its top), plus one small <style> per page for what the API has no class for
// (org chart, agent cards, the timeline, the autonomy tables). Behaviour: site/main.js (nav only on these pages).
import { readFile, writeFile } from 'node:fs/promises'

const ROOT = '../'
const DEMO = 'https://mbousendorfer.github.io/protopulse/'
const SITE = 'https://mbousendorfer.github.io/deskmates/'
const AGENTS = [
  ['nova', 'Nova', 'Community', 'she'], ['atlas', 'Atlas', 'Publishing', 'it'], ['iris', 'Iris', 'Insights', 'she'],
  ['echo', 'Echo', 'Listening', 'she'], ['sage', 'Sage', 'Strategy', 'it'], ['juno', 'Juno', 'Video', 'she'],
].map(([id, name, dept, pron]) => ({ id, name, dept, pron }))
const byName = Object.fromEntries(AGENTS.map(a => [a.name, a]))

// Captures per agent (SITE-DIRECTION §2.5, §2.6 and the home tour). alt texts describe what the screen shows.
const SHOTS = {
  nova: {
    card: 'inbox-stack',
    hero: ['inbox-stack', 'The Inbox in the Fernway demo: Nova handled 23 of today’s 42 alone. 13 wait on you; the first is a creator asking €1,800 for 3 reels, marked Your call, with Take over and Ask Claire.'],
    second: ['desk-batch', 'A batch on the Desk: 6 replies Nova drafted, 4 of 6 selected, Send 4 selected. Two replies carry Passage to check.'],
  },
  atlas: {
    card: 'plan-review',
    hero: ['plan-review', 'Atlas’s plan for the week of 1 December, Trail Week: 14 posts on 5 networks from Monday to Sunday, coverage per network, and Approve plan (14 of 14).'],
    second: ['ideas-panel', 'Atlas’s idea for the Storm Jacket carousel. Why Atlas suggests this: the rain-test carousel does 3 times the usual engagement, 6.4% engagement rate, with a link to Insights.'],
  },
  iris: {
    card: 'insights-report',
    hero: ['insights-report', 'Iris’s weekly report for 17 to 23 November: reach up 8% to 412k, engagement steady at 3.1%, what worked and what didn’t, a reach chart, and Shared with Claire.'],
    second: ['command', 'The command bar: How did TikTok do last week? Routed to Iris, who answers 1,840 views per video, down 38%, with a chart, her sources and Ask Atlas to test hooks.'],
  },
  echo: {
    card: 'listening-benchmark',
    hero: ['listening-benchmark', 'Listening, Competitors: four competitor moves Echo spotted, from Peakline to Basecamp Co., and a side-by-side table.'],
  },
  sage: {
    card: 'strategy-campaign',
    hero: ['strategy-campaign', 'The Trail Week campaign, live: 154 of 300 challenge sign-ups on day 2 of 14, planned against actual, and Sage’s adjustments to apply or decline.'],
  },
  juno: {
    card: 'video-clips',
    hero: ['video-editor', 'Juno’s clip editor: the transcript with a filler and a pause to cut, Juno flagging a caption, “28” to “28L”, the 9:16 preview and caption styles.'],
    second: ['video-clips', 'Juno’s pick to send first: a clip cut from a long video, with its virality score and the reason for the pick.'],
  },
}
// Crops shot at pad 0 that carry their own card border: the frame draws none (site/img/product/README.md).
const OWN_BORDER = new Set(['desk-batch', 'plan-review', 'insights-report', 'strategy-campaign', 'video-clips', 'command'])
const IMG = `${ROOT}site/img/product/`
const size = async name => { // CSS size = png px / 2
  const b = await readFile(`site/img/product/${name}.png`)
  return { w: b.readUInt32BE(16) / 2, h: b.readUInt32BE(20) / 2 }
}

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
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
// Copy deck → HTML text: bold, curly quotes and apostrophes, arrows kept.
const t = s => esc(s).replaceAll('&quot;', '"')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”')
  .replace(/'/g, '’')

/* ---------- Parts ---------- */
const markImg = (id, size = 20) => `<img class="mark" src="${ROOT}shared/marks/${id}.svg" alt="" width="${size}" height="${size}">`
const tile = (id, size = '') => `<span class="tile${size ? ' tile--' + size : ''} is-${id}" aria-hidden="true">${markImg(id)}</span>`
const icon = (name, cls = '') => `<svg class="ic${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`
const demoBtn = (label = 'Try the live demo') => `<a class="btn btn--primary" href="${DEMO}" target="_blank" rel="noopener">${label}${icon('out', 'ic--out')}<span class="sr">(opens in a new tab)</span></a>`
const link = (href, label) => `<a class="link" href="${href}">${label}${icon('arrow')}</a>`
// A capture in its frame: figure.shot with its CSS width, so the scale rule in styles.css holds.
const shot = async (name, alt, extra = '') => {
  const { w, h } = await size(`${name}-crop`)
  return `<figure class="shot${OWN_BORDER.has(name) ? ' shot--crop' : ''}" style="--w:${w}"${extra}><img src="${IMG}${name}-crop.webp" width="${w * 2}" height="${h * 2}" loading="lazy" alt="${esc(alt)}"></figure>`
}

/* ---------- Shell ---------- */
const block = name => shell.match(new RegExp('```html shell:' + name + '\\n([\\s\\S]*?)\\n```'))[1]
const nav = block('nav').replaceAll('{root}', ROOT)
const footer = block('footer').replaceAll('{root}', ROOT)

const page = ({ path, title, description, style, preload = '', body }) => `<!doctype html>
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
<link rel="apple-touch-icon" href="${ROOT}site/img/apple-touch-icon.png">${preload}
<link rel="stylesheet" href="${ROOT}shared/tokens.css">
<link rel="stylesheet" href="${ROOT}shared/components.css">
<link rel="stylesheet" href="${ROOT}site/styles.css">
<script src="${ROOT}site/main.js" defer></script>
<!-- Page styles: what site/styles.css has no class for. Generated by scripts/build-agent-pages.mjs. -->
<style>
${style.trim()}
</style>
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

/* ---------- Closing band: one line, the one orange action, then previous / next on agent pages ---------- */
function band ({ h, lead, current, secondary = '' }) {
  const i = AGENTS.findIndex(a => a.id === current)
  const pn = i < 0 ? '' : (() => {
    const prev = AGENTS[(i + 5) % 6], next = AGENTS[(i + 1) % 6]
    return `
      <nav class="more band__pn" aria-label="Previous and next agent">
        <a class="link" href="${prev.id}.html" rel="prev">Previous: ${prev.name}</a>
        <a class="link" href="./">All six</a>
        <a class="link" href="${next.id}.html" rel="next">Next: ${next.name}${icon('arrow')}</a>
      </nav>`
  })()
  return `  <section class="section section--canvas section--loose" aria-labelledby="close-h">
    <div class="wrap band">
      <img class="band__team" src="${ROOT}shared/marks/team.svg" alt="" width="204" height="24">
      <h2 class="h2" id="close-h">${t(h)}</h2>
      ${lead ? `<p class="lead">${t(lead)}</p>` : ''}
      <div class="actions">${demoBtn()}${secondary}</div>${pn}
    </div>
  </section>`
}

/* ---------- agents/index.html ---------- */
const OVERVIEW_CSS = `
/* Org chart (the page's one scheme): You on top, Claire beside, one line from You to each agent. Flat, static. */
.hero__media.org-media { --band: 172px; } /* the canvas band starts at the agents' middle, like the home frame */
.org { max-width: 1000px; margin-inline: auto; }
.org__top { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: var(--ap-s6); }
.org__you { grid-column: 2; position: relative; padding: var(--ap-s3) var(--ap-s8); border: 1.5px solid var(--ap-grey-100); border-radius: var(--ap-r-card); background: var(--ap-white); font-size: var(--ap-subtitle); font-weight: var(--ap-weight-bold); text-align: center; }
.org__you::after { content: ""; position: absolute; left: 50%; top: 100%; height: 32px; border-left: 1.5px solid var(--ap-grey-100); }
.org__claire { display: flex; align-items: center; gap: var(--ap-s3); font-size: var(--ap-small); line-height: 1.4; text-align: left; }
.org__claire b { display: block; font-size: var(--ap-body); }
.org__team { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--ap-s3); margin-top: 32px; padding: 32px 0 0; list-style: none; }
.org__team::before { content: ""; position: absolute; top: 0; left: calc(100% / 12); right: calc(100% / 12); border-top: 1.5px solid var(--ap-grey-100); }
.org__team li { position: relative; display: grid; justify-items: center; gap: var(--ap-s2); padding: var(--ap-s4) var(--ap-s2); border: 1px solid var(--ap-grey-20); border-radius: var(--ap-r-card); background: var(--ap-white); text-align: center; line-height: 1.3; }
.org__team li::before { content: ""; position: absolute; left: 50%; bottom: 100%; height: 32px; border-left: 1.5px solid var(--ap-grey-100); }
.org__team b { margin-top: var(--ap-s1); font-weight: var(--ap-weight-semibold); }
.org__team small { font-size: var(--ap-small); color: var(--ap-grey-80); }
@media (max-width: 767px) {
  .org__top { grid-template-columns: minmax(0, 1fr); justify-items: center; }
  .org__you { grid-column: 1; }
  .org__you::after { display: none; }
  .org__claire { grid-row: 2; }
  .org__team { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: var(--ap-s6); padding-top: 0; }
  .org__team::before, .org__team li::before { display: none; }
  .hero__media.org-media { --band: 196px; }
}
@media (prefers-reduced-motion: no-preference) { .org { animation: fade var(--ap-reveal) var(--ap-ease) 120ms both; } }

/* The six: a card per agent, its screen on its wash at 0.6 scale, bleeding off the bottom-right. */
.acards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--ap-grid-gap); padding: 0; list-style: none; }
.acard { height: 100%; overflow: hidden; }
.acard__top { position: relative; height: 232px; background: var(--wash); overflow: hidden; }
.acard__top .shot { position: absolute; left: var(--ap-s6); top: var(--ap-s6); width: calc(var(--w) * 0.6px); max-width: none; border-radius: 8px; box-shadow: var(--ap-shadow-frame); }
.acard__body { display: flex; flex-direction: column; flex: 1; gap: var(--ap-s3); padding: var(--ap-s6); }
.acard__who { display: flex; align-items: center; gap: var(--ap-s3); font-weight: var(--ap-weight-semibold); }
.acard__who .name { color: var(--ink); }
.acard__body .bullets { margin-top: var(--ap-s2); }
.acard__body .bullets li { padding-block: var(--ap-s2); }
.acard__body .link { margin-top: auto; }
@media (max-width: 1023px) { .acards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 639px) { .acards { grid-template-columns: minmax(0, 1fr); } }

/* Handoffs: three steps in a row. Claire (the navy band): the claim left, her tile and the lead right. */
.steps--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 767px) { .steps--3 { grid-template-columns: minmax(0, 1fr); } }
.claire { margin-bottom: 0; }
.claire > .h2 { grid-row: span 2; }
.who { display: flex; align-items: center; gap: var(--ap-s3); }
.who b { display: block; }
.who small { display: block; font-size: var(--ap-small); color: var(--ap-grey-80); }
.band__pn { justify-content: center; margin-top: var(--ap-s6); }
`

async function overview () {
  const s = sections('agents/index.html')
  const intro = s['1 · Intro'], hand = s['3 · How they hand off'], claire = s['4 · Claire'], cta = s['5 · CTA']
  const cards = await Promise.all(list(s['2 · The six'], 'Cards').map(async c => {
    const [, name, dept, job] = c.text.match(/^\*\*(\w+) · (\w+)\*\* · (.*)$/)
    const a = byName[name]
    const bullets = c.sub.slice(0, -1), more = c.sub.at(-1)
    const cap = SHOTS[a.id].card
    const { w, h } = await size(`${cap}-crop`)
    return `<li><a class="card acard is-${a.id}" href="${a.id}.html">
          <span class="acard__top"><span class="shot${OWN_BORDER.has(cap) ? ' shot--crop' : ''}" style="--w:${w}"><img src="${IMG}${cap}-crop.webp" width="${w * 2}" height="${h * 2}" loading="lazy" alt=""></span></span>
          <span class="acard__body">
            <span class="acard__who">${tile(a.id, 'sm')}<span><span class="name">${name}</span> · ${dept}</span></span>
            <h3 class="h4">${t(job)}</h3>
            <ul class="bullets" role="list">${bullets.map(b => `<li>${t(b)}</li>`).join('')}</ul>
            <span class="link">${t(more)}${icon('arrow')}</span>
          </span>
        </a></li>`
  }))
  const steps = list(hand, 'Bullets').map((b, i) => `<li><b>${['Echo spots it.', 'Atlas drafts it.', 'You decide.'][i]}</b><p>${t(b.text)}</p></li>`)
  const body = `  <section class="hero" aria-labelledby="ov-h">
    <div class="wrap hero__text">
      <h1 class="h1" id="ov-h">${t(field(intro, 'Headline'))}</h1>
      <p class="lead">${t(field(intro, 'Body'))}</p>
      <div class="actions">${demoBtn()}<a class="btn btn--secondary" href="${ROOT}product/autonomy.html">How autonomy works</a></div>
    </div>
    <div class="hero__media org-media">
      <div class="wrap">
      <figure class="org" aria-labelledby="org-cap">
        <figcaption class="sr" id="org-cap">Who reports to whom: the six agents report to you. Claire, Head of Brand, approves what they escalate.</figcaption>
        <div class="org__top">
          <p class="org__you">You</p>
          <p class="org__claire is-claire">${tile('claire')}<span><b>Claire · Head of Brand</b>approves what they escalate</span></p>
        </div>
        <ul class="org__team" role="list">
          ${AGENTS.map(a => `<li>${tile(a.id)}<b>${a.name}</b><small>${a.dept}</small></li>`).join('\n          ')}
        </ul>
      </figure>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="six-h">
    <div class="wrap">
      <div class="head head--wide">
        <h2 class="h2" id="six-h">One department each.</h2>
        <p class="lead">Each agent owns one Agorapulse module and shows its work. Open one to see its day, its settings and its limits.</p>
      </div>
      <ul class="acards" role="list">
        ${cards.join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="section section--canvas section--tight" aria-labelledby="hand-h">
    <div class="wrap">
      <div class="head">
        <h2 class="h2" id="hand-h">${t(field(hand, 'Headline'))}</h2>
        <p class="lead">${t(field(hand, 'Body'))}</p>
      </div>
      <ol class="steps steps--3" role="list">${steps.join('')}</ol>
    </div>
  </section>

  <section class="section section--navy ap-navy" aria-labelledby="claire-h">
    <div class="wrap">
      <div class="head head--wide claire">
        <h2 class="h2" id="claire-h">${t(field(claire, 'Headline'))}</h2>
        <p class="who is-claire">${tile('claire')}<span><b>Claire</b><small>Head of Brand, Fernway</small></span></p>
        <p class="lead">${t(field(claire, 'Body'))}</p>
      </div>
    </div>
  </section>

${band({ h: field(cta, 'Headline'), lead: field(cta, 'Body'), secondary: `<a class="btn btn--secondary" href="${ROOT}pricing.html">See pricing</a>` })}`
  return page({ path: 'agents/', ...meta(s), style: OVERVIEW_CSS, body })
}

/* ---------- agents/<id>.html ---------- */
const AGENT_CSS = `
/* Hero: wash tile, name in the agent's ink, the signature line with its mark, then the hero capture across the content
   width, half on white, half on the canvas band (the home hero's .hero__media). */
.hero__text .tile { margin: 0 auto var(--ap-s5); }
.hero__text .kicker { font-weight: var(--ap-weight-semibold); }
.hero__text .kicker span { color: var(--ink); }
.hero__text .kicker + .h1 { margin-top: var(--ap-s3); }
.sig { max-width: 760px; margin: var(--ap-s5) auto 0; font-size: var(--ap-title); font-weight: var(--ap-weight-semibold); line-height: 1.35; text-wrap: balance; }
.sig__s { display: inline-block; } /* one sentence a line when the pair doesn't fit */
.sig .mark { display: inline-block; width: 20px; height: 20px; margin-right: var(--ap-s2); vertical-align: -3px; }
@media (max-width: 1199px) { .shot--hero.is-own { border: 0; } } /* the crop carries its own card border */

/* A day with: the agent's wash band, a strip. At 1024 and up the moments run left to right on one hairline. */
.timeline { display: grid; padding: 0; list-style: none; }
@media (min-width: 1024px) {
  .timeline { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: var(--ap-grid-gap); border-top: 1px solid var(--ap-grey-20); }
  .timeline li { position: relative; display: block; padding-top: var(--ap-s6); }
  .timeline li::before { content: ""; position: absolute; left: 0; top: -4.5px; width: 8px; height: 8px; border-radius: 50%; background: var(--c); }
  .timeline time { display: block; font-weight: var(--ap-weight-semibold); font-variant-numeric: tabular-nums; }
  .timeline p { margin-top: var(--ap-s2); }
}
@media (max-width: 1023px) {
.timeline li { position: relative; display: grid; grid-template-columns: 88px 8px minmax(0, 1fr); gap: var(--ap-s5); align-items: baseline; padding-bottom: var(--ap-s6); }
.timeline li:last-child { padding-bottom: 0; }
.timeline li::before { content: ""; grid-column: 2; grid-row: 1; width: 8px; height: 8px; border-radius: 50%; background: var(--c); transform: translateY(-1px); }
.timeline li:not(:last-child)::after { content: ""; position: absolute; left: calc(88px + var(--ap-s5) + 3.5px); top: 20px; bottom: 4px; border-left: 1px solid var(--ap-grey-20); }
.timeline time { grid-column: 1; grid-row: 1; font-weight: var(--ap-weight-semibold); font-variant-numeric: tabular-nums; }
.timeline p { grid-column: 3; grid-row: 1; font-size: var(--ap-subtitle); line-height: 1.5; }
}
@media (max-width: 479px) { .timeline li { grid-template-columns: 72px 8px minmax(0, 1fr); gap: var(--ap-s3); } .timeline li:not(:last-child)::after { left: calc(72px + var(--ap-s3) + 3.5px); } .timeline p { font-size: var(--ap-body); } }

/* Autonomy, action by action: the table and the locked actions beside it. */
.auto { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: var(--ap-s8) clamp(32px, 1rem + 4vw, 96px); align-items: start; }
.atable { width: 100%; border-collapse: collapse; border-top: 1px solid var(--ap-grey-20); }
.atable th, .atable td { padding: 14px var(--ap-s4) 14px 0; border-bottom: 1px solid var(--ap-grey-20); text-align: left; vertical-align: middle; }
.atable thead th { font-size: var(--ap-small); font-weight: var(--ap-weight-semibold); padding-block: var(--ap-s3); }
.atable tbody th { font-weight: var(--ap-weight-regular); }
.atable .n { width: 1%; white-space: nowrap; }
.atable tr > :last-child { padding-right: 0; }
.yours { padding: var(--ap-s6); border: 1px solid var(--ap-grey-20); border-radius: var(--ap-r-card); }
.yours h3 { display: flex; align-items: center; gap: var(--ap-s2); }
.yours dl { display: grid; gap: var(--ap-s4); margin-top: var(--ap-s4); }
.yours div + div { padding-top: var(--ap-s4); border-top: 1px solid var(--ap-grey-20); }
.yours dt { font-weight: var(--ap-weight-semibold); }
.yours dd { margin: var(--ap-s1) 0 0; }
@media (max-width: 1023px) { .auto { grid-template-columns: minmax(0, 1fr); } }

/* Guardrails and works with, side by side. */
.pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--ap-s10) clamp(32px, 1rem + 4vw, 96px); }
.pair .bullets { margin-top: var(--ap-s6); }
.handoffs li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: var(--ap-s3); }
.handoffs .tiles-row { display: flex; gap: var(--ap-s1); }
.people { background: var(--ap-night-3); color: var(--ap-grey-100); } /* on the navy band: grey-100 reads as grey-10 there */
.people .ic { width: 16px; height: 16px; }
@media (max-width: 1023px) { .pair { grid-template-columns: minmax(0, 1fr); } }
.band__pn { justify-content: center; margin-top: var(--ap-s6); }
.head--wide > .bullets { margin-top: 0; }
.head--wide:has(> .bullets) { margin-bottom: 0; }
`

async function agentPage (a) {
  const s = sections(`agents/${a.id}.html`)
  const cta = sections('agents/index.html')['5 · CTA']
  const hero = s.Hero, day = s.Day, auto = s.Autonomy, guard = s.Guardrails, works = s['Works with']
  const [main, locked] = tables(auto)
  const lockedHeading = field(auto, 'Heading', 1)
  const isLocked = /always yours/i.test(lockedHeading)
  const cap = SHOTS[a.id]
  const [heroName, heroAlt] = cap.hero
  const full = await size(heroName), crop = await size(`${heroName}-crop`)

  // "Works with": the bold names lead each line; agents and Claire show their wash tile, people their initials.
  const who = text => [...text.matchAll(/\*\*([^*]+)\*\*/g)].map(m => m[1])
  const whoTiles = names => names.map(n => {
    if (byName[n]) return tile(byName[n].id, 'sm')
    if (n === 'Claire') return tile('claire', 'sm')
    return `<span class="tile tile--sm people" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>`
  }).join('')
  const name = field(hero, 'Kicker').split(' · ')[0]

  const handles = list(s.Handles, 'Bullets').map(b => `<li>${t(b.text)}</li>`).join('')
  const handlesBlock = cap.second
    ? `<div class="wrap chapter${a.id === 'atlas' ? ' chapter--flip' : ''}">
      <div class="chapter__text">
        <h2 class="h2" id="handles-h">${t(field(s.Handles, 'Heading'))}</h2>
        <ul class="bullets" role="list">${handles}</ul>
      </div>
      <div class="plate is-${a.id} ${{ nova: 'plate--center', atlas: 'plate--center plate--bleed-down', iris: 'plate--center', juno: 'plate--bleed' }[a.id]}">
        ${await shot(...cap.second)}
      </div>
    </div>`
    : `<div class="wrap">
      <div class="head head--wide">
        <h2 class="h2" id="handles-h">${t(field(s.Handles, 'Heading'))}</h2>
        <ul class="bullets" role="list">${handles}</ul>
      </div>
    </div>`

  const step = v => `<span class="pill${v === 'Act' ? ' pill--agent' : ''}">${v}</span>`
  const body = `  <section class="hero is-${a.id}" aria-labelledby="a-h">
    <div class="wrap hero__text">
      ${tile(a.id, 'lg')}
      <p class="kicker"><span>${name}</span> · ${a.dept}</p>
      <h1 class="h1" id="a-h">${t(field(hero, 'Headline'))}</h1>
      <p class="lead">${t(field(hero, 'Body'))}</p>
      <figure class="sig"><blockquote>${markImg(a.id, 20)}${t(field(hero, 'Quote')).split(/(?<=[.!?][”"]?) /).map(x => `<span class="sig__s">${x}</span>`).join(' ')}</blockquote><figcaption class="sr">${name}</figcaption></figure>
      <div class="actions">${demoBtn(field(hero, 'CTA'))}<a class="btn btn--secondary" href="./">See all six</a></div>
    </div>
    <div class="hero__media" style="--full:${full.w}; --crop:${crop.w}; --ratio:${(crop.h / crop.w).toFixed(4)}">
      <div class="wrap">
        <figure class="shot shot--hero shot--center${OWN_BORDER.has(heroName) ? ' is-own' : ''}">
          <picture>
            <source media="(max-width: 1199px)" srcset="${IMG}${heroName}-crop.webp" width="${crop.w * 2}" height="${crop.h * 2}">
            <img src="${IMG}${heroName}.webp" width="${full.w * 2}" height="${full.h * 2}" fetchpriority="high" alt="${esc(heroAlt)}">
          </picture>
        </figure>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="handles-h">
    ${handlesBlock}
  </section>

  <section class="section section--wash section--tight is-${a.id}" aria-labelledby="day-h">
    <div class="wrap">
      <div class="head">
        <h2 class="h2" id="day-h">${t(field(day, 'Heading'))}</h2>
        <p class="lead">${t(field(day, 'Line'))}</p>
      </div>
      <ol class="timeline" role="list">${list(day, 'Moments').map(m => {
        const [, time, text] = m.text.match(/^\*\*([^*]+)\*\* · (.*)$/)
        return `<li><time>${esc(time)}</time><p>${t(text)}</p></li>`
      }).join('')}</ol>
    </div>
  </section>

  <section class="section" aria-labelledby="auto-h">
    <div class="wrap">
      <div class="head head--wide">
        <h2 class="h2" id="auto-h">Autonomy, action by action.</h2>
        <p class="lead">${t(field(auto, 'Line'))}</p>
      </div>
      <div class="auto is-${a.id}">
        <table class="atable">
          <caption class="sr">${name}’s actions, their risk and the step each starts on</caption>
          <thead><tr>${main.head.map((h, i) => `<th scope="col"${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead>
          <tbody>${main.rows.map(([act, risk, st]) => `<tr><th scope="row">${t(act)}</th><td class="n">${risk}</td><td class="n">${step(st)}</td></tr>`).join('')}</tbody>
        </table>
        <div class="yours">
          <h3 class="h4">${isLocked ? icon('lock') : ''}${t(lockedHeading)}</h3>
          <dl>${locked.rows.map(([act, why]) => `<div><dt>${t(act)}</dt><dd>${t(why)}</dd></div>`).join('')}</dl>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--navy ap-navy" aria-labelledby="guard-h">
    <div class="wrap pair">
      <div>
        <h2 class="h3" id="guard-h">${t(field(guard, 'Heading'))}</h2>
        <ul class="bullets" role="list">${list(guard, 'Bullets').map(b => `<li>${t(b.text)}</li>`).join('')}</ul>
      </div>
      <div>
        <h2 class="h3" id="works-h">${t(field(works, 'Heading'))}</h2>
        <ul class="bullets handoffs" role="list">${list(works, 'Bullets').map(b => `<li><span class="tiles-row">${whoTiles(who(b.text))}</span><p>${t(b.text)}</p></li>`).join('')}</ul>
      </div>
    </div>
  </section>

${band({ h: field(cta, 'Headline'), lead: field(cta, 'Body'), current: a.id })}`
  const preload = `\n<link rel="preload" as="image" href="${IMG}${heroName}.webp" media="(min-width: 1200px)">`
  return page({ path: `agents/${a.id}.html`, ...meta(s), style: AGENT_CSS, preload, body })
}

await writeFile('agents/index.html', await overview())
console.log('agents/index.html')
for (const a of AGENTS) {
  await writeFile(`agents/${a.id}.html`, await agentPage(a))
  console.log(`agents/${a.id}.html`)
}
