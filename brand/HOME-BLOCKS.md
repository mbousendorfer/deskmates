# Home blocks · Web v7 contract

Owner: narrative lead + art director. Status: the brief every home block agent follows, 2 December 2026.
Supersedes `brand/SITE-DIRECTION.md` §2.1 (the Web v6 blueprint) for `home.html` only. Everything else in
SITE-DIRECTION §3 (grid, type, figures, motion, bans) still holds unless this file says otherwise.

**Direction, from Matt:** go back to the original home, "Agorapulse used to be your tool. Now it's your team.",
a hero and a story, told with the scheme library (`shared/scenes`), plus a few real captures where the product
proves the claim. SaaS density: informative, never verbose. Every block has its own layout. Fresh, never rainbow.

What was rejected, so nobody walks back into it: v3 (3D depth, glows), v4 (screenshots everywhere, long copy),
v5 (schemes only, the same split layout in every section: "chiante"), v6 blueprint (H1 "Six AI agents run your
social media. You make the calls.", four-capture tabs, pins; it did not convince).

---

## 1. The narrative

Nine beats, tool to team. One idea per beat; each block hands the next one its question.

| # | Block | Beat | The reader leaves with |
|---|---|---|---|
| 1 | hero | Agorapulse used to be your tool. Now it's your team. | Six agents work; I get the decisions |
| 2 | before | Your morning is eight tabs. | Yes, that's my morning |
| 3 | team | Six agents, one department each. | Who they are, what each does alone, what always comes to me |
| 4 | features | Your morning in ten minutes. | The real Desk: brief, Needs you, Send 4 ready |
| 5 | control | You set how far each agent goes. Every action shows its work. | Suggest · Draft · Act per action, reasons, Undo |
| 6 | week | Approve the plan, not forty posts. | The team works the week; I approve sets |
| 7 | reassurance | One month in the Fernway demo. What stays in your hands. | Named numbers, a ledger, limits that hold |
| 8 | pricing | One price per workspace. No AI credits. | What it costs, and what happens at capacity |
| 9 | close | Meet your team. | Try the live demo |

**Length.** The copy below counts about 800 words (main only, hidden tab panels included; nav and footer
excluded). Range 750 to 850. A block agent may cut words; adding any needs this file changed first.
Target page height at 1440: 9,000 to 10,000px (the original measured 14,900).

**Voice** (brand/MESSAGING.md §6, stop-slop): use the copy verbatim. Agents are the subject ("Nova drafts"), people
decide. Numbers carry their name and sit next to "Fernway demo". No em dashes, no exclamation marks, no
rhetorical questions, no "not X, it's Y", sentence case. Pronouns: Nova, Iris, Echo, Juno "she"; Atlas, Sage "it".
Claire is a person, her grey ring-and-tick glyph, never a seventh agent.

---

## 2. The blocks

Grounds down the page, never three neighbours alike, one wash, one navy band:

```
hero        white, canvas band behind the lower half of the figure
before      white
team        canvas
features    white
control     wash · Nova
week        canvas
reassurance white
pricing     canvas
close       navy (the one dark band), loose
footer      white, hairline on top
```

Visuals across the page: 9 schemes (plus the six `dept-*`), 5 captures. Schemes explain an idea; captures prove
the product exists. Reference numbers point at the board
(`…/scratchpad/board/board-1.png`, `board-2.png`, crops in `board/crops/`): we borrow the structure, never the
colours, gradients or dark grounds.

Column math at 1440 (content 1200, 12 columns of 78 + 24 gaps): 3 = 282 · 4 = 384 · 5 = 486 · 6 = 588 · 7 = 690 ·
9 = 870 · 12 = 1200.

---

### 2.1 `hero` · the line

- **Job:** say what changed in one breath, show the team at work, hand over the demo.
- **Ground:** white. A canvas band starts at the middle of the figure and runs to the section's end (a
  pseudo-element or an inner full-bleed div; never a CSS gradient). Do not give the section the `.section` class
  (it would zero the top padding of `before`); set its own padding: top `clamp(48px, 2rem + 3vw, 96px)`, bottom
  `calc(var(--ap-section) / 2)`.
- **Layout (board #7, Linear chapter opener):** head row on 12 columns: the H1 over columns 1 to 7, lead + actions
  + fact line over columns 8 to 12, the lead's first line aligned with the H1's second line. Under it, 48px down,
  the figure across all 12 columns. Under the figure, on the canvas band, one row: the works-with line left, eight
  network glyphs right.
- **Visual:** `hero-desk` (1200 × 720) in a white `.scene` stage with a 1px grey-20 border (viz.css does this for
  `.hero__fig .scene`; replicate it under `.b-hero`). Wrapper `div.b-hero-fig[data-loop]` (position: relative)
  holding the stage and the `.fig-pause` button (markup: §3.7). This is the site's one loop.
  Glyphs: `site/img/icons/{instagram,tiktok,linkedin,facebook,youtube,x,google-icon,trustpilot}.svg`, 24px,
  official colours, `alt` = network name, no visible names.
- **Distinctive:** a two-size headline. The H1 is one element in two lines: the old line small, the new line huge.
  `<h1><span class="b-hero-was">Agorapulse used to be your tool.</span> Now it's your team.</h1>`; the span is
  `display: block`, `--ap-display-sm`, weight 700, grey-80, 8px above the big line; the big line is
  `--ap-display-xl` (44 → 88), weight 800, line-height 1, tracking -0.03em, grey-100. It is the only place on the
  site that uses `--ap-display-xl`.
- **Phones:** head stacks (H1, lead, actions, fact); the figure fills the content width; the band starts at the
  figure's middle; glyphs wrap to two rows of four.

```text
Agorapulse used to be your tool.
Now it's your team.
Six AI agents run your inbox, posts, reports, listening, campaigns and video within limits you set. They bring you the decisions, each with its reason and an Undo.
[Try the live demo]  (orange, https://mbousendorfer.github.io/protopulse/, new tab, i-out icon + sr "(opens in a new tab)")
[Meet the agents]    (stroked, agents/index.html)
The demo runs on Fernway, a fictional outdoor brand. No sign-up.
Works with the channels you already run.   + 8 glyphs
```

### 2.2 `before` · eight tabs

- **Job:** name the reader's morning so they nod; turn to "three decisions".
- **Ground:** white, `section.section`.
- **Layout (board #6, Linear statement + three line drawings):** a statement H2 across columns 1 to 9, left
  aligned: the first sentence in ink at `--ap-display-lg` / 800, the second as `.soft` (400, grey-80) in the
  same size. 48px under it, the scheme across 12 columns. Under the scheme, 32px down, three columns (4 each) with
  a grey-20 hairline on top of each: bold label, one sentence. Under them, the turn line as `.lead`, columns 1 to 8.
- **Visual:** `before-after` (960 × 540) on a canvas `.scene`, the SVG at 960px max inside the stage (centred in its
  stage is allowed).
- **Distinctive:** the only statement-size H2 before the close, in two inks; the three pains read as a table of
  facts under the drawing, not bullets.
- **Phones:** columns stack, each keeps its hairline.

```text
Your morning is eight tabs. Every tool has an AI button now, and you still do the work around it.
Inbox. You read every comment to find the four that need you.
Reports. Monday morning goes on the report for your boss.
Video. Your 52-minute live waits on YouTube for someone to cut it.
Agorapulse v2 gives those tabs to six agents and brings you what needs a person.
```

### 2.3 `team` · meet the six

- **Job:** introduce each agent as a job card: what it does, what it does alone, what always comes to you.
- **Ground:** canvas, `section.section.section--canvas`.
- **Layout (board #2, Attio side-list switcher):** head (H2 + lead) over columns 1 to 6. Under it, 48px down: a
  vertical tab list on columns 1 to 5 (six rows: 40px wash tile with the mark, name 16/700, department 14/400
  grey-80; row height 64px, rows split by grey-20 hairlines) and one white stage on columns 6 to 12 showing the
  selected agent's panel. Claire's line sits under the list (`shared/marks/claire-tile.svg` 32px + the sentence).
- **Panel:** the `dept-<id>` scheme (480 × 360) at the top of the stage, then the job line (`.h4`), then two short
  rows "On her own" / "On its own" and "Always you" (label 14/600, text 16/400), then "Meet <Name>" as `.link` with
  `i-arrow` to `agents/<id>.html`.
- **Behaviour:** the `[data-tabs]` pattern main.js already wires: `div[data-tabs] > div[role=tablist]
  [aria-orientation=vertical] > button[role=tab][aria-controls][aria-selected]` + six `div[role=tabpanel][id]`,
  all but Nova's `hidden`. Click, Enter or Space selects; arrows (all four), Home and End move focus. Never
  autoplay. A newly shown scheme plays when it is 35% in view (viz.js, nothing to add).
  Selected row: white fill, grey-20 border, name 700. Hover and focus-visible: 1px blue border, 120ms. No side
  bar, no blue fill, no lift.
- **Distinctive:** the only switcher on the page, and the only place the six departments get a full card each.
- **Phones (< 768) and 1024:** the list becomes a 3 × 2 (phones) or 6 × 1 (1024) grid of compact tab buttons (tile
  + name), the panel full width under it.

```text
Six agents, one department each.
Each one has a job, a schedule and a setting for every action.

Nova · Community | Answers comments, DMs and reviews.
  On her own: shipping questions, spam, refunds up to €15.
  Always you: press, legal, safety and injuries.
  Meet Nova
Atlas · Publishing | Plans the week and publishes it.
  On its own: moves posts to better slots, fills empty ones with drafts.
  Always you: any post that names a competitor.
  Meet Atlas
Iris · Insights | Turns your numbers into a morning brief.
  On her own: the brief at 07:00, alerts when a number moves.
  Always you: sharing a report beyond you and Claire.
  Meet Iris
Echo · Listening | Watches competitors, mentions and trends.
  On her own: files every mention, flags negative spikes.
  Always you: public counter-moves and contacting creators.
  Meet Echo
Sage · Strategy | Turns a brief into a campaign.
  On its own: tracks live campaigns, raises calendar moments three weeks ahead.
  Always you: the editorial pillars.
  Meet Sage
Juno · Video | Cuts your long videos into clips.
  On her own: captions and a framing per network.
  Always you: changing words in someone's voice.
  Meet Juno
Claire, a person, approves what the team escalates.
```
(The " | " separates fields in this file only. On the page the tab shows name and department; the job line
opens the panel.)

### 2.4 `features` · the morning on the real Desk

- **Job:** prove the promise on the real product: one screen, three moments, ten minutes.
- **Ground:** white, `section.section`.
- **Layout (board #8, Intercom steps under one visual, turned upside down: the steps sit above):** wide head (H2
  over columns 1 to 6, lead + link over 7 to 12, aligned to the H2's first line). 48px down, a time rail across 12
  columns: one grey-20 hairline with three stops at columns 1, 5 and 9; at each stop the time (20/700 tabular,
  Averta), then the bold label and one sentence (columns 4 wide). 32px down, one canvas stage across 12 columns
  holding the two captures stacked 16px apart: the brief strip, then the Desk. The stage cuts the Desk capture at
  its bottom (stage max-height so the Desk shows about 480px; no bottom padding; the cut edge is straight, no fade).
- **Visual:** captures `desk-brief-crop.webp` (1168 × 209, its own border: no frame) and `desk-tabs-crop.webp`
  (1136 × 626, keeps a 1px grey-20 frame, radius 12), both at 0.97 to 1.0 of natural size at 1440.
- **Distinctive:** the only real-screen hero moment on the page, read through a clock. The times are the section's
  structure.
- **Phones:** the rail stacks: one stop per row, time above the text, a hairline on top of each stop (never a
  vertical line beside the times); captures keep at least 0.6 of natural size and run off the
  stage's right edge (`overflow: hidden` on the stage).

```text
Your morning in ten minutes.
Open one screen, the Desk. Iris has written the brief, and only what needs you is waiting.
More on the Desk  (link, product/desk.html)
07:00 Iris writes the brief. 18 need you, 231 handled alone overnight, in the Fernway demo.
08:00 You open Needs you. Each card names the agent, its reason, its sources and how sure it is.
08:10 You send what is ready. "Send 4 ready" sends the replies Nova is sure of, with one Undo.
```
Alt texts: "The Fernway demo Desk at 07:00: Good morning, Sam. 18 need you, 3 urgent; 231 handled alone since 18:40
yesterday." · "The Fernway demo Desk, Needs you: a journalist asks about PFAS in the Storm Jacket; Nova drafted a
holding reply, 96% confident, with three options."

### 2.5 `control` · autonomy you set, work you can read

- **Job:** answer "will it post something stupid": a setting per action, a reason on every card, an Undo.
- **Ground:** Nova wash, `section.section.section--wash.is-nova`. Stages are white (viz.css). Onward links are
  `.btn.btn--secondary.btn--sm` (blue ink fails contrast on a wash).
- **Layout (board #3, Stripe accordion with UI, as a zigzag of two rows):**
  Row 1: scheme stage on columns 1 to 7, text on 8 to 12 (H2, lead, the accordion, button).
  Row 2, 96px down: text on columns 1 to 5 (`.h3`, one paragraph, one line, button), scheme stage on 6 to 12.
- **Accordion:** main.js's `[data-acc]` pattern: `div[data-acc] > div.acc__item(.is-open) > h3 > button.acc__btn
  [aria-expanded][aria-controls]` + `div.acc__panel[id]`. Ship Act open (`is-open`, `aria-expanded="true"`) so the
  no-script page reads right. One row open at a time. Write the open/close CSS yourself under `.b-control`
  (home.css is retired): `grid-template-rows: 0fr → 1fr`, 180ms `--ap-ease`. Rows: white, grey-20 hairlines, the
  step name 16/700, a plus/minus from the sprite (`i-plus`, turned 45°). Blue only on hover/focus borders.
- **Visual:** `autonomy-dial` (row 1), `explain` (row 2), 720 × 540 each, at 7 columns (≥ 590px drawn).
- **Distinctive:** the one coloured ground on the page; the only accordion; two rows that cross sides.
- **Below 1200:** each row stacks, text first, the stage under it at 784px max.

```text
You set how far each agent goes.
Every action has its own setting. New workspaces start cautious, and agents ask for more with a record you can read.
Suggest: Nova proposes a reply. You write it.
Draft: Nova drafts it. Nothing goes out until you confirm.
Act: Nova sends it, with an Undo. She asked first: you approved 46 of her last 50 complaint replies unchanged, in the Fernway demo.
[More on autonomy]  (product/autonomy.html)

Every action shows its work.
Each card names the agent, its reason, the Playbook rule it followed, how sure it is and its sources. Anything reversible carries an Undo with the time left.
Two undos in 24 hours and the agent goes back to drafting.
[More on trust]  (product/trust.html)
```

### 2.6 `week` · approve the plan

- **Job:** show the team working the week, and the reader approving sets instead of posts.
- **Ground:** canvas, `section.section.section--canvas`.
- **Layout (board #4, Framer platform bento):** head (H2 + lead) on columns 1 to 7. 48px down, a bento of four
  white tiles (`a.card`, the whole tile links to the agent page, hover = blue border, no lift), 24px gaps:
  - Row 1, Atlas, 12 columns: text on columns 1 to 3 inside the tile, the capture on 4 to 12, running off the
    tile's right edge and bottom (cut, never shrunk under 0.75).
  - Row 2, Sage (6 columns) and Echo (6 columns): text on top (24px padding), the scheme under it edge to edge of
    the tile (no inner padding, so it draws at about 586px).
  - Row 3, Juno, 12 columns: text on top left, the capture under it at 1:1, cut at the tile's right edge.
  Tile text: agent tile 24px + "Name · Department" 14/600, then one sentence 16/400.
- **Visual:** captures `plan-review-crop.webp` (1136 × 449, own border) and `video-clips-crop.webp` (1136 × 329,
  own border); schemes `campaign` and `signal` (720 × 540). Wrap each scheme in `<span aria-hidden="true">` (the
  tile's text says it).
- **Distinctive:** the only grid of mixed shapes; four agents in one glance, each in its own tile.
- **Below 1200:** one tile per row, full width; the Sage and Echo schemes cap at 784px.

```text
Approve the plan, not forty posts.
Every Thursday Atlas drafts next week. The other agents bring what they found, ready to approve.
Atlas · Publishing. Week of 1 December: 14 posts on 5 networks in the Fernway demo. Approve it in one go, or take posts out first.
Sage · Strategy. Trail Week runs at 118% of target on TikTok in the Fernway demo, so Sage moves two posts there.
Echo · Listening. Negative mentions hit 3× the usual volume in the Fernway demo. Echo brings three ready moves.
Juno · Video. Juno picks the clip to send first, captions it and frames it for each network.
```

### 2.7 `reassurance` · the record and the limits

- **Job:** proof without fake proof: named demo numbers, the real ledger, then the limits that hold on every plan.
- **Ground:** white, `section.section`.
- **Layout (board #9 Attio big-number band, #11 changelog as proof, #12 Notion commitments grid):**
  Part A: head (H2 + lead) on columns 1 to 7. 48px down, four numbers stacked on columns 1 to 3 (number
  `--ap-display-lg` / 800 tabular, its name 16/400 under it, 24px between, a grey-20 hairline on top of each),
  beside a canvas stage on columns 4 to 12 holding the Activity capture (cut at the stage's bottom after about
  five rows).
  Part B, 96px down: `.h3` on columns 1 to 7, then three commitment cells (4 columns each): `svg.ic` from the sprite
  (`i-check`, `i-lock`, `i-pause`: add `i-pause` to the block's own sprite as `b-reassurance-i-pause`), bold label,
  one sentence. Cells have a hairline on top, no card, no fill. Then one `.note` line.
- **Visual:** capture `activity-crop.webp` (1136 × 404, keeps a 1px grey-20 frame, radius 12) at 0.77 or more.
- **Distinctive:** the only numbers on the page; the only icon row.
- **Never:** logos, quotes, ratings, customer counts, "trusted by". Every number keeps "Fernway demo" in sight.
- **Phones:** numbers become a 2 × 2 grid above the stage; cells stack.

```text
One month in the Fernway demo.
Fernway is a fictional outdoor brand, 30 days into its demo workspace. Demo data, not customer results.
478 of 526  messages a week Nova answers on her own
88  actions done alone today
34  decisions that came to you
1  action you undid
What stays in your hands.
Daily caps. Nova sends 200 public replies and refunds €300 a day at most.
Escalation. Injuries, press and legal go to you or Claire, on every plan.
Pause. Any agent stops with one button, and its work waits for you.
Agents never see your network passwords.
```
Alt text: "The Activity log in the Fernway demo: Nova answered @tom.bivouac, refunded €9.90 shipping and hid 12 spam
comments; Atlas moved Friday's reel to 18:30; each line has its Undo and the time left."

### 2.8 `pricing` · one price

- **Job:** state the price as a fact and remove the credits fear.
- **Ground:** canvas, `section.section.section--canvas`.
- **Layout (board #15, Intercom pricing teaser):** text on columns 1 to 5: H2, lead, then three plan rows stacked
  (each `a.card` to `pricing.html`, 16px apart: plan name 19/700 + the agents' 20px tiles in a row, one line under,
  the price right-aligned in `--ap-display-sm` / 800 tabular with "a month" 14/400), then the rule line (`.note`)
  and the link. The scheme stage on columns 6 to 12, vertically centred on the text.
- **Visual:** `capacity` (720 × 540): Nova's meter fills, Act slides to Draft, "I'll draft the rest until the 1st."
- **Distinctive:** prices as rows of a ledger with the agents they buy, beside the one drawing of what happens at
  the limit.
- **Below 1200:** stacks, rows first.

```text
One price per workspace. No AI credits.
At capacity, an agent drafts instead of acting. Nothing is charged without a click.
Core team · Nova, Atlas and Iris · 2 seats · $149 a month
Full team · all six agents, as in the Fernway demo · 3 seats · $399 a month
Multi-brand · up to 5 brands · 8 seats · $899 a month
Billed annually. Illustrative pricing for a 2028 product concept. Approvers like Claire are free.
See pricing  (link, pricing.html)
```

### 2.9 `close` · meet your team

- **Job:** end on the demo, the way the original did.
- **Ground:** navy, `section.section.section--navy.ap-navy.section--loose` (the page's one dark band).
- **Layout (board #16 Linear final CTA, #13 Attio integrations wall):** two columns. The `networks` scheme on a
  night-2 stage over columns 1 to 7; on 8 to 12, centred on the stage as one stack: the team row
  (`shared/marks/team-on-dark.svg`, 204 × 24 drawn at 2× = 408 × 48, `alt=""`), 24px down the H2 at
  `--ap-display-lg` / 800 (use `class="h1"` on the h2), then the lead, the actions and the setup line (`.note`).
  (Changed at assembly: with the marks and H2 on top and the copy alone on 8 to 12, the band's top right stood
  empty.)
- **Buttons on navy:** primary stays orange (`.ap-navy` flips it to orange-80). Restyle the secondary under
  `.b-close`: transparent fill, 1px `--ap-night-3` border, `--ap-grey-10` text, hover border `--ap-blue`
  (`.btn--secondary` as is draws a white button with light text on navy).
- **Visual:** `networks` (720 × 540, "One Desk") on night-2; the marks row.
- **Distinctive:** the only dark ground, the second display-size H2, the network wall as the last picture.
- **Below 1200:** stacks: marks, H2, lead, actions, setup line, then the scheme.

```text
Meet your team.
Run a Tuesday morning as Sam, Fernway's social media lead.
[Try the live demo]  (orange, demo URL, new tab)
[See pricing]        (stroked on navy, pricing.html)
Connect your profiles today. Your first Desk arrives tomorrow at 07:00.
```

### 2.10 `footer` · every page

- **Job:** the way out, and the legal line.
- **Where:** the footer is shared by every page, so it is NOT a block file. The footer agent edits the
  ```` ```html shell:footer ```` block in `site/SHELL.md` and the `/* Footer */` rules in `site/styles.css`, then
  restamps every page: `node scripts/shell.mjs pricing.html product/desk.html product/autonomy.html
  product/trust.html agents/index.html agents/nova.html agents/atlas.html agents/iris.html agents/echo.html
  agents/sage.html agents/juno.html` and rebuilds the home with `node scripts/build-home.mjs`. Preview:
  `node scripts/block-preview.mjs footer`. Links use `{root}`.
- **Ground:** white, 1px grey-20 hairline on top.
- **Layout:** brand column (wordmark, the six marks row `shared/marks/team.svg` at 1.5×, one line) + three link
  columns (Product, Agents, More); the Agents column shows each agent's 16px wash tile before its name. Base row:
  the legal line left, "© Agorapulse" right. Column heads 14/700 sentence case, links 14/400 grey-100, hover
  blue-ink, 44px tap height on phones.
- **Visual:** none required (the marks only).

```text
(brand column) Six AI agents and one Desk. A 2028 product concept with a live demo.
Product: The Desk · Autonomy · Trust · Pricing
Agents: Meet the team · Nova · Atlas · Iris · Echo · Sage · Juno
More: Try the demo (new tab) · agorapulse.com
Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.        © Agorapulse
```
The legal line stays word for word.

---

## 3. The shared contract

### 3.1 Files

- Each block agent writes ONLY `site/blocks/<id>.html` and `site/blocks/<id>.css`. Never edit `home.html`,
  `index.html`, `hub/`, `campaign/`, `brandbook/`, `agents/*.html` content, `product/*.html`, `pricing.html`,
  `site/styles.css`, `site/viz.css`, `site/main.js`, `site/viz.js`, the scenes or the captures. The footer agent is
  the one exception (§2.10). Need a change outside your two files? Say so in your report; don't make it.
- `home.html` is generated: `node scripts/build-home.mjs` (head of the current home.html with the blocks' CSS in
  order · shell nav · blocks in §2 order · shell footer · schemes and marks inlined). Never hand-edit it.
- Do not commit or push.

### 3.2 The fragment

```html
<section class="section [ground classes] b-<id>" id="b-<id>" aria-labelledby="b-<id>-h">
  <div class="wrap"> … <h2 class="h2" id="b-<id>-h">…</h2> … </div>
</section>
```

- One `<section>` per file (hero: no `.section`, see §2.1; it carries the page's only `<h1>`). One `.wrap` per
  section (two when the block has two rows that need their own grid, never nested).
- Every id and every new class starts with `b-<id>-`; every selector in `<id>.css` starts with `.b-<id>`. The only
  unprefixed names you may use: the classes of `site/styles.css` (`.wrap`, `.section*`, `.h1`–`.h4`, `.lead`,
  `.note`, `.num`, `.soft`, `.btn*`, `.actions`, `.link`, `.ic`, `.sr`, `.card`), of `shared/components.css`
  (`.tile`, `.mark`, `.is-<agent>`), of `site/viz.css` (`.scene`, `.fig-pause`), and main.js hooks (`data-tabs`,
  `role=tab/tablist/tabpanel`, `data-acc`, `.acc__item`, `.acc__btn`, `.acc__panel`, `.is-open`).
- Paths are relative to the repo root (home.html sits there): `agents/nova.html`, `product/desk.html`,
  `pricing.html`, `site/img/product/…`, `shared/marks/…`. The demo is
  `https://mbousendorfer.github.io/protopulse/` with `target="_blank" rel="noopener"`, the `i-out` icon and
  `<span class="sr">(opens in a new tab)</span>`.
- Icons: the nav sprite gives `i-chev i-arrow i-out i-menu i-close i-plus i-lock i-check`
  (`<svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>`). Any other icon: your own
  `<svg class="sprite">` inside your section, symbol ids `b-<id>-i-<name>`, 24u line icons, stroke 2.

### 3.3 Tokens, colours, type

- No new colours, no hex, no rgba in block CSS: tokens only. Text `--ap-grey-100`, secondary `--ap-grey-80`
  (nothing lighter, hierarchy by size and weight). Every line and border `--ap-grey-20`. Grounds `--ap-white`,
  `--ap-canvas`, `var(--wash)` via `.is-<agent>`, `--ap-night`/`-2`/`-3` on navy. Electric blue (`--ap-blue`,
  `--ap-blue-ink`) only on links, selected/focused controls and hover borders. Orange only on the one primary
  button of a view. Agent colours (`--c`, `--wash`, `--ink`) only on their marks, tiles and data accents.
- Type, from tokens and the `site/styles.css` classes:

| Use | Class / token | 375 → 1440 | Weight |
|---|---|---|---|
| Hero big line | `--ap-display-xl` (hero only) | 44 → 88 | 800, lh 1, -0.03em |
| Statement H2 (before, close) | `.h1` on the h2 = `--ap-display-lg` | 36 → 64 | 800, lh 1.05 |
| Section H2 | `.h2` = `--ap-display-md` | 30 → 48 | 700, lh 1.1 |
| Sub-head, hero "was" line, prices | `.h3` / `--ap-display-sm` | 24 → 32 | 700 (800 for prices) |
| Tile and card titles | `.h4` = `--ap-subtitle` | 19 | 700 |
| Lead | `.lead` = `--ap-lead` | 18 → 21 | 400, lh 1.5 |
| Body, point text | `--ap-body` | 16 | 400 (label 600) |
| Notes, departments, meta | `.note` = `--ap-small` | 14 | 400, grey-80 |
| Floor | `--ap-micro` | 12 | nothing smaller |
| Big numbers | `--ap-display-lg` + `.num` | 36 → 64 | 800, tabular |

- Sentence case everywhere. No `text-transform`, no letter-spaced labels, no eyebrows.

### 3.4 Grid, spacing, widths

- Grid inside `.wrap`: `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--ap-s6)`
  (`--ap-s4` under 768). One alignment axis: left, on column 1.
- Vertical rhythm: the section classes own the padding (`.section` = `--ap-section`, 72 → 160; `.section--loose`
  ×1.25 for the close; `.section--tight` ×0.5). Never set `padding-block` on a section (hero excepted). Inside:
  H2 → lead 16px (`--ap-s4`) · lead → content 24px (`--ap-s6`) · head → figure 48px (`--ap-s12`, 32 under 768) ·
  points 12px apart · two rows of one block 96px (`--ap-s24`, 64 under 768).
- Widths: content 1200 (`--ap-max`); leads 36em (set by `.lead`); text columns never wider than 680px
  (`--ap-max-text`); an H2 two lines at most in its column.
- Spacing values: `--ap-s1` … `--ap-s32` only. Radii: cards `--ap-r-card` (16), stages `--ap-r-stage` (28),
  controls `--ap-r-ctl` (10), chips `--ap-r-chip`, captures 12px.

### 3.5 Schemes (shared/scenes)

- Write `<div class="scene"><!-- scene:NAME --><!-- /scene --></div>`; the build inlines the SVG. The `.scene` stage
  (viz.css) is canvas on white, white on canvas or a wash, night-2 on navy, radius 28, no border (hero: 1px
  grey-20), no shadow. Pick from the library table in `shared/scenes/README.md`; never redraw or edit a scheme.
- Size: a 720 × 540 scheme draws at 590px or more at 1440 (7 columns with the stage padding, or 6 columns edge to
  edge); a 480 × 360 at 400px or more; `before-after` at 820 or more; `hero-desk` across 12 columns. Below 1200 a
  split stacks rather than shrink a scheme; a stacked stage caps at 784px. At 375 a scheme fills the content width:
  the copy next to it must carry the meaning on its own.
- When the text beside it says what the scheme shows, wrap it in `<span aria-hidden="true">` (else the SVG's own
  `role="img"` + `aria-label` stands).
- Motion is the scheme's own: viz.js adds `is-playing` once at 35% in view. Add nothing.

### 3.6 Captures (site/img/product)

- Only `-crop.webp` files, with `width`/`height` = the PNG size / 2, `loading="lazy"`, `decoding="async"`, an `alt`
  that says what it shows and names the Fernway demo. Never a full screen, never browser chrome.
- On a stage: canvas on white, white on canvas, straight on a wash with `--ap-shadow-frame` (the one shadow). The
  stage has radius 28, padding `clamp(16px, 0.5rem + 2vw, 40px)`, `overflow: hidden`.
- Size: 0.75 to 1.05 of the natural CSS size at 1440. A stage may cut a capture at its bottom or right edge, never
  shrink it below 0.75. Under 768, keep at least 0.6 and let it run off the stage's right edge.
- Frame: the crops with their own card border (desk-brief, desk-batch, desk-detail, desk-detail-creator,
  autonomy, plan-review, video-clips, promotion-request, focus-mode, insights-report, strategy-campaign,
  playbook-rules) draw no border; the others (desk-tabs, activity, inbox-stack, calendar-week, chat, command,
  listening-benchmark, ideas-panel) get 1px grey-20 and radius 12.
- Numbers quoted next to a capture are the ones in it (README "Numbers as captured on 1 December").

### 3.7 Motion

- Schemes play once (viz.js). The hero carries the page's one loop: its scheme replays every 12 s inside
  `[data-loop]`, with this button as the stage's sibling inside the `position: relative` wrapper:
  `<button class="fig-pause" type="button" aria-pressed="false" aria-label="Pause the animation"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5Z"/></svg></button>`
  No other block uses `data-loop`.
- Block CSS adds no keyframes, no scroll-linked or entrance animation, no transform on hover. Allowed: colour and
  border transitions at `--ap-fast` (120ms), the accordion's height at `--ap-base` (180ms), `.btn:active` scale
  (already in styles.css). Reduced motion: tokens.css zeroes the durations; schemes show their end state.

### 3.8 House rules (Matt's, non-negotiable)

Ink grey-80 to grey-100 · hairlines grey-20 · blue only on what you can click · no uppercase labels · no side
accent bars (selected = fill + border or an underline) · buttons auto width, never full width, even on phones ·
card hover = blue border, no lift, no added shadow · no nested elevation (a shadow only on a frame straight on a
wash) · no 3D, tilt, perspective, glow, blur, grain or decorative gradient · every metric named in text and next to
"Fernway demo" · no fake logos, testimonials, ratings, badges or customer stats · no trial, no-card or availability
claims · orange = the primary CTA · English · light hero.

### 3.9 Responsive

Check 1440, 1024, 768 and 375. Breakpoints in block CSS: `@media (max-width: 1199px)` (splits with a scheme stack;
bento goes one per row), `(max-width: 1023px)`, `(max-width: 767px)` (one column, 16px gutter from tokens, 32px
head → figure). No horizontal page scroll at any width (sections clip; check the preview's overflow flag). Tap
targets 44px on phones. Hover styles only inside `@media (hover: hover) and (pointer: fine)`.

### 3.10 Preview and hand-off

```sh
node scripts/block-preview.mjs <id>                 # 1440 + 375
node scripts/block-preview.mjs <id> --width 1024 --width 768
```

It writes `…/scratchpad/blocks/preview/<id>.html` (home head + your CSS, a `<base>` to the repo, the shell nav, your
block with its schemes inlined, main.js and viz.js), scrolls it through, waits 6 s and saves
`<id>-1440.png` / `<id>-375.png` (and any `--width`). It prints the page height, the visible word count (nav
included, about 10 words; hidden tab panels not counted) and any missing file, page error or horizontal overflow.
Read the PNGs before you report. Your report: the two files, the words you used, what you could not do inside them.

Then the whole page: `node scripts/build-home.mjs` (or `--out <file>` for a trial build elsewhere).
