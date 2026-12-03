# Product and pricing pages · Web v7 contract

Owner: narrative lead + art director. Status: the brief every page agent follows, 3 December 2026.
Applies to `product/desk.html`, `product/autonomy.html`, `product/trust.html` and `pricing.html`. The approved home
(`home.html`, `brand/HOME-BLOCKS.md`) is the reference: everything in HOME-BLOCKS §3 (tokens, type table, grid,
spacing, schemes, captures, motion, house rules, responsive) holds here unless this file says otherwise.
For these four pages this file **supersedes `site/SHELL.md`'s Web v4 rules** "no page CSS", "no dark section" and
the v4 class vocabulary (`.chapter`, `.tiles`, `.shot`, `.plate`, `.faq-split`): the pages are rebuilt from blocks.
The copy below supersedes `copy/site.md` and `copy/pricing.md` for these pages; update those decks when a page ships.

What was rejected, so nobody walks back into it: v4 (full screenshots, verbose copy, the same split in every
section). The agent pages (`agents/*.html`) are liked and stay as they are.

---

## 1. Shared rules

### 1.1 Files and build

- Each page keeps the `site/SHELL.md` page template, the stamped nav and the stamped footer (the legal line stays
  word for word: run `node scripts/shell.mjs <page>` after editing). Never touch `index.html`, `hub/`,
  `campaign/`, `brandbook/social.html`, `agents/*.html`, `site/blocks/*` or `home.html`.
- `<head>` links, in order: `{root}shared/tokens.css`, `{root}shared/components.css`, `{root}site/styles.css`,
  `{root}site/viz.css`, `{root}site/blocks/close.css`, `{root}site/pages.css`. Scripts, deferred:
  `{root}site/main.js`, `{root}site/viz.js` (viz.js plays the schemes once at 35% in view; nothing to add).
- **`site/blocks/close.css` is linked as is** (the close band is identical in structure): reuse its markup verbatim
  (`section.section.section--navy.ap-navy.section--loose.b-close`, `.b-close-grid`, `.b-close-head`, `.b-close-team`,
  `.b-close-stage`, `.b-close-text`), only the copy, the scheme and `{root}` change. Ids stay `b-close-h`.
- **Everything else goes in one new file, `site/pages.css`.** Every page block is
  `section.… .p-<page>-<block>` with ids `p-<page>-<block>-*`, and its selectors start with `.p-<page>-<block>`
  (`<page>` = `desk`, `autonomy`, `trust`, `pricing`). Two patterns are shared by all four pages and written once,
  so they get the only unprefixed-by-page names: `.p-hero` (§1.2) and `.p-faq` (§1.3). A page block adds both
  classes (`.p-hero.p-desk-hero`) and puts its own variations under the page selector. Copy the home blocks' CSS
  patterns into pages.css where a block borrows them (the features rail, the reassurance cells, the week bento's
  cut capture, the control accordion); never link another `site/blocks/*.css` (their selectors are `.b-<id>`
  and their markup is home-only).
- Schemes: `<div class="scene"><!-- scene:NAME --><!-- /scene --></div>`, then `node scripts/inline-agents.mjs <page>`.
  Captures: `-crop.webp` only, `width`/`height` = PNG / 2, `loading="lazy"` (the hero's: `eager`),
  `decoding="async"`, an alt that names the Fernway demo.
- Do not commit or push.

### 1.2 `.p-hero` · the opener (all four pages)

Same family as the home hero, one step quieter.
- No `.section` class; padding top `clamp(48px, 2rem + 3vw, 96px)`, bottom `calc(var(--ap-section) / 2)`.
- Head row on 12 columns: H1 over columns 1 to 7, aside over 8 to 12 (lead, actions, fact line `.note`), the
  lead's first line level with the H1's big line (aside `padding-top` = the small line's height, as on the home).
- H1: one element. Optional two-size form `<h1><span class="p-hero-was">…</span> …</h1>`: the span is
  `display: block`, `--ap-display-sm` / 700 / grey-80, 8px above the big line. The big line is
  **`--ap-display-lg`** / 800, line-height 1.05, tracking -0.02em, grey-100. `--ap-display-xl` stays home-only.
- Actions: `Try the live demo` (orange, demo URL, new tab, `i-out` + sr text) and one stroked button.
- Figure 48px under the head, across 12 columns, in a white stage (radius 28, 1px grey-20 border, the capture
  padding `clamp(16px, 0.5rem + 2vw, 40px)`, `overflow: hidden`). A canvas band starts at the figure's middle and
  runs to the section's end (a `::before` on the figure wrapper, never a gradient). No works-with row, no
  `data-loop`, no pause button: a hero scheme plays once like any other.
- No kicker, no eyebrow.
- Phones: head stacks (H1, lead, actions, fact); the figure keeps ≥ 0.6 of a capture and runs off the stage's
  right edge.

### 1.3 `.p-faq` · questions (all four pages)

- Ground white, `section.section`. H2 on columns 1 to 4 (`position: sticky; top: 96px` at 1200 and up), the
  accordion on columns 5 to 12.
- main.js's `[data-acc]` pattern (`div[data-acc] > div.acc__item > h3 > button.acc__btn[aria-expanded]
  [aria-controls]` + `div.acc__panel[id]`), the first item shipped open. Copy the open/close CSS from
  `site/blocks/control.css` under `.p-faq`: rows white, grey-20 hairlines, question 16/700, `i-plus` turned 45°
  when open, `grid-template-rows: 0fr → 1fr` at 180ms. No cards, no fills; blue only on hover/focus.
- Phones: H2 above, accordion full width, 44px tap rows.

### 1.4 The close (all four pages)

`site/blocks/close.css`, markup as on the home: the team row (`{root}shared/marks/team-on-dark.svg`, 408 × 48,
`alt=""`), the H2 as `class="h1"`, lead, actions (orange `Try the live demo` + a stroked "next page" button,
restyled by close.css), the setup line `.note`. The stage on night-2 over columns 1 to 7 carries a different
scheme per page (never `networks`, the home's). A 480 × 360 scheme fills the stage width.

### 1.5 Grounds, layouts, visuals

- Grounds per page: light hero (white + canvas band), at most one agent wash, one navy band (the close), never
  three neighbours alike. The current pages' mid-page navy sections are gone.
- No two neighbouring blocks share a layout (each page's table in §2–§5 names them).
- Visuals avoid the home's choices. Home schemes: `hero-desk`, `before-after`, `dept-*`, `autonomy-dial`,
  `explain`, `campaign`, `signal`, `capacity`, `networks`. Home captures: `desk-brief`, `desk-tabs`, `plan-review`,
  `video-clips`, `activity`. The `desk`, `desk-detail` and `focus-mode` crops show the home's PFAS card: not used.
  One deliberate repeat: `capacity` on pricing, the one drawing of the rule the page prices.
- Size floors (HOME-BLOCKS §3.5, §3.6): a 720 × 540 scheme draws at ≥ 590px (7 columns with stage padding, or 6
  edge to edge), a 480 × 360 at ≥ 400px; a capture at 0.75 to 1.05 of natural size at 1440, cut at the stage's
  bottom or right edge rather than shrunk. Below 1200 splits stack, stage capped at 784px.
- Frames: `desk-batch`, `desk-detail-creator`, `autonomy`, `promotion-request`, `playbook-rules` draw no border
  (their own card edge). `focus-queue`, `desk-signals`, `ideas-panel` get 1px grey-20, radius 12.
- Captions next to a capture quote the capture (README "Numbers as captured on 1 December").

### 1.6 Voice

HOME-BLOCKS §1 Voice: copy verbatim, agents are the subject, people decide, every number beside "Fernway demo",
no em dashes, no exclamation marks, no rhetorical questions, no "not X, it's Y", sentence case. Nova, Iris, Echo,
Juno "she"; Atlas, Sage "it". Claire is a person. No trial, no-card or availability claims (two FAQ answers of
`copy/pricing.md` are cut for this reason). Targets: 450 to 600 words per product page (main only), pricing as long
as its table needs. Counted in this file (text fences, nav and footer excluded): Desk 539, Autonomy 490, Trust 510, Pricing 642 plus the comparison table.

---

## 2. product/desk.html · the Desk

Meta title "The Desk · Agorapulse v2". Description: "One screen for what needs you: the brief at 07:00, piles that
keep their count, one item open at a time, batches with one Undo, and Focus mode."

| # | Block | Ground | Layout | Visual |
|---|---|---|---|---|
| 1 | hero | white + canvas band | head row, 12-col figure | capture `focus-queue` |
| 2 | brief | white | scheme left 7, three rows right | scheme `brief` |
| 3 | piles | canvas | four count cells, then a bleed capture | capture `desk-signals` |
| 4 | item | white | text left 5, capture right 7 | capture `desk-detail-creator` |
| 5 | batch | wash · Nova | head, then a pair of equal stages | scheme `desk-batch` + capture `desk-batch` |
| 6 | keys | canvas | scheme left 7, keycap table right | scheme `focus-mode` |
| 7 | faq | white | sticky H2 + accordion | none |
| 8 | close | navy | close band | scheme `step-4` |

### 2.1 `hero`
- **Job:** say what the Desk is and show one real queue, different from the home's PFAS card.
- **Visual:** `focus-queue-crop.webp` (1096 × 822, 1px grey-20 frame, radius 12) at 1.0, the stage cut at its
  bottom so about 520px shows (the queue rail and the Ridge 28L complaint).
- **Distinctive:** two-size H1.

```text
Eight tabs used to start your day.
Now it's one screen.
The Desk is the screen you open in the morning. Your agents handle the routine within your limits, and what needs a person waits here, sorted by urgency.
[Try the live demo]  [See pricing]  (stroked, ../pricing.html)
In the Fernway demo, the Desk opens on 18 items that need you and 231 handled alone.
```
Alt: "Focus mode in the Fernway demo: the queue on the left, and Nova's drafted reply to a broken Ridge 28L strap,
with its sources, open on the right."

### 2.2 `brief`
- **Job:** the first thing on screen at 07:00, and what it counts.
- **Layout:** canvas `.scene` stage on columns 1 to 7 (`brief`, 720 × 540, ≥ 590px); on 8 to 12, vertically
  centred: H2, lead, three rows split by grey-20 hairlines (label 16/700 + one sentence). Scheme wrapped in
  `<span aria-hidden="true">`.
- **Distinctive:** the only block where six agent lanes feed one card.

```text
Iris writes the brief at 07:00.
The Desk opens on a greeting, the counts by name and one row per agent.
Counts with names. Need you 18, 3 urgent, and Handled alone 231 since 18:40 yesterday, in the Fernway demo.
One row per agent. Nova has 9 items for you, Atlas 5, the other four 1 each.
Two numbers watched. Reach over 7 days and share of voice, each with its change.
```

### 2.3 `piles`
- **Job:** decisions, signals and good news stay apart, each with its count.
- **Layout:** head (H2 + lead) on columns 1 to 7. 48px down, four cells (3 columns each), grey-20 hairline on
  top: the count in `--ap-display-sm` / 800 tabular, the pile name 16/700, one sentence. 48px down, a white stage
  that starts on column 3 and bleeds off the viewport's right edge (no right radius, `overflow: hidden`): the
  capture at 0.9 (1022px), cut at the stage's right and bottom (about 400px shows).
- **Visual:** `desk-signals-crop.webp` (1136 × 500, frame): Worth a look open on Iris's anomaly.
- **Distinctive:** the only bleed off the grid on the site; the only count row on this page.

```text
Decisions, signals and good news, apart.
Each pile keeps its count, so a signal never hides under a stack of decisions.
18 Needs you. Decisions, sorted by urgency. The first one is open when you arrive.
2 Worth a look. Anomalies, competitor moves and trends to read without deciding.
4 Good news. Each one comes with a next step, like Add to the weekly report.
1 Waiting on Claire. It comes back with her answer on the card.
Counts from the Fernway demo, 1 December.
```
Alt: "Worth a look in the Fernway demo: Iris flags TikTok views per video down 38% since Thursday, with what to test
next."

### 2.4 `item`
- **Job:** one decision open, with the rule that sent it and numbered options.
- **Layout:** text on columns 1 to 5 (H2, lead, three points with a hairline above each); canvas stage on 6 to
  12 holding the capture at 0.85 (612px), vertically centred.
- **Visual:** `desk-detail-creator-crop.webp` (720 × 408, no frame).

```text
One item open, with everything you need.
The detail panel shows the item, the rule that routed it and the agent's options, then moves you on.
Who routed it. "Echo needs you · Creator · 05:10", and "5 of 12" so you know where you are.
The rule and the confidence. Creators above 50k always go to you, and Echo is 80% confident.
Numbered options. One is marked Recommended. Press 1 to 9 to pick.
```
Alt: "Echo's item in the Fernway demo: a creator with 84k followers keeps posting the Ridge; creators above 50k
always go to you, 80% confident, three numbered options."

### 2.5 `batch`
- **Job:** similar items arrive as one set; "Send 4 ready" and one Undo.
- **Ground:** Nova wash, `section.section.section--wash.is-nova`. Onward buttons `.btn--secondary.btn--sm`.
- **Layout:** head on columns 1 to 7 (H2, lead). 48px down, two equal stages, 6 columns each: left a white
  `.scene` with `desk-batch` edge to edge (no padding, ≈ 588px); right the capture straight on the wash with
  `--ap-shadow-frame` at 0.82 (588px). Under the pair, 32px down, three short facts inline across 12 columns
  (4 each, no hairline, 16/400, label 600).
- **Distinctive:** the only side-by-side of the drawing and the screen it explains.

```text
Similar items arrive as one batch.
From two similar items up, the Desk groups them so you approve the set in one move.
Only the sure ones. Send 4 ready sends drafts at 80 or more, with no passage to check.
Checked passages stay aside. 2 of Nova's 6 replies wait for you in the Fernway demo.
One Undo. A batch writes one Activity line and takes back as one.
```
Alt: "A batch in the Fernway demo: 6 replies Nova drafted, 4 selected, Send 4 selected; two marked Passage to check."

### 2.6 `keys`
- **Job:** clear the queue without the mouse.
- **Layout:** H2 + lead on columns 1 to 7. 48px down: white `.scene` stage on 1 to 7 (`focus-mode`, ≥ 590px);
  on 8 to 12 a shortcut table: rows split by grey-20 hairlines, each `<kbd>` keycaps (white, 1px grey-20, radius
  `--ap-r-chip`, 14/700) then the action 16/400. Scheme `aria-hidden` (the table says it).
- **Distinctive:** the only keyboard on the site.

```text
Clear the queue without the mouse.
Press F for Focus: full screen, Needs you only, one item at a time.
A approve · E edit · R reject with a reason · S snooze
J K next and previous
Z undo your last decision
C send to Claire
⌘K brief any agent: "What needs me today?"
```

### 2.7 `faq`
```text
Questions about the Desk
What if I skip a morning?
Items wait in Needs you, sorted by urgency, and snoozed ones come back on time. Nova warns you 15 minutes before a response target is missed.
Does the Desk replace Inbox and Publishing?
No. Each department keeps its own screen. The Desk collects what waits for you across all six.
How do I tell an agent to stop doing something?
Write "don't…" in the item's thread. It becomes a proposed Playbook rule, already applied to the draft.
```

### 2.8 `close`
- **Visual:** `step-4` (480 × 360, "07:00"): your first Desk.
```text
Open the Desk at 07:00.
Run a Tuesday morning as Sam, Fernway's social media lead.
[Try the live demo]  [Next: Autonomy]  (stroked on navy, autonomy.html)
Connect your profiles today. Your first Desk arrives tomorrow at 07:00.
```

---

## 3. product/autonomy.html · Autonomy

Meta title "Autonomy · Agorapulse v2". Description: "Suggest, Draft or Act, set per action. Presets to start,
locked actions, promotion requests with evidence, and limits that hold."

| # | Block | Ground | Layout | Visual |
|---|---|---|---|---|
| 1 | hero | white + canvas band | head row, 12-col figure | capture `autonomy` |
| 2 | steps | white | horizontal switcher, one card per step | live HTML card (current page) |
| 3 | presets | canvas | small scheme left 5, definition table right | scheme `step-3` |
| 4 | locked | white | wide stage, four agent cells under | scheme `locked` |
| 5 | promotion | wash · Nova | capture left 7, numbered sequence right | capture `promotion-request` |
| 6 | limits | canvas | quote on top, scheme + cap list under | scheme `governance` |
| 7 | faq | white | sticky H2 + accordion | none |
| 8 | close | navy | close band | scheme `promotion` |

### 3.1 `hero`
- **Visual:** `autonomy-crop.webp` (1136 × 680, no frame) at 1.0, cut at the stage's bottom after the Low risk rows
  (about 460px shows).
```text
Agents used to be on or off.
Now every action has a setting.
Suggest, Draft or Act, per action. Raise it when an agent earns it, lower it when it slips.
[Try the live demo]  [See pricing]  (stroked, ../pricing.html)
In the Fernway demo, 478 of Nova's 526 messages a week run on their own.
```
Alt: "Nova's Autonomy card in the Fernway demo: each action set to Suggest, Draft or Act, grouped by risk."

### 3.2 `steps`
- **Job:** feel the difference between the three steps on one real complaint.
- **Layout:** H2 + lead on columns 1 to 6. 48px down, main.js's `[data-tabs]` horizontal: a tab row on columns
  1 to 6 styled as `.ap-tabs` (selected = white fill + grey-20 border; hover/focus blue border; no side bar), the
  panel on a canvas stage across 12 columns: the Léa complaint card at 680px max on columns 1 to 7 (reuse the
  current page's card markup and its three states), the step's sentence on 8 to 12. Draft selected by default.
- **Distinctive:** the only control the reader moves on this page.
```text
Suggest, Draft, Act.
Move the control on Léa's complaint and the card shows what reaches you.
Suggest. Nova flags the complaint. You handle it from scratch.
Draft. Nova drafts an apology and a fix, 82% confident, and waits for your OK.
Act. Nova sends it within her limits, with "Undo · 9 min left".
```

### 3.3 `presets`
- **Layout:** white `.scene` stage on columns 1 to 5 (`step-3`, 480 × 360, ≥ 420px drawn); on 7 to 12: H2, lead,
  a three-row definition table (preset name 16/700 on the left third, sentence on the right two thirds,
  grey-20 hairlines), then one `.note`.
```text
Start Cautious. Adjust one action at a time.
A preset moves every unlocked action by its risk. Set one by hand and it reads Custom.
Cautious. Low-risk actions wait for your OK. Everything else is only suggested.
Balanced. Low-risk actions run on their own. Everything else waits for your OK.
Autonomous. Every unlocked action runs on its own, within its daily caps.
New workspaces start on Cautious.
```

### 3.4 `locked`
- **Layout:** head on columns 1 to 7. 48px down, a canvas stage across 12 columns with `locked` centred at
  720px. 32px under it, four cells (3 columns each), hairline on top: the agent's 24px wash tile + `i-lock`,
  "Name" 16/700, one sentence.
```text
Some calls always stay with a person.
Locked actions sit on Suggest. No preset, plan or promotion moves them.
Nova. Press, legal, safety and injuries, routed to you with a holding reply.
Atlas. Any post that names a competitor. It drafts, you publish.
Sage. The editorial pillars. It shows the data, you reweigh them.
Juno. Words in someone's voice. She points out the word, you decide.
```

### 3.5 `promotion`
- **Ground:** Nova wash. Capture straight on the wash with `--ap-shadow-frame`.
- **Layout:** capture on columns 1 to 7 at 0.92 (662px); on 8 to 12: H2, lead, three numbered steps (the number
  in `--ap-display-sm` / 800 tabular, label 16/700, one sentence), then `.btn--secondary.btn--sm` "See the
  Activity log" to trust.html.
```text
Agents ask for more, with evidence.
When you keep approving the same drafts, the agent asks to act alone and shows why.
1 The request. "You approved 46 of her last 50 complaint replies without changes", in the Fernway demo.
2 The evidence. 3 edited for tone, 1 rejected, none undone in 30 days. Her limits stay on.
3 Your answer. Allow, Try for a week or Not yet. A week's try goes back to Draft with a review.
```
Alt: "Nova's promotion request in the Fernway demo: 46 approved unchanged, 3 edited, 1 rejected; Allow, Try for a
week, Not yet."

### 3.6 `limits`
- **Layout:** row 1, columns 1 to 9: Nova's 40px wash tile and her quote in `--ap-display-sm` / 700, grey-100,
  with "Nova, in the Fernway demo" `.note` under. Row 2, 64px down: white `.scene` stage on columns 1 to 7
  (`governance`, ≥ 590px); on 8 to 12, H2 (`.h3`), then three rows with hairlines.
- **Distinctive:** the only agent quote at display size on the site.
```text
"You undid 2 of my shipping refunds today. I'll go back to drafting them until you say otherwise."
Nova, in the Fernway demo
Limits that hold at every step.
Daily caps. Nova refunds €300 a day at most. Atlas posts 3 times per profile a day at most.
Escalation first. An injury reaches you even with complaints on Act.
Pause. One button stops an agent, and its work waits for you.
```

### 3.7 `faq`
```text
Questions about autonomy
Do higher plans give agents more freedom?
No. Suggest, Draft and Act work the same on every plan, and locked actions stay locked.
Can an agent promote itself?
No. It asks on the Desk with its evidence, and only your answer changes the setting.
Where should we start?
On Cautious. Raise single low-risk actions first, like hiding spam, as each track record grows.
```

### 3.8 `close`
- **Visual:** `promotion` (720 × 540, "46 of 50 approved unchanged").
```text
Move one action.
Open Nova's autonomy card in the Fernway demo and set a complaint reply to Act.
[Try the live demo]  [Next: Trust]  (stroked on navy, trust.html)
New workspaces start on Cautious. You raise what each agent has earned.
```

---

## 4. product/trust.html · Trust

Meta title "Trust · Agorapulse v2". Description: "Every agent action shows who, why, which rule, how sure and which
source, with Undo while it's reversible. Your corrections become the Playbook."

| # | Block | Ground | Layout | Visual |
|---|---|---|---|---|
| 1 | hero | white + canvas band | head row, 12-col figure | capture `playbook-rules` |
| 2 | why | white | text left 7, tall capture right 5 | capture `ideas-panel` |
| 3 | undo | canvas | wide stage, four window cells under | scheme `undo` |
| 4 | handoff | white | three-step chain on top, centred stage under | scheme `handoff` |
| 5 | playbook | wash · Atlas | scheme left 7, quote + rows right | scheme `playbook` |
| 6 | refusals | canvas | 2 × 2 quote cards | agent tiles only |
| 7 | faq | white | sticky H2 + accordion | none |
| 8 | close | navy | close band | scheme `claire` |

### 4.1 `hero`
- **Visual:** `playbook-rules-crop.webp` (1148 × 625, no frame) at 1.0, cut after about 440px.
```text
Every action shows its work.
Each card says which agent acted, why, on which rule, how sure it is and from which source. Anything reversible keeps its Undo.
[Try the live demo]  [See pricing]  (stroked, ../pricing.html)
In the Fernway demo, the rule "One emoji max" is used by Nova and Atlas, 268 times.
```
(One-size H1 here: the line is the home's promise, kept word for word.)
Alt: "The Playbook rules in the Fernway demo: each do and don't with the agents that use it and how often."

### 4.2 `why`
- **Layout:** text on columns 1 to 7 (H2, lead, four points with hairlines, at 680px max); canvas stage on 8 to 12,
  the capture at 0.78 (437px), cut at the stage's bottom after the post preview starts (stage max-height 640px).
- **Visual:** `ideas-panel-crop.webp` (560 × 900, frame).
- **Distinctive:** the only portrait capture on the site.
```text
The reason, on every card.
Open a card and the agent explains itself in two sentences, with its rule and its sources.
Why Atlas suggests this. "Your rain-test carousel is doing 3 times your usual engagement."
Sources you can open. 6.4% engagement on the Storm Jacket carousel, 3.1× average, in the Fernway demo.
A confidence score. On every draft. Batches send only those at 80 or more.
The doubtful passage. Underlined, so you read that word first.
```
Alt: "Why Atlas suggests this, in the Fernway demo: the rain-test carousel at 6.4% engagement, 3.1× average, and the
post ready to schedule Thu 27 at 18:30."

### 4.3 `undo`
- **Layout:** head on columns 1 to 7. 48px down, a white stage across 12 columns with `undo` centred at 720px.
  32px under it, four cells (3 columns each), hairline on top: a window in `--ap-display-sm` / 800 tabular,
  then one sentence.
```text
Undo, with the time left.
Anything an agent did alone shows how long you have to take it back.
9 min. "Undo · 9 min left" sits on every reversible action.
30 min. Atlas keeps a 30-minute Undo on what it publishes.
1 Undo. A batch comes back as one.
0. What can't be undone says so first: an email to sales "can't be unsent".
```

### 4.4 `handoff`
- **Layout:** head on columns 1 to 6. 48px down, a three-step chain across 12 columns (4 each): the agent's 32px
  tile (Claire-style grey ring for "You"), name 16/700, one sentence, joined by a grey-20 hairline with `i-arrow`
  between steps. 48px down, a canvas stage on columns 3 to 10 with `handoff` (≥ 590px). Then one `.note`.
- **Distinctive:** the only chain read left to right.
```text
You see who passed what to whom.
When one agent spots something and another drafts it, the card keeps the chain.
Echo. Spotted "packing my bag" up 4× this week on TikTok and Reels, in the Fernway demo.
Atlas. Drafted a Ridge 28L version for today at 18:30.
You. Approve, edit or skip it on the Desk.
During a negative spike Echo pauses Atlas's posts for 24 hours, and both cards say so.
```

### 4.5 `playbook`
- **Ground:** Atlas wash, `section.section.section--wash.is-atlas`.
- **Layout:** white `.scene` stage on columns 1 to 7 (`playbook`, ≥ 590px); on 8 to 12: H2, lead, the agent's
  question as a quote (`.h4`, with Nova's 24px tile), three rows with hairlines.
```text
Your corrections become the Playbook.
Rules, facts, words and voice, in one place every agent reads.
"You removed emojis from 9 of my last 10 LinkedIn drafts. Make it a rule?"
Scoped. Nova only, shared with Atlas, or all agents.
Testable. Paste any text into Try a message to see which rules it breaks.
Asked once. When a fact is missing, the agent asks and saves your answer.
```

### 4.6 `refusals`
- **Layout:** head on columns 1 to 6. 48px down, a 2 × 2 grid of white `div.card` (6 columns each, no link, no
  hover): agent tile 24px + "Name" 14/600, the refusal 19/700, the reason 16/400. Static, no shadow.
- **Distinctive:** the only place agents speak in quotes; product lines, not testimonials.
```text
Agents say no, and say why.
When the Playbook rules something out, the agent refuses in one sentence and gives the reason.
Atlas. "I can't mention the Ridge 40L: it isn't announced." Unannounced products are a Playbook rule.
Atlas. "I won't use this photo." Its licence expired.
Nova. "I'll pass this to you." Press always goes to a person, with a holding reply.
Atlas. "Which promo code?" No agent invents a code or a price.
```

### 4.7 `faq`
```text
Questions about trust
How does an agent know what's true about our products?
From the Playbook facts: products, prices, returns, warranty and support hours. When one is missing, it asks once.
Who sees the numbers?
Your team and approvers. Nothing leaves the workspace until a person sends it.
Can I see what an agent did last night?
Open Activity and filter by agent, or ask ⌘K: "What did Nova do overnight?"
```

### 4.8 `close`
- **Visual:** `claire` (720 × 540, "Claire: Go. Keep it short.").
```text
Read what your team did.
Open Activity in the Fernway demo, read the reasons and undo one.
[Try the live demo]  [Meet the team]  (stroked on navy, ../agents/)
Agents never see your network passwords.
```

---

## 5. pricing.html · Pricing

Meta title "Pricing · Agorapulse v2". Description: "Illustrative pricing for a 2028 product concept. Hire your
agents: one price per workspace, people included, capacity in plain words, no AI credits."
Model unchanged (`brand/PRICING.md` §3). Prices USD; the toggle defaults to Annual; monthly figures in brackets swap
in through main.js's `fieldset[data-billing]` (`[data-price]` / `[data-billing-text]` with `data-annual` and
`data-monthly`).

| # | Block | Ground | Layout | Visual |
|---|---|---|---|---|
| 1 | hero | white + canvas band | head row, three plan cards as the figure, Enterprise row | agent tiles on cards |
| 2 | capacity | white | scheme left 7, three-stop rail right | scheme `capacity` |
| 3 | hire | canvas | three agent cards + one rule line | agent wash tiles |
| 4 | compare | white | full-width table, sticky head | check icons |
| 5 | every plan | canvas | four icon cells in a row | sprite icons |
| 6 | faq | white | sticky H2 + accordion | none |
| 7 | close | navy | close band | scheme `roles` |

### 5.1 `hero`
- **Job:** the model in one line, the three plans, the concept note.
- **Layout:** `.p-hero` head; the aside holds the lead, the billing toggle (`.ap-tabs`-styled radio pair in
  `fieldset[data-billing]`, legend `.sr` "Billing period") and the concept note `.note`. No actions in the aside
  (the cards carry them). The figure is the plan row: three `article` cards (4 columns each, white, 1px grey-20,
  radius 16, same height, 32px padding), the canvas band starting at their middle. Each card: name `.h4`, the
  included agents' 24px wash tiles in a row (names in `aria-label`), one line, price `--ap-display-lg` / 800
  tabular + "a month" 14/400 + billing line `.note`, "seats · profiles · brands" line, three capacity rows with
  hairlines, then the CTA (auto width). Full team: badge chip "The team in the Fernway demo" (grey-20 border,
  grey-100 ink, no fill colour) and the orange CTA; the others stroked. Card hover: blue border, no lift.
  Under the cards, on the band, 24px down: the Enterprise row across 12 columns (hairline top, "Enterprise"
  16/700 left, the line right, no CTA).
- **Distinctive:** the only hero whose figure is the offer itself. Two-size H1: the first line is the `.p-hero-was` span.
```text
One price per workspace. No AI credits.
Hire your social media team.
People included. Nova, Atlas and Iris come with every plan; add Echo, Sage and Juno when you need them.
Monthly · Annual, 2 months free
Illustrative pricing for a 2028 product concept. Agorapulse v2 is not for sale.

Core team · Nova, Atlas, Iris
One brand that needs its inbox, posts and reports covered.
$149 [$179] a month · billed annually [billed monthly]
2 seats · 10 social profiles · 1 brand
Nova · about 1,500 conversations
Atlas · up to 100 posts
Iris · daily brief and weekly report
[Try the demo]

Full team · all six   (badge: The team in the Fernway demo)
Adds listening, campaigns and video to the core team.
$399 [$479] a month · billed annually [billed monthly]
3 seats · 20 social profiles · 1 brand
Nova · about 5,000 conversations
Echo · 5 listening topics · Sage · 3 live campaigns
Juno · 4 videos a month
[Try the demo]  (orange)

Multi-brand · all six, per brand
Up to 5 brands, each with its own Playbook.
$899 [$1,079] a month · billed annually [billed monthly]
8 seats · 60 social profiles · up to 5 brands
All six agents, working per brand
Iris writes one brief per brand
Three times the Full team capacity
[Try the demo]

Enterprise · More than 5 brands, single sign-on, audit log export and capacity sized to your volume. From $2,000 a month, billed annually.
```

### 5.2 `capacity`
- **Job:** remove the credits fear: what happens at the limit.
- **Layout:** canvas `.scene` stage on columns 1 to 7 (`capacity`, ≥ 590px); on 8 to 12: H2, lead, a vertical
  three-stop rail (a grey-20 hairline down the left of the list with a dot per stop; the stop label 16/700 + one
  sentence). The rail is a list of states, never a coloured side bar.
- **Distinctive:** the home shows the same drawing beside prices; here it explains the three moments.
```text
At capacity, an agent drafts instead of acting.
No agent stops working, and no plan bills overage.
80%. The agent says so on the Desk: "4,000 of 5,000 conversations this month."
100%. It switches to Draft until the 1st. It keeps reading, sorting and drafting; you send.
Your call. Double its capacity for the month, upgrade, or wait. Nothing is charged without a click.
```

### 5.3 `hire`
- **Layout:** head on columns 1 to 7. 48px down, three white cards (4 columns each, `div.card`, no link): the
  agent's 40px wash tile, "Name · Department" 16/700, price `--ap-display-sm` / 800 tabular + "a month", one
  sentence, the Full team capacity as a hairline row. 32px down, the rule line `.lead` on columns 1 to 8, then the
  add-ons line `.note`.
```text
Hire one more agent.
On Core team, add Echo, Sage or Juno for $99 [$119] a month each, with their Full team capacity.
Echo · Listening · $99 a month · Watches competitors, mentions and trends. · 5 listening topics
Sage · Strategy · $99 a month · Turns a brief into a campaign. · 3 live campaigns at a time
Juno · Video · $99 a month · Cuts your long videos into clips. · 4 videos a month, up to 5 clips each
Core team with all three comes to $446 a month, so at that point Full team costs less.
Extra seat $29 [$35] a month. Double one agent's capacity: $59 [$71] a month, cancel any month.
```

### 5.4 `compare`
- **Layout:** H2 + line on columns 1 to 7. 48px down, one `<table>` across 12 columns: first column 4 wide,
  three plan columns; header row sticky under the nav (white, grey-20 bottom hairline) with plan name + price;
  group rows (`th scope="rowgroup"`, 16/700, canvas fill); rows 16/400 with grey-20 hairlines; "Included" cells =
  `i-check` + the word. Phones: one plan column at a time behind a `.ap-tabs` row (`[data-tabs]`), the label
  column kept.
```text
Compare the plans.
Capacity is counted per month, in each agent's own unit.
(table: copy/pricing.md §5 verbatim, the three group rows Agents · Workspace · On every plan)
Nova counts a conversation once, whether she answers, hides or routes it.
```

### 5.5 `every plan`
- **Layout:** H2 + lead on columns 1 to 7. 48px down, four cells (3 columns each), hairline on top, no card:
  `svg.ic` (`i-check`, `i-lock`, `p-pricing-i-undo`, `p-pricing-i-user` from the page sprite), label 16/700, one
  sentence.
```text
Trust is never an upsell.
Autonomy, limits and Undo work the same way on every plan. You pay for capacity and seats.
Suggest, Draft and Act. On every action of every agent. New workspaces start on Cautious.
Locked actions. Press, legal, safety and competitor mentions go to a person.
Activity with Undo. Every action logged, with the time left to take it back.
Approvers are free. People who only approve, like Claire in the demo, take no seat.
```

### 5.6 `faq`
Cut from copy/pricing.md: the two trial questions (no trial claims on the site) and the autonomy one (said in 5.5).
```text
Questions about pricing
Why no AI credits?
With credits, you can't tell what a reply costs. Here each agent counts its own work: conversations for Nova, posts for Atlas, videos for Juno.
What counts as a conversation?
One thread Nova deals with, counted once, whether she answers it, hides it or routes it to you.
What happens at capacity?
The agent drafts until the 1st and tells you at 80% and at 100%. No overage charges.
Who needs a seat?
Anyone who works the Desk. People who only approve, like Claire in the demo, are free.
Can I buy Agorapulse v2?
No. It's a 2028 product concept, and these prices show how it could be sold. The live demo is free and needs no sign-up.
```

### 5.7 `close`
- **Visual:** `roles` (720 × 540, "You · Claire · L · Y"): seats and approvers in one drawing.
```text
Meet your team first.
Run a Tuesday morning as Sam, Fernway's social media lead.
[Try the live demo]  [See the Desk]  (stroked on navy, product/desk.html)
Illustrative pricing for a 2028 product concept.
```

---

## 6. Hand-off

Preview each page at 1440, 1024, 768 and 375 after `node scripts/inline-agents.mjs <page>` and
`node scripts/shell.mjs <page>`: scroll it through, wait 6 s, read the screenshots. Check no horizontal overflow,
no two neighbours alike in layout, no three in ground, every number beside "Fernway demo", the footer legal line.
