// Builds the agent marks into shared/marks/: six geometric agent marks plus Claire's approver glyph, each as
// colour, on-dark, mono, wash tile (light and dark), lockup (light and dark) and motion; the team row and grid;
// the contact sheet. Source of truth for the geometry. Run: node scripts/build-marks.mjs
// Rules (brand/BRAND.md §7): 24-unit grid, 2u keyline, one solid core + one 2u detail (a line or a cut),
// round caps and joins, 1u radius on sharp vertices, no faces, no limbs, no expressions.
import { writeFileSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const OUT = new URL('../shared/marks/', import.meta.url)
mkdirSync(OUT, { recursive: true })

// ---------- colour (ADS data colours; on-dark = the .ap-navy lifted bases in shared/tokens.css) ----------
const AGENTS = [
  { id: 'nova', name: 'Nova', dept: 'Community', base: '#CC2878', wash: '#F9E7F0', ink: '#B8246C', dark: '#D24288', darkWash: '#3B1D3A' },
  { id: 'atlas', name: 'Atlas', dept: 'Publishing', base: '#DC6A30', wash: '#FBEFE8', ink: '#A75124', dark: '#E07C49', darkWash: '#3E2C2A' },
  { id: 'iris', name: 'Iris', dept: 'Insights', base: '#8A62CC', wash: '#F2EEF9', ink: '#7956B4', dark: '#9875D2', darkWash: '#2C2A4C' },
  { id: 'echo', name: 'Echo', dept: 'Listening', base: '#12AABA', wash: '#E5F6F7', ink: '#0C747E', dark: '#2EB4C2', darkWash: '#123A48' },
  { id: 'sage', name: 'Sage', dept: 'Strategy', base: '#42B85A', wash: '#EAF7ED', ink: '#2C793B', dark: '#59C16E', darkWash: '#1D3D33' },
  { id: 'juno', name: 'Juno', dept: 'Video', base: '#12A87A', wash: '#E5F5F0', ink: '#0D7655', dark: '#2EB28A', darkWash: '#12393A' },
]
const CLAIRE = { id: 'claire', name: 'Claire', dept: 'Head of Brand', base: '#5D6A82', wash: '#EAECEF', ink: '#344563', dark: '#AEB5C1', darkWash: '#232F45' }
const ALL = [...AGENTS, CLAIRE]
const INK = '#344563', INK_DARK = '#EAECEF', NAVY = '#121A28'

// ---------- geometry helpers (y down; "cw" = clockwise on screen) ----------
const f = n => +n.toFixed(2)
const rad = d => (d * Math.PI) / 180
const pt = (cx, cy, r, a) => [f(cx + r * Math.cos(rad(a))), f(cy + r * Math.sin(rad(a)))]
const circle = (cx, cy, r, cw = true) => {
  const s = cw ? 1 : 0
  return `M${f(cx - r)} ${f(cy)}a${r} ${r} 0 1 ${s} ${f(2 * r)} 0a${r} ${r} 0 1 ${s} ${f(-2 * r)} 0Z`
}
const ring = (cx, cy, r, w) => circle(cx, cy, r + w / 2, true) + circle(cx, cy, r - w / 2, false)
// A 2u-wide straight band with round ends, wound counter-clockwise so it cuts a hole in a clockwise shape.
const capsule = (x1, y1, x2, y2, w = 2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w / 2
  const nx = -Math.sin(a) * h, ny = Math.cos(a) * h
  return `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}A${h} ${h} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}A${h} ${h} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)}Z`
}
// A 2u-wide arc band (radius r, from angle a1 to a2 going clockwise) with round ends, wound counter-clockwise.
const arcBand = (cx, cy, r, a1, a2, w = 2) => {
  const ro = r + w / 2, ri = r - w / 2, h = w / 2, large = a2 - a1 > 180 ? 1 : 0
  const [o1, o2, i1, i2] = [pt(cx, cy, ro, a1), pt(cx, cy, ro, a2), pt(cx, cy, ri, a1), pt(cx, cy, ri, a2)]
  return `M${o1}L${o1}A${h} ${h} 0 0 0 ${i1}A${ri} ${ri} 0 ${large} 1 ${i2}A${h} ${h} 0 0 0 ${o2}A${ro} ${ro} 0 ${large} 0 ${o1}Z`.replace(/,/g, ' ')
}

// ---------- the marks: core (solid), detail (cut, part of the core path) and line (2u stroke) ----------
// Each returns { core, line, parts } where parts are the separately animated pieces for the motion file.
const MARKS = {
  // Speech bubble with three typing dots cut out.
  nova: () => {
    const body = 'M8 4H16A5 5 0 0 1 21 9V12A5 5 0 0 1 16 17H11.2L7.3 20.4C6.65 20.95 5.7 20.5 5.75 19.65L5.95 16.4A5 5 0 0 1 3 12V9A5 5 0 0 1 8 4Z'
    const dots = [8, 12, 16].map(x => circle(x, 10.5, 1.5, false))
    return { core: body + dots.join(''), line: '', body, dots }
  },
  // Paper plane at the end of its trajectory.
  atlas: () => {
    const plane = 'M20 3.05C20.8 2.8 21.25 3.25 20.95 4.05L16.1 17.25C15.85 17.95 14.9 18 14.6 17.3L12.1 11.9 6.75 9.45C6.05 9.15 6.1 8.2 6.85 7.95Z'
    const trail = 'M3.5 20.5C4.25 17 6.5 14.75 9.75 14.25'
    return { core: plane, line: trail, plane, trail }
  },
  // Lens: a disc with a curved glint cut out.
  iris: () => {
    const disc = circle(12, 12, 9.5)
    const glint = arcBand(12, 12, 6.25, 192, 266)
    return { core: disc + glint, line: '', disc, glint }
  },
  // Concentric waves around a source.
  echo: () => {
    const dot = circle(12, 12, 2.5)
    const r1 = ring(12, 12, 5.5, 2), r2 = ring(12, 12, 9.5, 2)
    return { core: dot + r1 + r2, line: '', dot, r1, r2 }
  },
  // Leaf on a stem, the vein cut out.
  sage: () => {
    const leaf = 'M7 17C7 9.5 11.5 4 20.5 3.5C20 12.5 14.5 17 7 17Z'
    const vein = capsule(10, 14, 15.5, 8.5)
    const stem = 'M3.5 20.5L8 16'
    return { core: leaf + vein, line: stem, leaf, vein, stem }
  },
  // Play inside a viewfinder frame.
  juno: () => {
    const play = 'M9.5 8.6C9.5 7.85 10.3 7.4 10.95 7.8L16.6 11.2C17.2 11.57 17.2 12.43 16.6 12.8L10.95 16.2C10.3 16.6 9.5 16.15 9.5 15.4Z'
    const corners = ['M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8', 'M16 3H18.5A2.5 2.5 0 0 1 21 5.5V8', 'M21 16V18.5A2.5 2.5 0 0 1 18.5 21H16', 'M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16']
    return { core: play, line: corners.join(''), play, corners }
  },
  // Claire is a person, not an agent: line only, no solid core. A ring and an approval tick.
  claire: () => {
    const ringP = 'M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18Z'
    const tick = 'M8 12.25L10.75 15L16 9.5'
    return { core: '', line: ringP + tick, ringP, tick }
  },
}

const svgOpen = (vb, label, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}"${extra}><title>${label}</title>`
const lineAttrs = 'fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
function glyph(id, colour) {
  const m = MARKS[id]()
  return (m.core ? `<path d="${m.core}" fill="${colour}" fill-rule="evenodd"/>` : '') + (m.line ? `<path d="${m.line}" stroke="${colour}" ${lineAttrs}/>` : '')
}

// ---------- motion (CSS inside the SVG; static = end state; plays once on .is-playing; ≤ 1.2 s) ----------
const EASE = 'cubic-bezier(.23,1,.32,1)', SPRING = 'cubic-bezier(.34,1.56,.64,1)'
function motionSvg(a) {
  const id = a.id, c = a.base, m = MARKS[id](), p = `m-${id}`
  let body = '', css = ''
  const anim = (sel, name, dur, delay, ease = EASE) => `.${p}.is-playing ${sel}{animation:${p}-${name} ${dur}ms ${ease} ${delay}ms both}`
  if (id === 'nova') {
    body = `<defs><mask id="${p}-cut"><path d="${m.body}" fill="#fff"/>${[8, 12, 16].map((x, i) => `<circle class="d d${i}" cx="${x}" cy="10.5" r="1.5" fill="#000"/>`).join('')}</mask></defs>
<g class="b"><rect width="24" height="24" fill="${c}" mask="url(#${p}-cut)"/></g>`
    css = `.${p} .b{transform-origin:6px 20px}.${p} .d{transform-box:fill-box;transform-origin:center}
${anim('.b', 'pop', 480, 0, SPRING)}
${[0, 1, 2].map(i => anim(`.d${i}`, 'dot', 520, 380 + i * 90)).join('\n')}
@keyframes ${p}-pop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}
@keyframes ${p}-dot{0%{transform:scale(0)}55%{transform:translateY(-1.25px) scale(1)}100%{transform:none}}`
  } else if (id === 'atlas') {
    body = `<path class="t" d="${m.trail}" stroke="${c}" ${lineAttrs} pathLength="1"/><path class="p" d="${m.plane}" fill="${c}"/>`
    css = `.${p} .p{transform-box:fill-box;transform-origin:center}
${anim('.t', 'draw', 560, 0)}
${anim('.p', 'fly', 760, 220)}
@keyframes ${p}-draw{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}
@keyframes ${p}-fly{from{transform:translate(-7px,7px) scale(.6) rotate(-14deg);opacity:0}60%{transform:translate(1px,-1px);opacity:1}to{transform:none;opacity:1}}`
  } else if (id === 'iris') {
    body = `<defs><mask id="${p}-cut"><path d="${m.disc}" fill="#fff"/><g class="g"><path d="${m.glint}" fill="#000"/></g></mask></defs>
<g class="l"><rect width="24" height="24" fill="${c}" mask="url(#${p}-cut)"/></g>`
    css = `.${p} .l,.${p} .g{transform-origin:12px 12px}
${anim('.l', 'focus', 560, 0, SPRING)}
${anim('.g', 'sweep', 820, 200)}
@keyframes ${p}-focus{from{transform:scale(.72);opacity:0}to{transform:none;opacity:1}}
@keyframes ${p}-sweep{from{transform:rotate(-110deg)}to{transform:none}}`
  } else if (id === 'echo') {
    body = `<path class="o" d="${m.dot}" fill="${c}"/><path class="r1" d="${m.r1}" fill="${c}"/><path class="r2" d="${m.r2}" fill="${c}"/>`
    css = `.${p} path{transform-origin:12px 12px}
${anim('.o', 'pop', 360, 0, SPRING)}
${anim('.r1', 'wave', 560, 160)}
${anim('.r2', 'wave', 600, 320)}
@keyframes ${p}-pop{from{transform:scale(0)}to{transform:none}}
@keyframes ${p}-wave{from{transform:scale(.45);opacity:0}to{transform:none;opacity:1}}`
  } else if (id === 'sage') {
    body = `<path class="s" d="${m.stem}" stroke="${c}" ${lineAttrs} pathLength="1"/>
<defs><mask id="${p}-cut"><path d="${m.leaf}" fill="#fff"/><path class="v" d="M10 14L15.5 8.5" stroke="#000" stroke-width="2" stroke-linecap="round" pathLength="1"/></mask></defs>
<g class="f"><rect width="24" height="24" fill="${c}" mask="url(#${p}-cut)"/></g>`
    css = `.${p} .f{transform-origin:7px 17px}
${anim('.s', 'draw', 300, 0)}
${anim('.f', 'grow', 640, 160, SPRING)}
${anim('.v', 'draw', 380, 640)}
@keyframes ${p}-draw{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}
@keyframes ${p}-grow{from{transform:scale(0) rotate(-20deg)}to{transform:none}}`
  } else if (id === 'juno') {
    const dirs = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    body = m.corners.map((d, i) => `<path class="c c${i}" d="${d}" stroke="${c}" ${lineAttrs} style="--x:${dirs[i][0] * 3}px;--y:${dirs[i][1] * 3}px"/>`).join('') + `<path class="p" d="${m.play}" fill="${c}"/>`
    css = `.${p} .p{transform-box:fill-box;transform-origin:center}
${anim('.c', 'frame', 520, 0)}
${anim('.p', 'pop', 440, 360, SPRING)}
@keyframes ${p}-frame{from{transform:translate(var(--x),var(--y));opacity:0}to{transform:none;opacity:1}}
@keyframes ${p}-pop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}`
  } else if (id === 'claire') {
    body = `<path class="r" d="${m.ringP}" stroke="${c}" ${lineAttrs} pathLength="1"/><path class="k" d="${m.tick}" stroke="${c}" ${lineAttrs} pathLength="1"/>`
    css = `${anim('.r', 'draw', 600, 0)}
${anim('.k', 'draw', 420, 480)}
@keyframes ${p}-draw{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}`
  }
  return `${svgOpen('0 0 24 24', a.name, ` class="mark-motion ${p}"`)}<style>@media (prefers-reduced-motion:no-preference){${css}}</style>${body}</svg>\n`
}

// ---------- measure names in Averta Bold for the lockups ----------
const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent(`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@agorapulse/ui-theme@latest/assets/style/css-ui/font-face.css"><span style="font:700 16px Averta">x</span>`, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
const widths = await page.evaluate(names => {
  const c = document.createElement('canvas').getContext('2d'); c.font = '700 16px Averta'
  return Object.fromEntries(names.map(n => [n, c.measureText(n).width]))
}, ALL.map(a => a.name))
await browser.close()

// ---------- write ----------
const files = []
const write = (name, s) => { writeFileSync(new URL(name, OUT), s); files.push(name) }
const FONT = `font-family="Averta, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-weight="700"`
for (const a of ALL) {
  write(`${a.id}.svg`, `${svgOpen('0 0 24 24', a.name)}${glyph(a.id, a.base)}</svg>\n`)
  write(`${a.id}-on-dark.svg`, `${svgOpen('0 0 24 24', a.name)}${glyph(a.id, a.dark)}</svg>\n`)
  write(`${a.id}-mono.svg`, `${svgOpen('0 0 24 24', a.name)}${glyph(a.id, 'currentColor')}</svg>\n`)
  // Wash tile: 40u square, 10u radius, the 24u mark centred (8u margin).
  write(`${a.id}-tile.svg`, `${svgOpen('0 0 40 40', a.name)}<rect width="40" height="40" rx="10" fill="${a.wash}"/><g transform="translate(8 8)">${glyph(a.id, a.base)}</g></svg>\n`)
  write(`${a.id}-tile-on-dark.svg`, `${svgOpen('0 0 40 40', a.name)}<rect width="40" height="40" rx="10" fill="${a.darkWash}"/><g transform="translate(8 8)">${glyph(a.id, a.dark)}</g></svg>\n`)
  // Lockup: mark 24u, gap 8u, name at 16u Averta Bold, baseline on the mark's optical centre line.
  const w = Math.ceil(24 + 8 + widths[a.name] + 1)
  for (const [suffix, col, ink] of [['', a.base, INK], ['-on-dark', a.dark, INK_DARK]])
    write(`lockup-${a.id}${suffix}.svg`, `${svgOpen(`0 0 ${w} 24`, a.name)}${glyph(a.id, col)}<text x="32" y="17.6" font-size="16" ${FONT} fill="${ink}">${a.name}</text></svg>\n`)
  write(`${a.id}-motion.svg`, motionSvg(a))
}
// The team: the six agents (never Claire) in department order. Row: 12u gaps. Grid: 3 × 2.
const row = AGENTS.map((a, i) => `<g transform="translate(${i * 36} 0)">${glyph(a.id, a.base)}</g>`).join('')
write('team.svg', `${svgOpen('0 0 204 24', 'Nova, Atlas, Iris, Echo, Sage and Juno')}${row}</svg>\n`)
const rowDark = AGENTS.map((a, i) => `<g transform="translate(${i * 36} 0)">${glyph(a.id, a.dark)}</g>`).join('')
write('team-on-dark.svg', `${svgOpen('0 0 204 24', 'Nova, Atlas, Iris, Echo, Sage and Juno')}${rowDark}</svg>\n`)
const grid = AGENTS.map((a, i) => `<g transform="translate(${(i % 3) * 36} ${Math.floor(i / 3) * 36})">${glyph(a.id, a.base)}</g>`).join('')
write('team-grid.svg', `${svgOpen('0 0 96 60', 'Nova, Atlas, Iris, Echo, Sage and Juno')}${grid}</svg>\n`)
const tiles = AGENTS.map((a, i) => `<g transform="translate(${i * 48} 0)"><rect width="40" height="40" rx="10" fill="${a.wash}"/><g transform="translate(8 8)">${glyph(a.id, a.base)}</g></g>`).join('')
write('team-tiles.svg', `${svgOpen('0 0 280 40', 'Nova, Atlas, Iris, Echo, Sage and Juno')}${tiles}</svg>\n`)

// ---------- contact sheet ----------
const inline = name => (files.includes(name) ? readSvg(name) : '')
function readSvg(name) { return cache[name] }
const cache = {}
for (const a of ALL) {
  cache[`${a.id}-motion.svg`] = motionSvg(a)
  cache[`${a.id}-mono.svg`] = `${svgOpen('0 0 24 24', a.name)}${glyph(a.id, 'currentColor')}</svg>`
}
const sizes = [16, 20, 24, 32, 48, 96]
const sheetRow = a => `
<section class="row">
  <div class="who"><img src="lockup-${a.id}.svg" alt="${a.name}" height="24"><p>${a.dept}</p></div>
  <div class="sizes">${sizes.map(s => `<figure><img src="${a.id}.svg" alt="" width="${s}" height="${s}"><figcaption>${s}</figcaption></figure>`).join('')}</div>
  <div class="vars">
    <figure><img src="${a.id}-tile.svg" alt="" width="48" height="48"><figcaption>tile</figcaption></figure>
    <figure class="ink" style="color:${a.ink}">${inline(`${a.id}-mono.svg`)}<figcaption>mono, ink</figcaption></figure>
    <figure class="motion" data-play>${inline(`${a.id}-motion.svg`)}<figcaption>motion</figcaption></figure>
  </div>
  <div class="dark">
    <img src="${a.id}-on-dark.svg" alt="" width="24" height="24"><img src="${a.id}-on-dark.svg" alt="" width="48" height="48">
    <img src="${a.id}-tile-on-dark.svg" alt="" width="48" height="48"><img src="lockup-${a.id}-on-dark.svg" alt="" height="24">
  </div>
</section>`
write('index.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Agent marks · Agorapulse v2</title>
<link rel="stylesheet" href="../tokens.css">
<style>
body{margin:0;font-family:var(--ap-font);color:var(--ap-grey-100);background:var(--ap-white)}
.wrap{max-width:1200px;margin:0 auto;padding:48px var(--ap-gutter)}
h1{font-size:32px;font-weight:800;letter-spacing:-.02em;margin:0 0 8px}
.lead{color:var(--ap-grey-80);margin:0 0 32px;max-width:680px}
.hero{display:flex;gap:24px;align-items:center;flex-wrap:wrap;margin:0 0 40px}
.hero img{width:96px;height:96px}
.row{display:grid;grid-template-columns:180px 1fr auto auto;gap:32px;align-items:center;padding:20px 0;border-top:1px solid var(--ap-grey-20)}
.who p{margin:6px 0 0;font-size:13px;color:var(--ap-grey-80)}
.sizes,.vars,.dark{display:flex;gap:20px;align-items:end}
.dark{background:${NAVY};padding:16px;border-radius:16px;gap:16px;align-items:center}
figure{margin:0;display:grid;justify-items:center;gap:6px}
figcaption{font-size:12px;color:var(--ap-grey-80);font-variant-numeric:tabular-nums}
.ink svg,.motion svg{width:48px;height:48px}
.motion{cursor:pointer}
@media (max-width:1100px){.row{grid-template-columns:1fr}.sizes,.vars,.dark{flex-wrap:wrap}}
</style></head><body><main class="wrap">
<h1>Agent marks</h1>
<p class="lead">Every file in shared/marks, generated by scripts/build-marks.mjs. Sizes in px. The motion column plays on load; click a mark to replay it.</p>
<div class="hero">${AGENTS.map(a => `<img src="${a.id}-tile.svg" alt="${a.name}">`).join('')}<img src="claire.svg" alt="Claire" style="width:64px;height:64px"></div>
${ALL.map(sheetRow).join('')}
<section class="row"><div class="who"><b>Team</b><p>team.svg, team-grid.svg, team-tiles.svg</p></div>
<div class="sizes"><img src="team.svg" alt="" height="24"><img src="team-grid.svg" alt="" height="60"><img src="team-tiles.svg" alt="" height="40"></div><div></div><div class="dark"><img src="team-on-dark.svg" alt="" height="24"></div></section>
</main>
<script>
const play = el => { const s = el.querySelector('svg'); s.classList.remove('is-playing'); s.getBoundingClientRect(); s.classList.add('is-playing') }
document.querySelectorAll('[data-play]').forEach(el => { play(el); el.addEventListener('click', () => play(el)) })
</script>
</body></html>
`)
console.log(`${files.length} files written to shared/marks/`)
