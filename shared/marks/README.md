# Agent marks

The six Agorapulse v2 agents as geometric marks, plus Claire's approver glyph. They replace the v1 characters
(retired and deleted: no faces, no limbs, no expressions). Rules: `brand/BRAND.md` §6 and
`brandbook/agents.html`. Contact sheet: `shared/marks/index.html`.

Source of truth: `scripts/build-marks.mjs`. Change the generator, then run `node scripts/build-marks.mjs`; never
hand-edit the SVGs. Every file is standalone: viewBox only, literal hex colours, `role="img"` and a `<title>`.

## Files (`<id>` = nova, atlas, iris, echo, sage, juno, claire)

| File | viewBox | Use |
|---|---|---|
| `<id>.svg` | 24 × 24 | Default mark in the agent's base colour, on white, canvas, grey-05 or its wash |
| `<id>-on-dark.svg` | 24 × 24 | On the navy surface and in films (lifted base colour) |
| `<id>-mono.svg` | 24 × 24 | `currentColor`. Inline it and set `color` to the agent's ink for 16px use, or grey-100 for one-colour print. As an `<img>` it renders black |
| `<id>-tile.svg` / `<id>-tile-on-dark.svg` | 40 × 40 | The mark on its wash square, 10u radius, mark centred |
| `lockup-<id>.svg` / `lockup-<id>-on-dark.svg` | n × 24 | Mark + name in Averta Bold 16u. Needs Averta loaded when inlined; as an `<img>` the name falls back to the system sans, so prefer the HTML `.lockup` on web pages |
| `<id>-motion.svg` | 24 × 24 | The motion signature (0.8–1.2 s). Inline it, add `is-playing` to the `<svg>` to play once. Static = end state. Keyframes only under `prefers-reduced-motion: no-preference`. Uses a `<mask>` with a unique id per agent: inline each agent's motion file once per page |
| `team.svg`, `team-on-dark.svg` | 204 × 24 | The six in department order, 12u apart |
| `team-grid.svg` | 96 × 60 | The six in a 3 × 2 grid |
| `team-tiles.svg` | 280 × 40 | Six wash tiles, 8u apart |
| `index.html` | | Contact sheet: every file at 16 → 96px, tiles, mono, motion, on dark |

## Construction

24-unit grid, 2u keyline. One solid core + one 2u detail (a stroke or a cut). Round caps and joins, 1u radius on
sharp vertices, 5u on containers. Echo, Sage and Juno bases sit under 3:1 on white: pair them with the name, put
them on their wash tile, or use the ink colour (mono file) when they stand alone under 24px.

## In HTML

```html
<!-- tile + name + department, from shared/components.css -->
<span class="lockup lockup--dept is-iris"><span class="tile"><img class="mark" src="{root}shared/marks/iris.svg" alt=""></span><span><b>Iris</b><small>Insights</small></span></span>

<!-- play a signature once (the brandbook and site do this on scroll, threshold 0.35) -->
<script>svg.classList.remove('is-playing'); svg.getBoundingClientRect(); svg.classList.add('is-playing')</script>
```
