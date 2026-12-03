#!/usr/bin/env node
// Builds agents/index.html and the six agent pages (Web v4, brand/SITE-DIRECTION.md §2.5 and §2.6) from copy/site.md
// (verbatim), site/SHELL.md (nav + footer) and the product captures in site/img/product/. Idempotent: re-run after any
// change to the deck, the shell or a capture.   node scripts/build-agent-pages.mjs
// Styles: site/styles.css (class API at its top), plus one small <style> per page for what the API has no class for
// (org chart, agent cards, the timeline, the autonomy tables). Behaviour: site/main.js (nav only on these pages).
import { readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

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
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${ROOT}site/img/favicon.svg">
<link rel="apple-touch-icon" href="${ROOT}site/img/apple-touch-icon.png">
<script>document.documentElement.classList.add('js')</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap">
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

/* ---------- agents/index.html (Web v7, brand/AGENTS-BLOCKS.md §2): copy fences in copy/site.md, CSS in site/pages.css (.p-agents-) ---------- */
function ovCopy () {
  const start = deck.indexOf('\n# agents/index.html\n'), end = deck.indexOf('\n---\n', start)
  const out = {}
  for (const part of deck.slice(start, end < 0 ? undefined : end).split('\n## ').slice(1)) {
    const name = part.slice(0, part.indexOf('\n')).trim()
    const fence = part.match(/```text\n([\s\S]*?)\n```/)
    out[name] = { lines: fence ? fence[1].split('\n') : [], raw: part }
  }
  return out
}
const YOU = '<span class="tile p-agents-you" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>'
const ovScene = (name, cls) => `<div class="scene ${cls}" aria-hidden="true"><!-- scene:${name} --><!-- /scene --></div>`
const ovHead = (id, h, lead, cls = '') => `<div class="p-agents-head ${cls}"><h2 class="h2" id="${id}">${t(h)}</h2>${lead ? `<p class="lead">${t(lead)}</p>` : ''}</div>`

async function overview () {
  const c = ovCopy()
  const meta = { title: c.Meta.raw.match(/- Title: (.*)/)[1], description: c.Meta.raw.match(/- Description: (.*)/)[1] }
  const [was, big, lead, fact] = c.Hero.lines
  const alts = c.Six.raw.match(/^Alt .*?: (.*)$/m)[1].split(/" \/ "/).map(s => s.replace(/^"|"$/g, ''))
  const [sixH, sixLead, ...sixRows] = c.Six.lines
  const six = []
  for (const l of sixRows) {
    const m = l.match(/^(\w+) · (\w+)\. (.*)$/)
    if (m) six.push({ a: byName[m[1]], dept: m[2], job: m[3], bullets: [] })
    else six.at(-1).bullets.push(l.trim())
  }
  const cards = await Promise.all(six.map(async (s, i) => {
    const cap = SHOTS[s.a.id].card
    const { w, h } = await size(`${cap}-crop`)
    return `<li><a class="card p-agents-card is-${s.a.id}" href="${s.a.id}.html">
          <span class="p-agents-card-top"><span class="p-agents-card-cap${OWN_BORDER.has(cap) ? ' is-own' : ''}" style="--w:${w}"><img src="${IMG}${cap}-crop.webp" width="${w * 2}" height="${h * 2}" loading="lazy" decoding="async" alt="${esc(alts[i])}"></span></span>
          <span class="p-agents-card-body">
            <span class="p-agents-card-who">${tile(s.a.id, 'sm')}<span><span class="p-agents-card-name">${s.a.name}</span> · ${s.dept}</span></span>
            <h3 class="h4">${t(s.job)}</h3>
            <ul class="bullets" role="list">${s.bullets.map(b => `<li>${t(b)}</li>`).join('')}</ul>
            <span class="link">Meet ${s.a.name}${icon('arrow')}</span>
          </span>
        </a></li>`
  }))
  const [hoH, hoLead, ...hoRows] = c.Handoffs.lines
  const hoWho = [tile('echo', ''), tile('atlas', ''), YOU]
  const hoSteps = hoRows.map((l, i) => { const [, n, rest] = l.match(/^(\w+)\. (.*)$/); return `<li>${hoWho[i]}<div><b>${n}</b><p>${t(rest)}</p></div></li>` })
  const [clH, clLead] = c.Claire.lines
  const [huH, huLead, ...huRows] = c.Human.lines
  const huCells = huRows.map(l => { const [, n, rest] = l.match(/^(\w+)\. (.*)$/); return `<li><span class="p-agents-human-who">${tile(byName[n].id, '')}${icon('lock')}<b>${n}</b></span><p>${t(rest)}</p></li>` })
  const [fqH, ...qa] = c.Faq.lines
  const faqItems = []
  for (let i = 0; i < qa.length; i += 2) faqItems.push([qa[i], qa[i + 1]])
  const [clsH, clsLead, clsNote] = c.Close.lines
  const orgNote = 'Who reports to whom: the six agents report to you. Claire, Head of Brand, approves what they escalate.'

  const body = `<section class="p-hero p-agents-hero" id="p-agents-hero" aria-labelledby="p-agents-hero-h">
  <div class="wrap p-hero-head">
    <h1 class="p-hero-h" id="p-agents-hero-h"><span class="p-hero-was">${t(was)}</span> ${t(big)}</h1>
    <div class="p-hero-aside">
      <p class="lead">${t(lead)}</p>
      <div class="actions">${demoBtn()}<a class="btn btn--secondary" href="${ROOT}product/autonomy.html">How autonomy works</a></div>
      <p class="note p-hero-fact">${t(fact)}</p>
    </div>
  </div>
  <div class="p-hero-stage">
    <div class="wrap">
      <div class="p-hero-fig">
        <figure class="p-agents-org" aria-labelledby="p-agents-org-cap">
          <figcaption class="sr" id="p-agents-org-cap">${orgNote}</figcaption>
          <div class="p-agents-org-top">
            <p class="p-agents-org-you">You</p>
            <p class="p-agents-org-claire is-claire">${tile('claire')}<span><b>Claire · Head of Brand</b>approves what they escalate</span></p>
          </div>
          <ul class="p-agents-org-team" role="list">
            ${AGENTS.map(a => `<li>${tile(a.id)}<b>${a.name}</b><small>${a.dept}</small></li>`).join('\n            ')}
          </ul>
        </figure>
      </div>
    </div>
  </div>
</section>

<section class="section p-agents-six" id="p-agents-six" aria-labelledby="p-agents-six-h">
  <div class="wrap">
    ${ovHead('p-agents-six-h', sixH, sixLead, 'is-wide')}
    <ul class="p-agents-cards" role="list">
      ${cards.join('\n      ')}
    </ul>
  </div>
</section>

<section class="section section--canvas p-agents-handoffs" id="p-agents-handoffs" aria-labelledby="p-agents-handoffs-h">
  <div class="wrap p-agents-grid">
    ${ovScene('handoff', 'p-agents-handoffs-stage')}
    <div class="p-agents-handoffs-text">
      <h2 class="h2" id="p-agents-handoffs-h">${t(hoH)}</h2>
      <p class="lead">${t(hoLead)}</p>
      <ol class="p-agents-steps" role="list">${hoSteps.join('')}</ol>
    </div>
  </div>
</section>

<section class="section p-agents-claire" id="p-agents-claire" aria-labelledby="p-agents-claire-h">
  <div class="wrap p-agents-grid">
    <div class="p-agents-claire-text">
      <p class="p-agents-who is-claire">${tile('claire')}<span><b>Claire</b> · Head of Brand, Fernway</span></p>
      <h2 class="h2" id="p-agents-claire-h">${t(clH)}</h2>
      <p class="lead">${t(clLead)}</p>
    </div>
    ${ovScene('claire', 'p-agents-claire-stage')}
  </div>
</section>

<section class="section section--canvas p-agents-human" id="p-agents-human" aria-labelledby="p-agents-human-h">
  <div class="wrap">
    ${ovHead('p-agents-human-h', huH, huLead)}
    <ul class="p-agents-human-cells" role="list">${huCells.join('')}</ul>
  </div>
</section>

<section class="section p-faq p-agents-faq" id="p-agents-faq" aria-labelledby="p-agents-faq-h">
  <div class="wrap p-faq-grid">
    <h2 class="h2 p-faq-h" id="p-agents-faq-h">${t(fqH)}</h2>
    <div class="p-faq-acc" data-acc>
${faqItems.map(([q, ans], i) => `      <div class="acc__item${i ? '' : ' is-open'}">
        <h3><button class="acc__btn" type="button" aria-expanded="${i ? 'false' : 'true'}" aria-controls="p-agents-faq-p${i + 1}"><span class="p-faq-q">${t(q)}</span>${icon('plus')}</button></h3>
        <div class="acc__panel" id="p-agents-faq-p${i + 1}"><div><p>${t(ans)}</p></div></div>
      </div>`).join('\n')}
    </div>
  </div>
</section>

<section class="section section--navy ap-navy section--loose b-close" id="b-close" aria-labelledby="b-close-h">
  <div class="wrap b-close-grid">
    <div class="b-close-head">
      <img class="b-close-team" src="${ROOT}shared/marks/team-on-dark.svg" width="408" height="48" alt="">
      <h2 class="h1" id="b-close-h">${t(clsH)}</h2>
    </div>
    <div class="b-close-text">
      <p class="lead">${t(clsLead)}</p>
      <div class="actions">${demoBtn()}<a class="btn btn--secondary" href="${ROOT}pricing.html">See pricing</a></div>
      <p class="note">${t(clsNote)}</p>
    </div>
    <div class="scene b-close-stage"><!-- scene:desk-triage --><!-- /scene --></div>
  </div>
</section>`
  return page({ path: 'agents/', ...meta, body })
}

/* ---------- agents/<id>.html: the six pages now come from scripts/build-agent-template.mjs (Web v7) ---------- */
import { buildAgentPages } from './build-agent-template.mjs'

await writeFile('agents/index.html', await overview())
execFileSync('node', ['scripts/shell.mjs', 'agents/index.html'], { stdio: 'inherit' })
execFileSync('node', ['scripts/inline-agents.mjs', 'agents/index.html'], { stdio: 'inherit' })
console.log('agents/index.html')
await buildAgentPages()
