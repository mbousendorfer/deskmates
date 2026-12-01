#!/usr/bin/env node
/**
 * build-gallery.mjs — campaign/index.html, the launch gallery, grouped by family.
 *
 *   node scripts/build-gallery.mjs
 *
 * Reads the social manifests (sizes), the generated post HTML (the words on each image: headline and support line)
 * and the files on disk, so the gallery always shows what was rendered. Layout follows brandbook/web.html: tokens,
 * white cards with a grey-20 border, blue border on a linked card's hover, links in blue-ink, one navy band (Film).
 * Full post text, captions and alt text stay in copy/social-*.md and copy/campaign.md; the gallery links to them.
 */
import { readFile, writeFile, readdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const C = join(ROOT, 'campaign')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
const kb = async p => `${Math.round((await stat(join(C, p))).size / 1024)} KB`
const mb = async p => `${((await stat(join(C, p))).size / 1048576).toFixed(1)} MB`

// Sizes and loops from the render manifests: "product/feature-desk" → { w, h, mp4 }
const size = {}
for (const m of ['social/manifest-product-data.json', 'social/manifest-edu-events.json'])
  for (const j of JSON.parse(await readFile(join(C, m), 'utf8'))) size[j.html.replace(/\.html$/, '')] = { w: j.width, h: j.height, mp4: !!j.mp4 }
const nLoops = Object.values(size).filter(s => s.mp4).length

// The words on the image: the headline (t-h, t-num, q, big) and the first support line (t-sub)
async function words(id) {
  const html = (await readFile(join(C, 'social', `${id}.html`), 'utf8')).split('<body')[1] ?? ''
  const pick = cls => { const m = html.match(new RegExp(`<(h1|p)[^>]*class="${cls}[^"]*"[^>]*>([\\s\\S]*?)</\\1>`)); return m ? text(m[2]) : '' }
  const head = pick('t-h') || pick('t-num') || pick('q') || pick('big')
  const sub = pick('t-sub')
  return { head, sub }
}

const dims = s => s ? `${s.w} × ${s.h}` : ''
const png = id => `png/social/${id}.png`
const thumbW = 360

// ---------- social -----------------------------------------------------------------------------------------------

// A seamless 8 s loop: muted, looping, inline, its PNG as poster; it plays while on screen (script at the end of the
// page), never under reduced motion, and the Pause button beside it stops it
const loop = (id, s, label) => `<video class="loop" muted loop playsinline preload="none" poster="${png(id)}" width="${s.w}" height="${s.h}" aria-label="${esc(label)}"><source src="png/social/${id}.mp4" type="video/mp4"></video>`

async function single(id, { name, format } = {}) {
  const s = size[id], { head, sub } = await words(id), mp4 = s.mp4
  const line = [head, sub].filter(Boolean).join(' ')
  const media = mp4
    ? loop(id, s, line || name)
    : `<img src="${png(id)}" width="${s.w}" height="${s.h}" alt="${esc(line || name)}" loading="lazy" decoding="async">`
  const links = [`<a href="${png(id)}" download>PNG</a>`, mp4 && `<a href="png/social/${id}.mp4" download>MP4 loop · ${await mb(`png/social/${id}.mp4`)}</a>`, `<a href="social/${id}.html">HTML</a>`, mp4 && '<button type="button" class="replay pause">Pause</button>'].filter(Boolean).join(' · ')
  return `<figure class="asset"><div class="frame">${media}</div>
  <figcaption><span class="name">${esc(name)}</span> <span class="dims">${dims(s)}${format ? ` · ${esc(format)}` : ''}</span><span class="line">${esc(line)}</span><span class="links">${links}</span></figcaption></figure>`
}

async function series(prefix, n, { name, format, caption }) {
  const ids = Array.from({ length: n }, (_, i) => `${prefix}-${String(i + 1).padStart(2, '0')}`)
  const s = size[ids[0]]
  const slides = await Promise.all(ids.map(async (id, i) => {
    const { head } = await words(id), label = `Slide ${i + 1} of ${n}: ${head}`
    // a cover with a loop plays it in place; the other slides link to their PNG
    return size[id].mp4
      ? `<li><div class="slide">${loop(id, size[id], label)}</div><span class="dims">${i + 1} of ${n} · loop</span></li>`
      : `<li><a class="slide" href="${png(id)}" download><img src="${png(id)}" width="${s.w}" height="${s.h}" alt="${esc(label)}" loading="lazy" decoding="async"></a><span class="dims">${i + 1} of ${n}</span></li>`
  }))
  const cover = size[ids[0]].mp4
  return `<article class="series"><header><h4>${esc(name)}</h4><p class="dims">${n} slides · ${dims(s)} · ${esc(format)}</p><p class="line">${esc(caption)}</p>
  <p class="links">Each slide links to its PNG${cover ? ` · <a href="png/social/${ids[0]}.mp4" download>Cover loop · MP4 · ${await mb(`png/social/${ids[0]}.mp4`)}</a> · <button type="button" class="replay pause">Pause</button>` : ''} · <a href="social/${ids[0]}.html">HTML of slide 1</a></p></header>
  <ol class="slides" style="--n:${Math.min(n, 8)}">${slides.join('')}</ol></article>`
}

const fam = (id, title, lead, body) => `<section class="fam" id="${id}"><h3>${title}</h3><p class="lead">${lead}</p>${body}</section>`
const grid = (cls, items) => `<div class="grid ${cls}">${items.join('')}</div>`
const AG = [['nova', 'Nova', 'Community'], ['atlas', 'Atlas', 'Publishing'], ['iris', 'Iris', 'Insights'], ['echo', 'Echo', 'Listening'], ['sage', 'Sage', 'Strategy'], ['juno', 'Juno', 'Video']]

const social = [
  fam('agents', 'Agents', 'One post per agent on navy, lit by its colour, its mark large and its work on floating cards; the team carousel, the launch post, its story and its X post. Marks from <code>shared/marks/</code>, the six always in department order.',
    grid('g-6', await Promise.all(AG.map(([id, n, d]) => single(`agents/instagram-${id}`, { name: `${n} · ${d}`, format: 'Instagram' })))) +
    `<div class="pair">` + await single('agents/launch', { name: 'Launch post', format: 'LinkedIn' }) +
    await series('agents/meet-the-team', 8, { name: 'Meet the team', format: 'LinkedIn document, Instagram carousel', caption: 'Cover, one slide per agent with what it does on its own, what it brings you and what stays with you, then the team chart and the demo.' }) + `</div>` +
    `<div class="pair">` + await single('agents/story-launch', { name: 'Launch story', format: 'Instagram story' }) + `<div class="stack">` +
    await single('agents/x-launch', { name: 'Launch post', format: 'X' }) + `</div></div>`),
  fam('product', 'Product &amp; features', 'One feature per post on navy, the scheme that shows it rebuilt as cards floating in depth under the agent’s light. Every post with a loop plays it here.',
    grid('g-4', [
      ...await Promise.all([['feature-autonomy', 'Suggest, Draft or Act'], ['feature-batch-undo', 'Batch and Undo'], ['feature-plan', 'The weekly plan'], ['feature-desk', 'The Desk'], ['feature-explain', 'Why you’re seeing this'], ['feature-playbook', 'The Playbook'], ['feature-clips', 'Clips'], ['feature-signal', 'Signals']].map(([id, n]) => single(`product/${id}`, { name: n, format: 'LinkedIn, Instagram' }))),
      ...await Promise.all([['whats-new-focus', 'What’s new · Focus mode'], ['whats-new-promotion', 'What’s new · Agents ask for more']].map(([id, n]) => single(`product/${id}`, { name: n, format: 'What’s new template' }))),
    ]) +
    await series('product/how-it-works', 8, { name: 'How Agorapulse v2 works', format: 'LinkedIn document, Instagram carousel', caption: 'The team, the Desk, autonomy per action, explanations, Undo and the Playbook, one idea per slide, ending on the Fernway demo.' })),
  fam('data', 'Data &amp; story', 'The Fernway demo told in numbers and in one day, on navy. Every number names its metric and says it comes from the demo.',
    grid('g-5', await Promise.all([['number-142', 'Conversations handled'], ['number-14', 'Posts in the plan'], ['number-48k', 'Views on one clip'], ['number-64', 'Engagement rate'], ['before-after', 'Before and after']].map(([id, n]) => single(`data/${id}`, { name: n, format: 'LinkedIn, Instagram' })))) +
    await series('data/day', 8, { name: 'A day with the team', format: 'LinkedIn document, Instagram carousel', caption: 'One Tuesday in the Fernway demo, from the 07:00 brief to an empty Needs you in the evening, one agent per slide.' }) +
    await series('data/handoff', 6, { name: 'Spotted by Echo, drafted by Atlas, approved by Sam', format: 'LinkedIn document, Instagram carousel', caption: 'One trend, three hands, one card: the handoff in the Fernway demo, slide by slide.' })),
  fam('education', 'Education &amp; opinion', 'How we think about agents and control, on a light ground lit by the leading agent or the six together. Quote cards carry lines from <code>brand/MESSAGING.md</code>, signed by Agorapulse.',
    await series('education/ladder', 7, { name: 'The autonomy ladder: Suggest, Draft, Act', format: 'LinkedIn document', caption: 'Each setting with an example from the Fernway demo, how agents ask to move up, and what always stays with you.' }) +
    await series('education/autopilot', 6, { name: 'Why judgement calls come to you', format: 'LinkedIn document', caption: 'Drafts first for risky actions, locked actions, agents that step back on their own, and limits over every setting.' }) +
    await series('education/checklist', 6, { name: 'A checklist before you let an agent reply', format: 'LinkedIn document', caption: 'Four questions to ask any tool that writes to your customers, and how Nova answers each one.' }) +
    await series('education/morning', 6, { name: 'Your morning is eight tabs', format: 'LinkedIn document', caption: 'The same morning before and after: the brief, the three Desk tabs, one batch and Focus.' }) +
    grid('g-3', await Promise.all([1, 2, 3].map(i => single(`education/quote-0${i}`, { name: `Quote card ${i}`, format: 'LinkedIn, Instagram' })))) +
    grid('g-2', await Promise.all([['x-autonomy-ladder', 'The autonomy ladder'], ['x-number-142', 'Conversations handled']].map(([id, n]) => single(`education/${id}`, { name: n, format: 'X' }))))),
  fam('events', 'Events &amp; community', 'The launch webinar, its countdown, the AMA and the profile set, on a light ground under a faint light of the six. Dates belong to the 2028 concept.',
    grid('g-4', await Promise.all([['webinar-square', 'Webinar'], ['countdown-3-days', 'Countdown · 3 days'], ['countdown-tomorrow', 'Countdown · tomorrow'], ['countdown-today', 'Countdown · today'], ['ama-square', 'Ask me anything'], ['profile-avatar', 'Profile picture']].map(([id, n]) => single(`events/${id}`, { name: n, format: id === 'profile-avatar' ? 'All networks, circle crop' : 'LinkedIn, Instagram' })))) +
    `<div class="pair">` + await single('events/webinar-story', { name: 'Webinar story', format: 'Instagram story' }) + `<div class="stack">` +
    await single('events/webinar-linkedin-event', { name: 'Webinar event cover', format: 'LinkedIn event' }) +
    await single('events/linkedin-company-cover', { name: 'Company page cover', format: 'LinkedIn' }) +
    await single('events/youtube-banner', { name: 'Channel banner', format: 'YouTube' }) + `</div></div>`),
]

// ---------- display, OOH, email, film ---------------------------------------------------------------------------

const banner = async (w, h, line) => `<figure class="asset banner"><div class="frame" style="--w:${w}px"><img src="png/display/${w}x${h}.png" width="${w}" height="${h}" alt="${esc(line)}" loading="lazy"></div>
  <figcaption><span class="name">Static</span> <span class="dims">${w} × ${h} · ${await kb(`png/display/${w}x${h}.png`)}</span><span class="line">${esc(line)}</span><span class="links"><a href="png/display/${w}x${h}.png" download>PNG 1x</a> · <a href="png/display/${w}x${h}@2x.png" download>PNG @2x</a> · <a href="display/${w}x${h}.html">HTML</a></span></figcaption></figure>`
const html5 = async (w, h) => `<figure class="asset banner"><div class="frame" style="--w:${w}px"><iframe src="display/html5/${w}x${h}/index.html" width="${w}" height="${h}" title="Animated banner ${w} by ${h}" loading="lazy" scrolling="no"></iframe></div>
  <figcaption><span class="name">HTML5</span> <span class="dims">${w} × ${h} · ${await kb(`display/html5/${w}x${h}/index.html`)}</span><span class="line">Six agents. They report to you. Plays once in 8 s, then holds on the lockup and the button.</span><span class="links"><button type="button" class="replay">Replay</button> · <a href="display/html5/${w}x${h}/index.html">Open</a> · <a href="png/display/html5-${w}x${h}-backup.png" download>Backup PNG</a></span></figcaption></figure>`
const ooh = (id, name, w, h, line, cls = '') => `<figure class="asset ${cls}"><div class="frame"><img src="png/ooh/${id}.png" width="${w}" height="${h}" alt="${esc(line)}" loading="lazy" decoding="async"></div>
  <figcaption><span class="name">${name}</span> <span class="dims">${w} × ${h}</span><span class="line">${esc(line)}</span><span class="links"><a href="png/ooh/${id}.png" download>PNG</a> · <a href="ooh/${id}.html">HTML</a></span></figcaption></figure>`
const email = (id, n, name, subject, preview) => `<figure class="asset email"><div class="frame"><img src="png/email-${id}-600.png" width="640" height="${{ "01-announcement": 1607, "02-waitlist-confirmation": 866, "03-meet-nova": 1667 }[id]}" alt="${esc(`Email ${n}: ${name}`)}" loading="lazy" decoding="async"></div>
  <figcaption><span class="name">${n} · ${name}</span> <span class="dims">600 wide</span><dl><dt>Subject</dt><dd>${esc(subject)}</dd><dt>Preview</dt><dd>${esc(preview)}</dd></dl>
  <span class="links"><a href="email/${id}.html">HTML</a> · <a href="email/${id}.txt">Plain text</a> · <a href="png/email-${id}-600.png" download>PNG 600</a> · <a href="png/email-${id}-375.png" download>PNG 375</a></span></figcaption></figure>`

const count = async dir => (await readdir(join(C, dir))).filter(f => f.endsWith('.png')).length
const nSocial = (await Promise.all(['agents', 'product', 'data', 'education', 'events'].map(d => count(`png/social/${d}`)))).reduce((a, b) => a + b, 0)
for (const f of ['video/out/launch-16x9.mp4', 'video/out/launch-9x16.mp4', 'png/social/product/feature-plan.mp4']) if (!existsSync(join(C, f))) throw new Error(`missing ${f}`)

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Campaign gallery · Agorapulse v2</title>
<meta name="description" content="Every asset of the Agorapulse v2 launch, They report to you: social, display, out of home, email and film, with sizes and downloads.">
<link rel="icon" type="image/svg+xml" href="../site/img/favicon.svg">
<link rel="stylesheet" href="../shared/tokens.css">
<!-- Generated by scripts/build-gallery.mjs. Do not edit. -->
<style>
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 80px; }
body { margin: 0; background: var(--ap-canvas); color: var(--ap-grey-100); font: 400 var(--ap-body)/1.6 var(--ap-font); -webkit-font-smoothing: antialiased; }
a { color: var(--ap-blue-ink); text-underline-offset: 2px; }
a:hover { text-decoration-color: var(--ap-blue); }
a:focus-visible, button:focus-visible, video:focus-visible { outline: none; box-shadow: var(--ap-focus); border-radius: 4px; }
code { font-size: .9em; }
.wrap { max-width: var(--ap-max); margin: 0 auto; padding: 0 var(--ap-gutter); }
header.top { position: sticky; top: 0; z-index: 2; background: var(--ap-white); border-bottom: 1px solid var(--ap-grey-20); }
header.top .wrap { display: flex; align-items: center; justify-content: space-between; gap: 8px 24px; min-height: 64px; flex-wrap: wrap; }
.wordmark { display: inline-flex; align-items: center; font-weight: 800; font-size: 24px; letter-spacing: -0.03em; line-height: 1; text-decoration: none; }
.wordmark .agora { color: var(--ap-orange); } .wordmark .pulse { color: var(--ap-grey-100); }
.wordmark .v2 { margin-left: .33em; padding: .1em .45em; border-radius: 999px; background: var(--ap-grey-10); color: var(--ap-grey-100); font-size: .58em; font-weight: 700; letter-spacing: 0; line-height: 1.2; }
nav.fams { display: flex; flex-wrap: wrap; gap: 0 4px; font-size: var(--ap-small); font-weight: 600; }
nav.fams a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 8px; text-decoration: none; }
nav.fams a:hover { text-decoration: underline; }
.intro { padding-top: var(--ap-s16); padding-bottom: var(--ap-s12); }
.intro h1 { margin: 0 0 16px; font-size: var(--ap-display-lg); font-weight: 800; line-height: 1.04; letter-spacing: -0.025em; text-wrap: balance; }
.intro p { margin: 0; max-width: var(--ap-max-text); font-size: var(--ap-lead); line-height: 1.5; text-wrap: pretty; }
.intro .meta { margin-top: 16px; font-size: var(--ap-small); color: var(--ap-grey-80); }
section.medium { padding: var(--ap-s12) 0 var(--ap-s16); border-top: 1px solid var(--ap-grey-20); }
section.medium > .wrap > h2 { margin: 0 0 8px; font-size: var(--ap-display-md); font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; }
p.lead { margin: 0 0 var(--ap-s8); max-width: var(--ap-max-text); color: var(--ap-grey-80); text-wrap: pretty; }
section.fam { margin-top: var(--ap-s12); }
section.fam > h3 { margin: 0 0 4px; font-size: var(--ap-title); font-weight: 700; line-height: 1.2; }
section.fam > .lead { margin-bottom: var(--ap-s6); }
.grid { display: grid; gap: var(--ap-s8) var(--ap-s6); align-items: start; margin-bottom: var(--ap-s8); }
.g-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } .g-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); } .g-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); } .g-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); } .g-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.pair { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: var(--ap-s8); align-items: start; margin-bottom: var(--ap-s8); }
.pair > .series { margin: 0; }
.stack { display: grid; gap: var(--ap-s8); }
.asset { margin: 0; min-width: 0; }
.frame { background: var(--ap-white); border: 1px solid var(--ap-grey-20); border-radius: 12px; overflow: hidden; }
.frame img, .frame video { display: block; width: 100%; height: auto; }
figcaption, .series header { padding-top: 12px; font-size: var(--ap-small); line-height: 1.5; }
.name, .series h4 { font-weight: 700; font-size: var(--ap-small); margin: 0; }
.dims { color: var(--ap-grey-80); font-variant-numeric: tabular-nums; margin: 0; }
.line { display: block; margin: 2px 0 0; max-width: 680px; }
.links { display: block; margin: 6px 0 0; color: var(--ap-grey-80); }
.series { margin-bottom: var(--ap-s10); padding: var(--ap-s6); background: var(--ap-white); border: 1px solid var(--ap-grey-20); border-radius: var(--ap-r-card); }
.series header { padding: 0 0 var(--ap-s5); }
.slides { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: var(--ap-s3); }
.pair .slides { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.slides li { min-width: 0; font-size: var(--ap-caption); }
.slide { display: block; border: 1px solid var(--ap-grey-20); border-radius: 8px; overflow: hidden; transition: border-color var(--ap-fast) var(--ap-ease); }
.slide:hover { border-color: var(--ap-blue); }
.slide img, .slide video { display: block; width: 100%; height: auto; }
.slides .dims { display: block; padding-top: 4px; }
.banners { display: flex; flex-wrap: wrap; gap: var(--ap-s8); align-items: flex-start; margin-bottom: var(--ap-s8); }
.banner { max-width: 100%; }
.banner .frame { width: calc(var(--w, 300px) + 2px); max-width: 100%; border-radius: 0; overflow: auto; }
.banner figcaption { max-width: 320px; }
iframe { display: block; border: 0; }
button.replay { font: inherit; font-weight: 600; color: var(--ap-blue-ink); background: none; border: 0; padding: 0; cursor: pointer; text-decoration: underline; text-underline-offset: 2px; }
.g-ooh { grid-template-columns: repeat(4, minmax(0, 1fr)); } .g-ooh .wide { grid-column: 1 / -1; }
.emails { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.email .frame { max-height: 720px; overflow: auto; }
dl { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; margin: 8px 0 0; } dt { color: var(--ap-grey-80); } dd { margin: 0; }
.ap-navy { background: var(--ap-night); color: var(--ap-ink); }
.navy-band { padding: var(--ap-s12) 0 var(--ap-s16); }
.navy-band h2 { margin: 0 0 8px; font-size: var(--ap-display-md); font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; }
.navy-band p.lead, .navy-band .dims, .navy-band .links, .navy-band dt { color: var(--ap-ink-2); }
.navy-band .frame { background: var(--ap-night-2); border-color: var(--ap-line); }
.navy-band a { color: #74BBFE; }
.films { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 1fr); gap: var(--ap-s8); align-items: start; }
.stills { margin-top: var(--ap-s10); grid-template-columns: repeat(4, minmax(0, 1fr)); }
footer { padding: var(--ap-s10) 0 var(--ap-s12); font-size: var(--ap-small); color: var(--ap-grey-80); }
footer .wrap { display: flex; justify-content: space-between; gap: 8px 24px; flex-wrap: wrap; }
@media (max-width: 1024px) { .g-6, .g-5 { grid-template-columns: repeat(3, minmax(0, 1fr)); } .g-4, .g-ooh, .stills { grid-template-columns: repeat(2, minmax(0, 1fr)); } .slides, .pair .slides { grid-template-columns: repeat(4, minmax(0, 1fr)); } .pair { grid-template-columns: minmax(0, 1fr); } .emails { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 767px) { .g-6, .g-5, .g-3, .emails { grid-template-columns: repeat(2, minmax(0, 1fr)); } .films { grid-template-columns: minmax(0, 1fr); } .film.tall { max-width: 320px; } .series { padding: var(--ap-s4); } .slides, .pair .slides { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 480px) { .g-4, .g-3, .g-2, .g-ooh, .emails, .stills { grid-template-columns: minmax(0, 1fr); } }
</style>
</head>
<body>
<header class="top"><div class="wrap">
  <a class="wordmark" href="../home.html" aria-label="Agorapulse v2, site home"><span class="agora">agora</span><span class="pulse">pulse</span><span class="v2">v2</span></a>
  <nav class="fams" aria-label="Media"><a href="#social">Social</a><a href="#display">Display</a><a href="#ooh">Out of home</a><a href="#email">Email</a><a href="#film">Film</a><a href="../brandbook/index.html">Brandbook</a></nav>
</div></header>
<main>
<div class="wrap intro">
  <h1>They report to you: the launch campaign</h1>
  <p>Every asset of the Agorapulse v2 launch, built from the brandbook templates and checked against its list. Each shows its size, the words on it and its files.</p>
  <p class="meta">${nSocial} social images, ${nLoops} of them also as seamless 8 s loops, 5 static and 2 animated banners, 3 out-of-home boards, 3 emails, 2 films. Post text and alt text: <a href="../copy/social-product-data.md">copy/social-product-data.md</a>, <a href="../copy/social-edu-events.md">copy/social-edu-events.md</a>; display, OOH, email and film: <a href="../copy/campaign.md">copy/campaign.md</a>.</p>
</div>
<section class="medium" id="social"><div class="wrap"><h2>Social</h2><p class="lead">Social v3, gradients and depth: agents, product and data on navy, education and events on a light ground, each lit by the agents in its story, with cards floating in perspective. Posts with a loop play it here, muted. Carousels show every slide in order.</p>
${social.join('\n')}
</div></section>
<section class="medium" id="display"><div class="wrap"><h2>Display</h2><p class="lead">Shown at actual size. White ground, a grey-20 border, one agent or the team chart, one line, one orange button. The legal line sits on the landing page.</p>
<div class="banners">${(await Promise.all([[300, 250, 'Six agents. They report to you.'], [728, 90, 'Your social team reports to you.'], [970, 250, 'Now Agorapulse is your team.'], [160, 600, 'Meet your new social team.'], [300, 600, 'Nova drafts it. You approve it.']].map(([w, h, l]) => banner(w, h, l)))).join('')}</div>
<div class="banners">${await html5(300, 250)}${await html5(728, 90)}</div>
</div></section>
<section class="medium" id="ooh"><div class="wrap"><h2>Out of home</h2><p class="lead">Seven words at most, one mark or the six tiles, the lockup and the legal line bottom-left.</p>
<div class="grid g-ooh">${ooh('billboard', 'Digital billboard', 1920, 640, 'Six agents. They report to you.', 'wide')}${ooh('six-sheet', 'Six-sheet', 1200, 1800, 'Nova drafted it. You decide.')}${ooh('digital-portrait', 'Digital portrait', 1080, 1920, 'Atlas planned your week. Approve it once.')}</div>
</div></section>
<section class="medium" id="email"><div class="wrap"><h2>Email</h2><p class="lead">600px, tables and inline styles, live-text lockup and headline, one orange button. <code>{first_name}</code> and the unsubscribe link come from the sending platform. Scroll inside a preview to read it all.</p>
<div class="grid emails">${email('01-announcement', 1, 'Announcement', 'Your new team reports to you', 'Meet Nova, Atlas, Iris, Echo, Sage and Juno, then run their Tuesday in the live demo.')}${email('02-waitlist-confirmation', 2, 'Waitlist confirmation', 'You’re on the Agorapulse v2 waitlist', 'No account to set up yet. A Tuesday morning you can run today.')}${email('03-meet-nova', 3, 'Meet Nova', 'Meet Nova. She asks before she answers complaints.', 'In the Fernway demo, after 46 approved drafts out of 50, she asks for more.')}</div>
</div></section>
<section class="ap-navy navy-band" id="film"><div class="wrap"><h2>Film</h2><p class="lead">Every scene reads with the sound off: captions burnt in, numbers from the Fernway demo labelled on screen.</p>
<div class="films">
<figure class="asset film"><div class="frame"><video controls preload="none" playsinline poster="video/out/launch-16x9-poster.png" width="1920" height="1080"><source src="video/out/launch-16x9.mp4" type="video/mp4"></video></div>
  <figcaption><span class="name">Launch film</span> <span class="dims">1920 × 1080 · 40 s · ${await mb('video/out/launch-16x9.mp4')}</span><span class="line">Tuesday, 08:12. Sam’s team reports in one agent at a time and the chart forms. Ends on “They report to you.”</span><span class="links"><a href="video/out/launch-16x9.mp4" download>MP4</a> · <a href="video/out/launch-16x9-poster.png" download>Poster</a></span></figcaption></figure>
<figure class="asset film tall"><div class="frame"><video controls preload="none" playsinline poster="video/out/launch-9x16-poster.png" width="1080" height="1920"><source src="video/out/launch-9x16.mp4" type="video/mp4"></video></div>
  <figcaption><span class="name">Cut-down</span> <span class="dims">1080 × 1920 · 20 s · ${await mb('video/out/launch-9x16.mp4')}</span><span class="line">Nova, Atlas, Nova’s request for more, then the chart.</span><span class="links"><a href="video/out/launch-9x16.mp4" download>MP4</a> · <a href="video/out/launch-9x16-poster.png" download>Poster</a></span></figcaption></figure>
</div>
<div class="grid stills">${[['01', 'Iris writes the brief'], ['02', 'Nova handles the night'], ['03', 'Sage tracks Trail Week'], ['04', 'The team chart']].map(([n, l]) => `<figure class="asset"><div class="frame"><img src="png/film/still-${n}.png" width="1920" height="1080" alt="Film still: ${l}" loading="lazy" decoding="async"></div><figcaption><span class="name">Still ${Number(n)}</span> <span class="dims">1920 × 1080</span><span class="line">${l}</span><span class="links"><a href="png/film/still-${n}.png" download>PNG</a></span></figcaption></figure>`).join('')}</div>
</div></section>
</main>
<footer><div class="wrap"><span>Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.</span><span><a href="../brandbook/index.html">Brandbook</a> · <a href="../home.html">Site</a></span></div></footer>
<script>
document.querySelectorAll('.replay:not(.pause)').forEach(b => b.addEventListener('click', () => { const f = b.closest('figure').querySelector('iframe'); f.src = f.src }))
// Social loops play while on screen, unless the viewer asked for less motion or paused them
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const held = new WeakSet()
const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && !still && !held.has(v)) v.play().catch(() => {}); else v.pause() }), { rootMargin: '120px' })
document.querySelectorAll('video.loop').forEach(v => io.observe(v))
document.querySelectorAll('.pause').forEach(b => {
  const vs = [...b.closest('figure, .series').querySelectorAll('video.loop')]
  if (still) b.textContent = 'Play'
  b.addEventListener('click', () => {
    const stop = !vs[0].paused
    vs.forEach(v => { if (stop) { held.add(v); v.pause() } else { held.delete(v); v.play().catch(() => {}) } })
    b.textContent = stop ? 'Play' : 'Pause'
  })
})
</script>
</body>
</html>
`
await writeFile(join(C, 'index.html'), page)
console.log(`campaign/index.html: ${nSocial} social PNGs`)
