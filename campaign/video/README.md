# Agorapulse v2 launch film

Remotion project for the "They report to you" film. Script and shot list: `copy/campaign.md` §8. Frame rules:
`brand/BRAND.md` §9 and §10.5, `brandbook/marketing.html#film`, `brandbook/templates/film-frame-*.html`.

| Composition | Size | Length | Output |
|---|---|---|---|
| `Launch16x9` | 1920×1080, 30 fps | 40 s | `out/launch-16x9.mp4`, `out/launch-16x9-poster.png` |
| `Launch9x16` | 1080×1920, 30 fps | 20 s | `out/launch-9x16.mp4`, `out/launch-9x16-poster.png` |

## Preview and render

```bash
npm install
npx remotion studio
npm run render:16x9
npm run render:9x16
npm run posters
```

H.264, CRF 20. The 16:9 file is about 2.6 MB, the 9:16 file about 1.4 MB.

## Where things come from

- **Agent marks and schemes**: `npm run brand` copies `shared/marks/<id>-motion.svg` (plus an on-dark copy, base
  colour swapped for the one in `<id>-on-dark.svg`) and the schemes the film plays from `shared/scenes/` into
  `src/brand.generated.ts`. Run it after rebuilding marks or schemes at the repo root. Nothing is redrawn here.
- **Motion**: `Seek` in `src/brand.tsx` inlines an SVG with `is-playing`, pauses every CSS animation inside it and
  shifts each one's delay to the current frame, so the brand's own keyframes (mark signatures, scheme beats) render
  frame-exactly. `fitMs` plays a scheme that is longer than its shot a little faster so it rests before the cut.
- **Colours and type**: `shared/tokens.css`, imported as is. Averta loads from the ADS jsDelivr font face, so
  rendering needs network access. The render waits until the font is ready.
- **Music**: `public/upbeat.m4a`, 120 bpm, one beat every 15 frames, so every cut lands on one. Fade in 1 s, out 2 s.

## Files

- `src/Root.tsx`: the two compositions.
- `src/Launch.tsx`: both timelines, the font gate and the music.
- `src/scenes.tsx`: title, the forming chart, the lower-third shots, the number frame, the full chart, the end card.
- `src/ui.tsx`: grounds, type, caption plate, lower third, demo note, "You" pill, live-text lockup.
- `src/brand.tsx`: `Seek`, `Mark`, `Tile`, `Scheme`, the team order.
