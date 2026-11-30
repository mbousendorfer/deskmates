// Builds the scheme library into shared/scenes/: one inline-able animated SVG per scheme, the test page, and
// (with --png) a static end-state PNG of each scheme at 2x in shared/scenes/png/.
//   node scripts/build-scenes.mjs          build the SVGs and shared/scenes/index.html
//   node scripts/build-scenes.mjs --png    also export the PNGs through scripts/render.mjs (needs Playwright)
//
// Rules: brand/BRAND.md §8 and brandbook/schemes.html. No characters: agents appear as their marks (read from
// shared/marks/, never redrawn) on wash tiles, with 2u connectors in their base colour. Skeleton cards, one real
// line of text (plus at most three product-vocabulary labels in feature-grade schemes), one orange button or one
// blue control at most. No shadows, gradients or loops.
//
// Play contract (shared/scenes/README.md): static = end state. Add .is-playing to the <svg> to play once.
// Keyframes exist only under prefers-reduced-motion: no-preference. Colours are token variables with hex fallbacks,
// ids are prefixed with the scheme name, so several schemes can be inlined on one page.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const ROOT = new URL('../', import.meta.url)
const OUT = new URL('shared/scenes/', ROOT)
mkdirSync(OUT, { recursive: true })

// ---------- agents (tokens.css values, used as fallbacks) ----------
const AG = {
  nova: { name: 'Nova', dept: 'Community', b: '#CC2878', w: '#F9E7F0', i: '#B8246C', t: '#E389B5' },
  atlas: { name: 'Atlas', dept: 'Publishing', b: '#DC6A30', w: '#FBEFE8', i: '#A75124', t: '#ECAD8D' },
  iris: { name: 'Iris', dept: 'Insights', b: '#8A62CC', w: '#F2EEF9', i: '#7956B4', t: '#BFA9E3' },
  echo: { name: 'Echo', dept: 'Listening', b: '#12AABA', w: '#E5F6F7', i: '#0C747E', t: '#7DD0D9' },
  sage: { name: 'Sage', dept: 'Strategy', b: '#42B85A', w: '#EAF7ED', i: '#2C793B', t: '#97D8A4' },
  juno: { name: 'Juno', dept: 'Video', b: '#12A87A', w: '#E5F5F0', i: '#0D7655', t: '#7DCFB6' },
  claire: { name: 'Claire', dept: 'Head of Brand', b: '#5D6A82', w: '#EAECEF', i: '#344563', t: '#AEB5C1' },
}
const IDS = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno']

// ---------- marks, read from shared/marks (single source of truth), split into their animated parts ----------
const MP = {}
for (const id of [...IDS, 'claire']) {
  const p = [...readFileSync(new URL(`shared/marks/${id}.svg`, ROOT), 'utf8').matchAll(/<path d="([^"]+)"([^>]*)\/>/g)].map(m => m[1])
  const sub = d => d.match(/M[^M]*/g)
  MP[id] = {
    nova: () => [{ d: p[0], k: 'b' }],
    atlas: () => [{ d: p[1], k: 't', line: 1 }, { d: p[0], k: 'p' }],
    iris: () => [{ d: p[0], k: 'l' }],
    echo: () => { const s = sub(p[0]); return [{ d: s[0], k: 'o' }, { d: s[1] + s[2], k: 'r1' }, { d: s[3] + s[4], k: 'r2' }] },
    sage: () => [{ d: p[1], k: 's', line: 1 }, { d: p[0], k: 'f' }],
    juno: () => [{ d: p[1], k: 'c', line: 1 }, { d: p[0], k: 'p' }],
    claire: () => { const s = sub(p[0]); return [{ d: s[0], k: 'r', line: 1 }, { d: s[1], k: 't', line: 1 }] },
  }[id]()
}

// ---------- network glyphs (site/img/icons), inlined once per scheme as <symbol>s ----------
const NETS = { instagram: 'instagram', tiktok: 'tiktok', linkedin: 'linkedin', facebook: 'facebook', youtube: 'youtube', x: 'x', google: 'google-icon', trustpilot: 'trustpilot' }
const NET_NAMES = { instagram: 'Instagram', tiktok: 'TikTok', linkedin: 'LinkedIn', facebook: 'Facebook', youtube: 'YouTube', x: 'X', google: 'Google Reviews', trustpilot: 'Trustpilot' }
const NET8 = Object.keys(NETS)
const glyphSrc = {}
for (const [k, f] of Object.entries(NETS)) {
  const raw = readFileSync(new URL(`site/img/icons/${f}.svg`, ROOT), 'utf8')
  const vb = raw.match(/viewBox="([^"]+)"/)[1]
  const rootFill = (raw.match(/^<svg[^>]*fill="(#[0-9A-Fa-f]+)"/) || [])[1]
  let body = raw.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s+/g, ' ').replace(/fill="#(0A0A08|000000)"/g, 'style="fill:var(--ink)"')
  if (rootFill) body = /^#0+$/.test(rootFill) ? `<g style="fill:var(--ink)">${body}</g>` : `<g fill="${rootFill}">${body}</g>`
  glyphSrc[k] = { vb, body }
}

// ---------- shared stylesheet (identical in every scheme, so inlining several on one page is harmless) ----------
const agentCss = Object.entries(AG).map(([id, a]) => `.ap-scheme .f-${id}{fill:var(--agent-${id},${a.b})}.ap-scheme .w-${id}{fill:var(--agent-${id}-wash,${a.w})}.ap-scheme .t-${id}{fill:var(--agent-${id}-tint,${a.t})}.ap-scheme .i-${id}{fill:var(--agent-${id}-ink,${a.i})}.ap-scheme .s-${id}{stroke:var(--agent-${id},${a.b})}`).join('')
const PLAY = (sel, kf, t, ease) => `.ap-scheme.is-playing ${sel}{animation:${kf} var(--t,${t}ms) ${ease} var(--d,0ms) both}`
const BASE = `.ap-scheme{--c:var(--ap-surface-2,#FFFFFF);--ln:var(--ap-line,#D6DAE0);--l2:var(--ap-surface-3,#EAECEF);--well:var(--ap-grey-05,#F5F5F7);--ink:var(--ap-ink,#344563);--ink2:var(--ap-ink-2,#5D6A82);--dk:var(--ap-grey-150,#212E44);--e:cubic-bezier(.23,1,.32,1);--em:cubic-bezier(.77,0,.175,1);--sp:cubic-bezier(.34,1.56,.64,1);font-family:var(--ap-font,'Averta',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif);overflow:visible}
.ap-navy .ap-scheme{--c:#1B2538;--ln:rgba(214,218,224,.14);--l2:#232F45;--well:#232F45;--ink:#EAECEF;--ink2:#AEB5C1;--dk:#EAECEF}
.ap-scheme .c{fill:var(--c);stroke:var(--ln);stroke-width:1}.ap-scheme .cw{fill:var(--well)}.ap-scheme .l1{fill:var(--ln)}.ap-scheme .l2{fill:var(--l2)}.ap-scheme .wb{fill:var(--c)}
.ap-scheme .hl{fill:none;stroke:var(--ln);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ap-scheme .dash{stroke-dasharray:2 7}.ap-scheme .plan{fill:none;stroke:var(--ap-grey-40,#AEB5C1);stroke-width:2;stroke-dasharray:6 6;stroke-linecap:round}
.ap-scheme .wr{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ap-scheme .tk{fill:none;stroke:#FFFFFF;stroke-linecap:round;stroke-linejoin:round}
.ap-scheme .tx{fill:var(--ink);font-weight:600}.ap-scheme .tm{fill:var(--ink2);font-family:var(--ap-font-mono,ui-monospace,'SF Mono',Menlo,monospace);font-weight:500}
.ap-scheme .f-ink{fill:var(--ink)}.ap-scheme .s-ink{stroke:var(--ink)}.ap-scheme .dk{fill:var(--dk)}.ap-scheme .ok{fill:var(--ap-green-100,#45B854)}.ap-scheme .s-ok{stroke:var(--ap-green-100,#45B854)}.ap-scheme .red{fill:var(--ap-red,#E81313)}
.ap-scheme .cta{fill:var(--ap-orange,#FF6726)}.ap-scheme .cta-t{fill:var(--ap-orange-label,#FFFFFF);font-weight:600}.ap-scheme .ctl-s{stroke:var(--ap-blue,#178DFE)}.ap-scheme .ctl-t{fill:var(--ap-blue-ink,#0E72D6);font-weight:600}
.ap-scheme .p-ok{fill:var(--ap-green-wash,#ECF7ED)}.ap-scheme .p-ok-t{fill:var(--ap-green,#0F821D);font-weight:600}.ap-scheme .s-warn{stroke:var(--ap-amber,#A66200)}
.ap-navy .ap-scheme .p-ok{fill:#232F45}.ap-navy .ap-scheme .p-ok-t{fill:#EAECEF}
${agentCss}
.ap-scheme [class*="i-"]{font-weight:600}.ap-scheme .gone{opacity:0}.ap-scheme .dim{opacity:.4}
.ap-scheme :is(.a-in,.a-pop,.a-write,.a-grow,.a-down,.a-press,.a-bump,.a-ping,.a-thru,.a-fly,.a-away,.a-shrink,.a-move,.sg){transform-box:fill-box;transform-origin:50% 50%}
.ap-scheme .a-write{transform-origin:0 50%}.ap-scheme .a-grow{transform-origin:50% 100%}.ap-scheme .a-down{transform-origin:50% 0}
.ap-scheme .sg-nova-b{transform-origin:17% 94%}.ap-scheme .sg-sage-f{transform-origin:0 100%}
@media (prefers-reduced-motion:no-preference){
${PLAY('.a-in', 'sc-in', 520, 'var(--e)')}
${PLAY('.a-fade', 'sc-fade', 500, 'var(--e)')}
${PLAY('.a-pop', 'sc-pop', 480, 'var(--sp)')}
${PLAY('.a-draw', 'sc-draw', 600, 'var(--e)')}
${PLAY('.a-write', 'sc-write', 420, 'var(--e)')}
${PLAY('.a-grow', 'sc-grow', 520, 'var(--e)')}
${PLAY('.a-down', 'sc-down', 480, 'var(--e)')}
${PLAY('.a-press', 'sc-press', 260, 'var(--e)')}
${PLAY('.a-bump', 'sc-bump', 420, 'var(--e)')}
${PLAY('.a-ping', 'sc-ping', 900, 'var(--e)')}
${PLAY('.a-thru', 'sc-thru', 900, 'var(--em)')}
${PLAY('.a-fly', 'sc-fly', 760, 'var(--em)')}
${PLAY('.a-move', 'sc-move', 700, 'var(--em)')}
${PLAY('.a-away', 'sc-away', 520, 'var(--em)')}
${PLAY('.a-shrink', 'sc-shrink', 360, 'var(--e)')}
${PLAY('.a-out', 'sc-out', 300, 'var(--e)')}
${PLAY('.a-dim', 'sc-dim', 500, 'var(--e)')}
${PLAY('.a-shut', 'sc-shut', 420, 'var(--sp)')}
.ap-scheme.is-playing .a-win{animation:sc-show var(--t,400ms) var(--e) var(--d,0ms) both,sc-out 300ms var(--e) var(--x,0ms) forwards}
.ap-scheme.is-playing .sg-nova-b{animation:sc-pop 480ms var(--sp) var(--d) both}
.ap-scheme.is-playing .sg-atlas-t{animation:sc-draw 560ms var(--e) var(--d) both}.ap-scheme.is-playing .sg-atlas-p{animation:sc-sg-fly 760ms var(--e) calc(var(--d) + 220ms) both}
.ap-scheme.is-playing .sg-iris-l{animation:sc-sg-focus 900ms var(--e) var(--d) both}
.ap-scheme.is-playing .sg-echo-o{animation:sc-pop 360ms var(--sp) var(--d) both}.ap-scheme.is-playing .sg-echo-r1{animation:sc-sg-wave 560ms var(--e) calc(var(--d) + 160ms) both}.ap-scheme.is-playing .sg-echo-r2{animation:sc-sg-wave 600ms var(--e) calc(var(--d) + 320ms) both}
.ap-scheme.is-playing .sg-sage-s{animation:sc-draw 420ms var(--e) var(--d) both}.ap-scheme.is-playing .sg-sage-f{animation:sc-pop 620ms var(--sp) calc(var(--d) + 200ms) both}
.ap-scheme.is-playing .sg-juno-c{animation:sc-sg-close 520ms var(--e) var(--d) both}.ap-scheme.is-playing .sg-juno-p{animation:sc-pop 420ms var(--sp) calc(var(--d) + 380ms) both}
.ap-scheme.is-playing .sg-claire-r{animation:sc-draw 560ms var(--e) var(--d) both}.ap-scheme.is-playing .sg-claire-t{animation:sc-draw 340ms var(--e) calc(var(--d) + 520ms) both}
}
@keyframes sc-in{from{opacity:0;transform:translateY(8px)}}@keyframes sc-fade{from{opacity:0}}@keyframes sc-show{from{opacity:0}to{opacity:1}}@keyframes sc-out{from{opacity:1}to{opacity:0}}@keyframes sc-dim{from{opacity:1}}
@keyframes sc-pop{from{opacity:0;transform:scale(.4)}}@keyframes sc-draw{0%{stroke-dasharray:1;stroke-dashoffset:1;opacity:0}.1%{opacity:1}100%{stroke-dasharray:1;stroke-dashoffset:0;opacity:1}}
@keyframes sc-write{from{transform:scaleX(0)}}@keyframes sc-grow{from{transform:scaleY(0)}}@keyframes sc-down{from{opacity:0;transform:scaleY(.2)}}
@keyframes sc-press{0%,100%{transform:none}45%{transform:scale(.96)}}@keyframes sc-bump{0%,100%{transform:none}40%{transform:scale(1.08)}}
@keyframes sc-ping{0%{opacity:0;transform:scale(.5)}25%{opacity:1}100%{opacity:0;transform:scale(1.7)}}
@keyframes sc-thru{0%{opacity:0;transform:translate(var(--fx,0),var(--fy,0))}15%{opacity:1}80%{opacity:1;transform:none}100%{opacity:0;transform:scale(.4)}}
@keyframes sc-fly{from{opacity:0;transform:translate(var(--fx,0),var(--fy,0)) scale(var(--s,1))}30%{opacity:1}to{opacity:1;transform:none}}
@keyframes sc-move{from{transform:translate(var(--fx,0),var(--fy,0))}}@keyframes sc-away{from{opacity:1;transform:none}to{opacity:0;transform:translate(var(--fx,0),var(--fy,0))}}
@keyframes sc-shrink{from{opacity:1;transform:none}to{opacity:0;transform:scale(.3)}}@keyframes sc-shut{from{transform:translateY(-4px)}}
@keyframes sc-sg-fly{from{opacity:0;transform:translate(-7px,7px) scale(.6) rotate(-14deg)}60%{opacity:1;transform:translate(1px,-1px)}to{opacity:1;transform:none}}
@keyframes sc-sg-focus{from{opacity:0;transform:scale(.72) rotate(-110deg)}45%{opacity:1}to{transform:none}}
@keyframes sc-sg-wave{from{opacity:0;transform:scale(.45)}to{opacity:1;transform:none}}@keyframes sc-sg-close{from{opacity:0;transform:scale(1.3)}to{opacity:1;transform:none}}`

// ---------- helpers ----------
const n = v => Math.round(v * 10) / 10
// style="--d:…;--t:…" from an object: numbers are ms, except --fx/--fy (px); extra = more declarations
const st = (o, extra = '') => { const e = Object.entries(o).filter(([, v]) => v != null).map(([k, v]) => `--${k}:${typeof v === 'number' ? (/^f[xy]$/.test(k) ? v + 'px' : v + 'ms') : v}`); if (extra) e.push(extra); return e.length ? ` style="${e.join(';')}"` : '' }
const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// text width estimate for Averta 600, good to a few units: sizes pills and buttons around their labels
const tw = (str, size) => { let u = 0; for (const c of String(str)) u += /[MW]/.test(c) ? .86 : /[A-Z€#@%&?]/.test(c) ? .64 : /[0-9]/.test(c) ? .58 : /[mw]/.test(c) ? .82 : /[iljtf'’.,:;!|·( )]/.test(c) ? .29 : .53; return u * size }
// a stepped thumb or knob: seq = [[ms, xOffset], …]; holds between steps, 380ms moves
const steps = (name, seq, total, move = 380) => {
  const f = [`0%{transform:translateX(${seq[0][1]}px)}`]
  seq.slice(1).forEach(([t, x], i) => f.push(`${(t / total * 100).toFixed(2)}%{transform:translateX(${seq[i][1]}px)}${((t + move) / total * 100).toFixed(2)}%{transform:translateX(${x}px)}`))
  return `@keyframes ${name}{${f.join('')}100%{transform:translateX(${seq.at(-1)[1]}px)}}`
}
const rm = css => `@media (prefers-reduced-motion:no-preference){${css}}`
const hair = (x1, y, x2) => `<path class="hl" d="M${x1} ${y + .5}H${x2}" style="stroke-width:1"/>`

const SC = []
function S(name, w, hh, group, title, line, build) {
  const used = new Set()
  const s = name
  const h = {
    g: (cls, vars, inner) => `<g class="${cls}"${st(vars || {})}>${inner}</g>`,
    card: (x, y, w, hh, o = {}) => o.cls ? `<rect class="${o.cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(hh)}" rx="${o.r ?? 12}"/>` : `<rect class="c" x="${n(x) + .5}" y="${n(y) + .5}" width="${n(w) - 1}" height="${n(hh) - 1}" rx="${o.r ?? 12}"/>`,
    bar: (x, y, w, cls = 'l2', o = {}) => `<rect class="${cls}${o.a ? ' ' + o.a : ''}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${o.h || 8}" rx="${(o.h || 8) / 2}"${st(o.v || {})}/>`,
    // skeleton text: first line grey-20, the next grey-10; o.write = start ms to write them in
    lines: (x, y, ws, o = {}) => ws.map((w, i) => h.bar(x, y + i * (o.gap || 16), w, o.wash ? 'wb' : i === 0 && !o.flat ? 'l1' : 'l2', o.write != null ? { a: 'a-write', v: { d: o.write + i * (o.step || 90) } } : {})).join(''),
    txt: (x, y, str, size = 18, cls = 'tx', anchor) => `<text class="${cls}" x="${n(x)}" y="${n(y)}" font-size="${size}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(str)}</text>`,
    mark: (id, x, y, size, o = {}) => `<g transform="translate(${n(x)} ${n(y)}) scale(${+(size / 24).toFixed(4)})">` + MP[id].map(p =>
      `<path class="${p.line ? 'wr s-' + id : 'f-' + id}${o.sig != null ? ` sg sg-${id}-${p.k}` : ''}" d="${p.d}"${p.line ? ' pathLength="1"' : ' fill-rule="evenodd"'}${o.sig != null ? ` style="--d:${o.sig}ms"` : ''}/>`).join('') + '</g>',
    // the agent on its wash tile: radius 25%, mark at 60%
    tile: (id, x, y, size = 40, o = {}) => h.g(o.cls ?? (o.sig != null ? 'a-pop' : ''), o.v ?? (o.sig != null ? { d: Math.max(0, o.sig - 120) } : {}), `<rect class="w-${id}" x="${n(x)}" y="${n(y)}" width="${size}" height="${size}" rx="${size / 4}"/>` + h.mark(id, x + size * .2, y + size * .2, size * .6, o)),
    // 2u connector in the agent's colour, drawn, with a 3u end dot
    wire: (id, d, end, o = {}) => `<path class="wr s-${id} a-draw" pathLength="1" d="${d}"${st({ d: o.d ?? 0, t: o.t ?? 600 })}/>` + (end ? `<circle class="f-${id} a-pop" cx="${n(end[0])}" cy="${n(end[1])}" r="3"${st({ d: (o.d ?? 0) + (o.t ?? 600) - 80, t: 320 })}/>` : ''),
    glyph: (net, x, y, size) => { used.add(net); return `<use href="#${s}-g-${net}" x="${n(x)}" y="${n(y)}" width="${size}" height="${size}"><title>${NET_NAMES[net]}</title></use>` },
    tick: (cx, cy, r, d) => h.g('a-pop', { d, t: 460 }, `<circle class="ok" cx="${n(cx)}" cy="${n(cy)}" r="${r}"/><path class="tk a-draw" pathLength="1" d="M${n(cx - r * .4)} ${n(cy + r * .02)}L${n(cx - r * .1)} ${n(cy + r * .32)}L${n(cx + r * .42)} ${n(cy - r * .3)}"${st({ d: d + 180, t: 360 }, `stroke-width:${n(Math.max(2, r * .16))}`)}/>`),
    chk: (cx, cy, k = 1, cls = 's-ok') => `<path class="wr ${cls}" d="M${n(cx - 5 * k)} ${n(cy)}L${n(cx - 1.5 * k)} ${n(cy + 3.5 * k)}L${n(cx + 5.5 * k)} ${n(cy - 4 * k)}" style="stroke-width:${n(2 * k)}"/>`,
    lock: (cx, cy, k = 1, o = {}) => `<g transform="translate(${n(cx)} ${n(cy)}) scale(${k})"><path class="wr s-ink${o.d != null ? ' a-shut' : ''}" d="M-4.5 -1V-4.5a4.5 4.5 0 0 1 9 0V-1"${o.d != null ? st({ d: o.d }) : ''}/><rect class="f-ink" x="-7" y="-1.5" width="14" height="11" rx="3"/></g>`,
    count: (x, y, num, o = {}) => { const w = Math.max(28, tw(num, 16) + 18); return h.g(o.a || '', o.v, `<rect class="l2" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="28" rx="14"/>` + h.txt(x + w / 2, y + 19.5, num, 16, 'tx', 'middle')) },
    // status pill: kind n (neutral) | ok | an agent id (wash + ink); no border
    pill: (x, y, label, kind = 'n', o = {}) => {
      const size = o.size || 16, ph = o.h || 32, w = Math.round(tw(label, size) + 28 + (o.icon ? 22 : 0)), x0 = o.mid ? x - w / 2 : o.end ? x - w : x
      const fill = kind === 'n' ? 'l2' : kind === 'ok' ? 'p-ok' : `w-${kind}`, tc = kind === 'n' ? 'tx' : kind === 'ok' ? 'p-ok-t' : `i-${kind}`
      const ic = o.icon === 'tick' ? h.chk(x0 + 21, y + ph / 2, .9, kind === 'ok' ? 's-ok' : 's-ink') : o.icon === 'lock' ? h.lock(x0 + 21, y + ph / 2 - 3, .85) : ''
      return h.g(o.a || '', o.v, `<rect class="${fill}" x="${n(x0)}" y="${n(y)}" width="${w}" height="${ph}" rx="${ph / 2}"/>${ic}<text class="${tc}" x="${n(x0 + 14 + (o.icon ? 22 : 0))}" y="${n(y + ph / 2 + size * .35)}" font-size="${size}">${esc(label)}</text>`)
    },
    // the one orange button; o.press = ms when it is pressed
    btn: (x, y, label, o = {}) => {
      const size = o.size || 16, bh = o.h || 40, w = Math.round(tw(label, size) + 40), x0 = o.mid ? x - w / 2 : o.end ? x - w : x
      return h.g(`${o.a || ''}${o.press != null ? ' a-press' : ''}`, o.press != null ? { d: o.press } : o.v, `<rect class="cta" x="${n(x0)}" y="${n(y)}" width="${w}" height="${bh}" rx="10"/>` + h.txt(x0 + w / 2, y + bh / 2 + size * .35, label, size, 'cta-t', 'middle'))
    },
    // the one blue control: a segmented switch; the thumb (class o.thumb) is animated by the scheme's own keyframes
    seg: (x, y, labels, at, o = {}) => {
      const sw = o.sw || 100, sh = o.h || 44, w = labels.length * sw + 8
      return `<rect class="cw" x="${n(x)}" y="${n(y)}" width="${w}" height="${sh + 8}" rx="14"/><rect class="hl" x="${n(x + .5)}" y="${n(y + .5)}" width="${w - 1}" height="${sh + 7}" rx="14" style="stroke-width:1"/>` +
        `<g class="${o.thumb || ''}"><rect class="c ctl-s" x="${n(x + 5 + at * sw)}" y="${n(y + 5)}" width="${sw - 2}" height="${sh - 2}" rx="10" style="stroke-width:2"/></g>` +
        labels.map((l, i) => h.txt(x + 4 + i * sw + sw / 2, y + 4 + sh / 2 + 5.6, l, o.size || 16, 'tx', 'middle')).join('')
    },
    // the person who decides
    you: (x, y, o = {}) => h.g(o.a || '', o.v, `<rect class="c" x="${n(x) + .5}" y="${n(y) + .5}" width="71" height="39" rx="19.5"/>` + h.txt(x + 36, y + 25.5, 'You', 16, 'tx', 'middle')),
    book: (x, y) => `<rect class="wr s-ink" x="${x}" y="${y}" width="18" height="22" rx="3"/><path class="wr s-ink" d="M${x + 5} ${y + 7}H${x + 13}M${x + 5} ${y + 12}H${x + 11}"/>`,
    dots: (x, y, w, hh) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="url(#${s}-dots)" class="a-fade"${st({ t: 900 })}/>`,
    // a skeleton item from a channel: glyph + one bar
    item: (net, x, y, w = 84, ih = 36) => h.card(x, y, w, ih, { r: 10 }) + h.glyph(net, x + 10, y + ih / 2 - 9, 18) + h.bar(x + 36, y + ih / 2 - 4, w - 50, 'l1'),
  }
  const { body, css = '' } = build(h)
  const sym = [...used].map(k => `<symbol id="${s}-g-${k}" viewBox="${glyphSrc[k].vb}">${glyphSrc[k].body}</symbol>`).join('')
  const pat = body.includes(`url(#${s}-dots)`) ? `<pattern id="${s}-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle class="l2" cx="8" cy="8" r="1.1"/></pattern>` : ''
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hh}" class="ap-scene ap-scheme sc-${s}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>` +
    `<style>${BASE}\n${css}</style>` + (sym || pat ? `<defs>${pat}${sym}</defs>` : '') + body + `</svg>\n`
  SC.push({ name, w, h: hh, group, title, line, svg })
}

// =====================================================================================================
// SITE
// =====================================================================================================

S('hero-desk', 1200, 720, 'Site', 'Six agents work through the night around your Desk; three items reach Needs you', 'Needs you · 3', h => {
  const D = { x: 420, y: 72, w: 360, h: 576 }, T = 64, rx = D.x + 16, rw = D.w - 32
  const rowY = [D.y + 92, D.y + 168, D.y + 244], bY = D.y + 348, hY = D.y + 470
  const pos = { nova: ['L', 176], atlas: ['L', 360], iris: ['L', 544], echo: ['R', 176], sage: ['R', 360], juno: ['R', 544] }
  const tgt = { nova: [D.x, rowY[0] + 30], atlas: [D.x, rowY[1] + 30], iris: [D.x, bY + 44], echo: [D.x + D.w, rowY[2] + 30], sage: [D.x + D.w, hY + 24], juno: [D.x + D.w, hY + 72] }
  let items = '', tiles = '', wires = ''
  IDS.forEach((id, i) => {
    const [sd, cy] = pos[id], tx = sd === 'L' ? 196 : 940, cx = tx + T / 2
    for (let j = 0; j < 2; j++) {
      const d = 420 + i * 110 + j * 460
      items += `<g class="a-thru gone"${st({ d, t: 1000, fx: sd === 'L' ? -150 : 150, fy: j ? 64 : -64 })}>${h.item(NET8[(i * 2 + j) % 8], cx - 42, cy - 18)}</g>`
    }
    tiles += h.g('a-bump', { d: 1240 + i * 110 }, h.tile(id, tx, cy - T / 2, T, { cls: 'a-pop', v: { d: 150 + i * 60 }, sig: 360 + i * 90 }))
    const [ex, ey] = tgt[id], x0 = sd === 'L' ? tx + T : tx, mx = (x0 + ex) / 2
    wires += h.wire(id, `M${x0} ${cy}C${mx} ${cy} ${mx} ${ey} ${ex} ${ey}`, [ex, ey], { d: 1900 + i * 110, t: 640 })
  })
  const head = h.txt(rx + 8, D.y + 44, 'Needs you', 20) + h.bar(D.x + D.w - 132, D.y + 36, 48, 'l2') + h.bar(D.x + D.w - 72, D.y + 36, 48, 'l2') + hair(D.x, D.y + 68, D.x + D.w)
  const rows = ['nova', 'atlas', 'echo'].map((id, k) => h.g('a-in', { d: 2450 + [0, 110, 330][k] }, h.card(rx, rowY[k], rw, 60) + h.tile(id, rx + 14, rowY[k] + 14, 32) + h.lines(rx + 60, rowY[k] + 18, [[150, 120, 170][k], [96, 120, 80][k]]))).join('')
  const brief = hair(D.x, bY - 21, D.x + D.w) + h.card(rx, bY, rw, 88, { cls: 'cw' }) + h.tile('iris', rx + 16, bY + 24, 40) +
    h.lines(rx + 70, bY + 32, [124, 84], { write: 2700 }) + [20, 32, 24, 44].map((bh, j) => `<rect class="${j === 3 ? 'f-iris' : 't-iris'} a-grow" x="${rx + rw - 92 + j * 20}" y="${bY + 68 - bh}" width="12" height="${bh}" rx="3"${st({ d: 2850 + j * 70 })}/>`).join('')
  const handled = hair(D.x, hY - 21, D.x + D.w) + IDS.map((id, k) => {
    const x = rx + 8 + (k > 2 ? rw / 2 : 0), y = hY + (k % 3) * 34
    return h.g('a-fade', { d: 2500 + k * 110 }, `<circle class="f-${id}" cx="${x + 5}" cy="${y + 8}" r="5"/>` + h.bar(x + 18, y + 4, 88, 'l2') + h.chk(x + 128, y + 8, .8))
  }).join('')
  const body = h.dots(48, 48, 1104, 624) + items + h.g('a-in', { t: 640 }, h.card(D.x, D.y, D.w, D.h, { r: 16 }) + head) +
    h.count(rx + 8 + tw('Needs you', 20) + 10, D.y + 25, '3', { a: 'a-pop', v: { d: 3500 } }) + wires + rows + brief + handled + tiles
  return { body }
})

S('before-after', 960, 540, 'Site', 'Before: eight tabs open at once. After: one Desk that brings you three decisions', '8 tabs · 3 decisions', h => {
  let tabs = ''
  for (let k = 0; k < 8; k++) {
    const x = 64 + k * 22, y = 84 + k * 24
    tabs += h.g('a-in', { d: 100 + k * 90 }, h.card(x, y, 248, 168) + h.glyph(NET8[k], x + 14, y + 12, 18) + h.bar(x + 42, y + 17, 72, 'l1') + `<circle class="red" cx="${x + 226}" cy="${y + 21}" r="5"/>` +
      hair(x, y + 42, x + 248) + h.lines(x + 14, y + 58, [196, 160, 180, 120], { flat: true }))
  }
  const clock = `<circle class="wr s-ink" cx="412" cy="84" r="22"/><path class="wr s-ink cl-hand" d="M412 84V68"/><path class="wr s-ink" d="M412 84H422"/>`
  const left = h.g('a-dim dim', { d: 3000, t: 700 }, tabs + clock) + h.txt(64, 492, '8 tabs', 18)
  const R = { x: 528, y: 96, w: 384, h: 324 }
  const right = h.g('a-in', { d: 2600, t: 640 }, h.card(R.x, R.y, R.w, R.h, { r: 16 }) + IDS.map((id, k) => h.mark(id, R.x + 24 + k * 36, R.y + 18, 24, { sig: 2800 + k * 70 })).join('') + hair(R.x, R.y + 60, R.x + R.w)) +
    ['nova', 'atlas', 'echo'].map((id, k) => h.g('a-in', { d: 3000 + k * 120 }, h.card(R.x + 16, R.y + 80 + k * 76, R.w - 32, 60) + h.tile(id, R.x + 30, R.y + 94 + k * 76, 32) + h.lines(R.x + 76, R.y + 98 + k * 76, [[170, 140, 190][k], [100, 120, 80][k]]))).join('') +
    h.tick(R.x + R.w - 4, R.y + 4, 18, 3600) + h.g('a-fade', { d: 2700 }, h.txt(R.x, 492, '3 decisions', 18))
  const css = `.sc-before-after .cl-hand{transform-box:view-box;transform-origin:412px 84px}` + rm(`.sc-before-after.is-playing .cl-hand{animation:sc-ba-spin 2400ms cubic-bezier(.45,0,.55,1) 500ms both}`) + `@keyframes sc-ba-spin{from{transform:rotate(-360deg)}}`
  return { body: `<path class="hl" d="M480 72V468" style="stroke-width:1"/>` + left + right, css }
})

S('networks', 720, 540, 'Site', 'Eight networks feed one Desk: Instagram, TikTok, LinkedIn, Facebook, YouTube, X, Google Reviews and Trustpilot', 'One Desk', h => {
  const C = [360, 270], HW = 120, HH = 64
  const pts = NET8.map((net, k) => { const a = (-90 + 22.5 + 45 * k) * Math.PI / 180; return [net, C[0] + 280 * Math.cos(a), C[1] + 196 * Math.sin(a)] })
  const edge = (x, y) => { const dx = x - C[0], dy = y - C[1], t = Math.min(HW / Math.abs(dx || 1e-3), HH / Math.abs(dy || 1e-3)); return [C[0] + dx * t, C[1] + dy * t] }
  const lines = pts.map(([, x, y], k) => { const [ex, ey] = edge(x, y), r = 30 / Math.hypot(x - ex, y - ey); return `<path class="hl a-draw" pathLength="1" d="M${n(x + (ex - x) * r)} ${n(y + (ey - y) * r)}L${n(ex)} ${n(ey)}"${st({ d: 600 + k * 60 })}/>` }).join('')
  const dots = pts.map(([, x, y], k) => { const [ex, ey] = edge(x, y); return `<circle class="f-${IDS[k % 6]} a-thru gone" cx="${n(ex)}" cy="${n(ey)}" r="5"${st({ d: 1300 + k * 140, t: 800, fx: n(x - ex), fy: n(y - ey) })}/>` }).join('')
  const nodes = pts.map(([net, x, y], k) => h.g('a-pop', { d: 150 + k * 60 }, `<circle class="c" cx="${n(x)}" cy="${n(y)}" r="30"/>` + h.glyph(net, x - 14, y - 14, 28))).join('')
  const hub = h.g('a-in', { t: 600 }, h.card(C[0] - HW, C[1] - HH, HW * 2, HH * 2, { r: 16 }) + h.txt(C[0], C[1] + 38, 'One Desk', 19, 'tx', 'middle')) +
    IDS.map((id, k) => h.mark(id, C[0] - 102 + k * 36, C[1] - 34, 24, { sig: 2600 + k * 90 })).join('')
  return { body: lines + dots + nodes + hub }
})

S('roles', 720, 540, 'Site', 'Agents route work to the right person: the social media lead, the head of brand, and the people on a small team', 'You · Claire · L · Y', h => {
  const TX = k => 210 + k * 52, TY = 48
  const team = IDS.map((id, k) => h.tile(id, TX(k), TY, 40, { sig: 200 + k * 80 })).join('')
  const cols = [40, 260, 480]
  const routes = [[0, 'nova', -18], [0, 'atlas', 18], [1, 'iris', -18], [1, 'echo', 18], [2, 'sage', -18], [2, 'juno', 18]] // in department order, so no line crosses another
  const wires = routes.map(([c, id, off], i) => { const sx = TX(IDS.indexOf(id)) + 20, ex = cols[c] + 100 + off; return h.wire(id, `M${sx} ${TY + 44}C${sx} 132 ${ex} 128 ${ex} 164`, [ex, 167], { d: 900 + i * 90, t: 520 }) }).join('')
  const node = [
    h.you(cols[0] + 64, 196),
    h.tile('claire', cols[1] + 76, 192, 48),
    ['L', 'Y'].map((l, k) => `<circle class="l2" cx="${cols[2] + 78 + k * 44}" cy="216" r="20"/>` + h.txt(cols[2] + 78 + k * 44, 222, l, 16, 'tx', 'middle')).join(''),
  ]
  const land = [['nova', 'atlas'], ['iris', 'echo'], ['sage', 'juno']]
  let rows = '', w = 0
  cols.forEach((x, c) => {
    rows += h.g('a-in', { d: 300 + c * 80 }, h.card(x, 168, 200, 288, { r: 16 }) + node[c] + hair(x, 260, x + 200))
    land[c].forEach((id, r) => {
      const ax = TX(IDS.indexOf(id)) + 20, cy = 304 + r * 64
      rows += `<rect class="hl dash" x="${x + 17}" y="${cy - 23}" width="166" height="46" rx="10"/>` + h.g('a-fly', { d: 1300 + w * 200, t: 820, fx: n(ax - x - 100), fy: n(TY + 20 - cy), s: .25 }, h.card(x + 16, cy - 24, 168, 48, { r: 10 }) + `<circle class="f-${id}" cx="${x + 34}" cy="${cy}" r="5"/>` + h.lines(x + 50, cy - 11, [[100, 80][r], [60, 90][r]], { gap: 14 }))
      w++
    })
  })
  return { body: wires + team + rows }
})

S('governance', 720, 540, 'Site', 'The six agents work inside their limits; when Nova reaches a locked action it stops at the line and goes to you and Claire', 'You · Always you', h => {
  // vertically centred: the zone holds the team, the line sits on its edge, the decision waits on the right at the lock's height
  const LY = 270
  const zone = `<rect class="hl dash a-fade" x="41" y="97" width="398" height="346" rx="28"${st({ t: 700 })}/>`
  const tiles = IDS.map((id, i) => h.tile(id, 92 + (i % 3) * 112, 156 + Math.floor(i / 3) * 140, 56, { cls: 'a-pop', v: { d: 150 + i * 60 }, sig: i === 0 ? 700 : undefined })).join('')
  const caps = [72, 232].map((x, k) => h.g('a-in', { d: 500 + k * 100 }, `<rect class="c" x="${x + .5}" y="80.5" width="135" height="31" rx="15.5"/>` + h.mark('nova', x + 12, 88, 16) + h.bar(x + 38, 92, 80, 'l2')) + h.bar(x + 38, 92, [56, 40][k], 'f-nova a-write', { v: { d: 800 + k * 100 } })).join('')
  const lock = h.g('a-pop', { d: 1900 }, `<circle class="c" cx="440" cy="${LY}" r="18"/>`) + h.lock(440, LY - 3, 1.1, { d: 2000 })
  const route = `<path class="hl dash a-fade" d="M458 ${LY}H487"${st({ d: 2300 })}/>`
  const top = h.you(488, 178, { a: 'a-pop', v: { d: 300 } }) + h.tile('claire', 576, 174, 48, { cls: 'a-pop', v: { d: 380 } }) +
    h.g('a-fade', { d: 3300 }, h.card(488, LY - 24, 192, 48, { r: 10 }) + `<circle class="f-nova" cx="508" cy="${LY}" r="5"/>` + h.lines(524, LY - 4, [120])) + h.pill(488, LY + 42, 'Always you', 'n', { icon: 'lock', a: 'a-pop', v: { d: 3500 } })
  const trav = `<g class="tv">${h.card(476, LY - 20, 48, 40, { r: 10 })}${h.bar(486, LY - 4, 28, 'l1')}</g>`
  const css = `.sc-governance .tv{opacity:0;transform-box:fill-box}` + rm(`.sc-governance.is-playing .tv{animation:sc-gv-tv 2600ms var(--em) 900ms both}`) +
    `@keyframes sc-gv-tv{0%{opacity:0;transform:translate(-380px,-86px)}10%{opacity:1;transform:translate(-380px,-86px)}42%{transform:translate(-100px,0)}62%{transform:translate(-100px,0)}92%{opacity:1;transform:none}100%{opacity:0;transform:none}}`
  return { body: zone + caps + tiles + route + lock + top + trav, css }
})

// =====================================================================================================
// THE DESK
// =====================================================================================================

S('desk-triage', 720, 540, 'Desk', 'Nine items arrive; six go to the agents who handle them, three land in Needs you', 'Needs you · 3', h => {
  const IN = { x: 40, y: 40, w: 248, h: 460 }, route = { 0: 'nova', 1: 'echo', 3: 'atlas', 4: 'iris', 6: 'sage', 7: 'juno' }, mine = [2, 5, 8]
  const tx = k => 332 + k * 60, ty = 48
  let items = '', fly = '', rows = ''
  for (let i = 0; i < 9; i++) {
    const y = IN.y + 64 + i * 44, it = h.item(NET8[i % 8], IN.x + 12, y, IN.w - 24, 36), id = route[i]
    if (id) {
      const k = Object.keys(route).indexOf(String(i)), d = 1100 + k * 190, ti = IDS.indexOf(id), dx = IN.x + IN.w - 28
      items += h.g('a-in', { d: 100 + i * 60 }, h.g('a-dim dim', { d: d + 200 }, it)) + `<circle class="f-${id} a-pop" cx="${dx}" cy="${y + 18}" r="5"${st({ d })}/>`
      fly += `<circle class="f-${id} a-thru gone" cx="${tx(ti) + 24}" cy="${ty + 24}" r="5"${st({ d: d + 60, t: 700, fx: n(dx - tx(ti) - 24), fy: n(y + 18 - ty - 24) })}/>`
    } else {
      const j = mine.indexOf(i), d = 2700 + j * 140, ry = 236 + j * 64
      items += `<rect class="hl dash a-fade" x="${IN.x + 13}" y="${y + 1}" width="${IN.w - 26}" height="34" rx="10"${st({ d: d + 200 })}/>` + h.g('a-in', { d: 100 + i * 60 }, h.g('a-out gone', { d: d + 80, t: 200 }, it))
      rows += h.g('a-fly', { d, t: 820, fx: n(IN.x + 12 - 348), fy: n(y - ry) }, h.item(NET8[i % 8], 348, ry, 316, 48))
    }
  }
  const tiles = IDS.map((id, k) => {
    const d = 1100 + Object.values(route).indexOf(id) * 190 + 640
    return h.g('a-bump', { d: d + 200 }, h.tile(id, tx(k), ty, 48, { cls: 'a-pop', v: { d: 200 + k * 60 }, sig: 300 + k * 70 })) + h.bar(tx(k) + 12, ty + 60, 24, `f-${id} a-write`, { h: 4, v: { d: d + 300 } })
  }).join('')
  const box = h.g('a-in', { d: 300 }, h.card(332, 160, 348, 340, { r: 16 }) + h.txt(352, 198, 'Needs you', 19) + hair(332, 216, 680)) + h.count(352 + tw('Needs you', 19) + 10, 178, '3', { a: 'a-pop', v: { d: 3400 } })
  const inbox = h.g('a-in', { t: 600 }, h.card(IN.x, IN.y, IN.w, IN.h, { r: 16 }) + ['instagram', 'tiktok', 'google', 'trustpilot'].map((g, k) => h.glyph(g, IN.x + 16 + k * 28, IN.y + 18, 18)).join('') + hair(IN.x, IN.y + 52, IN.x + IN.w))
  return { body: inbox + box + items + rows + tiles + fly }
})

S('desk-batch', 720, 540, 'Desk', 'Nova gathers four similar replies into one batch; you send the four ready ones at once, the fifth stays with you', 'Send 4 ready', h => {
  const ys = [56, 144, 232, 320]
  const cards = ys.map((y, k) => h.g('a-in', { d: k * 60 }, h.g('a-dim dim', { d: 3000 + k * 60 }, h.card(40, y, 280, 72) + h.tile('nova', 56, y + 16, 40) + h.lines(112, y + 24, [[150, 172, 132, 160][k], [96, 80, 112, 72][k]])))).join('')
  const fifth = h.g('a-in', { d: 300 }, h.card(40, 432, 280, 72) + h.tile('nova', 56, 448, 40) + h.bar(112, 456, 60, 'l1') + h.bar(180, 456, 52, 'l1') + `<path class="wr s-warn" d="M180 470H232"/>` + h.bar(112, 472, 40, 'l2'))
  const wires = ys.map((y, k) => h.wire('nova', `M320 ${y + 36}C362 ${y + 36} 360 ${196 + k * 12} 400 ${196 + k * 12}`, [400, 196 + k * 12], { d: 800 + k * 90, t: 560 })).join('')
  const batch = h.g('a-in', { d: 500 }, `<rect class="c" x="428.5" y="96.5" width="223" height="40" rx="12"/><rect class="c" x="414.5" y="108.5" width="251" height="40" rx="12"/>` + h.card(400, 120, 280, 280, { r: 16 }) +
    h.tile('nova', 424, 144, 56, { sig: 1250 }) + h.lines(496, 160, [140, 96], { write: 1600 }) + h.lines(424, 224, [232, 200], { write: 1800, flat: true }) + [0, 1, 2, 3].map(k => `<rect class="w-nova a-pop" x="${424 + k * 28}" y="276" width="20" height="20" rx="5"${st({ d: 1400 + k * 90 })}/>`).join('') + h.btn(424, 336, 'Send 4 ready', { press: 2600 }))
  return { body: cards + fifth + batch + wires + h.tick(676, 124, 16, 2850) }
})

S('brief', 720, 540, 'Desk', "Six lanes of overnight work feed Iris's morning brief, which writes itself at 07:00", 'Morning brief · 07:00', h => {
  const lanes = IDS.map((id, i) => {
    const y = 104 + i * 64, ty = 196 + i * 26
    return h.g('a-fade', { d: 150 + i * 60 }, `<circle class="f-${id}" cx="52" cy="${y}" r="5"/>` + h.bar(68, y - 20, [56, 72, 48, 64, 52, 60][i], 'l2')) +
      h.wire(id, `M60 ${y}H160C228 ${y} 228 ${ty} 296 ${ty}`, [296, ty], { d: 400 + i * 100, t: 900 })
  }).join('')
  const card = h.g('a-in', { d: 200, t: 600 }, h.card(296, 72, 384, 396, { r: 16 }) + h.txt(384, 108, 'Morning brief', 19) + h.txt(656, 108, '07:00', 16, 'tm', 'end') + hair(296, 144, 680)) +
    h.tile('iris', 320, 88, 48, { sig: 1300 }) + h.lines(320, 168, [300, 264, 196], { write: 1900 }) +
    hair(320, 340, 656) + [44, 60, 52, 76, 40, 96].map((bh, j) => `<rect class="${j === 5 ? 'f-iris' : 't-iris'} a-grow" x="${328 + j * 54}" y="${340 - bh}" width="28" height="${bh}" rx="4"${st({ d: 2400 + j * 80 })}/>`).join('') +
    h.g('a-in', { d: 3100 }, h.card(320, 364, 336, 80, { cls: 'w-iris' }) + h.mark('iris', 340, 392, 24) + h.lines(380, 388, [200, 132], { wash: true }))
  return { body: lanes + card }
})

S('focus-mode', 720, 540, 'Desk', 'Focus mode: one item at a time, cleared from the keyboard: A approves, S snoozes, C sends to Claire', 'A · E · R · S · C', h => {
  const C = { x: 248, y: 124, w: 432, h: 224 }, RY = j => 124 + j * 80
  const content = (id, extra) => h.card(C.x, C.y, C.w, C.h, { r: 16 }) + h.tile(id, C.x + 24, C.y + 24, 48) + h.lines(C.x + 88, C.y + 36, [200, 140]) + h.lines(C.x + 24, C.y + 104, [384, 340, 256], { flat: true }) + h.card(C.x + 24, C.y + 168, 160, 32, { cls: 'cw', r: 10 }) + extra
  const clock = (cx, cy, r = 18) => `<circle class="c" cx="${cx}" cy="${cy}" r="${r}"/><path class="wr s-ink" d="M${cx} ${cy - r * .45}V${cy}L${cx + r * .33} ${cy + r * .22}"/>`
  const keyX = k => 168 + k * 80, KY = 404, press = { 0: 1000, 3: 2300, 4: 3600 }
  const outcome = (j, id, icon, d) => h.g('a-fly', { d, t: 700, fx: n(C.x + C.w / 2 - 124), fy: n(C.y + C.h / 2 - RY(j) - 32), s: .4 }, h.card(40, RY(j), 168, 64) + h.tile(id, 54, RY(j) + 14, 36) + h.bar(102, RY(j) + 28, 44, 'l1') + icon(180, RY(j) + 32))
  const outcomes = outcome(0, 'nova', (x, y) => h.chk(x, y, 1.1), 1500) + outcome(1, 'atlas', (x, y) => clock(x, y, 12), 2800) + outcome(2, 'echo', (x, y) => h.mark('claire', x - 11, y - 11, 22), 4100)
  const keys = ['A', 'E', 'R', 'S', 'C'].map((l, k) => h.g('a-in', { d: 200 + k * 60 }, h.g(press[k] ? 'a-press' : '', press[k] ? { d: press[k] } : {}, h.card(keyX(k), KY, 64, 64, { r: 12 }) + h.bar(keyX(k) + 10, KY + 54, 44, 'l2', { h: 3 }) + h.txt(keyX(k) + 32, KY + 39, l, 22, 'tx', 'middle') +
    (press[k] ? `<rect class="hl ctl-s a-win gone" x="${keyX(k) + .5}" y="${KY + .5}" width="63" height="63" rx="12"${st({ d: press[k], t: 80, x: press[k] + 320 })}/>` : '')))).join('')
  const strips = h.g('a-out gone', { d: 2800 }, `<rect class="c" x="${C.x + 32.5}" y="${C.y + C.h - 4.5}" width="${C.w - 65}" height="24" rx="12"/>`) + h.g('a-out gone', { d: 1500 }, `<rect class="c" x="${C.x + 16.5}" y="${C.y + C.h - 12.5}" width="${C.w - 33}" height="24" rx="12"/>`)
  const c3 = h.g('a-away gone', { d: 4000, fx: 0, fy: -48 }, content('echo', h.tile('claire', C.x + C.w - 60, C.y + 20, 40, { cls: 'a-pop', v: { d: 3700 } })))
  const c2 = h.g('a-away gone', { d: 2700, fx: 0, fy: 48 }, content('atlas', h.g('a-pop', { d: 2400 }, clock(C.x + C.w - 40, C.y + 40))))
  const c1 = h.g('a-away gone', { d: 1400, fx: -120, fy: 0 }, content('nova', h.tick(C.x + C.w - 40, C.y + 40, 18, 1100)))
  const empty = h.g('a-fade', { d: 4400 }, `<rect class="hl dash" x="${C.x + 1}" y="${C.y + 1}" width="${C.w - 2}" height="${C.h - 2}" rx="16"/>`) + h.tick(C.x + C.w / 2, C.y + C.h / 2, 22, 4600)
  const cx = 40 + Math.round(tw('Needs you', 19)) + 10
  const count = h.g('a-in', {}, h.txt(40, 103, 'Needs you', 19)) + [['3', 0, 1500], ['2', 1500, 2800], ['1', 2800, 4100]].map(([v, d, x]) => `<g class="a-win gone"${st({ d, t: 200, x })}>${h.count(cx, 82, v)}</g>`).join('') + h.g('a-fade', { d: 4100, t: 300 }, h.count(cx, 82, '0'))
  return { body: count + h.g('a-in', {}, strips) + c3 + c2 + c1 + empty + keys + outcomes }
})

// =====================================================================================================
// AUTONOMY
// =====================================================================================================

// Page hooks (index.html drives this scheme from a real Suggest · Draft · Act control): .th (switch thumb), .kn (Nova's
// knob), .ad-sug (the suggestion outline), .ad-draft (the draft), .ad-appr (the confirm shape), .ad-sent (tick + Sent).
S('autonomy-dial', 720, 540, 'Autonomy', "Each agent action is set to Suggest, Draft or Act; Nova's complaint replies move from a suggestion to a draft to sent", 'Suggest · Draft · Act', h => {
  const stops = [132, 212, 292], fin = { atlas: 1, iris: 1, echo: 2, sage: 0, juno: 1 }, locked = ['atlas', 'sage']
  const board = h.g('a-in', { t: 600 }, h.card(40, 48, 300, 444, { r: 16 }) + h.card(48, 64, 284, 56, { cls: 'cw' })) + IDS.map((id, i) => {
    const y = 72 + i * 68, lk = locked.includes(id)
    return h.g('a-in', { d: 100 + i * 60 }, h.tile(id, 60, y, 40) + `<path class="hl" d="M${stops[0]} ${y + 20}H${lk ? 244 : stops[2]}"/>` + stops.slice(0, lk ? 2 : 3).map(x => `<circle class="l1" cx="${x}" cy="${y + 20}" r="4"/>`).join('') + (lk ? h.lock(292, y + 17, 1.1) : '')) +
      (id === 'nova' ? `<g class="kn"><circle class="f-ink" cx="${stops[2]}" cy="${y + 20}" r="8"/></g>` : `<circle class="f-ink a-move" cx="${stops[fin[id]]}" cy="${y + 20}" r="8"${st({ d: 700 + i * 80, fx: stops[0] - stops[fin[id]], fy: 0 })}/>`)
  }).join('')
  const ctl = h.g('a-in', { d: 200 }, h.seg(380, 48, ['Suggest', 'Draft', 'Act'], 2, { sw: 100, thumb: 'th' }))
  const B = { x: 380, y: 116, w: 300, h: 376 }
  const card = h.g('a-in', { d: 260 }, h.card(B.x, B.y, B.w, B.h, { r: 16 }) + h.tile('nova', B.x + 20, B.y + 20, 40) + h.lines(B.x + 72, B.y + 28, [120, 80]) + hair(B.x, B.y + 80, B.x + B.w)) +
    `<g class="a-win gone ad-sug"${st({ d: 400, x: 1700 })}><rect class="hl dash" x="${B.x + 21}" y="${B.y + 105}" width="258" height="94" rx="16"/>${h.lines(B.x + 44, B.y + 132, [180, 130])}</g>` +
    h.g('a-fade ad-draft', { d: 1800 }, h.card(B.x + 20, B.y + 104, 260, 168, { cls: 'w-nova' }) + h.lines(B.x + 44, B.y + 132, [212, 196, 140], { wash: true })) +
    `<g class="a-win gone ad-appr"${st({ d: 1900, x: 3100 })}><rect class="c" x="${B.x + 20.5}" y="${B.y + 296.5}" width="111" height="39" rx="10"/>${h.bar(B.x + 40, B.y + 312, 72, 'l1')}</g>` +
    `<g class="ad-sent">` + h.tick(B.x + 256, B.y + 112, 16, 3300) + h.pill(B.x + 20, B.y + 300, 'Sent', 'ok', { icon: 'tick', a: 'a-pop', v: { d: 3450 } }) + `</g>`
  const css = `.sc-autonomy-dial .th,.sc-autonomy-dial .kn{transform-box:view-box}` + rm(`.sc-autonomy-dial.is-playing .th{animation:sc-ad-th 3400ms var(--em) both}.sc-autonomy-dial.is-playing .kn{animation:sc-ad-kn 3400ms var(--em) both}`) +
    steps('sc-ad-th', [[0, -200], [1600, -100], [3000, 0]], 3400) + steps('sc-ad-kn', [[0, -160], [1600, -80], [3000, 0]], 3400)
  return { body: board + ctl + card, css }
})

// Pricing: at capacity, an agent drafts instead of acting. No red, no warning icon.
S('capacity', 720, 540, 'Autonomy', "Nova reaches her monthly capacity; her setting moves from Act to Draft and new replies wait as drafts until the 1st", "I'll draft the rest until the 1st.", h => {
  const head = h.tile('nova', 40, 40, 40, { sig: 0 }) + h.g('a-fade', { d: 200 }, h.txt(92, 66, 'Nova', 19, 'i-nova'))
  const meter = h.g('a-in', { d: 100 }, h.bar(40, 108, 640, 'l2', { h: 12 })) + h.bar(40, 108, 640, 'f-nova', { h: 12, a: 'a-write', v: { d: 300, t: 1400 } }) + `<rect class="wb" x="551" y="108" width="2" height="12"/>`
  const ctl = h.g('a-in', { d: 200 }, h.seg(40, 152, ['Suggest', 'Draft', 'Act'], 1, { sw: 110, thumb: 'th' }))
  const xs = [40, 204, 368, 532]
  const cards = xs.map((x, i) => i < 2
    ? h.g('a-in', { d: 300 + i * 60 }, h.card(x, 240, 148, 136) + h.lines(x + 20, 262, [96, 72, 84]) + h.chk(x + 30, 346))
    : h.g('a-in', { d: 2300 + (i - 2) * 150 }, h.card(x, 240, 148, 136, { cls: 'w-nova' }) + h.lines(x + 20, 262, [96, 72, 84], { wash: true }) + h.pill(x + 16, 328, 'Draft', 'nova', { size: 15, h: 30 }))).join('')
  const say = h.g('a-in', { d: 2800 }, h.card(40, 408, 640, 92, { r: 16 }) + h.mark('nova', 64, 430, 24) + h.txt(104, 446, '5,000 conversations this month.', 18) + h.txt(104, 474, "I'll draft the rest until the 1st.", 18))
  const css = `.sc-capacity .th{transform-box:view-box}` + rm(`.sc-capacity.is-playing .th{animation:sc-cap-th 2600ms var(--em) both}`) + steps('sc-cap-th', [[0, 110], [1900, 0]], 2600)
  return { body: head + meter + ctl + cards + say, css }
})

S('promotion', 720, 540, 'Autonomy', 'Nova asks for more autonomy after 46 of 50 complaint replies were approved unchanged; you move her to Act', '46 of 50 approved unchanged', h => {
  const miss = [7, 18, 33, 44], x0 = 166, y0 = 140
  let cells = '', k = 0
  for (let i = 0; i < 50; i++) {
    const x = x0 + (i % 10) * 40, y = y0 + Math.floor(i / 10) * 40
    cells += miss.includes(i) ? `<rect class="c" x="${x + .5}" y="${y + .5}" width="27" height="27" rx="7"/>` : `<rect class="l2" x="${x}" y="${y}" width="28" height="28" rx="7"/><rect class="f-nova a-pop" x="${x}" y="${y}" width="28" height="28" rx="7"${st({ d: 500 + k++ * 30, t: 360 })}/>`
  }
  const head = h.tile('nova', 40, 40, 56, { sig: 2200 }) + h.g('a-fade', { d: 200 }, h.txt(112, 76, '46 of 50 approved unchanged', 20))
  const ctl = h.g('a-in', { d: 2400 }, h.seg(240, 404, ['Draft', 'Act'], 1, { sw: 116, thumb: 'th' }))
  const css = `.sc-promotion .th{transform-box:view-box}` + rm(`.sc-promotion.is-playing .th{animation:sc-pr-th 3700ms var(--em) both}`) + steps('sc-pr-th', [[0, -116], [3200, 0]], 3700)
  return { body: head + h.g('a-fade', { d: 300 }, cells) + ctl + h.tick(512, 430, 16, 3700), css }
})

S('locked', 720, 540, 'Autonomy', 'Locked actions always go to a person: Atlas reaches the line and the post is routed to you', 'Always you', h => {
  const rowAg = ['nova', 'atlas', 'sage', 'juno']
  const card = h.g('a-in', { t: 600 }, h.card(360, 120, 320, 360, { r: 16 }) + h.lock(392, 156, 1.4) + h.txt(416, 164, 'Always you', 19) + hair(360, 196, 680)) +
    rowAg.map((id, j) => h.g('a-in', { d: 200 + j * 70 }, h.card(376, 212 + j * 64, 288, 52) + `<circle class="f-${id}" cx="398" cy="${238 + j * 64}" r="6"/>` + h.lines(416, 226 + j * 64, [[150, 120, 170, 132][j], [96, 80, 110, 72][j]]) + h.lock(640, 236 + j * 64, 1, { d: 900 + j * 150 }))).join('')
  const fence = `<path class="hl a-draw" pathLength="1" d="M312 120V480"${st({ d: 300, t: 700 })}/>`
  const atlas = h.tile('atlas', 56, 248, 64, { sig: 1400 }) + h.wire('atlas', 'M120 280H300', [302, 280], { d: 1900, t: 700 })
  const route = `<path class="hl dash a-fade" d="M302 268C302 160 236 168 236 92"${st({ d: 2700, t: 500 })}/>` + h.you(200, 48, { a: 'a-pop', v: { d: 200 } }) + h.g('a-bump', { d: 3100 }, `<circle class="f-atlas" cx="236" cy="92" r="4"/>`)
  return { body: fence + card + atlas + route }
})

// =====================================================================================================
// TRUST
// =====================================================================================================

S('handoff', 720, 540, 'Trust', 'Echo spots a growing format, hands it to Atlas, and Atlas drafts a post that lands in Needs you', 'Needs you · 2', h => {
  const echo = h.g('a-in', {}, h.card(40, 72, 280, 184, { r: 16 }) + h.lines(112, 100, [120, 72])) + h.tile('echo', 60, 92, 40, { sig: 700 }) +
    `<path class="wr s-echo a-draw" pathLength="1" d="M60 224L100 220L140 226L180 216L220 220L252 178L280 212L300 208"${st({ d: 400, t: 900 })}/>` +
    `<circle class="f-echo a-pop" cx="252" cy="178" r="5"${st({ d: 1250 })}/>` + [1300, 1550].map(d => `<circle class="wr s-echo a-ping gone" cx="252" cy="178" r="12"${st({ d })}/>`).join('')
  const atlas = h.g('a-in', { d: 120 }, h.card(400, 72, 280, 184, { r: 16 }) + h.lines(472, 100, [120, 72])) + h.tile('atlas', 420, 92, 40, { sig: 1900 }) +
    h.g('a-in', { d: 2100 }, h.card(420, 152, 240, 84, { cls: 'w-atlas' }) + h.lines(440, 172, [180, 160, 110], { write: 2250, wash: true }))
  const tray = h.g('a-in', { d: 240 }, h.card(40, 312, 640, 188, { r: 16 }) + h.txt(64, 350, 'Needs you', 19) + hair(40, 370, 680) + h.card(56, 390, 296, 60) + h.tile('nova', 70, 404, 32) + h.lines(116, 408, [150, 96])) +
    h.count(64 + tw('Needs you', 19) + 10, 330, '2', { a: 'a-pop', v: { d: 3500 } }) +
    h.g('a-fly', { d: 3050, t: 700, fx: 0, fy: -120, s: .9 }, h.card(368, 390, 296, 60) + h.tile('atlas', 382, 404, 32) + `<circle class="f-echo" cx="426" cy="420" r="5"/>` + h.lines(442, 408, [140, 96]))
  const wires = h.wire('echo', 'M320 164H400', [400, 164], { d: 1500, t: 500 }) + h.wire('atlas', 'M516 256V312', [516, 312], { d: 2750, t: 420 })
  return { body: echo + atlas + tray + wires }
})

S('undo', 720, 540, 'Trust', 'A post goes out with a ten-minute Undo; you press Undo and it goes back to drafts', 'Undo · 9 min left', h => {
  const post = h.g('a-in', { t: 600 }, h.card(40, 56, 320, 344, { r: 16 }) + h.glyph('instagram', 60, 76, 24) + h.bar(96, 84, 120, 'l1') + h.card(60, 116, 280, 160, { cls: 'cw', r: 10 }) + h.lines(60, 296, [260, 200], { flat: true })) +
    h.tile('atlas', 304, 72, 32) + `<g class="a-win gone"${st({ d: 300, x: 2700 })}>${h.pill(60, 344, 'Sent', 'ok', { icon: 'tick' })}</g>` + h.pill(60, 344, 'Draft', 'n', { a: 'a-fade', v: { d: 2800 } })
  const drafts = h.g('a-in', { d: 120, t: 600 }, h.card(400, 56, 280, 344, { r: 16 }) + h.bar(420, 84, 80, 'l1') + hair(400, 112, 680) +
    [212, 292].map((y, k) => h.card(416, y, 248, 64) + h.glyph(['tiktok', 'linkedin'][k], 432, y + 22, 20) + h.lines(464, y + 20, [[150, 120][k], [90, 110][k]])).join('')) +
    `<rect class="hl dash a-win gone" x="417" y="129" width="246" height="62" rx="12"${st({ d: 300, x: 3150 })}/>` +
    h.g('a-fly', { d: 2900, t: 700, fx: -356, fy: 4, s: .6 }, h.card(416, 128, 248, 64) + h.glyph('instagram', 432, 150, 20) + h.lines(464, 148, [140, 100]) + h.tile('atlas', 624, 144, 32))
  const U = { x: 220, y: 432, w: 280 }, rc = [U.x + 32, U.y + 26]
  const undo = h.g('a-in', { d: 400 }, h.g('', {}, h.g('a-press', { d: 2400 }, `<rect class="c" x="${U.x + .5}" y="${U.y + .5}" width="${U.w - 1}" height="51" rx="25.5"/><rect class="hl ctl-s a-win gone" x="${U.x + .5}" y="${U.y + .5}" width="${U.w - 1}" height="51" rx="25.5"${st({ d: 2400, t: 80, x: 2800 })}/>` +
    `<circle cx="${rc[0]}" cy="${rc[1]}" r="10" fill="none" style="stroke:var(--l2);stroke-width:3"/><circle class="ring" cx="${rc[0]}" cy="${rc[1]}" r="10" fill="none" pathLength="1" transform="rotate(-90 ${rc[0]} ${rc[1]})" style="stroke:var(--ap-blue,#178DFE);stroke-width:3;stroke-linecap:round;stroke-dasharray:1 1;stroke-dashoffset:.1"/>` +
    h.txt(U.x + 54, U.y + 32, 'Undo · 9 min left', 17, 'ctl-t'))))
  const css = rm(`.sc-undo.is-playing .ring{animation:sc-un-ring 1600ms linear 700ms both}`) + `@keyframes sc-un-ring{from{stroke-dashoffset:0}}`
  return { body: post + drafts + undo, css }
})

S('explain', 720, 540, 'Trust', "You open a reply's explanation: why Nova did it, the Playbook rule it followed, its confidence and its sources", "Why you're seeing this", h => {
  const top = h.g('a-in', { t: 600 }, h.card(120, 40, 480, 136, { r: 16 }) + h.lines(208, 72, [220, 160]) + h.lines(144, 128, [400, 320], { flat: true })) + h.tile('nova', 144, 64, 48, { sig: 300 }) +
    h.g('a-in', { d: 200 }, h.g('a-press', { d: 900 }, `<circle class="c ctl-s" cx="568" cy="80" r="18" style="stroke-width:2"/>` + h.txt(568, 86.5, '?', 18, 'ctl-t', 'middle')))
  const panel = h.g('a-down', { d: 1100 }, h.card(120, 192, 480, 308, { r: 16 }) + h.txt(144, 232, "Why you're seeing this", 19) + hair(120, 252, 600))
  const rows = [
    h.tile('nova', 144, 272, 32) + h.lines(192, 276, [240, 180]),
    h.book(151, 327) + h.lines(192, 332, [200, 140]),
    h.bar(144, 392, 96, 'l1') + h.bar(256, 392, 320, 'l2') + h.bar(256, 392, 294, 'f-nova a-write', { v: { d: 2000, t: 700 } }),
    [['instagram', 144], ['google', 284]].map(([g, x]) => `<rect class="c" x="${x + .5}" y="432.5" width="127" height="39" rx="19.5"/>` + h.glyph(g, x + 14, 442, 20) + h.bar(x + 44, 448, 64, 'l2')).join(''),
  ].map((r, j) => h.g('a-in', { d: 1450 + j * 130 }, r)).join('')
  return { body: top + panel + rows }
})

S('playbook', 720, 540, 'Trust', "You correct one word in Nova's draft; it becomes a Playbook rule and Nova applies it to three other drafts", 'Add to Playbook', h => {
  const draft = h.g('a-in', { t: 600 }, h.card(40, 56, 360, 232, { r: 16 }) + h.lines(112, 84, [140, 90]) + h.bar(60, 136, 300, 'l2') + h.bar(60, 156, 96, 'l2') + h.bar(60, 176, 240, 'l2')) + h.tile('nova', 60, 76, 40, { sig: 200 }) +
    h.g('a-dim dim', { d: 1100 }, h.bar(164, 156, 64, 'l1')) + `<path class="wr s-ink a-draw" pathLength="1" d="M160 160H232"${st({ d: 900, t: 300 })}/>` + h.bar(240, 156, 56, 'f-nova a-write', { v: { d: 1300 } }) +
    h.btn(60, 224, 'Add to Playbook', { press: 1900 })
  const pb = h.g('a-in', { d: 150, t: 600 }, `<rect class="c" x="476.5" y="44.5" width="183" height="30" rx="12"/><rect class="c" x="466.5" y="50.5" width="203" height="30" rx="12"/>` + h.card(456, 56, 224, 232, { r: 16 }) + h.book(480, 77) + h.txt(510, 94, 'Playbook', 17) +
    hair(456, 116, 680) + h.lines(476, 136, [168, 132], { flat: true }) + h.lines(476, 172, [152, 120], { flat: true })) +
    h.g('a-fly', { d: 2150, t: 760, fx: -360, fy: 30, s: .7 }, h.card(476, 212, 184, 52, { cls: 'w-nova' }) + h.mark('nova', 490, 226, 24) + h.bar(526, 234, 112, 'wb'))
  const others = [40, 260, 480].map((x, k) => h.g('a-in', { d: 300 + k * 80 }, h.card(x, 336, 200, 152, { r: 16 }) + h.tile('nova', x + 16, 352, 32) + h.lines(x + 60, 360, [96, 64]) + h.bar(x + 16, 412, 168, 'l2') + h.bar(x + 16, 432, 60, 'l2') + h.bar(x + 16, 452, 120, 'l2')) +
    h.bar(x + 84, 432, 52, 'f-nova a-write', { v: { d: 3200 + k * 180 } }) + h.g('a-pop', { d: 3400 + k * 180 }, h.chk(x + 176, 368, 1.1))).join('')
  const wires = [140, 360, 580].map((x, k) => h.wire('nova', `M${520 + k * 48} 288C${520 + k * 48} 316 ${x} 308 ${x} 336`, [x, 336], { d: 2800 + k * 120, t: 480 })).join('')
  return { body: draft + pb + others + wires }
})

S('claire', 720, 540, 'Trust', 'A press reply goes to Claire, comes back approved, with her one-line note', 'Claire: Go. Keep it short.', h => {
  const card = h.g('a-in', { t: 600 }, h.card(40, 104, 320, 240, { r: 16 }) + h.lines(112, 132, [140, 90]) + h.lines(60, 192, [280, 250, 180], { flat: true })) + h.tile('nova', 60, 124, 40) +
    `<g class="a-win gone"${st({ d: 300, x: 2700 })}>${h.pill(60, 288, 'Always you', 'n', { icon: 'lock' })}</g>` + h.pill(60, 288, 'Approved', 'ok', { icon: 'tick', a: 'a-pop', v: { d: 2800 } })
  const claire = h.g('a-pop', { d: 200 }, `<rect class="w-claire" x="488" y="144" width="144" height="144" rx="36"/>`) + h.mark('claire', 516, 172, 88, { sig: 1700 })
  const route = `<path class="hl dash a-fade" d="M368 224H476"${st({ d: 700 })}/>`
  const go = `<g class="a-thru gone"${st({ d: 900, t: 900, fx: -150 })}>${h.card(450, 200, 64, 48, { r: 10 })}${h.bar(462, 220, 40, 'l1')}</g>` +
    `<g class="a-thru gone"${st({ d: 2300, t: 700, fx: 150 })}>${h.card(300, 200, 64, 48, { r: 10 })}${h.chk(332, 224, 1.2)}</g>`
  const note = h.g('a-in', { d: 3100 }, h.card(40, 392, 640, 96, { cls: 'w-claire', r: 16 }) + h.mark('claire', 68, 426, 28) + h.txt(112, 447, 'Claire: Go. Keep it short.', 20))
  return { body: route + card + claire + go + note }
})

// =====================================================================================================
// AGENT FEATURES
// =====================================================================================================

S('plan', 720, 540, 'Agents', "Atlas's plan for next week: fourteen posts on five networks, two taken out, the rest approved in one click", 'Approve plan (12 of 14)', h => {
  const per = [3, 3, 3, 3, 2], out = ['1-2', '3-0'], nets = ['instagram', 'tiktok', 'linkedin', 'facebook', 'youtube']
  let tiles = '', k = 0
  per.forEach((cnt, c) => {
    const x = 60 + c * 120
    tiles += h.bar(x + 4, 132, 48, 'l2')
    for (let r = 0; r < 3; r++) {
      const y = 156 + r * 80
      if (r >= cnt) continue // 14 posts in all: only the two taken out leave a dashed slot
      const t = h.card(x, y, 112, 68, { cls: 'w-atlas', r: 10 }) + h.glyph(nets[(c + r * 2) % 5], x + 12, y + 12, 18) + h.lines(x + 12, y + 40, [72, 44], { gap: 12, wash: true })
      const o = out.indexOf(`${c}-${r}`)
      tiles += o >= 0 ? `<rect class="hl dash a-fade" x="${x + 1}" y="${y + 1}" width="110" height="66" rx="10"${st({ d: 2400 })}/>` + h.g('a-in', { d: 500 + k * 70 }, h.g('a-away gone', { d: 2300 + o * 120, fx: 0, fy: -28 }, t)) : h.g('a-in', { d: 500 + k * 70 }, t)
      k++
    }
  })
  const grid = h.g('a-in', { t: 600 }, h.card(40, 40, 640, 380, { r: 16 }) + h.lines(112, 68, [140, 90]) + hair(40, 116, 680)) + h.tile('atlas', 60, 60, 40, { sig: 300 })
  return { body: grid + tiles + h.btn(40, 452, 'Approve plan (12 of 14)', { press: 3200 }) + h.tick(672, 48, 18, 3450) }
})

S('ideas', 720, 540, 'Agents', 'Atlas keeps eight ideas open, each with its evidence; a stronger one from Echo replaces the weakest', 'Ideas · 8 open at most', h => {
  const str = [.9, .75, .8, .6, .7, .55, .3, .65], ev = [['iris', 'echo', 'iris'], ['echo', 'iris'], ['iris', 'iris', 'echo'], ['echo'], ['iris', 'echo'], ['iris'], ['echo'], ['iris', 'echo']]
  const pos = i => [56 + (i % 4) * 156, 136 + Math.floor(i / 4) * 124]
  const idea = (x, y, e, wash) => (wash ? h.card(x, y, 140, 108, { cls: 'w-atlas' }) : h.card(x, y, 140, 108)) + h.lines(x + 14, y + 16, [96, 64], { wash }) + e.map((id, j) => `<circle class="f-${id}" cx="${x + 20 + j * 16}" cy="${y + 64}" r="5"/>`).join('') + h.bar(x + 14, y + 86, 112, wash ? 'wb' : 'l2', { h: 6 })
  const board = h.g('a-in', { t: 600 }, h.card(40, 40, 640, 344, { r: 16 }) + h.txt(112, 86, 'Ideas · 8 open at most', 19) + hair(40, 116, 680)) + h.tile('atlas', 60, 60, 40, { sig: 200 })
  const cards = str.map((s, i) => { const [x, y] = pos(i), c = idea(x, y, ev[i]) + h.bar(x + 14, y + 86, 112 * s, 'f-atlas a-write', { h: 6, v: { d: 700 + i * 60 } }); return i === 6 ? `<g class="a-win gone"${st({ d: 150 + i * 50, x: 2900 })}>${c}</g>` : h.g('a-in', { d: 150 + i * 50 }, c) }).join('')
  const [nx, ny] = pos(6)
  const nw = `<g class="nw">${idea(nx, ny, ['echo', 'echo', 'iris'], true)}${h.bar(nx + 14, ny + 86, 112 * .85, 'f-atlas a-write', { h: 6, v: { d: 2000 } })}</g>`
  const echo = h.tile('echo', 56, 420, 48, { sig: 900 }) + `<g class="a-win gone"${st({ d: 1100, t: 10, x: 3000 })}>${h.wire('echo', `M104 444H${nx - 192}`, [nx - 192, 444], { d: 1100, t: 420 })}</g>` +
    h.wire('echo', `M104 444H${nx + 50}Q${nx + 70} 444 ${nx + 70} 424V${ny + 112}`, [nx + 70, ny + 112], { d: 3300, t: 520 })
  const css = `.sc-ideas .nw{transform-box:fill-box}` + rm(`.sc-ideas.is-playing .nw{animation:sc-id-nw 2300ms var(--em) 1400ms both}`) +
    `@keyframes sc-id-nw{0%{opacity:0;transform:translate(-192px,136px)}18%{opacity:1;transform:translate(-192px,136px)}66%{transform:translate(-192px,136px)}100%{opacity:1;transform:none}}`
  return { body: board + cards + echo + nw, css }
})

S('clip', 720, 540, 'Agents', 'Juno watches a long video, cuts three vertical clips with captions, one for each network', '3 clips ready', h => {
  const th = i => 112 + i * 40, segs = [[2, 3], [6, 7], [11, 12]], fx = [168, 304, 440], P = { d: 600, t: 2200 }
  const strip = h.g('a-in', { t: 600 }, h.card(40, 56, 640, 120, { r: 16 }) + Array.from({ length: 14 }, (_, i) => h.card(th(i), 76, 34, 56, { cls: 'l2', r: 4 })).join('') + h.bar(112, 148, 554, 'l2', { h: 4 })) + h.tile('juno', 56, 96, 40, { sig: 300 })
  const hi = segs.map(([a, b]) => { const x = th(a) - 3, w = th(b) + 37 - x, at = Math.round(P.d + P.t * ((th(b) + 34 - 112) / 556)); return h.g('a-fade', { d: at, t: 240 }, `<rect class="wr s-juno" x="${x}" y="73" width="${w}" height="62" rx="6"/>`) + h.bar(x, 148, w, 'f-juno a-write', { h: 4, v: { d: at } }) }).join('')
  const head = h.g('a-move', { d: P.d, t: P.t, fx: -556, fy: 0 }, `<rect class="dk" x="667" y="66" width="2" height="94" rx="1"/><circle class="dk" cx="668" cy="66" r="5"/>`)
  const frames = fx.map((x, k) => { const [a, b] = segs[k], sx = (th(a) + th(b) + 34) / 2; return h.g('a-fly', { d: 3000 + k * 140, t: 800, fx: n(sx - x - 56), fy: -228, s: .4 }, h.card(x, 232, 112, 200, { r: 12 }) + h.card(x + 8, 240, 96, 150, { cls: 'cw', r: 8 }) + h.bar(x + 18, 362, 76, 'l1', { a: 'a-write', v: { d: 3600 + k * 120 } }) + h.bar(x + 30, 374, 52, 'l1', { a: 'a-write', v: { d: 3700 + k * 120 } })) + h.g('a-fade', { d: 3800 + k * 120 }, h.glyph(['tiktok', 'instagram', 'youtube'][k], x + 44, 446, 24)) }).join('')
  return { body: strip + hi + head + frames + h.pill(360, 188, '3 clips ready', 'ok', { icon: 'tick', mid: true, a: 'a-pop', v: { d: 4100 } }) }
})

S('signal', 720, 540, 'Agents', 'Echo sees negative mentions triple overnight and brings three moves ready', 'Negative volume 3×', h => {
  const pts = [[72, 268], [124, 262], [176, 270], [228, 258], [280, 266], [332, 256], [384, 264], [436, 250], [488, 214], [540, 156], [592, 230], [648, 244]]
  const chart = h.g('a-in', { t: 600 }, h.card(40, 40, 640, 300, { r: 16 }) + h.txt(112, 86, 'Negative volume 3×', 19) + hair(40, 116, 680) + [164, 212, 260].map(y => h.bar(72, y, 576, 'l2', { h: 1 })).join('') + h.bar(72, 304, 576, 'l1', { h: 1.5 })) + h.tile('echo', 60, 60, 40, { sig: 1700 })
  const line = `<path class="wr s-echo a-draw" pathLength="1" d="M${pts.map(p => p.join(' ')).join('L')}"${st({ d: 500, t: 1400 }, 'stroke-width:2.5')}/>`
  const spike = `<circle class="f-echo a-pop" cx="540" cy="156" r="6"${st({ d: 1500 })}/>` + [1600, 1850].map(d => `<circle class="wr s-echo a-ping gone" cx="540" cy="156" r="14"${st({ d })}/>`).join('')
  const moves = ['nova', 'atlas', 'echo'].map((id, k) => h.g('a-in', { d: 2400 + k * 130 }, h.card(40 + k * 221, 364, 198, 136, { r: 16 }) + h.tile(id, 56 + k * 221, 380, 32) + h.lines(100 + k * 221, 388, [80, 56]) + h.lines(56 + k * 221, 432, [164, 120], { flat: true }) + `<rect class="c" x="${56.5 + k * 221}" y="464.5" width="71" height="23" rx="8"/>`)).join('')
  return { body: chart + line + spike + moves }
})

S('campaign', 720, 540, 'Agents', "In the Fernway demo, Trail Week is at 118% of target on TikTok and behind on Instagram, so Sage moves two posts", 'Trail Week · TikTok at 118% of target', h => {
  const chart = h.g('a-in', { t: 600 }, h.card(40, 40, 640, 300, { r: 16 }) + h.txt(112, 86, 'Trail Week · TikTok at 118% of target', 19) + hair(40, 116, 680) + [164, 212, 260].map(y => h.bar(72, y, 576, 'l2', { h: 1 })).join('') + h.bar(72, 304, 576, 'l1', { h: 1.5 })) + h.tile('sage', 60, 60, 40, { sig: 1500 })
  const actual = 'M72 304C180 290 300 236 380 206S470 172 520 158'
  const body = chart + `<path class="w-sage a-fade" d="${actual}V304H72Z"${st({ d: 1700, t: 700 })}/>` + `<path class="plan a-fade" d="M72 304L648 152"${st({ d: 400 })}/>` +
    `<path class="wr s-sage a-draw" pathLength="1" d="${actual}"${st({ d: 700, t: 1300 }, 'stroke-width:2.5')}/><circle class="f-sage a-pop" cx="520" cy="158" r="6"${st({ d: 1900 })}/><circle class="wr s-sage a-ping gone" cx="520" cy="158" r="14"${st({ d: 2000 })}/>` +
    h.g('a-in', { d: 300 }, h.card(40, 364, 640, 136, { r: 16 }) + [['instagram', 396], ['tiktok', 452]].map(([g, y]) => h.glyph(g, 64, y - 4, 24) + h.bar(104, y + 4, 440, 'l2') + `<rect class="f-ink" x="433" y="${y - 4}" width="2" height="24" rx="1"/>`).join('')) +
    h.bar(104, 400, 135, 'f-sage a-write', { v: { d: 2300, t: 600 } }) + h.bar(104, 456, 389, 'f-sage a-write', { v: { d: 2450, t: 700 } }) +
    [0, 1].map(k => `<rect class="f-sage a-fly" x="${508 + k * 18}" y="452" width="12" height="16" rx="3"${st({ d: 3300 + k * 120, t: 700, fx: -266, fy: -56, s: .6 })}/>`).join('') + h.tick(656, 388, 14, 3900)
  return { body }
})

// =====================================================================================================
// HOW IT WORKS (480 × 360, one per step)
// =====================================================================================================

S('step-1', 480, 360, 'How it works', 'Step 1: connect your profiles; each network plugs into your Desk', '', h => {
  const nets = ['instagram', 'tiktok', 'linkedin', 'facebook', 'youtube']
  const nodes = nets.map((g, k) => h.g('a-pop', { d: 100 + k * 70 }, `<circle class="c" cx="72" cy="${68 + k * 56}" r="22"/>` + h.glyph(g, 61, 57 + k * 56, 22))).join('')
  const lines = nets.map((g, k) => `<path class="hl a-draw" pathLength="1" d="M94 ${68 + k * 56}C170 ${68 + k * 56} 180 180 248 180"${st({ d: 600 + k * 90, t: 700 })}/>`).join('')
  const desk = h.g('a-in', { d: 200 }, h.card(248, 112, 208, 136, { r: 16 }) + h.lines(264, 184, [160, 120, 140], { flat: true })) + IDS.map((id, k) => h.mark(id, 264 + k * 30, 132, 24, { sig: 1500 + k * 80 })).join('')
  return { body: lines + nodes + desk + h.tick(452, 116, 14, 2300) }
})
S('step-2', 480, 360, 'How it works', 'Step 2: the Playbook learns your voice from your recent posts', 'Playbook', h => {
  const posts = [0, 1, 2, 3].map(k => h.g('a-in', { d: k * 70 }, h.item(['instagram', 'linkedin', 'tiktok', 'facebook'][k], 32, 56 + k * 64, 168, 48))).join('')
  const reads = [0, 1, 2, 3].map(k => `<path class="hl dash a-fade" d="M200 ${80 + k * 64}C232 ${80 + k * 64} 232 180 256 180"${st({ d: 500 + k * 90 })}/>`).join('')
  const pb = h.g('a-in', { d: 150 }, h.card(256, 48, 192, 264, { r: 16 }) + h.book(276, 69) + h.txt(304, 86, 'Playbook', 17) + hair(256, 108, 448)) + h.lines(276, 128, [150, 128, 160, 110, 140, 96, 124, 150], { write: 900, step: 140, gap: 20 })
  return { body: reads + posts + pb }
})
S('step-3', 480, 360, 'How it works', 'Step 3: choose Cautious, Balanced or Autonomous; Cautious is the default', 'Cautious · Balanced · Autonomous', h => {
  const ctl = h.g('a-in', {}, h.seg(28, 40, ['Cautious', 'Balanced', 'Autonomous'], 0, { sw: 138, h: 40, size: 15, thumb: 'th' }))
  const rows = IDS.map((id, i) => {
    const x = 28 + (i % 2) * 216, y = 128 + Math.floor(i / 2) * 64, f = i === 0 ? 1 : 0
    return h.g('a-in', { d: 300 + i * 60 }, h.tile(id, x, y, 40) + `<path class="hl" d="M${x + 60} ${y + 20}H${x + 180}"/>` + [0, 1, 2].map(s => `<circle class="l1" cx="${x + 60 + s * 60}" cy="${y + 20}" r="4"/>`).join('')) +
      `<circle class="f-ink a-move" cx="${x + 60 + f * 60}" cy="${y + 20}" r="7"${st({ d: 1500 + i * 50, fx: 60 - f * 60, fy: 0 })}/>`
  }).join('')
  const css = `.sc-step-3 .th{transform-box:view-box}` + rm(`.sc-step-3.is-playing .th{animation:sc-s3-th 1500ms var(--em) both}`) + steps('sc-s3-th', [[0, 138], [1000, 0]], 1500)
  return { body: ctl + rows, css }
})
S('step-4', 480, 360, 'How it works', "Step 4: tomorrow at 07:00, your first Desk, with Atlas's drafts ready", '07:00', h => {
  const desk = h.g('a-in', { t: 600 }, h.card(64, 32, 352, 296, { r: 16 }) + h.txt(392, 66, '07:00', 18, 'tm', 'end') + h.bar(88, 56, 120, 'l1') + hair(64, 88, 416)) +
    h.g('a-in', { d: 300 }, h.card(80, 104, 320, 64, { cls: 'cw' }) + h.tile('iris', 96, 116, 40) + h.lines(148, 124, [180, 120], { write: 700 }))
  const rows = [0, 1, 2].map(k => h.g('a-in', { d: 1300 + k * 140 }, h.card(80, 184 + k * 46, 320, 38, { r: 10 }) + h.tile('atlas', 90, 191 + k * 46, 24) + h.bar(124, 199 + k * 46, [160, 120, 180][k], 'l1'))).join('')
  return { body: desk + rows }
})

// =====================================================================================================
// DEPARTMENTS (one per agent, 480 × 360)
// =====================================================================================================

const DEPT = {
  nova: h => [0, 1, 2, 3, 4].map(i => { const y = 120 + i * 40, it = h.item(NET8[i], 48, y, 260, 32); return [1, 3].includes(i) ? h.g('a-in', { d: 300 + i * 60 }, h.g('a-dim dim', { d: 1300 + i * 80 }, it)) : h.g('a-in', { d: 300 + i * 60 }, it) + h.g('a-pop', { d: 1700 + i * 120 }, h.mark('nova', 324, y + 4, 24) + h.chk(372, y + 16, .9)) }).join(''),
  atlas: h => {
    let s = '', k = 0
    for (let c = 0; c < 5; c++) for (let r = 0; r < 2; r++) { const x = 48 + c * 80, y = 128 + r * 88; if (c === 4 && r === 1) { s += `<rect class="hl dash" x="${x + 1}" y="${y + 1}" width="70" height="74" rx="10"/>`; continue } s += h.g('a-in', { d: 500 + k++ * 80 }, h.card(x, y, 72, 76, { cls: 'w-atlas', r: 10 }) + h.glyph(NET8[(c + r) % 5], x + 10, y + 10, 16) + h.lines(x + 10, y + 42, [48, 32], { gap: 12, wash: true })) }
    return s
  },
  iris: h => [40, 56, 48, 72, 96].map((bh, j) => `<rect class="${j === 4 ? 'f-iris' : 't-iris'} a-grow" x="${56 + j * 36}" y="${304 - bh}" width="24" height="${bh}" rx="4"${st({ d: 400 + j * 80 })}/>`).join('') + h.bar(48, 304, 184, 'l1', { h: 1.5 }) +
    h.wire('iris', 'M240 216H264', [264, 216], { d: 1100, t: 300 }) + h.g('a-in', { d: 1300 }, h.card(264, 128, 168, 176, { r: 12 }) + h.lines(280, 148, [120, 136, 100, 128, 84], { write: 1500, gap: 18 })),
  echo: h => [168, 216, 264].map(y => h.bar(48, y, 384, 'l2', { h: 1 })).join('') + `<path class="wr s-echo a-draw" pathLength="1" d="M48 280L96 276L144 282L192 272L240 278L288 262L336 160L372 254L432 262"${st({ d: 400, t: 1300 })}/>` +
    `<circle class="f-echo a-pop" cx="336" cy="160" r="5"${st({ d: 1300 })}/>` + [1400, 1650].map(d => `<circle class="wr s-echo a-ping gone" cx="336" cy="160" r="12"${st({ d })}/>`).join(''),
  sage: h => [168, 216, 264].map(y => h.bar(48, y, 384, 'l2', { h: 1 })).join('') + `<path class="plan a-fade" d="M48 304L432 168"${st({ d: 300 })}/>` +
    `<path class="wr s-sage a-draw" pathLength="1" d="M48 304C140 292 220 236 300 196S380 150 412 140"${st({ d: 600, t: 1200 })}/><circle class="f-sage a-pop" cx="412" cy="140" r="5"${st({ d: 1700 })}/>`,
  juno: h => Array.from({ length: 10 }, (_, i) => h.card(48 + i * 39, 124, 33, 44, { cls: 'l2', r: 4 })).join('') + [1, 5, 8].map((a, k) => h.g('a-fade', { d: 500 + k * 250 }, `<rect class="wr s-juno" x="${46 + a * 39}" y="122" width="76" height="48" rx="6"/>`)).join('') +
    [1, 5, 8].map((a, k) => h.g('a-fly', { d: 1400 + k * 140, t: 700, fx: n(48 + a * 39 + 36 - (182 + k * 64)), fy: -100, s: .5 }, h.card(156 + k * 64, 192, 52, 92, { r: 8 }) + h.bar(164 + k * 64, 264, 36, 'l1', { h: 6 }))).join(''),
}
for (const id of IDS) {
  const a = AG[id]
  S(`dept-${id}`, 480, 360, 'Departments', `${a.name} runs ${a.dept}`, `${a.name} · ${a.dept}`, h => ({
    body: h.tile(id, 32, 32, 56, { cls: 'a-pop', sig: 200 }) + h.g('a-fade', { d: 150 }, h.txt(104, 56, a.name, 19) + h.txt(104, 78, a.dept, 16, `i-${id}`)) +
      h.g('a-in', { d: 100 }, h.card(32, 104, 416, 224, { r: 16 })) + DEPT[id](h),
  }))
}

// =====================================================================================================
// AGENT DAYS (agent page heroes, 960 × 540): five moments from the Fernway demo on one timeline
// =====================================================================================================

const DAYS = {
  nova: [['02:14', 'spam'], ['06:30', 'ticks'], ['07:41', 'hl', 'Order #48102 · Shopify'], ['08:12', 'track'], ['10:05', 'you']],
  atlas: [['Tue 07:30', 'move'], ['Tue 09:10', 'lock'], ['Tue 11:00', 'glyph'], ['Tue 15:20', 'doc'], ['Thu 16:00', 'hl', 'Approve plan (12 of 14)']],
  iris: [['07:00', 'hl', 'Morning brief'], ['07:05', 'spark'], ['09:30', 'chart'], ['11:00', 'glyph'], ['Mon 08:00', 'you']],
  echo: [['00:40', 'hl', 'Peakline cut the Aero 30 to €99'], ['03:00', 'ticks'], ['08:20', 'glyph'], ['10:15', 'you'], ['14:00', 'hand']],
  sage: [['07:30', 'hl', 'Move 2 posts to TikTok?'], ['09:00', 'chart'], ['11:30', 'hand'], ['14:00', 'doc'], ['16:45', 'track']],
  juno: [['06:15', 'glyph'], ['06:40', 'hl', '3 clips ready'], ['07:00', 'clips'], ['08:30', 'lock'], ['16:00', 'spark']],
}
for (const id of IDS) {
  const a = AG[id]
  S(`agent-${id}-day`, 960, 540, 'Agent days', `A day with ${a.name} in the Fernway demo: five moments on one timeline`, DAYS[id].find(e => e[1] === 'hl')[2], h => {
    const X = i => 152 + i * 164, LY = 300, LD = 900, LT = 2600
    const at = i => Math.round(LD + LT * i / 4)
    const inner = (kind, x, y, w, i) => {
      switch (kind) {
        case 'spam': return h.glyph('instagram', x + 16, y + 16, 20) + h.bar(x + 46, y + 22, 72, 'l1') + [0, 1, 2].map(j => h.bar(x + 16, y + 52 + j * 14, [112, 96, 120][j], 'l2', j ? { a: 'dim' } : {})).join('')
        case 'ticks': return [0, 1, 2].map(j => h.bar(x + 16, y + 20 + j * 24, [96, 112, 84][j], 'l2') + h.chk(x + w - 24, y + 24 + j * 24, .8)).join('')
        case 'track': return h.lines(x + 16, y + 20, [112]) + `<path class="hl" d="M${x + 24} ${y + 66}H${x + w - 24}"/>` + [0, 1, 2].map(j => `<circle class="l1" cx="${x + 24 + j * (w - 48) / 2}" cy="${y + 66}" r="4"/>`).join('') + `<circle class="f-ink a-move" cx="${x + w - 24}" cy="${y + 66}" r="7"${st({ d: at(i) + 400, fx: -(w - 48) / 2, fy: 0 })}/>`
        case 'you': return h.you(x + 16, y + 16) + h.lines(x + 16, y + 68, [120, 88], { flat: true })
        case 'move': return h.card(x + 16, y + 20, 48, 52, { cls: `w-${id}`, r: 8 }) + `<path class="wr s-${id}" d="M${x + 72} ${y + 46}H${x + w - 76}"/>` + `<rect class="hl dash" x="${x + w - 64}" y="${y + 20}" width="48" height="52" rx="8"/>` + h.bar(x + 16, y + 84, 96, 'l2')
        case 'lock': return h.lock(x + 28, y + 30, 1.2) + h.lines(x + 48, y + 24, [96, 64]) + h.lines(x + 16, y + 64, [136, 100], { flat: true })
        case 'glyph': return h.glyph({ juno: 'youtube', iris: 'tiktok', echo: 'instagram' }[id] || 'facebook', x + 16, y + 16, 22) + h.lines(x + 48, y + 22, [96]) + h.card(x + 16, y + 50, w - 32, 38, { cls: 'cw', r: 8 })
        case 'doc': return h.lines(x + 16, y + 18, [120, 136, 100, 128], { gap: 18 })
        case 'spark': return `<path class="wr s-${id}" d="M${x + 16} ${y + 76}L${x + 44} ${y + 72}L${x + 72} ${y + 78}L${x + 100} ${y + 44}L${x + 124} ${y + 68}L${x + w - 16} ${y + 64}"/>` + h.lines(x + 16, y + 18, [96])
        case 'chart': return [24, 36, 28, 48, 40].map((bh, j) => `<rect class="${j === 3 ? `f-${id}` : `t-${id}`}" x="${x + 24 + j * 24}" y="${y + 88 - bh}" width="14" height="${bh}" rx="3"/>`).join('') + h.lines(x + 16, y + 16, [80])
        case 'hand': return h.tile(id, x + 16, y + 36, 32) + `<path class="wr s-${id}" d="M${x + 56} ${y + 52}H${x + w - 56}"/>` + `<circle class="f-${id}" cx="${x + w - 56}" cy="${y + 52}" r="3"/>` + h.tile('atlas', x + w - 48, y + 36, 32) + h.bar(x + 16, y + 16, 80, 'l1')
        case 'clips': return [0, 1, 2].map(j => h.card(x + 34 + j * 36, y + 12, 28, 52, { cls: 'cw', r: 6 })).join('') + ['tiktok', 'instagram', 'youtube'].map((g, j) => h.glyph(g, x + 40 + j * 36, y + 74, 16)).join('')
        default: return ''
      }
    }
    const ev = DAYS[id].map(([time, kind, line], i) => {
      const up = i % 2 === 0, hl = kind === 'hl', btn = hl && line.startsWith('Approve')
      const w = hl ? Math.max(btn ? 264 : 232, Math.round(tw(line, 19) + 44)) : 168, ch = 104, x = Math.min(Math.max(X(i) - w / 2, 40), 920 - w), y = up ? 136 : 364, d = at(i)
      const content = hl
        ? h.card(x, y, w, ch, { cls: `w-${id}`, r: 14 }) + h.mark(id, x + 20, y + 18, 24) + h.bar(x + 56, y + 26, 96, 'wb') + (btn ? h.btn(x + 20, y + 52, line) : h.txt(x + 20, y + 80, line, 19))
        : h.card(x, y, w, ch, { r: 14 }) + inner(kind, x, y, w, i)
      return `<path class="wr s-${id} a-draw" pathLength="1" d="M${X(i)} ${up ? LY - 8 : LY + 8}V${up ? y + ch : y}"${st({ d: d + 80, t: 260 })}/>` + h.g('a-in', { d: d + 200 }, content) +
        `<circle class="c a-pop" cx="${X(i)}" cy="${LY}" r="8"${st({ d: d - 60, t: 360 }, `stroke:var(--agent-${id},${a.b});stroke-width:2`)}/><circle class="f-${id} a-pop" cx="${X(i)}" cy="${LY}" r="4"${st({ d, t: 300 })}/>` +
        h.g('a-fade', { d: d - 60 }, h.txt(X(i) + (up ? 0 : 0), up ? LY + 34 : LY - 22, time, 15, 'tm', 'middle'))
    }).join('')
    const head = h.tile(id, 48, 40, 64, { cls: 'a-pop', sig: 300 }) + h.g('a-fade', { d: 200 }, h.txt(128, 68, a.name, 28) + h.txt(128, 96, a.dept, 18, `i-${id}`))
    const tl = `<path class="hl a-draw" pathLength="1" d="M88 ${LY}H872"${st({ d: 400, t: 600 })}/><path class="wr s-${id} a-draw" pathLength="1" d="M${X(0)} ${LY}H${X(4)}"${st({ d: LD, t: LT }, '--e:linear;stroke-width:3')}/>`
    return { body: head + tl + ev }
  })
}

// ---------- write: SVGs (and remove the retired ones), test page ----------
const keep = new Set(SC.map(s => `${s.name}.svg`))
for (const f of readdirSync(OUT)) if (f.endsWith('.svg') && !keep.has(f)) { unlinkSync(new URL(f, OUT)); console.log(`removed retired ${f}`) }
for (const sc of SC) writeFileSync(new URL(`${sc.name}.svg`, OUT), sc.svg)

const groups = [...new Set(SC.map(s => s.group))]
const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Scheme library</title>
<link rel="stylesheet" href="../tokens.css">
<style>
body{margin:0;background:var(--ap-white);color:var(--ap-grey-100);font-family:var(--ap-font)}
header{position:sticky;top:0;z-index:2;background:var(--ap-white);border-bottom:1px solid var(--ap-grey-20);padding:12px var(--ap-gutter);display:flex;gap:16px;align-items:center;flex-wrap:wrap}
h1{font-size:var(--ap-subtitle);margin:0 auto 0 0}h2{font-size:var(--ap-title);margin:24px 0 0;grid-column:1/-1}label{font-size:var(--ap-small);display:flex;gap:6px;align-items:center}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr));gap:24px;padding:24px var(--ap-gutter) 64px;max-width:1440px;margin:0 auto}
figure{margin:0;display:flex;flex-direction:column;gap:10px;min-width:0}figure.wide{grid-column:1/-1}
.stage{background:var(--ap-canvas);border-radius:var(--ap-r-stage);overflow:hidden}.stage svg{width:100%;height:auto;cursor:pointer;display:block}
figcaption{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:var(--ap-small);flex-wrap:wrap}figcaption span{color:var(--ap-grey-80)}
button{font:600 14px var(--ap-font);color:var(--ap-blue-ink);background:none;border:1px solid var(--ap-grey-20);border-radius:var(--ap-r-ctl);padding:4px 10px;cursor:pointer}
button:hover{border-color:var(--ap-blue)}button:focus-visible{outline:none;box-shadow:var(--ap-focus)}
main.ap-navy .stage{background:var(--ap-night-2)}main.ap-navy figcaption span{color:var(--ap-ink-2)}
footer{padding:24px var(--ap-gutter);font-size:var(--ap-caption);color:var(--ap-grey-80);border-top:1px solid var(--ap-grey-20)}
</style></head><body>
<header><h1>Scheme library</h1>
<label><input type="checkbox" id="rm"> Reduced motion (end state)</label>
<label><input type="checkbox" id="dark"> Navy</label>
<button type="button" id="all">Replay all</button></header>
<main>
${groups.map(g => `<h2>${g}</h2>\n` + SC.filter(s => s.group === g).map(sc => `<figure class="${sc.w >= 960 ? 'wide' : ''}" id="${sc.name}"><figcaption><strong>${sc.name}</strong><span>${esc(sc.line)}</span><button type="button" data-replay>Replay</button></figcaption><div class="stage">\n${sc.svg}</div></figure>`).join('\n')).join('\n')}
</main>
<footer>Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand. Rules: brand/BRAND.md §8 · brandbook/schemes.html</footer>
<script>
const rm = document.getElementById('rm'), svgs = [...document.querySelectorAll('svg.ap-scheme')]
const play = svg => { if (rm.checked) return; svg.classList.remove('is-playing'); void svg.getBoundingClientRect(); svg.classList.add('is-playing') }
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { play(e.target); io.unobserve(e.target) } }), { threshold: 0.35 })
svgs.forEach(s => { io.observe(s); s.addEventListener('click', () => play(s)) })
document.querySelectorAll('[data-replay]').forEach(b => b.addEventListener('click', () => play(b.closest('figure').querySelector('svg'))))
document.getElementById('all').addEventListener('click', () => svgs.forEach(play))
rm.addEventListener('change', () => { if (rm.checked) svgs.forEach(s => s.classList.remove('is-playing')); else svgs.forEach(play) })
document.getElementById('dark').addEventListener('change', e => { document.body.style.background = e.target.checked ? 'var(--ap-night)' : ''; document.querySelector('main').classList.toggle('ap-navy', e.target.checked) })
</script>
</body></html>
`
writeFileSync(new URL('index.html', OUT), page)
console.log(`${SC.length} schemes:`, SC.map(s => `${s.name} ${(s.svg.length / 1024).toFixed(1)}KB`).join(', '))

// ---------- --png: static end state at 2x, on the canvas stage ground, through scripts/render.mjs ----------
if (process.argv.includes('--png')) {
  const tmp = mkdtempSync(join(tmpdir(), 'scenes-png-'))
  const tokens = fileURLToPath(new URL('shared/tokens.css', ROOT)), pngDir = fileURLToPath(new URL('png/', OUT))
  mkdirSync(pngDir, { recursive: true })
  const jobs = SC.map(sc => {
    const html = join(tmp, `${sc.name}.html`)
    writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${tokens}"><style>html,body{margin:0;background:#F9F9FA}svg{display:block;width:${sc.w}px;height:${sc.h}px}</style></head><body>${sc.svg}</body></html>`)
    return { html, out: join(pngDir, `${sc.name}.png`), width: sc.w, height: sc.h, scale: 2 }
  })
  writeFileSync(join(tmp, 'manifest.json'), JSON.stringify(jobs))
  execFileSync(process.execPath, [fileURLToPath(new URL('scripts/render.mjs', ROOT)), 'batch', join(tmp, 'manifest.json')], { stdio: 'inherit' })
}
