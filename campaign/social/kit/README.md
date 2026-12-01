# Social kit v3 · gradients and depth

The kit every social post is built with from Social v3 on. Rules: `brand/BRAND.md` §10.2.1 (read it first), live
page `brandbook/social.html#v3`. Reference posts (the bar): `reference/*.html`, renders in
`campaign/png/social/reference/`, built by `scripts/build-social-reference.mjs`, which is also the worked example of
everything below.

| File | What |
|---|---|
| `social-kit.css` | Canvas and formats, grounds (lights, aurora, vignette, grain), the 3D stage, floating cards and their UI pieces, big marks, the text layer, the loop animations and the loop signatures |
| `kit.js` | The loop clock: one clock drives every CSS animation and the counting numbers, live and frame by frame |
| `../../../scripts/lib-social.mjs` | Build helpers (head, marks, network glyphs, wordmark), PNG render, seamless MP4 recorder, contrast audit, CLI |

## A post

```html
<!doctype html><html lang="en"><head>
${head({ root, title })}                      <!-- tokens, components, social-kit.css, kit.js -->
<style>/* this post's positions only */</style>
</head>
<body class="sv ap-navy is-nova" data-format="portrait" data-poster=".6">
${netSprite()}                                 <!-- network glyphs, used with net('instagram') -->
<div class="sv-ground" aria-hidden="true">     <!-- 1 · the light -->
  <i class="sv-glow is-nova" style="--x:18%;--y:22%;--s:1400px;--a:.44"></i>   <!-- behind the cards, off the big mark -->
  <i class="sv-glow sv-glow--steel" style="--x:0%;--y:12%;--s:900px;--a:.36;--ph:.7"></i>
  <div class="sv-vignette"></div>
</div>
<div class="sv-stage" aria-hidden="true">      <!-- 3 · depth: big mark, planes, cards -->
  <div class="sv-mark sv-sig sv-hover is-nova" style="--size:940px;left:380px;top:-150px"><i class="sv-mark__glow"></i>${mark('nova', { dark: true })}</div>
  <div class="sv-plane" style="left:56px;top:250px;width:560px;--rx:10deg;--ry:18deg;--rz:-4deg">
    <div class="sv-z" data-z="mid" style="width:100%"><div class="sv-float" style="--fy:-14px;--ph:.15">
      <div class="sv-card">…</div>
    </div></div>
  </div>
</div>
<div class="sv-grain" aria-hidden="true"></div> <!-- 2 · grain (sits under the stage by z-index) -->
<div class="sv-safe">…wordmark, lockup, headline, legal line…</div>   <!-- 4 · text, never moves -->
</body></html>
```

Body classes: `sv` always; `ap-navy` for the navy base, `sv--light` (canvas) or `sv--white` for the light base; an
agent class (`is-nova` … `is-juno`) when one agent leads. `data-format`: `portrait` 1080 × 1350 (default), `square`
1080 × 1080, `story` 1080 × 1920, `landscape` 1200 × 627, `wide` 1600 × 900, `cover` 1128 × 191. Each format sets
`--m` (margin) and the type sizes `--t-display`, `--t-number`, `--t-lead`, `--t-label`, `--t-small`, `--t-legal`,
`--t-wm`, and `--k` (scale of UI pieces in cards). `data-poster`: the poster frame as a fraction of the period.

## Ground

| Class | Knobs | Notes |
|---|---|---|
| `.sv-glow` + `is-<agent>` | `--x --y` centre (%), `--s` diameter, `--e` height ratio, `--a` alpha at the centre, `--b` blur, `--gc` any colour token | Navy: the on-dark base, `screen` blend. Light: the agent's `-light` |
| `.sv-glow--hot` | same | Navy only: the on-dark ink (a hot core). Never under text, never behind a big mark. Not used on light |
| `.sv-glow--steel` | same | grey-80 counter-light, any ground |
| `.sv-aurora` + six `<i class="is-<agent>">` in department order | `--x --y --s`, `--r` band angle, `--b` | The team, restrained: pass `--ap-glow-alpha:.42` on navy; on light it takes half `--ap-glow-alpha-light`. One band only, never a rainbow |
| `.sv-vignette` | | Navy only |
| `.sv-grain` | `--ap-grain`, `--ap-grain-light` | Static; over the ground, under the stage |

Breathing knobs (in the loop): `--dx --dy` drift, `--ds` scale, `--ph` phase.

## Depth

| Class | Knobs |
|---|---|
| `.sv-stage` | `--po` perspective origin; camera = `--ap-depth-perspective` (set by the format) |
| `.sv-plane` | `left/top/width` inline; `--rx` (±12deg, 20 on a light event card), `--ry` (±18deg), `--rz` (±4deg). One lean per post |
| `.sv-z` | `data-z="back"` (−360px) · none (0) · `data-z="front"` (220px), or `--z` |
| `.sv-float` | Drift in the loop: `--fx --fy --fz` (16px at most), `--ph` |
| `.sv-card` | White, one elevation (`--ap-depth-shadow` / `-dark`). `.sv-card--night` on navy, `.sv-card--wash` on an agent wash. Inside a white card on navy the light agent set and grey-100 ink come back automatically |
| `.sv-halo is-<agent>` | Coloured light under a card (put it before the card inside `.sv-float`) |

Card pieces (sizes follow `--k`): `.sv-rows` + `.sv-row` (hairline grey-20 between rows), `.sv-sk` skeleton bar
(`--l` width, `.sv-sk--1` first-line grey-20), `.sv-net` network glyph (`net(id)`), `.sv-tile is-<agent>` (wash tile,
`--ts`), `.sv-mk` mark 20px, `.sv-title`, `.sv-meta` (agent ink with `is-<agent>`), `.sv-text`, `.sv-pill`,
`.sv-pill--ok` (green dot + word in grey-100), `.sv-pill--agent`, `.sv-pill--you`, `.sv-tick`, `.sv-btn` (the one
orange decision, auto width). Never a shadow on any of these.

## Marks and the team

- `mark(id, { dark, uid })` (lib-social) inlines `shared/marks/<id>-motion.svg`, recoloured to its on-dark base when
  `dark`, decorative (the name is written on the post). Pass `uid` if the same agent appears twice (unique mask ids).
- `.sv-mark is-<agent>` with `--size` (640–960px for a hero) and `left/top`; `<i class="sv-mark__glow">` inside (a faint
  bloom, never a halo: put no `.sv-glow` behind the mark), then the SVG. Crop it by the frame (35% of its width at most, its detail inside). Add `.sv-hover` (`--hy`) and `.sv-sig`.
- `.sv-team` row: six `<div class="is-<agent>">` (bloom at half strength + mark) in department order, `--size` 96–132, `--gap` 40–56,
  on a `.sv-plane`. Never a circle, never Claire.
- `.sv-orbit` (one or two marks at most, the children stay upright).
- Lockups in text: `<span class="sv-lock is-nova"><img src="${markSrc('nova', { root, dark: true })}" alt=""><b>Nova</b><span>Community</span></span>`.

## Text layer

`.sv-safe` (inset by the margin, flex column), `.sv-top` (wordmark row), `wordmark()` → `.sv-wm`, `.sv-h` display,
`.sv-lead`, `.sv-num` big number, `.sv-label`, `.sv-small`, `.sv-time` (mono, timestamps only), `.sv-legal`
(`<p class="sv-legal">${LEGAL}</p>`, every post), `.sv-count` ("2 of 8", outside `.sv-safe`), `.sv-push`
(margin-top auto). Colours flip with `ap-navy`. Text never animates, except a counting number.

## The loop

All loop motion is CSS, periodic by construction: duration = `--ap-loop` (8000ms) or a fraction, infinite, negative
delay. Phase knobs are fractions of the period in **[0, 1)**: `--ph` (ambient), `--on` (a step's entry), `--sig` (a
signature's start). A phase of 1 or more makes a positive delay and breaks the seam (the recorder warns).

| Class | Moves | Knobs |
|---|---|---|
| `.sv-glow`, `.sv-aurora > i` | breathe | `--dx --dy --ds --ph` |
| `.sv-float` | drift | `--fx --fy --fz --fr --ph` |
| `.sv-hover` | float up and back | `--hy --ph` |
| `.sv-orbit` | one turn per period | `--ph` |
| `.sv-sig` (on the mark's wrapper) | the mark's signature, rest → beat → rest, in the first 12% after `--sig` | `--sig` (default .08) |
| `.sv-step` | pops in at `--on` (spring), out 68% of a period later | `--on` |
| `.sv-write` | a bar writes left to right at `--on`, out 68% later | `--on` |
| `.sv-countfade` + `data-count` | the number rises in at `--on`, counts, fades out at 84–90% | `data-count`, `data-from`, `data-decimals`, `data-prefix`, `data-suffix`, `data-dur` (fraction, .3), `--on` |
| `.sv-pulse` on `<path pathLength="100">` | a short dash travels the connector, `--n` times per period | `--n --ph` |

Story timing that works: signature `--sig` .08–.10 · steps `--on` .12–.28, 0.04 apart · count `--on` .04 · poster .6
(everything in, at rest). Keep every `--on` at .28 or less so steps have left before the wrap (they leave at `--on` + .68 to .72).

`kit.js` exposes `window.SV.period()`, `SV.poster()`, `SV.seek(ms)`. URL: `?t=2400` freezes a frame, `?poster` the
poster, `?guides=1` shows the margin. Under reduced motion the page rests on the poster.

## Render, record, audit

```js
import { head, mark, markSrc, netSprite, net, wordmark, LEGAL, DEPT, NAME, renderPng, recordLoop, audit, close } from '../../scripts/lib-social.mjs'
await renderPng({ html, out: 'x.png', width: 1080, height: 1350, scale: 1 })   // the poster frame (scale 2 for @2x)
await recordLoop({ html, out: 'x.mp4', width: 1080, height: 1350 })            // x.mp4 + x.png (poster) + seam check + contrast
await audit({ html, width: 1080, height: 1350 })                               // contrast on the real pixels, 7 frames
await close()
```

CLI: `node scripts/lib-social.mjs png <html> <out.png> <w> <h> [scale]` · `mp4 <html> <out.mp4> <w> <h>` · `audit <html> <w> <h>`.

The recorder seeks the clock to each of the 240 frames and pipes PNGs to ffmpeg: H.264 High, yuv420p, CRF 18,
`-tune grain`, 30fps, faststart, no audio; odd sides get one row (1200 × 627 → 1200 × 628). It prints
`seamless yes (max Δ n)`: the frame at t = period against frame 0 (Δ ≤ 6 of 255 is rasterisation noise). About 60 s
per 8 s loop. A post is done when: `contrast ok`, `seamless yes`, no `warn:` line, and you have looked at the PNG and
at three frames of the MP4 (`ffmpeg -ss 0.3 -i x.mp4 -frames:v 1 f.png`, then 1.5 and 4.8).

## Rules the kit cannot enforce

The name of every agent shown is on the post in text; every number says "Fernway demo"; the legal line is there;
electric blue only on a control (there is none on most posts); one orange at most; no text under a card or over a hot
core; cards hold the scheme vocabulary only (§8.3); copy comes from `copy/` unchanged (a shorter line means updating
the copy file).
