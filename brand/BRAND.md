# Agorapulse v2 · Brand system (v2)

This file is the brandbook in text. The brandbook pages in `brandbook/` show it live, `shared/tokens.css` holds
its values, `shared/marks/` the agent marks, `shared/components.css` the shared web patterns and
`brandbook/templates/` the reference templates for every medium. Every asset of the launch derives from these:
the website, the product guidance, the launch films, the emails, display, OOH and social. No asset invents a
colour, a typeface, a mark, a layout or a tone. If you need something this file does not have, add it here and
to the matching brandbook page first, then use it. `brandbook/PROCESS.md` has the rule and the audit checklist.

When this file and a token disagree, fix the token. When this file and a template disagree, fix the template.

**What changed from v1.** The six cartoon characters (round bodies, eyes, smiles, poses) are retired. The agents
are now geometric marks, built like a product icon set: no face, no limbs, no expression. Personality moves to
colour, voice and motion. The character set (`shared/agents/`) and its generator were deleted at the end of the
launch audit, once nothing linked them. The flat Annecy illustrations (mountains, lake, sun) went with it: schemes
replace them.

---

## 1. The idea

**A team that reports to you.**

Agorapulse v2 is a social media platform run by six AI agents, each owning one department, and you manage them.
Everything we make shows that relationship: a calm, ordered surface for the product and the decisions, six
colours for the team doing the work, and one orange action for the person who decides.

1. **Calm surface.** White and ADS greys, Averta, grey-20 hairlines, lots of air. Precise and quiet, in the
   family of Linear, Stripe and Attio.
2. **Colour belongs to the team.** The only saturated colours on a page are the six agent colours, and each one
   says who did something. Never decoration.
3. **One orange decision.** Orange marks the single thing the person does next: Try the demo, Approve plan,
   Send 4 ready. Electric blue marks everything else you can click.

## 2. Voice

We sound like a calm, competent colleague who has already done the boring part. Full rules and word lists live
in `brand/MESSAGING.md` §6; the short version:

- Name the thing: product names, times, amounts, people. "Broken strap on a 3-week-old Ridge 28L."
- Every number carries its name, and demo numbers say they come from the Fernway demo.
- Short sentences, one idea each. The agent is the subject: "Nova drafted the reply." People decide.
- Limits are selling points: "Nothing goes out until you confirm."
- Warm, never cute. No jokes about reliability, no exclamation marks, no emoji in headlines, no em dashes.
  Colons, full stops and the middle dot "·" do the work.
- Sentence case everywhere.
- Never: unlock, supercharge, seamless, revolutionise, transform, elevate, empower, streamline, game-changer,
  effortless, magic, autopilot, set and forget, hands-free, 10x, AI-powered, digital workers, AI employees, bots.

### Each agent's voice

Same rules for all six (first person when the agent speaks, one fact per line, a question only when a decision
is needed, with the answer it recommends). What differs is what each one notices first.

| Agent | Department | Register | Leads with | Example |
|---|---|---|---|---|
| Nova | Community | Warm, quick, careful | The person's first name, then the fix | "You undid 2 of my shipping refunds today. I'll go back to drafting them until you say otherwise." |
| Atlas | Publishing | Organised, principled | The reason and the evidence, then the post | "I can't mention the Ridge 40L: it isn't announced." |
| Iris | Insights | Precise, candid | What moved, by how much, the likely cause | "TikTok views per video are down 38% since Thursday. All four videos open with a 5 to 7 second intro." |
| Echo | Listening | Alert, to the point | The conclusion, who said it, how many saw it | "Peakline cut the Aero 30 to €99 overnight. Three of your followers asked if you'll match." |
| Sage | Strategy | Long-term, frank | The goal and the trade-off | "Trail Week: Instagram is at 41% of its target after 2 days. Move 2 posts to TikTok?" |
| Juno | Video | Exact, creative | Why this moment, in one sentence | "Three numbers in ten seconds and the promise at the end." |
| Claire | Head of Brand (human) | Direct, busy | The decision | "Go. Keep it short." |

Pronouns follow the product: Nova, Iris, Echo and Juno are "she"; Atlas and Sage are "it" (`brand/AGENTS.md`).

---

## 3. Colour

All values are ADS `--ref-color-*` from `@agorapulse/ui-theme` 22.0.21 (read on jsDelivr, 30 Nov 2026) unless
marked derived. Contrast ratios are WCAG 2.x, computed.

### 3.1 Neutrals

| Token | Hex | ADS | Role |
|---|---|---|---|
| `--ap-white` | `#FFFFFF` | white | Page, cards |
| `--ap-canvas` | `#F9F9FA` | grey-bg | Alternate sections, scheme stage on white |
| `--ap-grey-05` | `#F5F5F7` | grey-05 | Wells, specimen plates, quiet fills |
| `--ap-grey-10` | `#EAECEF` | grey-10 | Selected fills, skeleton text (following lines) |
| `--ap-grey-20` | `#D6DAE0` | grey-20 | **Every** border, hairline, divider; skeleton text (first line) |
| `--ap-grey-40` | `#AEB5C1` | grey-40 | Shape fills, "other" in charts. Never a line, never text on light |
| `--ap-grey-60` | `#858FA1` | grey-60 | Disabled only |
| `--ap-grey-80` | `#5D6A82` | grey-80 | Secondary text. The lightest text allowed: 5.46:1 on white, 5.01:1 on grey-05 |
| `--ap-grey-100` | `#344563` | grey-100 | Headlines and body: 9.64:1 on white, 9.17:1 on canvas |
| `--ap-grey-150` | `#212E44` | grey-150 | Rare: the darkest ink inside a scheme (a play head, a cursor) |

The grey ramp has no 30, 50, 70 or 90. A token that does not exist renders nothing, silently.

### 3.2 Action

| Token | Hex | Role |
|---|---|---|
| `--ap-orange` | `#FF6726` orange-100 | The primary CTA fill and the AI spotlight. One per view |
| `--ap-orange-hover` | `#C83E07` orange-150 | CTA hover; orange as text when it must be text (5.06:1) |
| `--ap-orange-wash` | `#FFEFE9` orange-10 | Behind an AI moment, rarely |
| `--ap-blue` | `#178DFE` electric-blue-100 | Focus rings, control fills, link underline, card hover border |
| `--ap-blue-ink` | `#0E72D6` electric-blue-150 | Link and tertiary text (4.78:1 on white) |
| `--ap-blue-wash` / `--ap-blue-05` | `#E8F4FF` / `#F3F9FF` | Hover fill of a choice row |

White on orange-100 is 2.91:1: ADS's choice, and agorapulse.com's. CTA labels are 16px semibold or larger. On
the navy surface the CTA is orange-80 `#FF7E46` with a `#1B2538` label (6.08:1).

Blue is for things you can click: no blue data, blue decoration, blue icons that do nothing or blue section
tints. Orange is never a link. Neither is ever an agent colour.

### 3.3 Status (status only)

`--ap-red #E81313` / wash `#FDE7E7` · `--ap-amber #A66200` (tag-orange-150) / `#FFF8E6` · `--ap-green #0F821D`
(green-150) / `#ECF7ED`. Small tinted pills with a word, no border, no shadow, smaller than buttons.
`--ap-green-100 #45B854` is the tick inside a scheme.

### 3.4 Agent colours

Each agent owns one ADS data colour. Use it wherever that agent is the subject: its mark, its tile, its name in a
label ("Nova's reply"), a line it draws in a scheme, a chart series it signs. Nowhere else.

| Agent | Base (mark) | Wash (tile) | Ink (text) | Ink on wash | Ink on white | Base on white |
|---|---|---|---|---|---|---|
| Nova | `#CC2878` peony | `#F9E7F0` | `#B8246C` | 5.05 | 5.99 | 5.07 |
| Atlas | `#DC6A30` tangerine | `#FBEFE8` | `#A75124` | 4.84 | 5.46 | 3.42 |
| Iris | `#8A62CC` iris | `#F2EEF9` | `#7956B4` | 4.83 | 5.52 | 4.47 |
| Echo | `#12AABA` cyan | `#E5F6F7` | `#0C747E` | 4.94 | 5.50 | 2.81 |
| Sage | `#42B85A` lime | `#EAF7ED` | `#2C793B` | 4.87 | 5.38 | 2.55 |
| Juno | `#12A87A` emerald | `#E5F5F0` | `#0D7655` | 4.99 | 5.62 | 3.04 |
| Claire | `#5D6A82` grey-80 | `#EAECEF` | `#344563` | 8.15 | 9.64 | 5.46 |

**On dark** (the navy surface and films) each colour switches to a lifted base, a dark wash and a light ink:

| Agent | Base on dark | Wash on dark | Ink on dark | Base on navy | Ink on navy | Ink on dark wash |
|---|---|---|---|---|---|---|
| Nova | `#D24288` | `#3B1D3A` | `#DD71A6` | 4.05 | 5.80 | 4.91 |
| Atlas | `#E07C49` | `#3E2C2A` | `#E7976E` | 5.94 | 7.52 | 5.66 |
| Iris | `#9875D2` | `#2C2A4C` | `#AD91DB` | 4.83 | 6.52 | 5.09 |
| Echo | `#2EB4C2` | `#123A48` | `#59C4CF` | 7.00 | 8.49 | 5.93 |
| Sage | `#59C16E` | `#1D3D33` | `#7BCD8C` | 7.71 | 9.10 | 6.20 |
| Juno | `#2EB28A` | `#12393A` | `#59C2A2` | 6.52 | 8.03 | 5.78 |
| Claire | `#AEB5C1` | `#232F45` | `#D6DAE0` | 8.45 | 12.43 | 9.57 |

Rules:
- An agent colour is never a button, a link, a status, a section band or a gradient. One scoped exception: on social
  canvases (Social v3, §10.2.1) the agent who is the subject lights the ground as a soft glow. It is light, never a
  fill: no gradient on a mark, a card, a button, a text or a band.
- Text in an agent colour uses the **ink**, never the base. Base is for marks and scheme lines.
- Echo, Sage and Juno bases sit under 3:1 on white. Their marks always come with the agent's name, or sit on the
  wash tile, or switch to the ink colour when they stand alone under 24px (mono mark + `color: var(--agent-x-ink)`).
- Sage (lime) and Juno (emerald) are close in hue. The mark's shape and the name always come along.
- Helpers in `tokens.css`: `-wash`, `-ink`, `-tint` (scheme secondary fill), `-light` (scheme highlight).

### 3.5 The navy surface (derived)

One dramatic band per page at most, never both the hero and the footer. Class `.ap-navy`.

| Token | Hex | Role |
|---|---|---|
| `--ap-night` (`--ap-surface` inside `.ap-navy`) | `#121A28` | Section and film ground (Protopulse dark canvas, one step under grey-150) |
| `--ap-night-2` | `#1B2538` | Cards and stages on navy |
| `--ap-night-3` | `#232F45` | Raised controls, Claire's wash on dark, the v2 pill on dark |
| ink | `#EAECEF` grey-10 | Text, 14.74:1 |
| ink 2 | `#AEB5C1` grey-40 | Secondary text, 8.45:1 |
| line | `rgba(214,218,224,.14)` | Hairlines on navy |
| link | `#74BBFE` electric-blue-60 | 8.54:1 |

### 3.6 Data visualisation

- A series that belongs to an agent takes the agent's base colour (Iris signs the engagement chart: iris).
- Anything else uses this order: `--ap-data-1 #4A6ACC` data-navy, `--ap-data-2 #D98800` data-sun,
  `--ap-data-3 #CC5040` data-cherry, `--ap-data-other #AEB5C1` grey-40 for "other" and baselines.
- Sequential (one measure, intensity): data-navy at 100, 70, 45 and 25% on white: `#4A6ACC`, `#8097DB`,
  `#AEBCE8`, `#D2DAF2` (`--ap-data-seq-1…4`).
- Plan vs actual: plan is a 2u dashed grey-40 line, actual the solid agent colour.
- Never electric blue or data-sky (`#3A92E8`, too close to blue) in a chart. Four series at most.
- Every chart names its metric in text and labels its series directly ("Engagement rate · Instagram"), no
  legend-only keys. Axis text grey-80, grid lines grey-20 (grey-10 inside a scheme).

---

## 4. Typography

**Averta**, from ADS on jsDelivr: `@agorapulse/ui-theme@latest/assets/style/css-ui/font-face.css` (400, 600,
700, 800, 900). Fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`. One family for everything (the product is the exception: §4.4).
Mono only for timestamps, keyboard shortcuts and code in documentation (the brandbook), never a sentence.

Sentence case. No uppercase or small-caps labels, no letter-spaced eyebrows, no word picked out in a different
colour inside a headline (one exception: an agent's name in its ink when the headline is about that agent).

### 4.1 Web scale

| Role | Token | 375 → 1440px | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Hero headline | `--ap-display-xl` | 44 → 88 | 800 | 1.04 | -0.03em |
| Section opener | `--ap-display-lg` | 36 → 64 | 800 | 1.04 | -0.025em |
| Section title | `--ap-display-md` | 30 → 48 | 700 | 1.1 | -0.02em |
| Card title in a feature | `--ap-display-sm` | 24 → 32 | 700 | 1.2 | -0.01em |
| Title | `--ap-title` | 24 | 700 | 1.2 | 0 |
| Subtitle | `--ap-subtitle` | 19 | 600 | 1.35 | 0 |
| Lead | `--ap-lead` | 18 → 21 | 400 | 1.5 | 0 |
| Body | `--ap-body` | 16 | 400 | 1.6 | 0 |
| Small | `--ap-small` | 14 | 400 / 600 | 1.5 | 0 |
| Caption | `--ap-caption` | 13 | 400 | 1.45 | 0 |
| Micro (floor) | `--ap-micro` | 12 | 600 | 1.4 | 0 |

Hierarchy comes from size and weight. Text sits in grey-100 (primary) or grey-80 (secondary), never lighter.
Reading width 680px (`--ap-max-text`).

### 4.2 Print and large formats

| Role | Print (pt) | OOH (share of canvas height) | Weight | Tracking |
|---|---|---|---|---|
| Display | 72–96 | 7–9% per line, 2 lines max | 800 | -0.03em |
| Headline | 36–48 | 5% | 800 | -0.025em |
| Title | 18–24 | 3% (URL, lockup) | 700 | -0.01em |
| Body | 10 on 14 | not used | 400 | 0 |
| Caption, legal | 7–8 | 1.2% (legal line) | 400 | 0 |

### 4.3 Display settings and numerals

- Display sizes: weight 800, tracking per the table, line-height 1.04, `text-wrap: balance`, three lines at most
  on desktop and five on phones.
- Body: `text-wrap: pretty`.
- Figures in tables, prices, counters and timestamps: `font-variant-numeric: tabular-nums` (class `.num`), and
  right-aligned in columns. A number never appears without its name.
- Times in 24h with a colon (07:00). Durations with digits ("9 min left"). Currency symbol before the amount (€15).

---

### 4.4 Inside the product (exception)

The product keeps **Geist** (and Geist Mono for timestamps and shortcuts) and tighter radii: 4px chips, 6px controls,
8px cards, 12px panels. It is a dense working tool: Geist is narrower than Averta and keeps more information on
screen, and small radii read as precise rather than soft. Everything else in this file applies unchanged inside the
product: colours, agent marks and tiles, voice, motion, accessibility. Averta and the radii of §10.1 stay the rule for
the website, campaign, email, social, display, OOH and films. Decided 1 Dec 2026.

## 5. Wordmark and lockup

Agorapulse has a wordmark and no symbol. v2 does not invent one, and an agent mark is never the logo.

- **The wordmark** is the real one from agorapulse.com (`https://www.agorapulse.com/assets/logo.svg`): lowercase
  "agora" in `#FF5500` and "pulse" in `#021A41`. These are the logo's own colours: do not "correct" them to ADS.
  Never redraw, recolour, outline, animate, stretch or add effects to it.
- **Live-text wordmark** (web, email, templates; what `.wordmark` in `shared/components.css` renders):
  "agorapulse" in Averta 800, lowercase, -0.03em, "agora" `#FF6726` and "pulse" `#344563`.
- **The v2 lockup**: wordmark, then a gap of 0.33em, then the v2 pill: Averta 700 at 58% of the wordmark's size,
  grey-100 on grey-10, fully rounded, padding 0.1em 0.45em. On navy: `#EAECEF` on `#232F45`.
- **On navy**: live-text lockup with "agora" orange-80 `#FF7E46` and "pulse" grey-10 `#EAECEF`, until the brand
  team supplies a reversed logo file.
- **On an agent wash**: allowed, colours unchanged. **On a saturated agent colour or inside a scheme**: never.
- **Clear space**: the height of the "a" on every side. Nothing enters it, not even a hairline.
- **Minimum size**: 96px wide on screen (live text 20px), 25mm in print. Below that, drop the v2 pill and write
  "Agorapulse v2" in the copy.
- **Placement**: top-left on web and social, bottom-left on display and OOH, centred on a film's end card.

### 5.1 Site icons and share image

- **Favicon and touch icon**: the wordmark's own lowercase "a", live text in Averta 800, `#FF6726`, centred on white
  (`site/og/touch-icon.html` renders `site/img/apple-touch-icon.png` at 180px and the 64px image inside
  `site/img/favicon.svg`). It is a letter of the wordmark at a size where the wordmark can't read, not a new
  symbol: never use it beside the wordmark, never an agent mark, never a character. Replace it with the brand
  team's own icon file when one is supplied.
- **Share image** (Open Graph, 1200 × 630, `site/og/og.html`): white ground, the live-text lockup top-left, the
  headline 54/800 over 3 lines at most, the team chart (You pill, connectors in the agents' colours, the six wash
  tiles with their names), the legal line at 14px. Margin 80px.

---

## 6. Agent marks

Files: `shared/marks/` (generated by `scripts/build-marks.mjs`, never hand-edited). Contact sheet:
`shared/marks/index.html`. Guide: `shared/marks/README.md`.

### 6.1 The six marks and Claire

| Agent | Mark | Core (solid) | Detail (2u) | Motion signature |
|---|---|---|---|---|
| Nova | Speech bubble | Rounded bubble, tail bottom-left | Three typing dots, cut out | Bubble pops from its tail, the dots type in (1.08 s) |
| Atlas | Trajectory | Paper plane, top-right | The path it flew, a stroke | The path draws, the plane lands at its end (0.98 s) |
| Iris | Lens | Disc | A curved glint, cut out | The lens comes into focus, the glint sweeps round (1.02 s) |
| Echo | Concentric waves | Source dot | Two rings as 2u bands | The dot pings, the rings ripple out in turn (0.92 s) |
| Sage | Leaf | Leaf | Stem as a stroke, vein cut out | The stem draws, the leaf unfurls, the vein draws (1.02 s) |
| Juno | Frame and play | Play triangle | Four viewfinder corners, strokes | The frame closes in, play pops (0.8 s) |
| Claire | Approval | none: Claire is human | A ring and a tick, strokes | The ring draws, then the tick (0.9 s) |

Claire's glyph is built differently on purpose: line only, grey, never in the team row. She is the approver, not
a seventh agent.

### 6.2 Construction

- **Grid**: 24 × 24 units. **Keyline**: 2u margin, live area 20u. Circles may overshoot to 21u for optical size.
- **One solid core + one 2u detail**, drawn as a stroke or cut out of the core. Every line and cut is 2u wide;
  dots are 3u. Nothing thinner than 2u.
- **Caps and joins**: round. **Sharp vertices** (plane, play, tail): 1u radius. **Containers** (bubble): 5u
  radius. **Frame corners**: 2.5u radius.
- **Optical weight**: each mark covers 35–45% of its live area, so the six read as one family in a row.
- **No faces, no limbs, no expressions.** No eyes in Iris's lens, no mouth on Nova's bubble, no arms on Atlas's
  plane, no smile anywhere. No accessories, props or poses.

### 6.3 Sizes

| Size | Use | Rule |
|---|---|---|
| 16px | Inline with 14px text, table rows | Ink colour (mono mark), always with the name |
| 20–24px | Labels, chat rows, nav, lockups | Base colour beside the name |
| 32–48px | Cards, wash tiles, scheme nodes | Base colour, or the 40u wash tile |
| 64–128px | Agent page hero, social, display | Base colour on white, canvas or its wash |
| 256–512px | OOH, film end cards, covers | Base colour; the only mark on the canvas |

Scale uniformly only. Never below 16px. Never outlined, rotated, skewed, cropped, gradient-filled, shadowed, 3D,
combined into a new symbol or used as a letter. Social v3 (§10.2.1) allows two things on social canvases only: a large
mark (256–960px) may be cropped by the frame edge (35% of its width at most, its detail inside the frame, its name in
text on the post), and it may carry a faint bloom of its own colour behind it, never a halo. It stays flat, upright and in its base colour.

### 6.4 Variants

| File | Use |
|---|---|
| `<id>.svg` | Default, base colour, on white, canvas, grey-05 or its own wash |
| `<id>-on-dark.svg` | On the navy surface and in films |
| `<id>-mono.svg` | `currentColor`: the ink colour under 24px, grey-100 in one-colour print |
| `<id>-tile.svg` / `<id>-tile-on-dark.svg` | The mark on its wash square: 40u, 10u radius (25%), mark 24u centred. Product rows, cards, social |
| `lockup-<id>.svg` / `-on-dark` | Mark + name: 8u gap, Averta Bold 16u (two thirds of the mark), baseline 17.6u |
| `<id>-motion.svg` | Inline it; add `is-playing` on the `<svg>` to play once. Static = end state |
| `team.svg`, `team-on-dark.svg` | The six in department order, 12u apart: Nova, Atlas, Iris, Echo, Sage, Juno |
| `team-grid.svg` | 3 × 2, same order, 12u gaps. Square formats, covers |
| `team-tiles.svg` | Six wash tiles, 8u apart. Email headers, end cards, footers |

A lockup with the department adds a second line in HTML: name 600 grey-100, department 400 grey-80
(`.lockup` in `components.css`; `.lockup--dept` sets the department in the agent's ink). The v1 character card is
replaced by the team card (`.team-card`: 56px wash tile, name, department in ink, one line). The team is always the six in this order, never with Claire, never in a circle.

### 6.5 Motion signatures

Each mark has one signature, 0.8–1.2 s, played once: when it enters the viewport, when the agent acts in a
scheme, when a film introduces the agent. Transform, opacity and stroke-dashoffset only. `--ap-ease` for draws
and moves, `--ap-spring` for pops. No loops, no idle animation, no bounce after rest. The one exception is a social
MP4 loop (§10.2.1): the signature replays once per period, from rest to rest, never on the site or in the product. Under
`prefers-reduced-motion: reduce` the keyframes do not exist and the finished mark shows.

### 6.6 Do and don't

Do: pair the mark with the name the first time it appears; keep the six in order; give each mark clear space of
25% of its size; use the wash tile when the mark sits among text-heavy UI.

Don't: add eyes, mouths, arms, legs or feet; give a mark an emotion; make it wave, wink, jump or celebrate a
number; colour a mark in another agent's colour; put two agents' colours in one mark; draw a new mark for a
feature; use a mark as a bullet or decoration.

---

## 7. Iconography

- UI icons are 24u line icons with a 2u stroke and round caps and joins: the construction of the marks' details,
  so the two sit together. The site sprite (`site/SHELL.md`: chev, arrow, out, menu, close, plus, lock, check)
  follows it. Product icons are ADS `ap-icon-*` and stay in product guidance.
- Icon colour: grey-100 when neutral, blue only when the icon is the control, the agent ink in an agent's row.
  16 or 20px beside text, 24px alone with an accessible name.
- Networks: their own glyph in their ADS brand colour (`--ap-net-*`), 16–24px, no tile behind. Never written
  inline in a sentence: "Best for" + icon, the name in `aria-label`.
- Never: sparkles for AI, robots, chips, circuits, brains, magic wands.

---

## 8. Schemes (illustration system)

We show the product with **schemes**: abstract, animated diagrams of what an agent does. No screenshots, no
pixel-faithful UI, no photography, no characters.

### 8.1 Frame

- **Stage**: a rounded frame, radius `--ap-r-stage` (28px on the web), fill `--ap-canvas` on white sections,
  white on canvas sections, `--ap-night-2` on navy. No border, no shadow.
- **viewBox**: 480 × 360 (feature), 960 × 540 (hero, film), 360 × 480 (story, portrait). Inner margin 32u.
- **Feature-grade** (website v3): 720 × 540 for feature blocks, 960 × 540 for the agent page heroes (a day with an
  agent), 1200 × 720 for the site hero. Inner margin 40u (48u at 1200). Same units as the 480 feature (12u card radius,
  8u bars, 2u connectors, 40u tiles, text 16–20u): the larger canvas buys air and one more layer of story, not bigger
  parts. Show a 720 scheme at 590px wide or more so its text stays at 13px.
- On phones the stage bleeds into half the gutter; text inside never drops under 13px displayed.
- A scheme too wide for its stage is cropped, not shrunk: under 1024px the 1200 × 720 site hero zooms to its
  middle two thirds (150%), under 561px on the Desk panel (240%) (`.stage--wide`, `site/styles.css`); an agent page swaps its
  960 × 540 day for its 480 `dept-<id>` scheme under 1024px. 720 feature schemes still need phone crops (open).

### 8.2 Layers, back to front

1. **Ground**: the stage fill. A grey-10 dot grid (1.5u dots, 16u pitch) is allowed for "workspace" schemes.
2. **Skeleton cards**: white, 1u grey-20 border, radius 12u, padding 16u. Skeleton text is rounded bars, 8u
   tall, radius 4u: the first line grey-20, the next lines grey-10, widths 40–90% in steps of 10.
3. **Agents**: the wash tile (40u) or the mark (24–32u) of the agent acting, and its lines: 2u connectors in the
   agent's base colour, round caps, 3u end dots. One agent leads a scheme; three appear at most.
4. **The decision**: one orange button (the primary action) or one blue control (an autonomy step, "?") at
   most. Statuses as ADS pills. A tick is green-100.

- On an agent wash (a highlighted card, the tile), skeleton bars are white, not grey.
- A team scheme shows the six tiles in department order; each tile enters with its mark's signature and bumps
  (scale 1.08) when work reaches it. An agent that joins later enters with its signature when it acts.
- **HTML schemes** (product pages, where a scheme must react to a control): same layers in HTML, classes `.hs-*` in
  `site/product.css`. An agent's one real line sits on a **speech plate**: its wash, radius 12 12 12 4 (the corner
  nearest its tile), its 32px tile, the line 16/600 grey-100. A **keycap** is 24px, white, grey-20 border with a 2px
  bottom edge, the letter in mono 13/600. Static = end state, same play contract.
- The person who decides is a pill that says "You". Claire appears only as her ring-and-tick glyph on her grey
  wash tile. Network glyphs carry the channel; a red dot is an unread status.

### 8.3 Words in a scheme

One real line of text at most, from the product vocabulary: Desk tabs (Needs you, Worth a look, Good news),
autonomy steps (Suggest · Draft · Act), Always you, Undo · 9 min left, an agent name, a button verb from the copy
deck (Send 4 ready, Approve plan (12 of 14)), or a Fernway demo number with its name. 16–19u in a 480 viewBox,
Averta 600, grey-100. Everything else is skeleton.

Feature-grade schemes keep the one real line and may add up to three labels from the same vocabulary: an agent's
name and department (in its ink), a Desk tab, a status pill ("Sent", "Draft", "Approved"), the "You" pill, single
keycap letters, timestamps in mono. Networks are always their glyph, never their name.

### 8.4 Motion beats

A scheme tells one story in four beats, 2.4–3.2 s in all, once:

1. **Enter** (0–600ms): cards rise 8u and fade in, staggered 60ms.
2. **Act** (400–1600ms): the leading agent's mark plays its signature; its connector draws; skeleton lines write.
3. **Resolve** (1400–2600ms): the decision happens: the orange button presses (scale .96, 120ms), a pill turns
   into a tick, a card slides into place.
4. **Rest**: the end state holds. Nothing loops.

Static (no class) = the end state. Trigger: `is-playing` on the `<svg>` when 35% of it is in view, once.

Feature-grade schemes, the site hero and the agent days tell a longer story: three to five beats over 4–5 s, 8 s at
most, still once, then at rest. Each beat keeps the windows above.

**Library and exports.** `shared/scenes/` holds the schemes (built by `scripts/build-scenes.mjs`, test page
`shared/scenes/index.html`). `node scripts/build-scenes.mjs --png` writes each end state at 2x on the canvas ground
to `shared/scenes/png/`: the source for email, social posts and film frames, where inline SVG can't play.

### 8.5 Don't

Gradients, glows, glassmorphism, 3D, perspective, drop shadows inside the stage, photos, emoji, stock
illustration, characters, faces, competitor logos, invented chrome (browser bars, OS windows). On a social v3 post
(§10.2.1) the ground carries the light and a card may float on a tilted plane with one shadow; inside a card, these
don'ts all still hold.

---

## 9. Motion principles

| Token | Value | Use |
|---|---|---|
| `--ap-fast` | 120ms | Hover, press |
| `--ap-base` | 180ms | Toggles, popovers, menus |
| `--ap-slow` | 240ms | The ceiling for UI motion |
| `--ap-beat` | 400ms | One scheme beat, a card entering |
| `--ap-reveal` | 600ms | A hero entrance or one section reveal on the marketing site, once |
| `--ap-mark` | 1200ms | The ceiling for a mark signature |
| `--ap-stagger` | 30ms (UI), 60ms in schemes | Lists and card groups |
| `--ap-ease` | `cubic-bezier(.23,1,.32,1)` | Default: moves, fades, draws |
| `--ap-ease-move` | `cubic-bezier(.77,0,.175,1)` | Something travelling across the frame |
| `--ap-spring` | `cubic-bezier(.34,1.56,.64,1)` | Pops: a mark, a tick, a pill |

- Transform, opacity and stroke-dashoffset only. No layout animation, no colour cycling.
- One orchestrated moment per screen. No fade-in on every section, no parallax, no scroll-jacking.
- Films: cuts on the beat, crossfades of 12 frames (500ms) at most, type enters with a 400ms rise and fade.
- `prefers-reduced-motion: reduce`: durations collapse to 0 in `tokens.css`, scheme and mark keyframes only exist
  under `no-preference`, the end state shows. Anything that moves for more than 5 s has a pause control.

---

## 10. Layout

### 10.1 Web

- 12 columns, content max 1200px (`--ap-max`), column gap 24px (16px under 768px, `--ap-grid-gap`), page side
  padding `--ap-gutter` (16px at 375px, 48px at 1440px).
- Breakpoints 375 · 768 · 1024 · 1440. Hero: text over 5 columns, scheme over 7; stacked text-first under 1024px.
  The home hero stacks instead, because its scheme is the 1200 × 720 one: the headline over 7 columns with the lead,
  actions and the hard fact over 5 beside it (bottom-aligned), then the scheme across the full content width.
- Section padding `--ap-section` (72 → 160px). Space on a 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.
- Radius: 10px controls, 16px cards, 20px panels, 28px stages and the navy band, full for pills. The product is
  tighter (4 chips, 6 controls, 8 cards, 12 panels): see §4.4.
- Elevation: flat. Cards are bounded by a grey-20 border. A linked card's hover turns its border electric blue:
  no lift, no shadow, no scale. Nothing nests a shadow.
- Buttons: auto width, never full width, even on phones. One orange per view.

#### 10.1.1 Web v5: abstraction with rigour

The v5 site replaces v4's full-screen captures and long copy with abstract schemes and precise product fragments,
each playing once when it enters the screen. The full brief, page by page, is `brand/SITE-DIRECTION.md` (Web v5);
spec plates are in `brandbook/web.html#v5`. Where this section and §10.1 or §8 differ, v5 wins on the website.
History: v2 schemes (flat, generic), v3 depth staging (too much), v4 captures everywhere (too wordy, unreadable
screens). The agent pages keep their v4 captures: they are the one place for real product UI.

- **Hero:** light ground (never navy), left-aligned on column 1: H1 at `--ap-display-lg` (64px at 1440), a lead
  of 25 words at most, two buttons, a fact line, then one scheme across the 1200px content width, half on white,
  half on a canvas band. Home H1: "Six AI agents run your social media. You make the calls."
- **Figures:** one per section, one idea each. A **scheme** is an inline SVG on an 8px module: structure in 1px
  grey-20, the story line 1.5px in the acting agent's base colour, orthogonal runs with 8px corners, marks at
  24/32px or on the 40px wash tile, real words at 14px, no skeleton bars, no dot grids, no curves. A **fragment**
  is one real product piece redrawn in HTML at 1:1 (360 to 720px wide) with Fernway demo text, in Geist with the
  product radii of §4.4, a grey-20 border and at most one `--ap-shadow-frame` when it sits on a wash or navy band.
  No app shell, no browser chrome, no thumbnails, nothing under 12px.
- **Cells:** on white a figure sits in a canvas cell (radius 16, 1px grey-20, padding 40); on canvas or a wash a
  fragment sits on the ground and a scheme in a white cell; on navy a night-2 cell. Markup is the end state.
- **Grounds and rhythm (kept from v4):** full-bleed bands, never a tinted box inside white. White, canvas, an agent
  wash only for that agent's chapter, one navy band at most, low on the page. The ground changes at almost every
  section; never three neighbours alike. Three heights: loose for the close, normal for chapters, tight for an
  index row or a strip. On a wash, onward links are small stroked buttons. On navy: grey-10 text, grey-40
  secondary, night-3 hairlines, blue-60 links.
- **Layout:** one alignment axis, left on column 1. Section types: hero, wide (H2 over 1–6, lead over 7–12, figure
  under), split 5/7 alternating, statement, grid, table, FAQ, band. Never three of a kind in a row.
- **Copy:** home 600 to 700 words. Per section a headline, a lead of 25 words at most, three points at most. The
  detail lives on the product and agent pages.
- **Motion:** each figure plays once at 35% in view (lines draw, a card arrives, a count runs, a control switches,
  a button presses), 1.2 to 2.4s, then rests. The hero alone carries one slow loop (dots travel the agents' lanes
  into the Desk, 9.6s cycle) with a pause button, stopped off screen. Reduced motion shows every end state. Hovers
  as §10.1: blue border, no lift.
- **Banned on the site:** captures outside the agent pages, tilt, perspective, floating or overlapping stacks,
  glows, grain, gradients, the `--ap-depth-*`, `--ap-glow-*` and `--ap-grain*` tokens, navy heroes, a second loop,
  scroll-linked motion, centred section heads, trial or availability claims.

### 10.2 Social safe zones

| Format | Canvas | Margin | Unsafe zones |
|---|---|---|---|
| Carousel slide (LinkedIn, Instagram) | 1080 × 1350 | 72 | Bottom-right 220 × 96 holds the slide counter "2 of 8" |
| LinkedIn single image, link post | 1200 × 627 | 56 | none (the MP4 version is 1200 × 628: H.264 needs even sides, one row is added) |
| Square | 1080 × 1080 | 72 | none |
| Story, Reel cover | 1080 × 1920 | 72 at the sides | Top 250, bottom 340 (app UI) |
| X, LinkedIn landscape | 1600 × 900 | 80 | Text inside the centre 1440 × 810 (feed crops) |
| LinkedIn cover | 1128 × 191 | 24 | Left 300 (the page logo overlaps on desktop); live area x 300 → 1104 |
| YouTube banner | 2560 × 1440 | none | Everything that must read inside the centre 1546 × 423 |
| Profile picture | 400 × 400 | none | Circle crop: the mark inside the centre 70% |

#### 10.2.1 Social v3: gradients and depth

The launch posts read as sterile: a white or navy ground, a headline on top, a small scheme in a flat card, marks as
tiny tiles. Social v3 keeps the system (Averta, the agent colours, the marks, the copy, the honesty rules) and changes
how a post is lit and staged: **the ground is light from the agents, the UI floats in depth, and most posts move.**
Think launch visuals from Linear, Vercel, Arc or Raycast: crafted and rich, never cute. It applies to social canvases
and their MP4 loops only; the site, product guidance, email, display and OOH stay flat.

Kit: `campaign/social/kit/` (`social-kit.css`, `kit.js`, `README.md`), helpers and recorder `scripts/lib-social.mjs`,
reference posts `campaign/social/kit/reference/` (renders in `campaign/png/social/reference/`), live page
`brandbook/social.html#v3`. Tokens: `--ap-loop`, `--ap-depth-*`, `--ap-glow-*`, `--ap-grain*` in `shared/tokens.css`.

**Grounds.** Two bases, by family, so a feed alternates. **Navy** (`--ap-night`, class `ap-navy`): agents, product
and features, data and story. **Light** (`--ap-canvas`, class `sv--light`): education and opinion, events and
community (a quote may take either). The light ground is the light twin of the navy one, not another style: the same
staging (floating cards, large marks, the team row), the same type scale, the same composition grammar, one soft light
behind the cards and canvas everywhere else. This replaces the four flat family grounds of the launch set (white, wash,
navy, canvas). Never white and navy in one post.

**Gradient recipes.** A gradient is two to four soft lights (`.sv-glow`: radial, blurred 64px, `screen`-blended on
navy) over the base, never a linear stripe and never a fill on anything else. The colour says who:

| Post is about | Lights on navy | Lights on light |
|---|---|---|
| One agent (solo) | Its on-dark base, large (α .55–.7) + its on-dark ink as a smaller hot core (α .5–.6) + a grey-80 steel counter-light in the opposite corner (α .35–.45). With a large mark: the base sits off the mark, behind the cards (α .4–.5), no hot core | Its `-light` alone, 1300–1500px, behind the cards; canvas everywhere else. No `-tint` core |
| A handoff between two agents (pair) | Agent A's base on the side the story starts, agent B's on the side it ends. Named pairs: Nova → Atlas (peony → tangerine), Iris → Echo (violet → cyan), Echo → Atlas (cyan → tangerine). Never Sage with Juno (lime and emerald merge) | The two `-light`s, same rule |
| The team | `.sv-aurora`, restrained: six lights in department order, left to right, on a band tilted 6–14deg (never a circle), at α .42 | The same band of the six `-light`s at half `--ap-glow-alpha-light` (α .35), behind the stage, no second band: a breath of the six, never a rainbow |
| Claire | No light of her own: steel only | Steel only |

Never in a light: electric blue, orange (`--ap-orange`), status colours, data colours, an agent's `-tint`. Nothing
animates its colour. A light never doubles up behind a large mark: the mark carries its own faint bloom, and the
corner it sits in stays navy (or canvas).

**Text over a gradient.** Contrast is measured on the actual pixels behind the text (`node scripts/lib-social.mjs
audit`, at the poster frame and six frames of the loop): body ≥ 4.5:1, display (48px or more on the canvas) ≥ 3:1.
Glow centres before blur (worst case), computed:

| Agent | Navy + base α .6: grey-10 / grey-40 | Navy + base α .3: grey-10 / grey-40 | Navy + hot core α .6: grey-10 | Canvas + `-light` α .85: grey-100 / grey-80 |
|---|---|---|---|---|
| Nova | 6.05 / 3.47 | 10.03 / 5.75 | 4.68 | 6.61 / 3.74 |
| Atlas | 4.63 / 2.66 | 8.69 / 4.99 | 3.92 | 7.28 / 4.12 |
| Iris | 5.19 / 2.98 | 9.11 / 5.22 | 4.27 | 7.08 / 4.00 |
| Echo | 4.12 / 2.36 | 8.08 / 4.64 | 3.60 | 7.52 / 4.25 |
| Sage | 3.85 / 2.21 | 7.80 / 4.48 | 3.43 | 7.72 / 4.37 |
| Juno | 4.32 / 2.48 | 8.30 / 4.76 | 3.74 | 7.44 / 4.21 |

So: on navy, display text in grey-10 may cross any light; body text sits where a light is at α .3 or less; grey-40
secondary text (and the legal line) sits on plain navy or a faint edge; **no text over a hot core**. On light,
text is grey-100 over a `-light` glow (the legal line goes grey-100 there); grey-80 stays on plain canvas. Place the
lights first, then the text in the dark (or pale) part, then audit.

**Grain.** A static `feTurbulence` tile (fractal noise, base frequency .8, three octaves, desaturated, 240px), over
the ground only, under the stage and the text: `soft-light` at `--ap-grain` .11 on navy, `multiply` at
`--ap-grain-light` .07 on light. It also dithers the lights against H.264 banding. Never animated, never on a card.
A vignette (navy at 85% at the edge) closes navy frames.

**Depth.** Four layers, back to front: ground (lights) · grain · stage (3D) · text. The stage has one camera,
`perspective: --ap-depth-perspective` (1700px on a 1080-wide canvas, 1900px at 1200, 2600px at 1600). A **plane** is a
tilted surface: rotateY up to ±18deg (`--ap-depth-tilt`), rotateX up to ±12deg (20deg for a card seen from above on
light), rotateZ up to ±4deg; every plane in a post leans the same way. Inside a plane, three layers: back
(`--ap-depth-back` −360px), mid (0), front (`--ap-depth-front` 220px). A **floating card** is white (navy posts too:
the light agent set comes back inside it) or `--ap-night-2`; radius 16 × `--k` (26–30px on a 1080 canvas); **one
elevation**: `--ap-depth-shadow` on light, `--ap-depth-shadow-dark` on navy, nothing inside the card has a shadow. A
coloured light under a card (`.sv-halo`) is a glow of the agent's colour, not a second shadow. Cards never run under
text, never carry more than one real line plus labels from the scheme vocabulary (§8.3), and may crop off the frame
edge only where they hold no words. Two or three cards per post; one is enough on a 1200 × 627.

**Marks, large.** One agent mark at 640–960px is the hero of an agent card: on-dark base on navy, flat, upright,
never tilted with a plane, with at most a faint bloom of its own colour behind it (`.sv-mark__glow`: a soft disc at a
third of `--ap-glow-alpha`, the team row at half that); no ground light is placed behind it. It may be
cropped by one or two frame edges (35% of its width at most; the detail that names it stays in: Nova's dots, Atlas's
plane, Iris's glint, Echo's rings, Sage's vein, Juno's play). Cards may pass in front of it: that is the depth. The
team appears as the six marks in one row in department order (96–132px each, 40–56px apart), receding on a plane,
each with half the bloom, never a halo; never in a circle, never with Claire. One mark or two may orbit (`.sv-orbit`, kept upright);
the team never orbits. The name is always on the post as a lockup.

**Type on social canvases** (canvas px; the margin is §10.2's):

| Format | Display | Big number | Lead | Label, lockup | Small | Legal |
|---|---|---|---|---|---|---|
| 1080 × 1350 | 96–116, 800, −0.035em, 1.02 | 380, 800, −0.055em | 40–46 | 30 | 26 | 20 |
| 1080 × 1080 | 88–92 | 320 | 34–36 | 28 | 24 | 20 |
| 1080 × 1920 | 104 | 420 | 44 | 30 | 26 | 20 |
| 1200 × 627 | 52–60 | 200 | 26 | 22 | 20 | 16 |
| 1600 × 900 | 80 | 280 | 34 | 30 | 26 | 20 |

Two type levels per post plus labels: hierarchy by size and weight; grey-10 / grey-40 on navy, grey-100 / grey-80 on
light. No gradient text, no outlined text, no uppercase. Mono only for timestamps.

**Composition archetypes** (one idea per post; the reference file shows each):

| Archetype | Layout | Reference |
|---|---|---|
| Agent card | The mark at 900px cropped top-right, two cards in front of it (the agent's work, then what goes to you), the lockup, the agent's line as display and its second sentence in grey-40, legal | `nova-card` (PNG + MP4) |
| Big number | The number at 380px top-left with its sentence under it, the agent's work fanned in depth bottom-right, the lockup and "Fernway demo workspace", legal. The number counts up in the loop | `number-48k` (PNG + MP4) |
| Carousel cover | Display at 112–116px, lead, one card in depth, the team row receding under it on the aurora, counter "1 of 8" | `how-it-works-cover` (PNG + MP4) |
| Carousel inner slide | Lockup top-right, display + lead, two cards stacked in depth (the work, then its explanation in front), the counter. Inner slides may be stills | `how-it-works-05` (PNG) |
| Event, countdown | Light ground, the event line, title, date; the agenda (or the four day cells) on a plane seen from above over the restrained team light; tiles and "Register" bottom-right | `webinar-square` (PNG + MP4) |
| Quote | Light or navy; the quote at display size at the bottom, signed by the wordmark (brand quotes) or the agent's lockup; above it, in depth, what the line is about: the team row receding on a plane, or one or two floating cards that prove it, on the team or the leading agent's light | `education/quote-01` … `quote-03` |
| Feature or scheme | The scheme's cards rebuilt as HTML cards on one plane (2–3 cards, the one real line), the agent's light behind | `how-it-works-05` |
| Landscape 1200 × 627 | Text column left (520px), the stage right: cards stepping down in depth, joined by lines with a travelling pulse | `handoff-landscape` (PNG + MP4) |
| Profile and covers | Profile 400 × 400: the wordmark on navy with a steel light, never an agent mark. LinkedIn cover and YouTube banner: the team aurora across the live area, the team row in its centre, no cards | `brandbook/social.html#v3` |

**Motion loops.** A large share of posts ship as an MP4 loop next to their PNG.

- **Period** `--ap-loop`: 8000ms (6000–10000ms allowed). 30fps, so 240 frames. H.264 (High, yuv420p, CRF 18, `-tune
  grain`, faststart), no sound, the size of the post (odd sides get one row: 1200 × 628).
- **Seamless by construction:** every animation lasts the period or an exact fraction of it, repeats forever and has
  a negative delay (phases are fractions in [0, 1)). The recorder seeks the page clock to each frame (no screen
  capture) and checks that the frame at t = period equals frame 0 (`seamless yes` in its output).
- **Beats in one period:** reset 0–8% (what left comes back: a count starts, steps are empty) · act 8–40% (the lead
  mark plays its signature at 8–12% of the period, steps pop in 60–90ms apart, a count runs for 30%) · hold 40–88%
  (only the ambient motion) · release 88–100% (steps and the count fade back to the frame-0 state).
- **What moves:** lights breathe (40px, scale 1.1, there and back over the period); cards drift (16px at most, no
  rotation added); marks hover (18px at most) and replay their signature once (`.sv-sig`, rest → beat → rest, same parts
  and easings as `<id>-motion.svg`); steps pop in with `--ap-spring` (a Sent pill, a tick, a skeleton line writing);
  numbers count with `--ap-ease`; a pulse travels a connector.
- **What never moves:** text (headline, lead, lockups, labels, the counter, the legal line), the wordmark, the
  camera (perspective, plane angles), the grain, colours. No flashing, nothing faster than 120ms, nothing that bounces
  after rest.
- **Poster frame:** the PNG of the same name is the frame at `data-poster` (60% of the period by default): every
  step in, the count at its value, the signature at rest. That PNG is also the still post.
- Reduced motion (live preview): the page rests on the poster frame.

**Don't.** A gradient on a mark, card, button or text; electric blue or orange in a light; a light behind a large mark, a mark in
a coloured blob, a six-colour band behind content that reads as a rainbow; glass blur; a shadow
inside a card; text over a hot core or a tint; a mark tilted, recoloured, outlined or cropped past its detail; the
six in a circle or orbiting; a card over text; a loop that cuts (a positive delay, a finite animation); a count that
snaps back on screen; a post without its name in text, its "Fernway demo" label on a number or the legal line.

### 10.3 Display and OOH

- Display (IAB): 300×250, 728×90, 160×600, 300×600, 970×250. White ground, 1px grey-20 border all round, padding
  12px (16px from 300px wide), lockup bottom-left, 72px wide at least, one orange button, one agent (or the team chart: the You pill above the six wash tiles, connectors in agent colours, when the line is about the team). Headline
  20–26px/800 (30 on 300×600, 36 on 970×250), support 13px/400 (14–16 on the larger sizes, none at 90px tall),
  button 13px/600. Per-size table: brandbook/marketing.html#display.
- OOH: 48-sheet billboard 2:1 (and the 3:1 digital billboard 1920 × 640 on the same grid), six-sheet 2:3 portrait, digital portrait 9:16. Margin 6% of the short side.
  Headline 7–9% of the canvas height, 7 words at most, one mark at 25–40% of the height, lockup and URL
  bottom-left at 3%. No body copy, no scheme detail under 1.2% of the height.

### 10.4 Email

600px column, 32px side padding (16px under 480px), white body on a grey-05 page. Live-text lockup top-left,
headline 32/800 live text, body 16/1.6, one bulletproof orange button (16/600 white label, 10px radius, 48px
tall, auto width), secondary link in blue-ink. Marks as PNG @2x with `alt` text. Footer: the legal line and the
unsubscribe line, grey-80 13px. Dark mode: let clients invert; never rely on a white mark.

### 10.5 Launch film

16:9 at 1920×1080, 9:16 at 1080×1920, 1:1 at 1080×1080. Title-safe 90% of the frame, action-safe 93%. Grounds:
white, canvas or navy. Headline 96/800 (16:9), support 40/400. Lower third: the agent's mark at 48px + name
36/700, bottom-left inside title-safe. Captions burnt in, 44/600, grey-100 on a white 85% plate (grey-10 on
navy), in the bottom 20%. End card: the v2 lockup centred at 25% of the frame width, the URL under it, the legal
line at 22px. Schemes run at 960 × 540 scaled to the frame.

## 11. Photography

None. No stock photos, no people, no product shots, no screenshots. Schemes and type do the work. Fernway is
fictional and never shown as a photographed place. One exception: the website (Web v4, §10.1.1) shows real
captures of the prototype's UI as product proof, framed and unedited except for the agent marks.

## 12. Accessibility

- Text AA: 4.5:1 for body, 3:1 for 24px+ or 19px bold. Every pair in this file lists its ratio; nothing under
  grey-80 on light.
- Marks: the name next to the mark, or `role="img"` + `aria-label` (the SVG files carry a `<title>`). Repeated
  decorative marks get `aria-hidden="true"`.
- Schemes: `role="img"` and an `aria-label` that says what happens ("Nova sends four ready replies at once").
  If the headline already says it, `aria-hidden="true"`.
- Focus: a 2px white + 2px electric blue ring (`--ap-focus`), never removed. Tap targets 44px.
- Colour never carries meaning alone: agents carry their name, statuses a word, charts their labels.
- Motion: reduced motion honoured everywhere; nothing flashes more than 3 times a second.
- Films: burnt-in captions and a transcript; nothing carried by sound alone.

## 13. Proof and honesty

- No customer logos, testimonials, ratings, user counts or market stats. We have none and we don't make them up.
- Numbers come from the Fernway demo only, each framed "in the Fernway demo" or next to the Fernway name.
- Pricing appears only on pricing.html and in the home page's pricing teaser, each time labelled illustrative
  pricing for a 2028 product concept.
- The legal line goes on every surface that leaves the building: "Agorapulse v2 is a 2028 product concept.
  Fernway is a fictional demo brand."

## 14. Tokens removed or changed in v2

| Token | Change |
|---|---|
| `--agent-*-shade` | Retired with the characters (arms and feet). Left in `tokens.css` until `shared/scenes` is rebuilt; do not use |
| `--ap-grey-150` | Role changed: no longer "character features"; now the darkest ink inside a scheme |
| `--ap-green-100` | Role narrowed: the tick inside a scheme |
| Added (Social v3) | `--ap-loop`, `--ap-depth-perspective`, `--ap-depth-tilt`, `--ap-depth-back`, `--ap-depth-mid`, `--ap-depth-front`, `--ap-depth-shadow`, `--ap-depth-shadow-dark`, `--ap-glow-alpha`, `--ap-glow-alpha-light`, `--ap-glow-blur`, `--ap-grain`, `--ap-grain-light` (§10.2.1); no new colour |
| Added | `--ap-night`, `--ap-night-2`, `--ap-night-3`; `--agent-*-dark`, `-dark-wash`, `-dark-ink` at `:root`; `--ap-data-1…3`, `--ap-data-other`, `--ap-data-seq-1…4`; `--ap-spring`, `--ap-beat`, `--ap-mark`; `--ap-mark-xs…xl`; `--ap-r-tile`; `--ap-grid-gap`; `--ap-legal` |
