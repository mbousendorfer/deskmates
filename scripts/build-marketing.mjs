#!/usr/bin/env node
/**
 * build-marketing.mjs — the launch's display, out-of-home and email assets, built on the brandbook
 * (brand/BRAND.md §10.3–10.4, brandbook/marketing.html, brandbook/templates/display-*, ooh-*, email-base.html).
 *
 *   node scripts/build-marketing.mjs                          # HTML + plain text + campaign/manifest-marketing.json
 *   node scripts/render.mjs batch campaign/manifest-marketing.json   # email images, then every PNG preview
 *
 * Lines come from copy/campaign.md (§5 display, §6 OOH, §7 email). Agents appear only as their marks and wash
 * tiles from shared/marks/, never redrawn. Static display and OOH pages load shared/tokens.css and
 * brandbook/templates/templates.css; the HTML5 banners and the emails are self-contained (literal hex from
 * shared/tokens.css, because ad servers and mail clients ignore our stylesheets). Edit here, not in the output.
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'campaign')
const DEMO = 'https://mbousendorfer.github.io/protopulse/'
const AGENTS_PAGE = 'https://mbousendorfer.github.io/deskmates/agents.html'
const LEGAL = 'Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.'
const MK = '../../shared/marks/'

// Department order, colours from shared/tokens.css (literal copies for the self-contained HTML5 and email).
const AG = [
  { id: 'nova', name: 'Nova', dept: 'Community', c: '#CC2878', wash: '#F9E7F0', ink: '#B8246C', dInk: '#DD71A6', dWash: '#3B1D3A' },
  { id: 'atlas', name: 'Atlas', dept: 'Publishing', c: '#DC6A30', wash: '#FBEFE8', ink: '#A75124' },
  { id: 'iris', name: 'Iris', dept: 'Insights', c: '#8A62CC', wash: '#F2EEF9', ink: '#7956B4' },
  { id: 'echo', name: 'Echo', dept: 'Listening', c: '#12AABA', wash: '#E5F6F7', ink: '#0C747E' },
  { id: 'sage', name: 'Sage', dept: 'Strategy', c: '#42B85A', wash: '#EAF7ED', ink: '#2C793B' },
  { id: 'juno', name: 'Juno', dept: 'Video', c: '#12A87A', wash: '#E5F5F0', ink: '#0D7655' },
]

const files = [] // [path under campaign/, content]
const manifest = []
const add = (path, html, w, h, scales = [1, 2]) => {
  files.push([path, html])
  for (const s of scales) manifest.push({ html: path, out: 'png/' + path.replace(/\.html$/, s === 1 ? '.png' : `@${s}x.png`), width: w, height: h, scale: s })
}
const r = n => Math.round(n * 10) / 10

/* ------------------------------------------------------------------ the org chart: You, and the six reporting
   One "You" pill, six wash tiles in department order, a connector from each tile up to You in the agent's base
   colour (BRAND.md §8.2: 2u lines, round caps, 3u end dots). Same construction at every size, scaled by t. */
function chart({ t, g, pillH, drop, names = 0, tile = a => `<img class="tl" src="${MK}${a.id}-tile.svg" alt="">`, anim = false }) {
  const W = 6 * t + 5 * g, yT = pillH + drop, nameGap = r(t * 0.2)
  const H = r(yT + t + (names ? nameGap + names * 1.25 : 0))
  const sw = Math.max(2, r(t / 20)), bw = Math.max(1, r(t / 40))
  const pillW = r(pillH * 3.4)
  const cx = i => r(i * (t + g) + t / 2)
  const px = i => r(W / 2 + (i - 2.5) * (pillW * 0.72 / 5))
  const svg = `<svg class="ln" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${AG.map((a, i) =>
    `<path class="cn cn${i}" pathLength="1" d="M${cx(i)} ${yT} C${cx(i)} ${r(yT - drop * 0.6)} ${px(i)} ${r(pillH + drop * 0.4)} ${px(i)} ${pillH}" fill="none" stroke="var(--agent-${a.id})" stroke-width="${sw}" stroke-linecap="round"/><circle class="dt dt${i}" cx="${px(i)}" cy="${pillH}" r="${r(sw * (t > 100 ? 1.2 : 1.5))}" fill="var(--agent-${a.id})"/>`).join('')}</svg>`
  const tiles = AG.map((a, i) => `<span class="tw t${i}" style="left:${r(i * (t + g))}px;top:${yT}px;width:${t}px;height:${t}px">${tile(a)}</span>`).join('')
  const nm = names ? AG.map((a, i) => `<span class="nm" style="left:${r(cx(i) - (t + g) / 2)}px;top:${r(yT + t + nameGap)}px;width:${t + g}px;font-size:${names}px">${a.name}</span>`).join('') : ''
  return { W, H, html: `<div class="chart${anim ? ' anim' : ''}" style="width:${W}px;height:${H}px" role="img" aria-label="Nova, Atlas, Iris, Echo, Sage and Juno report to You"><span class="you" style="left:${r((W - pillW) / 2)}px;top:0;width:${pillW}px;height:${pillH}px;font-size:${Math.max(12, r(pillH * 0.48))}px;border-width:${bw}px;border-radius:${pillH}px">You</span>${svg}${tiles}${nm}</div>` }
}
const chartCss = `
.chart { position: relative; flex: none; }
.chart > * { position: absolute; }
.chart .ln { left: 0; top: 0; overflow: visible; }
.chart .tw img, .chart .tw svg { display: block; width: 100%; height: 100%; }
.chart .you { display: flex; align-items: center; justify-content: center; box-sizing: border-box; background: var(--ap-white); border-style: solid; border-color: var(--ap-grey-20); color: var(--ap-grey-100); font-weight: 600; line-height: 1; letter-spacing: -0.01em; }
.chart .nm { text-align: center; font-weight: 600; line-height: 1.25; color: var(--ap-grey-100); white-space: nowrap; }`

/* ------------------------------------------------------------------ static pages on the brandbook templates */
const wm = size => `<span class="t-wm" style="--wm:${size}px" aria-label="agorapulse v2"><span class="a">agora</span><span class="p">pulse</span><span class="v2">v2</span></span>`
const page = ({ w, h, title, safe, css = '', body, cls = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${w}, height=${h}">
<title>${title}</title>
<!-- Generated by scripts/build-marketing.mjs from brandbook/templates (BRAND.md §10.3). Edit the generator. -->
<link rel="stylesheet" href="../../shared/tokens.css">
<link rel="stylesheet" href="../../shared/components.css">
<link rel="stylesheet" href="../../brandbook/templates/templates.css">
<style>
:root { --w: ${w}; --h: ${h}; --st: ${safe[0]}px; --sr: ${safe[1]}px; --sb: ${safe[2]}px; --sl: ${safe[3]}px; }
${chartCss}
${css}
</style>
</head>
<body class="${cls}">
${body}
</body>
</html>
`

/* ================================================================== DISPLAY (BRAND.md §10.3, marketing.html table) */
const displayCss = `
body { box-shadow: inset 0 0 0 1px var(--ap-grey-20); }
.t-h { letter-spacing: -0.025em; line-height: 1.08; }
.t-sub { color: var(--ap-grey-80); line-height: 1.4; }
.btn-d { display: inline-flex; align-items: center; flex: none; padding: 0 12px; border-radius: 8px; background: var(--ap-orange); color: #fff; font-size: 13px; font-weight: 600; white-space: nowrap; }
.foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; }`

{ // 300 × 250 · the team line: You and the six (end state of the HTML5 banner)
  const c = chart({ t: 34, g: 9, pillH: 26, drop: 42 })
  add('display/300x250.html', page({ w: 300, h: 250, title: 'Display 300 × 250 · Six agents. They report to you.', safe: [16, 16, 16, 16], css: displayCss + `
.t-h { font-size: 24px; }
.chart { margin: 18px auto 0; }
.btn-d { height: 32px; }`, body: `<div class="safe">
  <p class="t-h">Six agents. They report&nbsp;to&nbsp;you.</p>
  ${c.html}
  <div class="foot">${wm(15)}<span class="btn-d">Try the demo</span></div>
</div>` }), 300, 250)
}

{ // 728 × 90 · one line, no support (the end state of the HTML5 leaderboard)
  const c = chart({ t: 28, g: 6, pillH: 22, drop: 16 })
  add('display/728x90.html', page({ w: 728, h: 90, title: 'Display 728 × 90 · Your social team reports to you.', safe: [12, 16, 12, 16], css: displayCss + `
.safe { flex-direction: row; align-items: center; gap: 24px; }
.t-h { flex: 1; font-size: 22px; white-space: nowrap; }
.end { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
.btn-d { height: 32px; }`, body: `<div class="safe">
  ${c.html}
  <p class="t-h">Your social team reports to&nbsp;you.</p>
  <div class="end">${wm(15)}<span class="btn-d">Try the demo</span></div>
</div>` }), 728, 90)
}

{ // 160 × 600 · skyscraper: the six tiles stacked 2 × 3, each named
  const tiles = AG.map(a => `<span class="sk"><img src="${MK}${a.id}-tile.svg" alt=""><b>${a.name}</b></span>`).join('')
  add('display/160x600.html', page({ w: 160, h: 600, title: 'Display 160 × 600 · Meet your new social team.', safe: [16, 12, 16, 12], css: displayCss + `
.grid { display: grid; grid-template-columns: repeat(2, 56px); gap: 12px 16px; justify-content: start; }
.sk { display: grid; gap: 6px; justify-items: start; }
.sk img { width: 56px; height: 56px; }
.sk b { font-size: 13px; font-weight: 600; line-height: 1.2; }
.t-h { font-size: 24px; margin-top: 28px; }
.t-sub { font-size: 14px; margin-top: 10px; }
.foot { flex-direction: column; align-items: flex-start; gap: 14px; }
.btn-d { height: 32px; }`, body: `<div class="safe">
  <div class="grid" role="img" aria-label="Nova, Atlas, Iris, Echo, Sage and Juno">${tiles}</div>
  <p class="t-h">Meet your new social&nbsp;team.</p>
  <p class="t-sub">Six agents, one department each. They report to&nbsp;you.</p>
  <div class="foot">${wm(15)}<span class="btn-d">Try the demo</span></div>
</div>` }), 160, 600)
}

{ // 300 × 600 · half page: Nova alone, her mark at 160px on her wash stage (the tile, grown to the column)
  add('display/300x600.html', page({ w: 300, h: 600, title: 'Display 300 × 600 · Nova drafts it. You approve it.', safe: [16, 16, 16, 16], cls: 'is-nova', css: displayCss + `
.stg { flex: 1; display: grid; place-items: center; margin-bottom: 24px; border-radius: 20px; background: var(--wash); }
.mk { width: 160px; height: 160px; }
.lk { font-size: 14px; line-height: 1.3; }
.lk b { font-weight: 600; } .lk span { color: var(--ink); font-weight: 600; }
.t-h { font-size: 30px; margin-top: 10px; }
.t-sub { font-size: 15px; margin-top: 12px; }
.foot { margin-top: 32px; }
.btn-d { height: 32px; }`, body: `<div class="safe">
  <div class="stg"><img class="mk" src="${MK}nova.svg" alt=""></div>
  <p class="lk"><b>Nova</b> · <span>Community</span></p>
  <p class="t-h">Nova drafts it. You approve&nbsp;it.</p>
  <p class="t-sub">Complaints come to you with the reply drafted. Nothing goes out until you&nbsp;confirm.</p>
  <div class="foot">${wm(15)}<span class="btn-d">Try the demo</span></div>
</div>` }), 300, 600)
}

{ // 970 × 250 · billboard banner: text left, the org chart right with names
  const c = chart({ t: 64, g: 20, pillH: 32, drop: 56, names: 13 })
  add('display/970x250.html', page({ w: 970, h: 250, title: 'Display 970 × 250 · Now Agorapulse is your team.', safe: [16, 16, 16, 16], css: displayCss + `
.safe { flex-direction: row; align-items: stretch; gap: 32px; }
.txt { flex: 1; display: flex; flex-direction: column; padding: 8px 0 0 8px; }
.t-h { font-size: 36px; }
.t-sub { font-size: 16px; margin-top: 12px; max-width: 380px; }
.foot { justify-content: flex-start; gap: 20px; }
.btn-d { height: 36px; padding: 0 14px; }
.chart { align-self: center; margin-right: 24px; }`, body: `<div class="safe">
  <div class="txt">
    <p class="t-h">Now Agorapulse is your&nbsp;team.</p>
    <p class="t-sub">Six agents run your social, one department each. Nothing goes out until you&nbsp;confirm.</p>
    <div class="foot">${wm(17)}<span class="btn-d">Try the demo</span></div>
  </div>
  ${c.html}
</div>` }), 970, 250)
}

/* ---------- HTML5 animated: self-contained, clickTag, plays once in 8 s and holds the end frame ----------
   0.2–2.4 s  "Six agents."         the six tiles enter one by one, each mark plays its signature once
   3.0–4.6 s  "They report to you." the You pill pops, the six connectors draw up to it
   7.0–7.6 s  the lockup and "Try the demo" arrive; the end frame holds (one play, 0 loops) */
const motion = Object.fromEntries(await Promise.all(AG.map(async a => [a.id,
  (await readFile(join(ROOT, 'shared/marks', `${a.id}-motion.svg`), 'utf8')).replace(/<title>.*?<\/title>/, '').replace('role="img"', 'aria-hidden="true" focusable="false"').replace(/ aria-label="[^"]*"/, '')])))
const motionTile = a => `<span class="mt" style="background:var(--agent-${a.id}-wash)">${motion[a.id]}</span>`
const vars = `--ap-white:#FFFFFF;--ap-grey-20:#D6DAE0;--ap-grey-100:#344563;${AG.map(a => `--agent-${a.id}:${a.c};--agent-${a.id}-wash:${a.wash};`).join('')}`
const html5 = ({ w, h, label, css, body }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="ad.size" content="width=${w},height=${h}">
<title>Agorapulse v2 · ${w} × ${h}</title>
<!-- Generated by scripts/build-marketing.mjs. Self-contained: inline marks, inline CSS, literal hex from shared/tokens.css.
     The ad server sets clickTag. Plays once (8 s) and holds its end frame; reduced motion shows the end frame. -->
<script>var clickTag = "${DEMO}";</script>
<style>
@import url('https://cdn.jsdelivr.net/npm/@agorapulse/ui-theme@latest/assets/style/css-ui/font-face.css');
:root { ${vars} }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: ${w}px; height: ${h}px; overflow: hidden; }
body { background: #FFFFFF; color: #344563; font-family: 'Averta', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; }
#ad { position: absolute; inset: 0; display: block; color: inherit; text-decoration: none; box-shadow: inset 0 0 0 1px #D6DAE0; }
#ad:focus-visible { outline: 2px solid #178DFE; outline-offset: -3px; }
.wm { display: inline-flex; align-items: center; font-weight: 800; letter-spacing: -0.03em; line-height: 1; white-space: nowrap; }
.wm .a { color: #FF6726; }
.wm .v2 { margin-left: .33em; padding: .1em .45em; border-radius: 999px; font-size: .58em; font-weight: 700; letter-spacing: 0; line-height: 1.2; background: #EAECEF; }
.btn { display: inline-flex; align-items: center; background: #FF6726; color: #FFFFFF; font-size: 13px; font-weight: 600; padding: 0 12px; border-radius: 8px; white-space: nowrap; }
.hl { position: absolute; font-weight: 800; letter-spacing: -0.025em; line-height: 1.08; white-space: nowrap; }
.mt { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 25%; }
.mt svg { width: 60% !important; height: 60% !important; }
${chartCss}
@media (prefers-reduced-motion: no-preference) {
  .tw { animation: pop 480ms cubic-bezier(.34,1.56,.64,1) both; }
  ${AG.map((a, i) => `.t${i} { animation-delay: ${(0.2 + i * 0.3).toFixed(1)}s; }`).join(' ')}
  .f1 { animation: f1 3s linear both; }
  .f2 { animation: rise 400ms cubic-bezier(.23,1,.32,1) 3s both; }
  .anim .you { animation: pop 480ms cubic-bezier(.34,1.56,.64,1) 3.2s both; }
  .anim .cn { stroke-dasharray: 1 2; animation: draw 600ms cubic-bezier(.23,1,.32,1) both; }
  .anim .dt { animation: fade 200ms ease both; }
  ${AG.map((a, i) => `.anim .cn${i} { animation-delay: ${(3.6 + i * 0.06).toFixed(2)}s; } .anim .dt${i} { animation-delay: ${(4.1 + i * 0.06).toFixed(2)}s; }`).join(' ')}
  .f3 { animation: rise 400ms cubic-bezier(.23,1,.32,1) 7s both; }
  .f3.late { animation-delay: 7.2s; }
}
@keyframes pop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes f1 { 0%, 6% { opacity: 0; transform: translateY(8px); } 16%, 90% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-8px); } }
@keyframes draw { from { stroke-dashoffset: 1; opacity: 0; } 1% { opacity: 1; } to { stroke-dashoffset: 0; } }
@keyframes fade { from { opacity: 0; } }
.f1 { opacity: 0; } /* end frame: "Six agents." has handed over to "They report to you." */
${css}
</style>
</head>
<body>
<a id="ad" href="${DEMO}" target="_blank" rel="noopener" onclick="window.open(window.clickTag, '_blank'); return false;" aria-label="${label} Try the demo of Agorapulse v2">
${body}
</a>
<script>
// Each mark plays its signature once, as its tile enters (shared/marks/*-motion.svg contract).
if (matchMedia('(prefers-reduced-motion: no-preference)').matches)
  document.querySelectorAll('.mark-motion').forEach((s, i) => setTimeout(() => s.classList.add('is-playing'), 200 + i * 300))
</script>
</body>
</html>
`
{
  const c = chart({ t: 34, g: 9, pillH: 26, drop: 42, tile: motionTile, anim: true })
  files.push(['display/html5/300x250/index.html', html5({ w: 300, h: 250, label: 'Six agents. They report to you.', css: `
.hl { left: 16px; top: 16px; font-size: 24px; }
.chart { position: absolute; left: ${r((300 - c.W) / 2)}px; top: 60px; }
.wmx { position: absolute; left: 16px; bottom: 23px; font-size: 15px; }
.ctax { position: absolute; right: 16px; bottom: 16px; height: 32px; }`, body: `<span class="hl f1">Six agents.</span>
<span class="hl f2">They report to you.</span>
${c.html}
<span class="wm wmx f3"><span class="a">agora</span><span>pulse</span><span class="v2">v2</span></span>
<span class="btn ctax f3 late">Try the demo</span>` })])
  manifest.push({ html: 'display/html5/300x250/index.html', out: 'png/display/html5-300x250-backup.png', width: 300, height: 250, scale: 2 })
}
{
  const c = chart({ t: 28, g: 6, pillH: 22, drop: 16, tile: motionTile, anim: true })
  files.push(['display/html5/728x90/index.html', html5({ w: 728, h: 90, label: 'Six agents. They report to you.', css: `
.chart { position: absolute; left: 16px; top: 12px; }
.hl { left: ${16 + c.W + 24}px; top: 50%; margin-top: -12px; font-size: 22px; }
.wmx { position: absolute; right: 16px; top: 14px; font-size: 15px; }
.ctax { position: absolute; right: 16px; top: 42px; height: 32px; }`, body: `${c.html}
<span class="hl f1">Six agents.</span>
<span class="hl f2">They report to you.</span>
<span class="wm wmx f3"><span class="a">agora</span><span>pulse</span><span class="v2">v2</span></span>
<span class="btn ctax f3 late">Try the demo</span>` })])
  manifest.push({ html: 'display/html5/728x90/index.html', out: 'png/display/html5-728x90-backup.png', width: 728, height: 90, scale: 2 })
}

/* ================================================================== OUT OF HOME (BRAND.md §10.3, ooh-* templates)
   Margin 6% of the short side, display line 7–9% of the height (2 lines max), headline 5%, one mark at 25–40% of
   the height or the six tiles, lockup and URL bottom-left at 3%, legal line 1.2–1.5%, no body copy. */
const oohCss = `
.t-h { letter-spacing: -0.035em; line-height: 1.02; }
.t-h2 { font-weight: 800; letter-spacing: -0.025em; line-height: 1.06; }
.foot { display: flex; justify-content: space-between; align-items: flex-end; gap: 48px; }
.lock { display: grid; }
.cta { font-weight: 700; letter-spacing: -0.01em; line-height: 1; white-space: nowrap; }
.mk { display: flex; align-items: center; margin: auto 0; }
.mk p { font-weight: 600; line-height: 1.25; }
.mk span { display: block; color: var(--ink); }`

{ // Billboard 1920 × 640 (3:1 digital billboard): the line left, the org chart across the right, You above the six
  const H = 640, m = 38
  const c = chart({ t: 184, g: 26, pillH: 64, drop: 92, names: 26 })
  add('ooh/billboard.html', page({ w: 1920, h: H, title: 'OOH billboard 1920 × 640 · Six agents. They report to you.', safe: [m, m + 10, m, m + 10], css: oohCss + `
.safe { flex-direction: row; justify-content: space-between; }
.txt { display: flex; flex-direction: column; }
.t-h { font-size: 58px; margin-top: auto; }
.lock { gap: 10px; margin-top: auto; }
.t-legal { --legal: 10px; }
.chart { align-self: center; }`, body: `<div class="safe">
  <div class="txt">
    <p class="t-h">Six agents.<br>They report to you.</p>
    <div class="lock">${wm(22)}<p class="t-legal">${LEGAL}</p></div>
  </div>
  ${c.html}
</div>` }), 1920, H, [1])
}

{ // Six-sheet 1200 × 1800 (2:3) on Nova's wash: her mark alone at 40% of the height
  add('ooh/six-sheet.html', page({ w: 1200, h: 1800, title: 'OOH six-sheet 1200 × 1800 · Nova drafted it. You decide.', safe: [72, 72, 72, 72], cls: 'is-nova', css: oohCss + `
body { background: var(--wash); }
.t-h { font-size: 140px; }
.mk { gap: 32px; }
.mk img { width: 720px; height: 720px; margin-left: -28px; }
.mk p { font-size: 44px; padding-top: 220px; }
.lock { gap: 18px; }
.t-legal { --legal: 22px; max-width: 600px; }
.cta { font-size: 44px; }`, body: `<div class="safe">
  <p class="t-h">Nova drafted it.<br>You decide.</p>
  <div class="mk"><img src="${MK}nova.svg" alt="Nova"><p>Nova<span>Community</span></p></div>
  <div class="foot"><div class="lock">${wm(54)}<p class="t-legal">${LEGAL}</p></div><span class="cta">Try the live demo</span></div>
</div>` }), 1200, 1800, [1])
}

{ // Digital portrait 1080 × 1920 (9:16) on Atlas's wash: the week Atlas planned (7 days, 14 posts), its mark at 27%
  const days = Array.from({ length: 7 }, () => '<i><b><s></s><s></s></b><b><s></s><s></s></b></i>').join('')
  add('ooh/digital-portrait.html', page({ w: 1080, h: 1920, title: 'OOH digital portrait 1080 × 1920 · Atlas planned your week. Approve it once.', safe: [65, 65, 65, 65], cls: 'is-atlas', css: oohCss + `
body { background: var(--wash); }
.t-h { font-size: 134px; }
.t-h2 { font-size: 96px; margin-top: 24px; }
/* The week as a scheme at 3x (BRAND.md §8.2): white day cards, grey-20 border, Atlas's posts on its wash with
   one line in its base colour and one white line. 7 days, 2 posts each: the 14 posts of the Fernway demo plan. */
.wk { display: grid; grid-template-columns: repeat(7, 1fr); gap: 12px; margin-top: 88px; }
.wk i { display: flex; flex-direction: column; gap: 12px; padding: 12px; border-radius: 24px; background: var(--ap-white); border: 2px solid var(--ap-grey-20); }
.wk b { display: flex; flex-direction: column; gap: 12px; height: 132px; padding: 16px 14px; border-radius: 16px; background: var(--wash); }
.wk s { display: block; height: 24px; border-radius: 12px; background: var(--agent-atlas); }
.wk s + s { background: var(--ap-white); width: 70%; }
.mk { gap: 32px; }
.mk img { width: 520px; height: 520px; margin-left: -20px; }
.mk p { font-size: 44px; padding-top: 140px; }
.lock { gap: 18px; }
.t-legal { --legal: 23px; max-width: 560px; }
.cta { font-size: 44px; }`, body: `<div class="safe">
  <p class="t-h">Atlas planned your&nbsp;week.</p>
  <p class="t-h2">Approve it once.</p>
  <div class="wk" aria-hidden="true">${days}</div>
  <div class="mk"><img src="${MK}atlas.svg" alt="Atlas"><p>Atlas<span>Publishing</span></p></div>
  <div class="foot"><div class="lock">${wm(58)}<p class="t-legal">${LEGAL}</p></div><span class="cta">Try the live demo</span></div>
</div>` }), 1080, 1920, [1])
}

/* ================================================================== EMAIL (BRAND.md §10.4, templates/email-base.html)
   Tables and inline styles, literal hex from shared/tokens.css. Images are PNG @2x exported below with
   scripts/render.mjs (marks with a transparent ground, schemes on their canvas stage). Live text for the wordmark
   and the headline so the email reads with images off. Each email's plain text is written from the same blocks. */
const F = `font-family:Averta,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;`
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const P = text => ({ html: `<p class="ink" style="margin:16px 0 0 0;${F}font-size:16px;line-height:1.6;color:#344563;">${esc(text)}</p>`, txt: text })
const IMG = ({ src, w, h, alt, caption }) => ({ html: `<div style="margin:24px 0 0 0;"><img src="${src}" width="${w}" height="${h}" alt="${esc(alt)}" style="display:block;width:100%;max-width:${w}px;height:auto;border:0;border-radius:16px;background:#F9F9FA;color:#344563;${F}font-size:14px;">${caption ? `<p class="ink2" style="margin:8px 0 0 0;${F}font-size:13px;line-height:1.45;color:#5D6A82;">${esc(caption)}</p>` : ''}</div>` })
const email = ({ file, title, preheader, why, agent, hero, headline, txtHead = headline, blocks, cta, link, small }) => {
  const nova = AG[0]
  const html = `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${esc(title)}</title>
<!-- Generated by scripts/build-marketing.mjs from brandbook/templates/email-base.html. Edit the generator. -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@agorapulse/ui-theme@latest/assets/style/css-ui/font-face.css">
<style>
  body { margin: 0; padding: 0; background: #F5F5F7; }
  a { color: #0E72D6; }
  @media (max-width: 480px) { .px { padding-left: 16px !important; padding-right: 16px !important; } .h1 { font-size: 28px !important; } }
  @media (prefers-color-scheme: dark) {
    .page { background: #121A28 !important; } .card { background: #1B2538 !important; border-color: rgba(214,218,224,.14) !important; }
    .ink, .pulse { color: #EAECEF !important; } .ink2 { color: #AEB5C1 !important; } .v2 { background: #232F45 !important; color: #EAECEF !important; }
    .rule { border-color: rgba(214,218,224,.14) !important; } .link { color: #74BBFE !important; }
    .nova-ink { color: #DD71A6 !important; } .nova-wash { background: #3B1D3A !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#F5F5F7;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" class="page" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F5F7;">
  <tr><td align="center" style="padding:32px 12px;">
    <table role="presentation" class="card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border:1px solid #D6DAE0;border-radius:16px;">
      <tr><td class="px" style="padding:32px 32px 0 32px;${F}">
        <span style="font-size:24px;font-weight:800;letter-spacing:-0.7px;line-height:1;"><span style="color:#FF6726;">agora</span><span class="pulse" style="color:#344563;">pulse</span></span>
        <span class="v2" style="display:inline-block;margin-left:6px;padding:2px 8px;border-radius:999px;background:#EAECEF;color:#344563;font-size:13px;font-weight:700;line-height:1.3;vertical-align:3px;">v2</span>
      </td></tr>${hero ? `
      <tr><td class="px" style="padding:32px 32px 0 32px;">${IMG(hero).html.replace('margin:24px 0 0 0;', 'margin:0;')}</td></tr>` : ''}${agent ? `
      <tr><td class="px" style="padding:40px 32px 0 32px;${F}">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="padding-right:12px;"><img src="img/${agent.id}-tile.png" width="40" height="40" alt="" style="display:block;border:0;"></td>
          <td class="ink" style="${F}font-size:14px;line-height:1.3;color:#344563;"><b>${agent.name}</b><br><span class="${agent.id}-ink" style="color:${agent.ink};font-weight:600;">${agent.dept}</span></td>
        </tr></table>
      </td></tr>` : ''}
      <tr><td class="px" style="padding:${agent ? 24 : 40}px 32px 0 32px;${F}">
        <h1 class="h1 ink" style="margin:0;${F}font-size:32px;line-height:1.1;font-weight:800;letter-spacing:-0.6px;color:#344563;">${esc(headline).replace('\n', '<br>')}</h1>
        ${blocks.map(b => b.html).filter(Boolean).join('\n        ')}
      </td></tr>
      <tr><td class="px" style="padding:32px 32px 0 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td align="center" bgcolor="#FF6726" style="border-radius:10px;">
            <a href="${DEMO}" style="display:inline-block;padding:14px 22px;${F}font-size:16px;font-weight:600;line-height:20px;color:#FFFFFF;text-decoration:none;border-radius:10px;">${cta}</a>
          </td>
        </tr></table>
      </td></tr>${link ? `
      <tr><td class="px" style="padding:16px 32px 0 32px;${F}font-size:14px;line-height:1.5;">
        <a class="link" href="${AGENTS_PAGE}" style="color:#0E72D6;font-weight:600;text-decoration:underline;">${link}</a>
      </td></tr>` : ''}${small ? `
      <tr><td class="px" style="padding:24px 32px 0 32px;${F}">
        <p class="ink2" style="margin:0;font-size:14px;line-height:1.5;color:#5D6A82;">${esc(small)}</p>
      </td></tr>` : ''}
      <tr><td class="px" style="padding:32px;${F}">
        <p class="ink2 rule" style="margin:0;padding-top:24px;border-top:1px solid #D6DAE0;font-size:13px;line-height:1.5;color:#5D6A82;">${LEGAL}</p>
        <p class="ink2" style="margin:8px 0 0 0;font-size:13px;line-height:1.5;color:#5D6A82;">${esc(why)} <a class="link" href="{unsubscribe_url}" style="color:#0E72D6;">Unsubscribe</a></p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>
`
  const txt = [txtHead, '', ...blocks.filter(b => b.txt).flatMap(b => [b.txt, '']),
    `${cta}: ${DEMO}`, ...(link ? [`${link}: ${AGENTS_PAGE}`] : []), ...(small ? ['', small] : []),
    '', '--', why, 'Unsubscribe: {unsubscribe_url}', LEGAL, ''].join('\n')
  files.push([`email/${file}.html`, html], [`email/${file}.txt`, txt])
  for (const w of [600, 375]) manifest.push({ html: `email/${file}.html`, out: `png/email-${file}-${w}.png`, width: w === 600 ? 640 : 375, height: 800, scale: 1, fullPage: true })
  if (Buffer.byteLength(html) > 100_000) throw new Error(`${file}.html is over 100 KB`)
}

const WHY = "You're receiving this because you joined the Agorapulse v2 waitlist."

email({
  file: '01-announcement', title: 'Your new team reports to you',
  preheader: 'Meet Nova, Atlas, Iris, Echo, Sage and Juno, then run their Tuesday in the live demo.',
  hero: { src: 'img/org-chart.png', w: 536, h: 268, alt: 'Six Agorapulse v2 agents, Nova, Atlas, Iris, Echo, Sage and Juno, each connected to a box that says You.' },
  headline: 'Now Agorapulse is your\u00a0team.', txtHead: 'Your new team reports to you',
  blocks: [
    P('Hi {first_name},'),
    P('Agorapulse used to be your tool. Agorapulse v2 is our concept for social media in 2028: six AI agents, each running one department, all reporting to you.'),
    P('Your morning starts on the Desk. Iris has written the brief, and only what needs a person is waiting: a complaint with Nova\'s reply drafted, next week\'s plan from Atlas, a price cut Echo caught at 06:50.'),
    IMG({ src: 'img/desk.png', w: 536, h: 402, alt: 'The Desk: incoming messages go to the agent who owns each one, and three wait under Needs you.', caption: 'The Desk in the Fernway demo: each item goes to the agent who owns it, three wait for a person.' }),
    P('You decide how far each agent goes, one action at a time: Suggest, Draft or Act. Press, legal and anything that names a competitor stay with a person whatever you choose.'),
    P('The quickest way to get it is to run a morning yourself. The demo uses Fernway, a fictional outdoor brand, and works in your browser.'),
  ],
  cta: 'Try the live demo', link: 'Meet the six agents', why: WHY,
})

email({
  file: '02-waitlist-confirmation', title: "You're on the Agorapulse v2 waitlist",
  preheader: 'No account to set up yet. A Tuesday morning you can run today.',
  hero: { src: 'img/team-tiles.png', w: 280, h: 40, alt: 'Nova, Atlas, Iris, Echo, Sage and Juno, the six Agorapulse v2 agents.' },
  headline: "You're on the list.",
  blocks: [
    P('Thanks, {first_name}.'),
    P("Agorapulse v2 is a product concept for 2028, so there's no account to set up yet. We'll write when there's something new to try."),
    P('You can meet the team today. The live demo runs a full Tuesday morning at Fernway, a fictional outdoor brand. Two things to try first:'),
    P("Open the first item on the Desk. Léa's strap broke on a 3-week-old backpack, and Nova has a reply and a free exchange ready. Approve it, edit it, or ask Claire."),
    P("Then find Nova's promotion request. She wants to answer complaints on her own, and she shows you why."),
  ],
  cta: 'Try the live demo', small: "Didn't sign up? Ignore this email and we won't write again.",
  why: "You're receiving this because this address joined the Agorapulse v2 waitlist.",
})

{
  const draft = 'Léa, that should not happen on the GR20 or anywhere else. Sorry. A new Ridge ships today, no need to send the old one back.'
  const nova = AG[0]
  email({
    file: '03-meet-nova', title: 'Meet Nova. She asks before she answers complaints.',
    preheader: 'In the Fernway demo, after 46 approved drafts out of 50, she asks for more.',
    agent: nova,
    headline: 'Meet Nova, your community agent.',
    blocks: [
      P('Hi {first_name},'),
      P('Nova runs the Inbox in Agorapulse v2. She works around the clock across your comments, DMs and reviews.'),
      P('Questions the Playbook can answer, she answers. Spam, she hides. A shipping refund up to €15, she sends. Each one goes in the Activity log with an Undo.'),
      { html: P("Complaints are different. Nova drafts the reply, looks up the order and attaches the fix, then waits for you. In the Fernway demo, Léa's strap broke on day 2 of the GR20.").html,
        txt: `Complaints are different. Nova drafts the reply, looks up the order and attaches the fix, then waits for you. In the Fernway demo, Léa's strap broke on day 2 of the GR20. Nova's draft reads: “${draft}” She also flags that Léa tagged a different trail in her story, so you check before sending.` },
      { html: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0 0 0;"><tr><td class="nova-wash" style="padding:20px 24px;background:${nova.wash};border-radius:16px;${F}">
          <p class="nova-ink" style="margin:0;font-size:13px;line-height:1.4;font-weight:600;color:${nova.ink};">Nova's draft</p>
          <p class="ink" style="margin:6px 0 0 0;font-size:16px;line-height:1.6;color:#344563;">${esc(draft)}</p>
        </td></tr></table>` },
      { html: P('She also flags that Léa tagged a different trail in her story, so you check before sending.').html },
      P('After a few weeks, she asks for more: “You approved 46 of my last 50 complaint replies without changes. Can I take those on my own?” You can allow it, try it for a week, or say not yet. If you undo two of her replies of the same kind in a day, she offers to go back to drafting.'),
      IMG({ src: 'img/promotion.png', w: 536, h: 402, alt: 'Fifty squares, forty-six filled in Nova\'s colour: 46 of 50 approved unchanged. A switch moves from Draft to Act.', caption: "Nova's promotion request in the Fernway demo: 46 of her last 50 complaint replies approved unchanged." }),
      P('Some messages she never answers herself: press, legal, safety and injuries. Those come to you with a holding reply ready.'),
    ],
    cta: 'Try Nova in the demo', link: 'Meet the other five agents', why: WHY,
  })
}

// Email images (PNG @2x): marks with a transparent ground; the org chart on its canvas stage.
{
  const c = chart({ t: 64, g: 14, pillH: 32, drop: 56, names: 13 })
  files.push(['email/src/org-chart.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Email image · org chart</title>
<!-- Generated by scripts/build-marketing.mjs: source of email/img/org-chart.png (536 × 268 @2x). -->
<link rel="stylesheet" href="../../../shared/tokens.css">
<style>
html, body { margin: 0; background: transparent; font-family: var(--ap-font); -webkit-font-smoothing: antialiased; }
.stage { width: 536px; height: 268px; border-radius: 16px; background: var(--ap-canvas); display: grid; place-items: center; }
${chartCss.replaceAll('../../shared/marks/', '../../../shared/marks/')}
</style>
</head>
<body><div class="stage">${c.html.replaceAll(MK, '../../../shared/marks/')}</div></body>
</html>
`])
  // Schemes inline (so they keep Averta), end state, at the email column width on their canvas stage.
  for (const [name, scene] of [['desk', 'desk-triage'], ['promotion', 'promotion']]) {
    const svg = (await readFile(join(ROOT, 'shared/scenes', `${scene}.svg`), 'utf8')).replace(/^<\?xml[^>]*>\s*/, '')
    files.push([`email/src/${name}.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Email image · ${scene}</title>
<!-- Generated by scripts/build-marketing.mjs: source of email/img/${name}.png (536 × 402 @2x), scheme ${scene} end state. -->
<link rel="stylesheet" href="../../../shared/tokens.css">
<style>
html, body { margin: 0; background: transparent; font-family: var(--ap-font); -webkit-font-smoothing: antialiased; }
.stage { width: 536px; height: 402px; border-radius: 16px; background: var(--ap-canvas); overflow: hidden; }
.stage svg { display: block; width: 100%; height: 100%; }
</style>
</head>
<body><div class="stage">${svg}</div></body>
</html>
`])
    manifest.unshift({ html: `email/src/${name}.html`, out: `email/img/${name}.png`, width: 536, height: 402, scale: 2, transparent: true })
  }
  manifest.unshift(
    { html: 'email/src/org-chart.html', out: 'email/img/org-chart.png', width: 536, height: 268, scale: 2, transparent: true },
    { html: '../shared/marks/nova-tile.svg', out: 'email/img/nova-tile.png', width: 40, height: 40, scale: 2, transparent: true },
    { html: '../shared/marks/team-tiles.svg', out: 'email/img/team-tiles.png', width: 280, height: 40, scale: 2, transparent: true },
  )
}

/* ================================================================== WRITE */
for (const [path, content] of files) {
  await mkdir(dirname(join(OUT, path)), { recursive: true })
  await writeFile(join(OUT, path), content)
}
await writeFile(join(OUT, 'manifest-marketing.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`wrote ${files.length} files, ${manifest.length} renders (campaign/manifest-marketing.json)`)
