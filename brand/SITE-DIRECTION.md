# Site direction · Web v5

Owner: design (Matt). Status: the brief for the v5 rebuild of the sales site, written 1 Dec 2026. Build agents read
this file and `brand/BRAND.md` and nothing else for direction. Where this file and `copy/site.md` differ, this file
wins. The agent pages (§2.5, §2.6) are unchanged from v4 and are not rebuilt.

## 0. Why v5

Three directions in a row were turned down:

| Version | What it did | Matt's verdict |
|---|---|---|
| v2 (`b82f5c8`) | Abstract animated schemes: skeleton bars, dot grids, curved connectors in six colours | Flat and web-generic |
| v3 | 3D depth staging, glows, floating cards in perspective | Too much, distracting |
| v4 | Full-screen product captures everywhere, about 1,200 words on the home | Less and less good: no screenshots like that, too wordy, too much detail |

What he kept from all three: the light heroes, the varied full-bleed grounds (white, canvas, soft agent washes, one
navy band at most, never a navy hero) and the agent pages, which stay the one place for real product captures.

v5 is **abstraction with rigour**. Outside the agent pages every visual is either an abstract scheme on a strict
grid or a precise fragment of the product, redrawn at a readable size. Each visual holds one idea, plays a short
animation once when it enters the screen and then rests. The hero alone carries one slow loop. The home drops to
about 650 words: what it is and why it is better, with the detail moved to the product and agent pages.

**Web v6 home (1 Dec 2026).** The v5 home was rejected; the home now follows the approved blueprint in §2.1. It
brings real captures back to the home (cropped, on a stage, 0.75 to 1.05 of natural size, never full screen), a
named numbers block, a pricing teaser, the network row, three steps and numbered pins on one capture. Where §1.4,
§1.6, §3.4 or §3.9 say otherwise, §2.1 wins on the home; the other pages keep v5.

What we saw when we rendered v2 and v4 at 1440:

- **v2's schemes said nothing.** Grey bars stood in for words, the dot grid and six-colour curves were decoration,
  and every scheme looked like every SaaS illustration. v5 keeps the idea of drawing the system and removes the
  filler: real words or nothing, grey for structure, one agent's colour per story.
- **v4's captures were too big to read and too dense to mean anything.** A 1200px Desk shows forty things at 10px.
  A fragment shows one card at 14px and says one thing.
- **v4's copy explained every mechanic on the home.** Four bullets a section, a comparison table, a limits grid, an
  FAQ. v5 states the idea and links to the page that explains it.

## 1. Messaging

### 1.1 Positioning

**One line (internal):** Agorapulse v2 is social media management run by six AI agents, one per department. They
do the routine within limits you set per action and bring you the decisions, each with its reason and an Undo.

**Why it is better, in one sentence we can defend:** other tools make you approve everything or trust a black box;
here you set Suggest, Draft or Act for each action, agents earn more with a record you can read, and anything
reversible has an Undo. Emplifi says "you approve everything"; Hootsuite and Sprout name agents and stay vague about
control. We lead with control you can see.

### 1.2 Home hero

- **H1:** Six AI agents run your social media. You make the calls.
- **Lead:** They answer the inbox, plan the week, write the reports and cut the clips, within limits you set. The
  Desk brings you what needs a person.
- **Primary CTA (orange):** Try the live demo → `https://mbousendorfer.github.io/protopulse/`, new tab.
- **Secondary CTA (stroked):** Meet the agents → `agents/index.html`. The agent pages are where the real product
  is, so the hero points there.
- **Fact line:** The demo runs on Fernway, a fictional outdoor brand. No sign-up.

The H1 names the category, the twist and who decides in ten words. Kept from v4 because nobody objected to it.

### 1.3 Pillars

Four ideas. Each gets one home section and one product page section.

1. **The Desk.** One screen sorts the day into Needs you, Worth a look and Good news.
2. **Autonomy per action.** Suggest, Draft or Act on each action, raised with evidence, some calls always yours.
3. **Every action shows its work.** Agent, reason, Playbook rule and an Undo with the time left.
4. **Approve a plan, not forty posts.** Atlas drafts the week; you approve it once.

The Playbook (brand memory) and the limits that stay with a person support pillars 3 and 2; they get one home
section each, without a pillar of their own.

### 1.4 Voice rules

- **Medium length.** A home section is a headline, a lead of 25 words at most (two lines at 1440 in its column)
  and at most three points. A point is a bold label and one sentence of 12 words at most. Many sections need no
  points; the visual carries them.
- **No detail dumps on the home.** One number per section at most, and only when it proves the headline. Limits,
  edge cases, keyboard shortcuts and percentages live on the product pages.
- **The agent is the subject, the person decides.** "Atlas drafts next week." "Nova routes it to you." Never "our
  AI", never "the system".
- **Claims are full sentences with a name in them.** No two-fragment slogans, no "Smarter. Faster.".
- **One contrast with the old way, said once:** "Approve the plan, not forty posts." No stacked "not X, but Y".
- **Agents are colleagues with jobs, never people.** No "hire", "employees", "never sleeps", "while you sleep".
- **Every number has its name** and comes from the Fernway demo, labelled as such in the line or the lead.
- Sentence case, no em dashes, no exclamation marks, no adverbs doing the selling.

### 1.5 Honest proof we can use

The live demo (every page ends on it); the agent pages with their real captures; fragments that quote the Fernway
demo verbatim; Fernway numbers with their names; the agents' own refusals ("I can't mention the Ridge 40L: it isn't
announced."). Never: customer logos, testimonials, ratings, badges, user counts, ROI studies, trial or signup claims.

### 1.6 What to cut

| Cut from the home | Where it goes |
|---|---|
| The "how you work today" table | Gone. The hero figure says it |
| ~~Works-with network row~~ | Back on the home in v6: eight glyphs in the close (§2.1 S10) |
| ~~Fernway numbers band (four stats)~~ | Back in v6 as three named numbers beside the Activity ledger, labelled Fernway demo (§2.1 S7) |
| Six-tile limits grid | One section, one figure, three points |
| ~~How it starts (four steps)~~ | Back in v6 as three steps in the close (§2.1 S10) |
| ~~Pricing teaser rows~~ | Back in v6 as three plan cards (§2.1 S9) |
| FAQ | Product pages and pricing |
| Full-screen captures | Nowhere. v6 puts cropped captures on stages on the home, and numbered pins on one capture (§2.1 S5) |
| "14-day trial", "no card", "hire your team", "AI-powered", "autopilot", "seamless", "unlock", "magic" | Nowhere |

## 2. Pages

Section types: **hero**, **wide** (H2 over columns 1–6, lead and link over 7–12, the figure under it across the
grid), **split** (text over 5 columns, figure over 7, sides alternate), **statement** (H2 at the display size, lead,
no figure or a figure under it), **grid** (tiles or cards), **table**, **FAQ**, **band** (closing call). Visual names
in `code` are specified in the section that uses them first; the scheme and fragment rules are §3.5 and §3.6.

### 2.1 Home (`home.html`) · 700 to 850 words · Web v6 blueprint (approved by Matt, 1 Dec 2026)

> **Superseded by Web v7 (3 Dec 2026): the home's contract is now [`brand/HOME-BLOCKS.md`](HOME-BLOCKS.md).**
> Hero + narrative ("Agorapulse used to be your tool. Now it's your team."), built from nine blocks in
> `site/blocks/<id>.html|css` by `node scripts/build-home.mjs` (never hand-edit `home.html`; `site/home.css` is no
> longer loaded). Where this section and HOME-BLOCKS.md disagree, HOME-BLOCKS.md wins. The v6 text below is kept
> as history.

Ten sections, ten block types. Real captures where the product proves the claim, schemes where an idea needs
explaining, small redrawn fragments where a capture would be too dense. White and canvas carry the page, one Nova
wash, one navy band low down; the six agent colours appear only as marks, tile washes and data accents. Built:
`home.html` + `site/home.css` (home-only blocks) + the tabs and accordion in `site/main.js`. Count the built page
(main text, hidden tab panels included): 700 words on 1 Dec.

Kept from v1: the close line, the `hero-desk` scheme on a light ground, SaaS density (one line per agent, named
Fernway numbers, limits, a pricing teaser), a different layout in every section, one dark band low down.

| # | Section | Block (reference) | Ground | Visual |
|---|---|---|---|---|
| 1 | Hero | Text cols 1–5, scheme cols 6–12, the real Desk strip under both (Linear chapter opener) | White; canvas band from under the figure | `hero-desk` (the site's one loop, with pause) + `desk-brief-crop` |
| 2 | The Desk | Wide head, four tabs (mark + two words), one canvas stage, one caption line (Notion AI tabs) | White, stage canvas | `desk-detail-crop`, `desk-batch-crop`, `focus-mode-crop`, `command-crop` |
| 3 | The team | Six hairline columns, no cards; Claire's line under (Notion commitments grid) | Canvas | `shared/marks/*-tile.svg` |
| 4 | Autonomy | Accordion Suggest / Draft / Act (Act open) beside the real Autonomy card; 46-of-50 grid under (Stripe accordion) | **Nova wash** | `autonomy-crop` (one frame shadow, runs into the band's end) + 50-cell grid |
| 5 | Shows its work | Numbered list beside one real card with four pins (Attio side-list) | White, stage canvas | `desk-detail-creator-crop` + 4 pins |
| 6 | A week of work | Bento of five white tiles, plan wide (Framer bento) | Canvas | `plan-review-crop`, `campaign`, `signal`, `video-clips-crop`, `brief` |
| 7 | Proof | Three named numbers beside the real ledger (Attio scale band, changelog; Fin) | White, stage canvas | `activity-crop` |
| 8 | Limits | Wide head, `locked` scheme beside a two-column comparison, close line (Notion "Designed for teams") | **Navy** (the page's one dark band) | `locked` on a night-2 stage |
| 9 | Pricing | Three plan cards linking to pricing, rule line (Fin pricing) | White | agent marks per plan |
| 10 | Close | Team row, display H2, buttons; three steps and eight network glyphs (Linear CTA, Fin steps, Attio wall) | Canvas, loose | `shared/marks/team.svg` + `site/img/icons/*` |

**Captures on the home (lifted v5 ban).** Always a `-crop.webp` on a stage (canvas on white, white on canvas,
straight on a wash with the one frame shadow), at 0.75 to 1.05 of natural size at 1440; a stage may cut a capture
at its bottom (S2, S4) or a bento tile at its right edge, never shrink it. Phones keep 0.6 and let it run off the
right edge; the words beside it carry the meaning. `loading="lazy"` except the hero strip; width and height set.

**1 · Hero.** H1 Six AI agents run your social media. You make the calls. (58px, three lines in five columns) ·
lead and buttons per §1.2 · fact line. The scheme sits in a white cell with a 1px grey-20 border; the canvas band
starts under the figure (at its middle once stacked, under 1024) so the copy stays on one ground. Strip caption:
"The real Desk at 07:00 in the Fernway demo: 18 need you, 231 handled alone."

**2 · The Desk.** H2 Your morning fits on one screen. Lead: The Desk sorts the day into Needs you, Worth a look and
Good news. Each card says who did what, and why. Link More on the Desk. Tabs (mark): Needs you (Nova) · Batches
(Nova) · Focus mode (Claire) · Ask (Iris), each with its caption: "A journalist asks about PFAS. Nova drafts a
holding reply and waits for you." / "Nova drafted six replies. Send the four she is sure of in one go." / "One card
at a time, from the keyboard: 1 of 18." / "Ask from ⌘K. Iris answers with the chart and its sources." A real tab
pattern: click, Enter or Space selects; arrows, Home, End move focus; never autoplay. 600px stage, capture cut at
its foot.

**3 · The team.** H2 Six agents, one department each. Lead: Each owns an Agorapulse module, works on a schedule and
has a setting for every action. Columns (link to the agent page, hover = blue inset border): Nova · Community ·
Answers comments, DMs and reviews. · Atlas · Publishing · Plans the week and publishes it. · Iris · Insights · Turns
your numbers into a morning brief. · Echo · Listening · Watches competitors, mentions and trends. · Sage · Strategy
· Turns a brief into a campaign. · Juno · Video · Cuts your long videos into clips. Each ends on "Meet <name>".
Under the row: Claire, a person, approves what the team escalates.

**4 · Autonomy.** H2 You decide how far each agent goes. Lead: Every action has its own setting. New workspaces start
cautious, and agents ask for more with a record you can read. Accordion (button + aria-expanded, one row open):
Suggest: Nova proposes a reply. You write it. / Draft: Nova drafts it. Nothing goes out until you confirm. / Act
(open): Nova sends it, with an Undo. In the Fernway demo, 478 of 526 messages a week run this way. Evidence under it:
50 cells, 46 in Nova's colour, "Nova asked to answer complaints alone: 46 of 50 approved unchanged, Fernway demo."
The Autonomy card (0.75) sits on columns 5–12 and runs into the band's end.

**5 · Every action shows its work.** H2 and lead: Each card names the agent, its reason, the Playbook rule it
followed and how sure it is. List, pins 1–4 on the card (24px grey-100 discs, white ring; 20px on phones): Who
spotted it: Echo, Listening, at 05:10. · The rule: creators above 50k followers always go to you. · How sure: 80%
confident, with the sources one click away. · Your options, numbered: thank-you DM, creator list, or ignore. Under:
Anything reversible carries an Undo with the time left. If the pins ever feel busy, drop them and keep the list.

**6 · A week of work.** H2 Approve the plan, not forty posts. Lead: Every Thursday Atlas drafts next week. The other
agents bring what they found, ready to approve. Tiles (links to agent pages): Atlas (wide, 9 of 12 columns so the
0.75 plan shows whole, Approve included): Week of 1 December: 14 posts on 5 networks, one Approve. · Sage (3
columns): Trail Week runs at 118% of target on TikTok, so Sage moves two posts there. · Echo: Negative mentions at
3× the usual volume, with three ready moves. · Juno: Juno picks the clip to send first and captions it for each
network. · Iris: The morning brief lands at 07:00, every count named.

**7 · Proof.** H2 One morning in the Fernway demo. Lead: Everything the agents do lands in the Activity log, with
its time and an Undo. Demo data, not customer results. Numbers (64px/800, label under): 88 actions done alone today ·
34 decisions that came to you · 1 action you undid. Numbers on columns 1–3, the ledger on 4–12 (0.745).

**8 · Limits.** H2 What always stays with a person. Lead: Agents work inside limits you can read, and these hold on
every plan. Agents can, once you set Act: answer shipping and order questions · hide spam · refund up to €15 · move
a post to a better slot. Always comes to you: press and legal · safety and injuries · competitor mentions · words in
someone's voice. Close line: Pause any agent with one button. Two undos in 24 hours and it goes back to drafting.

**9 · Pricing (lifted v5 ban).** H2 One price per workspace. No AI credits. Lead: Seats for your team are included.
People who only approve, like Claire, are free. Core team: Nova, Atlas and Iris for one brand. $149 a month. · Full
team: all six agents, as in the Fernway demo. $399 a month. · Multi-brand: up to 5 brands and 8 seats. $899 a month.
Rule line: Billed annually. Illustrative pricing for a 2028 product concept. See pricing.

**10 · Close.** H2 Agorapulse used to be your tool. Now it's your team. Lead: Run a Tuesday morning as Sam,
Fernway's social media lead. Buttons: Try the live demo · See pricing. Steps: 1 Connect your profiles. Agents read
your history and publish nothing without you. · 2 The Playbook learns your voice from your last 200 posts. · 3
Tomorrow at 07:00, your first Desk. Network row (lifted v5 ban): Instagram, TikTok, LinkedIn, Facebook, YouTube, X,
Google Reviews, Trustpilot, glyphs with their names as alt text. Footer legal line as on every page.

The three riskiest choices, to watch in review: real captures back on the home; a numbers block and a pricing
teaser (every figure named and labelled Fernway demo); pins on a real capture and a tabbed switcher.

### 2.2 The Desk (`product/desk.html`) · 400 to 500 words

Same grammar as the home, more detail: this page may name shortcuts, counts and edge cases. Build later.

| # | Section | Ground · layout | Figure |
|---|---|---|---|
| 1 | Hero: label "The Desk", H1 **Your morning fits on one screen.**, lead "Iris writes the brief at 07:00. The Desk sorts the rest into Needs you, Worth a look and Good news.", Try the live demo + See pricing | White, canvas band · hero | `fig-piles`: the tab row and the Needs you list, five real item titles from the Fernway Desk (the PFAS question, @anna.verte's response target, Nova's autonomy request, the Storm Jacket carousel boost, the creator posting the Ridge). Counts run, rows arrive |
| 2 | **The brief is ready at 07:00.** What Iris counts overnight | White · wide | `fig-brief`: scheme, six lanes into Iris's brief card ("Good morning, Sam." · 18 need you · 231 handled alone since 18:40 yesterday). Iris's line in her colour, the others grey |
| 3 | **One decision at a time.** Why it reached you, the options | Canvas · split | `fig-desk-card`, variant: Echo's creator item (84k followers, the escalation rule, its confidence and three options) |
| 4 | **Six replies, one decision.** Batches | Nova wash · split, flipped | `fig-batch`: six replies, four ticked, two flagged "Passage to check", Send 4 selected (orange); entry ticks the four, presses, ends on "Sent 4 · Undo" |
| 5 | **Clear the queue from the keyboard.** Focus | White · wide | `fig-focus`: four keycaps (J, K, A, E) and the queue counter; one press of J moves the open item, the counter steps 1 of 13 → 2 of 13 |
| 6 | FAQ, five questions (keep `copy/site.md` Desk §8, cut to one sentence each) | Canvas · FAQ | none |
| 7 | Band: Next: Autonomy, Try the live demo | Navy · band, loose | none |

### 2.3 Autonomy (`product/autonomy.html`) · 400 to 500 words

| # | Section | Ground · layout | Figure |
|---|---|---|---|
| 1 | Hero: label "Autonomy", H1 **You decide how far each agent goes.**, lead "Every action has its own setting. Raise it when an agent earns it, lower it when it slips.", CTAs | White, canvas band · hero | `fig-scale`: scheme, a ruler with three stops (Suggest · Draft · Act, grey-20 ticks every 8px between), six agent tracks; each agent's knob slides to its typical setting, two padlocks close at Draft |
| 2 | **Suggest, Draft or Act.** The three steps on one complaint | Canvas · split | `fig-steps`: the page's one interactive fragment. A real segmented control above one complaint card; clicking a step swaps the card (suggestion · draft with Send · sent with Undo · 9 min left), 180ms crossfade. Starts on Draft; nothing autoplays |
| 3 | **Start Cautious.** Cautious, Balanced, Autonomous, one sentence each; setup in four steps as one line under them | White · grid, tight | none |
| 4 | **Agents ask with evidence.** The promotion request | Nova wash · split, flipped | `fig-record`: 50 cells (10 × 5) fill, 46 in Nova's colour, 3 grey-40 (edited), 1 outlined (rejected), "46 of 50" runs; then the request card (Allow · Try for a week · Not yet), 92% confident |
| 5 | **Two undos and it steps back.** | White · statement | `fig-stepback`: a 24-hour line, two Undo marks land on it, the action's control slides from Act to Draft |
| 6 | **Always you.** Press, legal, safety, competitors | Navy · split | `fig-locked`, the four locked rows variant (padlock, action, "Always you") |
| 7 | FAQ · Band: Next: Trust | White · Canvas | none |

### 2.4 Trust (`product/trust.html`) · 400 to 500 words

| # | Section | Ground · layout | Figure |
|---|---|---|---|
| 1 | Hero: label "Trust", H1 **Every action shows its work.**, lead "Each card names its agent, its reason, the Playbook rule and its sources. Anything reversible keeps an Undo.", CTAs | White, canvas band · hero | `fig-why`: Atlas's "Why Atlas suggests this" card: "Your rain-test carousel is doing 3 times your usual engagement, and most of its saves come from people who never bought from Fernway." Source "6.4% engagement rate on the Storm Jacket carousel, 3.1× average · Insights" |
| 2 | **What the team did, and the time left to undo it.** | White · wide | `fig-activity`, four lines (adds 07:58 Nova "Hid 12 spam comments on Instagram" · 1 h 48 min left) |
| 3 | **Handoffs happen in the open.** | Canvas · split | `fig-handoff`: scheme, Echo → Atlas → You, three nodes (mark, name, one real line each, checked against the prototype before building), 1.5px connectors, each in the colour of the agent handing over; the You pill ends it |
| 4 | **Your edits become the Playbook.** (`id="playbook"`) | White · split, flipped | `fig-edit`: a Nova draft with "lifetime warranty" struck, the corrected line, "Keep as a rule?" and the rule it becomes (Learned from your edit on Nov 17) |
| 5 | **What they won't do.** Four refusals as quotes, 2 × 2, the agent's 20px mark before each (keep `copy/site.md` Trust §7) | Navy · grid | none: type only |
| 6 | FAQ · Band: Next: Meet the team | White · Canvas | none |

### 2.5 Agents overview (`agents/index.html`) · 300 to 400 words

1. **Hero.** H1 **Meet the team that reports to you.**, lead (Agents §1), CTAs. Visual: the page's one scheme,
   the **org chart**: a "You" box on top with Claire's glyph beside it ("Claire · Head of Brand · approves what
   they escalate"), six nodes below, each a 40px wash tile + name + department, 1.5px grey-100 lines from You to
   each node, never between agents. Flat, 1000 × 360, static. No box around it: the chart sits half on white, half
   on the hero's canvas band (the band starts at the middle of the six nodes, like the home hero frame).
2. **Grid, the six (white).** 3 × 2 cards (Sierra's anatomy). Card top: the agent's wash with its capture bleeding off the
   bottom-right, shown at 0.6 scale at least. Card body: mark + "Nova · Community", job line, three bullets
   (Agents §2), Meet Nova. Whole card links; hover = blue border.
3. **Chapter, handoffs (canvas, tight).** Keep copy (Agents §3) as three numbered steps in a row: a strip.
4. **Claire (the page's one navy band).** Keep copy (Agents §4): the claim over columns 1–6, her 40px glyph and the
   lead over 7–12. 5. **Band (canvas, loose):** Run a morning with all six.

Sequence: hero (white → canvas) · grid (white) · steps strip (canvas, tight) · wide head (navy) · band (canvas,
loose). The washes stay on the card tops: six chapters in one grid, so no wash band here.

### 2.6 Agent page template (`agents/<id>.html`, built by `scripts/build-agent-pages.mjs`) · 400 to 500 words

Update the builder, not the six files. Sections in order:

1. **Hero (white, canvas band).** 56px wash tile with the mark, then "Nova · Community" (600, the name in the agent's ink, the
   department in grey-100), H1 (deck), lead (deck), the signature quote (20px/600 grey-100, 20px mark before it),
   Try the live demo + See all six (stroked). Visual: the agent's **hero capture** (full screen, `-crop` under
   1200px) across the content width, no plate, half on white and half on the canvas band (the home hero's
   `.hero__media`). No scheme, no motion mark in the hero.
2. **What <name> handles (white, split).** Bullets (deck) left; the **second capture** right on the agent's wash plate,
   or a wide head (H2 left, bullets right) when there is none.
3. **A day with <name> (agent wash band, tight).** The five timestamped moments (deck) as a strip: at 1024 and up
   one hairline across the content width, a 8px dot in the agent colour on it, time 600 grey-100 tabular, the line
   under it, five columns; under 1024 a vertical timeline. The only wash band on the page.
4. **Autonomy (white).** The two tables (deck) as real HTML tables, hairlines grey-20, the step as an ADS pill.
5. **Guardrails and works with (the page's one navy band).** Two columns in one section: the limits are the chapter
   that should feel different. People tiles take night-3 there.
6. **Band (canvas, loose).** Try the live demo, then previous / next agent.

Sequence: hero (white → canvas) · split (white) · strip (wash, tight) · table split (white) · two columns (navy) ·
band (canvas, loose). No two neighbours on the same ground or layout.

| Agent | Hero capture | Second capture |
|---|---|---|
| Nova | `inbox-stack` | `desk-batch` |
| Atlas | `plan-review` | `ideas-panel` |
| Iris | `insights-report` | `command` |
| Echo | `listening-benchmark` | none |
| Sage | `strategy-campaign` | none |
| Juno | `video-editor` | `video-clips` |

Delete from the template: the signature scene, the feature scene, the "While you sleep" block, the motion mark in
the hero.

### 2.7 Pricing (`pricing.html`) · 450 to 550 words

Copy from `copy/pricing.md`, cut to the voice rules (§1.4). The H1 changes: "Hire your social media team." breaks the
"never hire" rule.

| # | Section | Ground · layout | Figure |
|---|---|---|---|
| 1 | Header: H1 **One price per workspace. No AI credits.**, subline, Monthly · Annual toggle, the concept note always visible ("Illustrative pricing for a 2028 product concept. Agorapulse v2 is not for sale.") | White, canvas band behind the lower half of the cards · hero, text left | none |
| 2 | Plan cards: Core team, Full team, Multi-brand. Same height; included agents as 20px marks; the recommended plan has the grey badge and the page's only orange button; Enterprise line under them | (same band) · 3 cards | none |
| 3 | **Every plan has the same controls.** Suggest, Draft and Act on every agent · locked actions stay locked · approvers are free | White · grid, tight | none |
| 4 | **Add one agent.** Echo, Sage or Juno on Core team, $99 a month each | Canvas · split | three plain rows (wash tile, name, price, what it adds), not links, no card look |
| 5 | **Compare the plans.** Full-width table, hairlines grey-20 | White · table | none |
| 6 | **At capacity, an agent drafts instead of acting.** No overage, nothing charged without a click | Navy · split, figure left | `fig-capacity`: scheme, Nova's meter (a 1px night-3 rail, her line in her on-dark base) fills to 80% with "4,000 of 5,000 conversations this month", then to 100%; her pill slides from Act to Draft; her line: "I'll draft the rest until the 1st." No red, no warning icon |
| 7 | FAQ, six questions · Band: Try the live demo | White · Canvas, loose | none |

## 3. Visual language

### 3.1 Grid

- 12 columns, content 1200px (`--ap-max`), 24px gap (16px under 768), gutter 16px at 375 to 48px at 1440. At 1440 a
  column is 78px: 5 columns = 486px, 7 = 690px, 8 = 792px, 12 = 1200px. Breakpoints 375 · 768 · 1024 · 1440.
- **One alignment axis: left, on column 1,** for every section and every page built in v5. Nothing is centred
  except a fragment inside its cell, on whole columns (for example columns 3–10). The agent pages keep their v4
  centred hero.
- Split: text 5 columns, figure 7, text vertically centred on the figure; sides alternate. Under 1024: text first,
  figure under it at full width.
- Wide: H2 over 1–6, lead and link over 7–12, aligned to the H2's first line; the figure 48px under them.
- Reading width 680px for FAQ and tables.

### 3.2 Grounds and rhythm (kept from v4)

- Heroes are light: white, with the canvas band behind the lower half of the hero figure. Never navy.
- Full-bleed bands, never a tinted box inside white: white, canvas, an agent wash (only for that agent's chapter)
  and one navy band at most, low on the page. The ground changes at almost every section; never three neighbours
  on the same ground.
- Three heights: loose (×1.25 `--ap-section`) for the close and a statement; normal for chapters; tight (×0.5) for
  an index row (the home team) or a strip.
- Inside a section: H2 to lead 16px; lead to points 24px; points 12px apart; head to figure 48px (32 under 768).
- On a wash, an onward link is a small stroked button (`.btn--secondary.btn--sm`). On navy: grey-10 text, grey-40
  secondary, night-3 hairlines, blue-60 links, orange-80 CTA.
- Target length at 1440: home 6,500 to 7,500px. v4 measured 12,239px.

### 3.3 Type (Averta on the site, Geist inside fragments)

| Role | Token | 375 → 1440 | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Hero H1, close H2 | `--ap-display-lg` | 36 → 64 | 800 | 1.05 | -0.025em |
| Section H2 | `--ap-display-md` | 30 → 48 | 700 | 1.1 | -0.02em |
| Product page label ("The Desk") | `--ap-body` | 16 | 600 | 1.4 | 0 |
| Lead | `--ap-lead` | 18 → 21 | 400 | 1.5 | 0 |
| Point: label, then sentence | `--ap-body` | 16 | 600, then 400 | 1.6 | 0 |
| Scheme label | | 14 (floor 13) | 600 names, 400 the rest | 1.3 | 0 |
| Scheme number | | 20 | 700, tabular | 1 | -0.01em |
| Fact line, notes | `--ap-small` | 14 | 400 | 1.5 | 0 |

- Ink grey-100, grey-80 for secondary lines. Nothing lighter, ever: hierarchy is size and weight.
- H1 two lines at most at 1440, H2 two lines at most in its column, `text-wrap: balance`; leads `text-wrap: pretty`.
- Sentence case. No uppercase labels, no eyebrows, no colour inside a headline (an agent's name in its ink is the
  one exception, on that agent's page).

### 3.4 Figures

A figure is the one visual of a section: a scheme, a fragment, or a scheme that ends in one fragment.

- **One idea per figure.** If its story needs "and", split it or cut half.
- **The cell.** On white, a figure sits in a canvas cell: radius 16, 1px grey-20, padding 40 (24 under 768). On
  canvas or a wash, a fragment sits straight on the ground; a scheme sits in a white cell with the same border. On
  navy, a night-2 cell without a border. The cell spans whole columns and is never wider than its content needs.
- **Markup is the end state.** The HTML and SVG show the finished frame; script only rewinds and plays it. With
  no script, with reduced motion, or in a screenshot taken before the trigger, the figure is complete.
- `<figure role="img" aria-label="what it shows">`, its inner markup `aria-hidden="true"`, nothing focusable
  inside (product buttons are `<span>`), except the interactive `fig-steps` on the autonomy page.
- No caption under a figure. The section copy says what it shows. (Home v6 exceptions: the hero strip's line and
  the one caption line under each Desk tab, §2.1.)

### 3.5 Scheme grammar

Abstract drawings of how the work moves. Rigour comes from the grid, the line weights and real words.

- **Canvas.** Inline SVG, viewBox in CSS pixels at its 1440 size (`fig-lanes` 1200 × 400, a 7-column figure
  690 × 400 at most), positions on an 8px module, the grid columns of the page where the scheme spans them.
  Every scheme also ships a **narrow drawing** for under 768 (358 wide, the same parts stacked vertically, text at
  the same 14px): never scale a wide scheme down past 0.75. The 1200-wide hero scheme and any scheme in a split
  column switch to the narrow drawing under 1200, where their 14px labels would fall under 13px.
- **Lines.** Structure (lanes, rails, dividers, grids): 1px grey-20, `vector-effect: non-scaling-stroke`. The story
  line: 1.5px in the acting agent's base colour, or grey-100 when it leads to you. Orthogonal only: horizontal and
  vertical runs, 8px radius at every turn. No curves, no diagonals, no dashes except a plan line (BRAND §3.6).
- **Ends.** A story line starts 8px clear of its mark and ends on a 6px dot in its colour, a 20px green-100 tick
  ring, a padlock (16px, 2u line icon) or the "You" pill (32px tall, 1.5px grey-100 border, "You" 14/600).
- **Nodes.** Marks at 24px in lanes, 32px when one agent leads, the 40px wash tile in a row of six. A count is a
  20/700 tabular number followed by its name in 14/400 ("231 handled alone"). Boxes: 1px grey-20, radius 12, rows
  split by hairlines.
- **Words.** Real words only, 14px, from the product's vocabulary and the Fernway demo. No skeleton bars, no
  placeholder lines, no lorem, no fake text of any shape.
- **Colour.** Grey for structure. The agent who acts carries its colour on its mark, its line and its end dot,
  never on a fill larger than a 40px tile. One agent leads; three appear in colour at most (the team row and the
  hero lanes excepted). One decision accent at most: an orange product button or a blue depicted control. Green
  only for a tick.
- **Never.** Dot grids, gradients, glows, shadows, blur, 3D, perspective, curved six-colour connectors (v2's
  signature), icons for decoration, network names written out (glyphs, names in `aria-label`).

### 3.6 Fragment grammar

Isolated pieces of the real product, redrawn in HTML at true size, with real Fernway text.

- **Catalogue.** Desk card with its reason line and options (`fig-desk-card`) · pile tabs with counts
  (`fig-piles`) · autonomy rows with the Suggest · Draft · Act control (`fig-autonomy`, `fig-steps`) · promotion
  request (`fig-record`) · Activity lines with Undo and its ring (`fig-activity`) · week plan without thumbnails
  (`fig-week`) · Playbook rules (`fig-playbook`, `fig-edit`) · batch of replies (`fig-batch`) · keycaps and the queue
  counter (`fig-focus`) · "Why Atlas suggests this" (`fig-why`). A new fragment needs a real screen behind it in the
  prototype (`~/code/protopulse`, `src/data/*.ts`); never invent a state.
- **Type.** Geist from Google Fonts (`family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500`), fallback
  `-apple-system, 'Segoe UI', sans-serif`. Title 16/600, body 14/400, meta 13/400 grey-80, pills 12/600 (the
  floor). Geist Mono for times and keycaps. Ink grey-100 and grey-80 as everywhere.
- **Shape.** The product's radii (BRAND §4.4): panel 12, card 8, control 6, chip 4, pills full. 1px grey-20
  borders and inner hairlines. White fill.
- **Elevation.** One soft shadow at most, `--ap-shadow-frame`, only on a fragment that sits straight on a wash or
  navy band. None in a cell, none inside a fragment, nothing stacked or overlapping.
- **Scale.** 1:1. A fragment is 360 to 720px wide (8 columns at most) and never transformed with `scale()`. Under
  768 it reflows at 1:1 (rows wrap, options stack), never under 12px.
- **Colour inside.** As in the product: a depicted active control in electric blue, a depicted primary button in
  orange when the product's own is orange (Allow, Approve plan), ADS status pills, agent tiles at 16–20px. The page
  section around it keeps its one orange CTA rule: a fragment's orange counts only when the section has no orange
  button of its own.
- **Never.** The app shell (rail, top bar, search, Sam's avatar), browser or OS chrome, a cursor, thumbnails or
  photos, faces (agents are their marks), markers, arrows, highlight boxes, a full screen.

### 3.7 Motion grammar

Each figure plays once when 35% of it is in view, then rests. The hero alone loops.

| Move | Duration | Easing | Detail |
|---|---|---|---|
| A line draws | 600–900ms | `--ap-ease` | `pathLength="1"`, dashoffset 1 → 0 |
| A card or row arrives | 400ms | `--ap-ease` | opacity 0 → 1, translateY 8px → 0 |
| A count runs | 800ms | ease-out | integer steps to the value in the markup, tabular figures, fixed width |
| A bar fills | 600ms | `--ap-ease` | `scaleX` from the left |
| A control switches | 180ms | `--ap-ease-move` | the active segment slides |
| A button presses | 120ms | `--ap-ease` | scale .96 and back, then a 180ms crossfade to its result |
| A pill or tick pops | 200ms | `--ap-spring` | scale .6 → 1 |
| A mark signs in | 0.8–1.2s | per mark | `<id>-motion.svg` with `is-playing` |
| Stagger | 60ms | | rows, slots, lanes |

- A figure's whole play is 1.2 to 2.4s and starts 150ms after it triggers. Three moves at most run at once.
- **Trigger:** one `IntersectionObserver` in `site/main.js`, `threshold: 0.35`, adds `.is-in` to `[data-fig]` and
  unobserves. Initial states exist only under `.js` and `@media (prefers-reduced-motion: no-preference)`; delays
  come from a `--d` custom property on each part.
- **The hero loop** (`fig-lanes` only): 6px dots at 120px a second, one every 1.6s, 9.6s a cycle, linear, no
  trails. It stops when the hero is off screen or the tab is hidden. A 32px pause button (circle, 1px grey-20,
  grey-100 icon) sits 16px from the cell's bottom-right corner, `aria-label` "Pause the animation" / "Play the
  animation", `aria-pressed`.
- **Hover and focus** as v4: card and team column hover = 1px electric-blue border, 120ms, no lift; buttons step
  colour; focus ring blue.
- **Reduced motion:** no entry moves, no loop, no pause button; every figure shows its end state.
- Transform, opacity and stroke-dashoffset only. Nothing reacts to scroll position: no parallax, no pinning, no
  scroll-linked progress.

### 3.8 Components that carry over

Nav and footer (`site/SHELL.md`), buttons (orange primary, stroked secondary, auto width, one orange per view),
links, cards (grey-20 border, 16px radius, hover blue border, no lift), plan cards, FAQ, forms, the legal line
"Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand." in every footer. Tabs show the active
state with an underline, never a side bar. Every number has its name in text.

### 3.9 Banned in v5

- Full-screen captures anywhere; browser chrome; a fragment scaled down to fit; UI text under 12px. Outside the
  agent pages, captures and numbered pins appear only on the home as §2.1 sets them (cropped, on a stage, 0.75 or
  more of natural size at 1440).
- Skeleton bars, placeholder lines, dot grids, curved multi-colour connectors.
- 3D tilt, perspective, `rotateX/Y`, floating card stacks, overlapping pieces, drift, parallax.
- Glow blobs, radial lights, grain, noise, gradients on grounds, cells or buttons; `--ap-depth-*`, `--ap-glow-*`,
  `--ap-grain*`.
- A second loop; a loop without a pause button; a figure that replays on every scroll; scroll-linked motion;
  autoplaying tabs or carousels.
- Navy or dark heroes; more than one dark band a page.
- Centred section heads (one axis: left); uppercase labels; side accent bars; full-width buttons; text lighter than
  grey-80; borders other than grey-20; blue on anything you can't click (outside a depicted control).
- Four bullets or FAQs on the home. (v6 allows the home's one numbers block, S7, and its one two-column limits
  comparison, S8.)
- Customer logos, quotes, ratings, badges, user counts; trial, signup or availability claims.

## 4. Checks before calling a page done

1. Render at 1440, 1024, 768 and 390 (`scripts/check-site.mjs`), after the figures have played, and read every
   screenshot. Then once more with `prefers-reduced-motion: reduce`: every figure complete.
2. First screen at 1440 × 900: H1, lead, both buttons, fact line and two thirds of the hero figure.
3. Word count: home 700–850 on the built page (v6). Other pages: no section with more than three points or a lead
   over 25 words.
4. Grep the page for `perspective`, `rotate`, `blur(`, `radial-gradient`, `linear-gradient`, `--ap-depth`,
   `--ap-glow`, `--ap-grain`, `text-transform: uppercase`, `scale(0.`: zero hits. `<img src="../site/img/product`:
   zero hits outside the agent pages (the home's `site/img/product/*-crop.webp` on stages is allowed, §2.1).
5. Every fragment's text and number traces to the prototype seed or a capture; every number in copy sits next to
   its name and the Fernway demo.
6. One loop on the site, with its pause button; it stops off screen.
7. `scripts/check-links.mjs` passes.
