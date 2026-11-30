#!/usr/bin/env node
/**
 * build-social-edu-events.mjs — social families Education & opinion, Events & community and the agent series,
 * built from brandbook/templates (templates.css, the template grids and type sizes, BRAND.md §10.2).
 *
 *   node scripts/build-social-edu-events.mjs && node scripts/render.mjs batch campaign/social/manifest-edu-events.json
 *
 * Writes campaign/social/{education,events,agents}/*.html and campaign/social/manifest-edu-events.json
 * (PNGs to campaign/png/social/<family>/). Words: copy/social-edu-events.md. Schemes are inlined from shared/scenes
 * (static = end state), marks come from shared/marks as files. Edit here, not in the generated HTML.
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'campaign/social')
const R = '../../../' // generated pages sit two folders under campaign/
const M = `${R}shared/marks/`
const LEGAL = 'Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.'

const AG = {
  nova: { name: 'Nova', dept: 'Community', own: 'On her own', a: 'Shipping questions, spam, shipping refunds up to €15', b: 'Complaints, exchanges and reviews, with the reply drafted', c: ['Always you', 'Press, legal, safety, injuries'], quote: 'I’ll answer the shipping questions. The journalist is yours.', ig: ['I’ll answer the shipping questions.', 'The journalist is yours.'] },
  atlas: { name: 'Atlas', dept: 'Publishing', own: 'On its own', a: 'Moving a post to a better slot the same day', b: 'Next week’s plan, recycled winners, drafts for empty slots', c: ['Always you', 'Anything that names a competitor'], quote: 'I can’t mention the Ridge 40L: it isn’t announced.', ig: ['Your week, drafted by Thursday.', 'You approve it once.'] },
  iris: { name: 'Iris', dept: 'Insights', own: 'On her own', a: 'The morning brief at 07:00, alerts when a number moves', b: 'The weekly report before it goes to your boss', c: ['Never', 'Shares numbers beyond you and your approver'], quote: 'The brief is on your Desk at 07:00. I report to you. Literally.', ig: ['The brief lands at 07:00.', 'Before your coffee does.'] },
  echo: { name: 'Echo', dept: 'Listening', own: 'On her own', a: 'Tagging mentions, flagging competitor moves', b: 'Trends for Atlas, negative spikes, creators worth a look', c: ['Always you', 'Any public answer to a competitor'], quote: 'I read the feed so you get the conclusion.', ig: ['I read the feed.', 'You get the conclusion.'] },
  sage: { name: 'Sage', dept: 'Strategy', own: 'On its own', a: 'Moving campaign tasks between agents', b: 'Campaign plans with one number goal, cadence changes', c: ['Always you', 'The editorial pillars'], quote: 'Give me the goal. I’ll give you the plan, and who does what.', ig: ['Give me the goal.', 'I’ll give you the plan.'] },
  juno: { name: 'Juno', dept: 'Video', own: 'On her own', a: 'Caption fixes, framing, the brand kit', b: 'Clips with the reason for each, language versions, hook trials', c: ['Always you', 'Changing words in someone’s voice'], quote: 'Your 52-minute live, cut into clips. Each one comes with its reason.', ig: ['One video in.', 'Clips for every network out.'] },
}
const ORDER = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno']

// ---------- pieces (BRAND.md §5, §6.4, §8; templates.css classes) ----------
const wm = (v2 = true) => `<span class="t-wm"><span class="a">agora</span><span class="p">pulse</span>${v2 ? '<span class="v2">v2</span>' : ''}</span>`
const tile = (id, px) => `<span class="t-tile is-${id}" style="width:${px}px;height:${px}px"><img src="${M}${id}.svg" alt=""></span>`
const who = id => `<span class="who is-${id}">${tile(id, 56)}<span><b>${AG[id].name}</b><i>${AG[id].dept}</i></span></span>`
const tiles = px => `<img class="tiles" src="${M}team-tiles.svg" alt="Nova, Atlas, Iris, Echo, Sage and Juno" style="height:${px}px;width:${px * 7}px">`
const legal = `<p class="t-legal">${LEGAL}</p>`
const btn = t => `<span class="t-btn">${t}</span>`
const scenes = {}
const scene = name => `<div class="stage">${scenes[name]}</div>`
// The org chart (copy/campaign.md concept C): "You" pill on top, Claire's glyph beside it, the six tiles below.
const org = (k = 1) => `<div class="org" style="--k:${k}">
  <div class="org__top"><span class="you">You</span><span class="claire">${tile('claire', 56 * k)}<span><b>Claire</b><i>Head of Brand</i></span></span></div>
  <div class="org__row">${ORDER.map(id => `<span class="is-${id}">${tile(id, 88 * k)}<b>${AG[id].name}</b><i>${AG[id].dept}</i></span>`).join('')}</div>
</div>`

const BASE = `
  body[data-family="brand"] { background: var(--ap-canvas); }
  body[data-family="brand"] .stage { background: var(--ap-white); }
  .top { display: flex; justify-content: space-between; align-items: center; min-height: 56px; gap: 24px; }
  .series { font-size: var(--small); font-weight: 600; color: var(--ap-grey-80); }
  .copy { display: grid; gap: 22px; }
  .t-sub { color: var(--ap-grey-100); }
  .stage { margin-top: auto; padding: 28px; }
  .stage svg { display: block; width: 100%; height: auto; }
  .foot { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; }
  .who { display: inline-flex; align-items: center; gap: 16px; line-height: 1.15; }
  .who b { display: block; font-size: var(--small); font-weight: 700; color: var(--ap-grey-100); }
  .who i { display: block; font-style: normal; font-size: calc(var(--small) * .85); font-weight: 600; color: var(--ink); }
  .t-tile { flex: none; }
  .tiles { display: block; }
  .t-legal { margin-top: 28px; max-width: 700px; }
  .t-count { right: 72px; bottom: 72px; }
  .cta { display: flex; align-items: center; gap: 28px; flex-wrap: wrap; }
  .cta .t-note { font-size: var(--small); }
  .card { background: var(--ap-white); border: 2px solid var(--ap-grey-20); border-radius: 24px; padding: 40px; display: grid; gap: 24px; }
  .card--quote { flex: 1; margin-top: 48px; align-content: space-between; padding: 48px; }
  .card.card--quote .q { font-size: 58px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.14; }
  .card .q { font-size: 44px; font-weight: 700; line-height: 1.25; letter-spacing: -0.01em; text-wrap: pretty; }
  .card .unsure { text-decoration: underline; text-decoration-color: var(--ap-amber); text-decoration-thickness: 5px; text-underline-offset: 10px; }
  .card .pills { display: flex; gap: 14px; flex-wrap: wrap; }
  .card .pill { height: 48px; padding: 0 20px; font-size: 22px; }
  /* org chart: grey-20 hairlines carry structure; tiles carry the team */
  .org { --line: calc(3px * var(--k)); display: grid; justify-items: center; }
  .org__top { position: relative; display: flex; align-items: center; justify-content: center; padding-bottom: calc(56px * var(--k)); }
  .org__top::after { content: ""; position: absolute; left: 50%; bottom: 0; width: var(--line); height: calc(56px * var(--k)); margin-left: calc(var(--line) / -2); background: var(--ap-grey-20); }
  .you { display: inline-flex; align-items: center; height: calc(64px * var(--k)); padding: 0 calc(32px * var(--k)); border-radius: 999px; background: var(--ap-white); border: var(--line) solid var(--ap-grey-20); font-size: calc(30px * var(--k)); font-weight: 700; color: var(--ap-grey-100); }
  .claire { position: absolute; left: 100%; display: inline-flex; align-items: center; gap: calc(14px * var(--k)); margin-left: calc(28px * var(--k)); white-space: nowrap; line-height: 1.15; top: calc(32px * var(--k) - 28px * var(--k)); }
  .claire b { display: block; font-size: calc(22px * var(--k)); font-weight: 700; } .claire i { display: block; font-style: normal; font-size: calc(18px * var(--k)); font-weight: 600; color: var(--ap-grey-80); }
  .org__row { position: relative; display: grid; grid-template-columns: repeat(6, calc(148px * var(--k))); }
  .org__row::before { content: ""; position: absolute; top: 0; left: calc(74px * var(--k)); right: calc(74px * var(--k)); height: var(--line); background: var(--ap-grey-20); }
  .org__row > span { display: grid; justify-items: center; gap: calc(6px * var(--k)); padding-top: calc(40px * var(--k)); position: relative; text-align: center; line-height: 1.15; }
  .org__row > span::before { content: ""; position: absolute; top: 0; left: 50%; width: var(--line); height: calc(40px * var(--k)); margin-left: calc(var(--line) / -2); background: var(--ap-grey-20); }
  .org__row .t-tile { margin-bottom: calc(10px * var(--k)); }
  .org__row b { font-size: calc(26px * var(--k)); font-weight: 700; } .org__row i { font-style: normal; font-size: calc(19px * var(--k)); font-weight: 600; color: var(--ink); }
`
const SIZES = {
  slide: { w: 1080, h: 1350, vars: '--st:72px;--sr:72px;--sb:72px;--sl:72px;--wm:34px;--h1:76px;--sub:32px;--small:26px;--legal:18px;--num:300px;--k:1.55' },
  square: { w: 1080, h: 1080, vars: '--st:72px;--sr:72px;--sb:72px;--sl:72px;--wm:34px;--h1:80px;--sub:34px;--small:26px;--legal:18px;--num:260px;--k:1.55' },
  story: { w: 1080, h: 1920, vars: '--st:250px;--sr:72px;--sb:340px;--sl:72px;--wm:38px;--h1:96px;--sub:40px;--small:28px;--legal:20px;--num:360px;--k:1.6' },
  landscape: { w: 1600, h: 900, vars: '--st:80px;--sr:80px;--sb:80px;--sl:80px;--wm:32px;--h1:72px;--sub:32px;--small:24px;--legal:18px;--num:280px;--k:1.3' },
  launch: { w: 1200, h: 1200, vars: '--st:80px;--sr:80px;--sb:80px;--sl:80px;--wm:36px;--h1:112px;--sub:34px;--small:26px;--legal:18px;--k:1.6' },
}

const files = []
const manifest = []
const add = (path, size, { title, family = 'brand', agent = '', css = '', body }) => {
  const { w, h, vars } = typeof size === 'string' ? SIZES[size] : size
  files.push([path, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${w}, height=${h}">
<title>${title} · ${w} × ${h}</title>
<!-- Generated by scripts/build-social-edu-events.mjs from brandbook/templates (BRAND.md §10.2). Do not edit. -->
<link rel="stylesheet" href="${R}shared/tokens.css">
<link rel="stylesheet" href="${R}shared/components.css">
<link rel="stylesheet" href="${R}brandbook/templates/templates.css">
<style>
  :root { --w: ${w}; --h: ${h}; ${vars}; }${BASE}${css}
</style>
</head>
<body data-family="${family}"${agent ? ` class="is-${agent}"` : ''}>
${body}
</body>
</html>
`])
  manifest.push({ html: path, out: `../png/social/${path.replace(/\.html$/, '.png')}`, width: w, height: h, scale: 1 })
}

// ---------- Education & opinion: carousels (1080 × 1350) ----------
// Each slide sits on the wash of the agent who leads it; slides where Agorapulse or the whole team speaks sit on
// the canvas ground (brandbook/social.html, "Neutral ground").
const carousel = (key, series, slides) => slides.forEach((s, i) => {
  const n = i + 1, of = slides.length
  const last = n === of
  const top = `<div class="top">${wm()}${s.agent ? who(s.agent) : n > 1 ? `<span class="series">${series}</span>` : ''}</div>`
  const copy = `<div class="copy" style="margin-top:${n === 1 ? 72 : 56}px"><h1 class="t-h"${n === 1 ? ' style="font-size:92px"' : ''}>${s.h}</h1>${s.sub ? `<p class="t-sub">${s.sub}</p>` : ''}</div>`
  const visual = s.scene ? scene(s.scene) : s.html || ''
  const end = last ? `<div class="end"><div class="stage">${org(1)}</div><div class="cta">${btn('Try the live demo')}<span class="t-note">Link in the post</span></div></div>` : ''
  add(`education/${key}-0${n}.html`, 'slide', {
    title: `${series} · ${n} of ${of}`, family: s.agent ? 'education' : 'brand', agent: s.agent,
    css: `.end { margin-top: auto; display: grid; gap: 48px; } .end .stage { padding: 64px 0 56px; } .end .t-btn { --k: 1.6; }`,
    body: `<div class="safe">${top}${copy}${visual}${end}${legal}</div>\n<span class="t-count">${n} of ${of}</span>`,
  })
})

const novaQuote = (q, note) => `<div class="card card--quote"><div class="who is-nova">${tile('nova', 56)}<span><b>Nova</b><i>Community</i></span></div><p class="q">${q}</p>${note ? `<p class="t-note">${note}</p>` : ''}</div>`

const SLIDES = {
  ladder: ['The autonomy ladder', [
    { agent: 'nova', h: 'The autonomy ladder: Suggest, Draft, Act.', sub: 'Every action an agent takes has one of three settings. You pick it, one action at a time.', scene: 'autonomy-dial' },
    { agent: 'echo', h: 'Suggest: the agent proposes, you do it.', sub: 'Echo spots a competitor’s price cut and has three moves ready. You publish one, or none.', scene: 'signal' },
    { agent: 'nova', h: 'Draft: the agent prepares, you approve.', sub: 'Nova drafts the replies. Send 4 ready sends the ones she is sure of, and nothing else.', scene: 'desk-batch' },
    { agent: 'atlas', h: 'Act: the agent does it, within its limits.', sub: 'Atlas publishes and logs it in Activity. You can take it back while Undo shows its time.', scene: 'undo' },
    { agent: 'nova', h: 'Agents ask to move up, with evidence.', sub: 'In the Fernway demo, you approved 46 of Nova’s last 50 complaint replies unchanged. You answer Allow, Try for a week or Not yet.', scene: 'promotion' },
    { agent: 'atlas', h: 'Some actions stay with you.', sub: 'Press and safety for Nova, anything naming a competitor for Atlas, the editorial pillars for Sage.', scene: 'locked' },
    { h: 'You set each action. You can take it back.', sub: 'Run a Tuesday morning at Fernway, a fictional outdoor brand, with all six agents. In your browser, no sign-up.' },
  ]],
  autopilot: ['Why judgement calls come to you', [
    { h: 'Why judgement calls come to you.', sub: 'Our six agents do the routine. Every call with judgement in it comes to a person.', scene: 'claire' },
    { agent: 'nova', h: 'Risky actions start on Draft.', sub: 'New workspaces start on Cautious. Each draft shows its reason, its rule, a confidence score and its sources.', scene: 'explain' },
    { agent: 'atlas', h: 'Some actions never leave a person.', sub: '“Naming a competitor in public is always your call.” Atlas drafts the counter-post as a suggestion. You publish it.', scene: 'locked' },
    { agent: 'nova', h: 'Agents step back on their own.', sub: 'When you undo their work, they go back to drafting.', html: novaQuote('“You undid 2 of my shipping refunds today. I’ll go back to drafting them until you say otherwise.”', 'Nova in the Fernway demo workspace') },
    { h: 'Limits sit on top of every setting.', sub: 'In the Fernway demo, Nova sends 200 public replies a day at most and refunds €300 a day at most.', scene: 'governance' },
    { h: 'They report to you.', sub: 'Run a Tuesday morning at Fernway, a fictional outdoor brand, and see what reaches you. In your browser, no sign-up.' },
  ]],
  morning: ['Your morning is eight tabs', [
    { h: 'Your morning is eight tabs.', sub: 'Inbox, calendar, reports, then a look at what the competition did overnight. Here is the same morning on one screen.', scene: 'before-after' },
    { agent: 'iris', h: 'Iris writes the brief at 07:00.', sub: 'In the Fernway demo: Nova handled 142 conversations on her own overnight. Four need you this morning.', scene: 'brief' },
    { h: 'The Desk sorts the day into three tabs.', sub: 'Needs you, Worth a look, Good news. Each tab shows its count, and one item opens at a time.', scene: 'desk-triage' },
    { agent: 'nova', h: 'Similar items arrive as one batch.', sub: 'Send 4 ready sends only the replies Nova is sure of. One batch writes one line in Activity, with one Undo.', scene: 'desk-batch' },
    { h: 'Focus shows what needs you, one at a time.', sub: 'A approves, E edits, R rejects, S snoozes, C asks Claire. F opens Focus.', scene: 'focus-mode' },
    { h: 'Ten minutes, then your first call.', sub: 'Sam’s Tuesday at Fernway, a fictional outdoor brand, runs in your browser. No sign-up.' },
  ]],
  checklist: ['Before you let an agent reply', [
    { agent: 'nova', h: 'A checklist before you let an agent reply.', sub: 'Four questions to ask any tool that writes to your customers, and how Nova answers each one.', scene: 'dept-nova' },
    { agent: 'nova', h: 'Can you see why it wrote that?', sub: 'Each draft shows Nova’s reason, the Playbook rule, a confidence score and the sources, like Order #48102 · Shopify.', scene: 'explain' },
    { agent: 'nova', h: 'Does it say which word it isn’t sure of?', sub: 'Nova underlines the passage and says why, before you send.', html: novaQuote('“Léa wrote <span class="unsure">GR20</span> but tagged the Tour du Mont Blanc in her story. Check before sending.”', 'Nova in the Fernway demo workspace') },
    { agent: 'nova', h: 'Are some topics off limits?', sub: 'Press, legal, safety and injuries always go to a person. Nova routes the message with context and a holding reply.', scene: 'governance' },
    { agent: 'nova', h: 'Does it ask before it does more?', sub: 'Complaint replies start on Draft. In the Fernway demo, Nova asks for more after 46 of 50 were approved unchanged.', scene: 'promotion' },
    { h: 'Four yeses before an agent replies for you.', sub: 'Put the questions to Nova in the Fernway demo, a fictional outdoor brand. In your browser, no sign-up.' },
  ]],
}

// ---------- Education & opinion: brand quote cards (1080 × 1080, canvas, attributed to Agorapulse) ----------
const QUOTES = [
  ['Agorapulse used to be your tool. Now it’s your team.', 96],
  ['Nothing goes out until you confirm.', 104],
  ['Your agents handle the routine and bring you the decisions, with the reason and an Undo.', 76],
]

// ---------- Events & community ----------
const EV = {
  what: 'Launch webinar', title: 'A Tuesday morning with six agents.', when: 'Tuesday 14 March 2028 · 17:00 CET',
  where: 'Online, 45 minutes. We run the Fernway demo live and take your questions.',
}
const AMA = { title: 'Ask the team behind the agents.', when: 'Thursday 23 March 2028 · 17:00 CET', where: 'LinkedIn Live, 45 minutes, with the Agorapulse product and design team.' }
const EVCSS = `.kind { font-size: var(--small); font-weight: 600; color: var(--ap-grey-80); }
  .when { display: grid; gap: 10px; } .when .d { font-weight: 600; }
  .handle { font-size: var(--small); font-weight: 600; color: var(--ap-grey-80); }
  .rows { background: var(--ap-white); border: 2px solid var(--ap-grey-20); border-radius: 24px; padding: 4px 32px; }
  .rows > div { display: flex; align-items: center; gap: 20px; padding: 22px 0; font-size: var(--small); font-weight: 600; }
  .rows > div + div { border-top: 2px solid var(--ap-grey-20); }
  .rows time { flex: none; width: 3.6em; font-family: var(--ap-font-mono); font-weight: 500; color: var(--ap-grey-80); }
  .rows b { font-weight: 700; } .rows .you { flex: none; width: 48px; height: 48px; padding: 0; justify-content: center; border: 0; background: transparent; font-size: 20px; }
  .days { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .day { display: grid; align-content: space-between; gap: 18px; min-height: 220px; padding: 24px; border-radius: 20px; background: var(--ap-white); border: 2px solid var(--ap-grey-20); }
  .day.past { background: transparent; border-style: dashed; }
  .day p { font-size: 26px; font-weight: 700; } .day.past p { font-weight: 600; color: var(--ap-grey-80); }
  .day .pill { justify-self: start; height: 40px; padding: 0 16px; font-size: 20px; }
  .day time { font-family: var(--ap-font-mono); font-size: 22px; font-weight: 500; color: var(--ap-grey-80); }`
// The webinar's running order: the agent who leads each part carries its tile, times in mono (BRAND.md §4).
const agenda = `<div class="rows"><div><time>17:00</time>${tile('iris', 48)}<span>The 07:00 brief and the Desk</span></div><div><time>17:15</time>${tile('nova', 48)}<span>Suggest, Draft and Act on live replies</span></div><div><time>17:30</time><span class="you" style="--k:.75">You</span><span>Your questions</span></div></div>`

async function build() {
  for (const f of ['autonomy-dial', 'signal', 'desk-batch', 'undo', 'promotion', 'locked', 'claire', 'explain', 'governance', 'before-after', 'brief', 'desk-triage', 'focus-mode', 'dept-nova', ...ORDER.map(id => `dept-${id}`)])
    scenes[f] = await readFile(join(ROOT, `shared/scenes/${f}.svg`), 'utf8')

  for (const [key, [series, slides]] of Object.entries(SLIDES)) carousel(key, series, slides)

  QUOTES.forEach(([q, px], i) => add(`education/quote-0${i + 1}.html`, 'square', {
    title: `Quote card ${i + 1}`,
    css: `.q { margin-top: auto; font-size: ${px}px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.06; text-wrap: balance; }
      .by { margin-top: 56px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
      .by .t-wm { --wm: 40px; }`,
    body: `<div class="safe"><p class="q">“${q}”</p><div class="by">${wm()}${tiles(48)}</div>${legal}</div>`,
  }))

  // Webinar announcement: square, story, LinkedIn event cover (landscape template)
  const evBlock = (h1px) => `<div class="copy"><p class="kind">${EV.what}</p><h1 class="t-h" style="font-size:${h1px}px">${EV.title}</h1></div>
    <div class="when"><p class="t-sub d">${EV.when}</p><p class="t-sub">${EV.where}</p></div>`
  add('events/webinar-square.html', 'square', { title: 'Launch webinar', family: 'event', css: EVCSS + `.copy { margin-top: 40px; } .when { margin-top: 28px; margin-bottom: 36px; } .rows { margin-top: auto; } .foot { margin-top: 32px; align-items: center; }`,
    body: `<div class="safe"><div class="top">${wm()}<span class="handle">@agorapulse</span></div>${evBlock(72)}${agenda}<div class="foot">${tiles(56)}<span class="handle">Register: link in the post</span></div>${legal}</div>` })
  add('events/webinar-story.html', 'story', { title: 'Launch webinar story', family: 'event', css: EVCSS + `.copy { margin-top: 96px; } .when { margin-top: 48px; } .rows { margin-top: auto; } .foot { margin-top: 48px; }`,
    body: `<div class="safe"><div class="top">${wm()}<span class="handle">@agorapulse</span></div>${evBlock(104)}${agenda}<div class="foot">${tiles(72)}</div>${legal}</div>` })
  add('events/webinar-linkedin-event.html', 'landscape', { title: 'Launch webinar LinkedIn event cover', family: 'event',
    css: EVCSS + `.safe { flex-direction: row; gap: 56px; } .col { flex: 0 0 760px; display: flex; flex-direction: column; } .copy { margin-top: 48px; } .when { margin-top: 28px; }
      .side { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 40px; } .t-legal { margin-top: auto; } .rows > div { font-size: 22px; padding: 18px 0; }`,
    body: `<div class="safe"><div class="col">${wm()}${evBlock(76)}${legal}</div><div class="side">${agenda}${tiles(52)}</div></div>` })

  // Live demo countdown (square): four day cells, the ones gone by dashed, the event day carries the team
  const DAYS = [['Sat 11', 0], ['Sun 12', 1], ['Mon 13', 2], ['Tue 14', 3]]
  ;[['countdown-3-days', '3 days to go.', 0], ['countdown-tomorrow', 'Tomorrow.', 2], ['countdown-today', 'Today.', 3]].forEach(([file, big, now]) =>
    add(`events/${file}.html`, 'square', { title: `Countdown · ${big}`, family: 'event',
      css: EVCSS + `.big { margin-top: 56px; font-size: 128px; font-weight: 800; letter-spacing: -0.035em; line-height: 1; } .rest { margin-top: 20px; font-size: 40px; font-weight: 700; letter-spacing: -0.015em; }
        .days { margin-top: auto; } .when { margin-top: 40px; gap: 6px; }`,
      body: `<div class="safe"><div class="top">${wm()}<span class="handle">@agorapulse</span></div><p class="big">${big}</p><p class="rest">${now === 3 ? '17:00 CET · ' : ''}${EV.title}</p>
        <div class="days">${DAYS.map(([d, i]) => `<div class="day${i < now ? ' past' : ''}"><p>${d}</p>${i === 3 ? `<div style="display:grid;gap:12px">${now === 3 ? '<span class="pill">Today</span>' : ''}<time>17:00 CET</time>${tiles(26)}</div>` : i === now ? '<span class="pill">Today</span>' : ''}</div>`).join('')}</div>
        <div class="when"><p class="t-sub d">Online, 45 minutes, live from the Fernway demo.</p><p class="t-sub">Register: link in the post.</p></div>${legal}</div>` }))

  // AMA (square)
  add('events/ama-square.html', 'square', { title: 'AMA', family: 'event', css: EVCSS + `.copy { margin-top: 48px; } .when { margin-top: 28px; } .rows { margin-top: auto; } .rows > div { display: grid; grid-template-columns: 170px 1fr; gap: 20px; } .foot { margin-top: 36px; align-items: center; }`,
    body: `<div class="safe"><div class="top">${wm()}<span class="handle">@agorapulse</span></div><div class="copy"><p class="kind">Ask me anything</p><h1 class="t-h" style="font-size:88px">${AMA.title}</h1></div>
      <div class="when"><p class="t-sub d">${AMA.when}</p><p class="t-sub">${AMA.where}</p></div>
      <div class="rows"><div><b>Autonomy</b><span>who sets Suggest, Draft and Act</span></div><div><b>Limits</b><span>what always stays with a person</span></div><div><b>The demo</b><span>how we built Fernway’s Tuesday</span></div></div>
      <div class="foot">${tiles(56)}<span class="handle">Questions in the comments</span></div>${legal}</div>` })

  // Profile surfaces (templates: social-linkedin-cover, social-youtube-banner, social-profile)
  add('events/linkedin-company-cover.html', { w: 1128, h: 191, vars: '--st:24px;--sr:24px;--sb:24px;--sl:300px;--wm:22px;--small:16px;--legal:13px' }, { title: 'LinkedIn company cover', family: 'event',
    css: `.safe { flex-direction: row; align-items: center; justify-content: space-between; gap: 32px; } .t-h { font-size: 30px; line-height: 1.12; letter-spacing: -0.02em; } .t-legal { margin-top: 0; max-width: none; white-space: nowrap; }`,
    body: `<div class="safe"><div style="display:grid;gap:10px">${wm()}<p class="t-h">A team that reports to you.</p>${legal}</div><img src="${M}team-tiles.svg" alt="Nova, Atlas, Iris, Echo, Sage and Juno" width="336" height="48"></div>` })
  add('events/youtube-banner.html', { w: 2560, h: 1440, vars: '--st:508px;--sr:507px;--sb:509px;--sl:507px;--wm:52px;--legal:24px' }, { title: 'YouTube banner', family: 'event',
    css: `.safe { flex-direction: row; align-items: center; justify-content: space-between; gap: 64px; } .t-h { font-size: 72px; line-height: 1.06; } .t-legal { margin-top: 0; max-width: none; }
      .edge { position: absolute; left: 0; right: 0; display: flex; justify-content: center; gap: 48px; } .edge img { width: 120px; height: 120px; }`,
    body: `<div class="edge" style="top:200px">${ORDER.map(id => `<img src="${M}${id}-tile.svg" alt="">`).join('')}</div>
<div class="safe"><div style="display:grid;gap:28px">${wm()}<p class="t-h">A team that reports to you.</p>${legal}</div>${tiles(80)}</div>
<div class="edge" style="bottom:200px">${ORDER.map(id => `<img src="${M}${id}-tile.svg" alt="">`).join('')}</div>` })
  add('events/profile-avatar.html', { w: 400, h: 400, vars: '--st:60px;--sr:60px;--sb:60px;--sl:60px;--wm:46px' }, { title: 'Profile picture', family: 'product',
    css: `.safe { align-items: center; justify-content: center; gap: 14px; } .t-wm .v2 { margin-left: 0; }`,
    body: `<div class="safe">${wm(false)}<span class="t-wm" style="--wm:40px"><span class="v2">v2</span></span></div>` })

  // ---------- Agent series ----------
  // Instagram 1080 × 1350: the agent's wash, the copy-deck line, its department scheme.
  for (const id of ORDER) {
    const a = AG[id]
    add(`agents/instagram-${id}.html`, 'slide', { title: `${a.name} · ${a.dept}`, family: 'education', agent: id,
      css: `.copy { margin-top: 72px; gap: 20px; } .copy .t-h { font-size: 88px; } .copy .t-sub { font-size: 52px; line-height: 1.15; letter-spacing: -0.015em; }`,
      body: `<div class="safe"><div class="top">${wm()}</div><div class="copy"><p class="t-h">${a.ig[0]}</p><p class="t-sub">${a.ig[1]}</p></div>${scene(`dept-${id}`)}${legal}</div>` })
  }

  // LinkedIn "Meet the team" carousel (8 slides)
  const meet = (n, family, agent, body, css = '') => add(`agents/meet-the-team-0${n}.html`, 'slide', { title: `Meet the team · ${n} of 8`, family, agent, css, body: `${body}\n<span class="t-count">${n} of 8</span>` })
  meet(1, 'brand', '', `<div class="safe"><div class="top">${wm()}</div><div class="copy" style="margin-top:72px"><h1 class="t-h" style="font-size:96px">Your new team reports to you.</h1><p class="t-sub">Six agents, one department each. Swipe to meet them.</p></div><div class="stage" style="padding:112px 0 104px">${org(1)}</div>${legal}</div>`)
  ORDER.forEach((id, i) => {
    const a = AG[id]
    meet(i + 2, 'education', id, `<div class="safe"><div class="top">${wm()}<span class="series">Meet the team</span></div>
      <div class="id"><img class="bigmark" src="${M}${id}.svg" alt=""><div><p class="nm">${a.name}</p><p class="dp">${a.dept}</p></div></div>
      <p class="qt">“${a.quote}”</p>
      <div class="job"><div><span>${a.own}</span><p>${a.a}</p></div><div><span>Brings you</span><p>${a.b}</p></div><div><span>${a.c[0]}</span><p>${a.c[1]}</p></div></div>${legal}</div>`,
    `.id { margin-top: 72px; display: flex; align-items: center; gap: 36px; } .nm { font-size: 96px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; } .dp { margin-top: 10px; font-size: 36px; font-weight: 600; color: var(--ink); }
     .job { margin-top: auto; background: var(--ap-white); border: 2px solid var(--ap-grey-20); border-radius: 24px; padding: 8px 40px; }
     .job > div { display: grid; grid-template-columns: 210px 1fr; gap: 24px; padding: 30px 0; align-items: baseline; } .job > div + div { border-top: 2px solid var(--ap-grey-20); }
     .job span { font-size: 24px; font-weight: 600; color: var(--ap-grey-80); } .job p { font-size: 32px; font-weight: 600; line-height: 1.3; }
     .bigmark { width: 128px; height: 128px; } .qt { margin-top: 80px; font-size: 62px; font-weight: 700; letter-spacing: -0.015em; line-height: 1.2; text-wrap: balance; max-width: 900px; }`)
  })
  meet(8, 'brand', '', `<div class="safe"><div class="top">${wm()}</div><div class="copy" style="margin-top:72px"><h1 class="t-h" style="font-size:112px">They report to you.</h1><p class="t-sub">Run a Tuesday morning with all six at Fernway, a fictional outdoor brand. It’s in your browser, no sign-up.</p></div>
    <div class="end"><div class="stage" style="padding:72px 0 64px">${org(1)}</div><div class="cta">${btn('Try the live demo')}<span class="t-note">Link in the post</span></div></div>${legal}</div>`, `.end { margin-top: auto; display: grid; gap: 64px; } .end .t-btn { --k: 1.6; }`)

  // Launch post 1200 × 1200: the org chart
  add('agents/launch.html', 'launch', { title: 'Launch post', family: 'brand',
    css: `.copy { margin-top: 56px; } .stage { padding: 80px 0 72px; }`,
    body: `<div class="safe"><div class="top">${wm()}<span class="series">A 2028 product concept</span></div><div class="copy"><h1 class="t-h">They report to you.</h1><p class="t-sub">Six AI agents run your social media, one department each. You lead them, and Claire approves what needs her.</p></div><div class="stage">${org(1.12)}</div>${legal}</div>` })

  for (const [p, html] of files) { await mkdir(dirname(join(OUT, p)), { recursive: true }); await writeFile(join(OUT, p), html) }
  await writeFile(join(OUT, 'manifest-edu-events.json'), JSON.stringify(manifest, null, 2) + '\n')
  console.log(`wrote ${files.length} pages + campaign/social/manifest-edu-events.json`)
}
await build()
