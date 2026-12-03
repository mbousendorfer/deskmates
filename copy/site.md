# Site copy deck · v3

Use verbatim. If the build changes a line, change it here too. Pricing has its own deck (`copy/pricing.md`).

v1 was too long and too literal. v2 cut to one line per section and read as a teaser. v3 is a complete SaaS sales site: scannable (headline, one sentence, 3 or 4 concrete bullets per block) with the product's real mechanics, limits and numbers. Visuals stay abstract.

## Word counts (visible text, nav and footer excluded)

| Page | Words | Range |
|---|---|---|
| index.html | 1,085 | 900 to 1,100 |
| product/desk.html | 632 | 600 to 800 |
| product/autonomy.html | 636 | 600 to 800 |
| product/trust.html | 636 | 600 to 800 |
| agents/index.html | 329 | 300 to 400 |
| agents/nova.html | 421 | 400 to 500 |
| agents/atlas.html | 422 | 400 to 500 |
| agents/iris.html | 419 | 400 to 500 |
| agents/echo.html | 422 | 400 to 500 |
| agents/sage.html | 426 | 400 to 500 |
| agents/juno.html | 418 | 400 to 500 |
| pricing.html | 754 (see `copy/pricing.md`) | 700 to 900 |

Counted on every visible field: Kicker, Heading, Headline, Body, Line, Bullets, Steps, Stats, Cards, Tiles, Rows, Columns, Checklist, Details, Q and A, CTA, Link, Note, Quote, Scheme text, and table cells. Not counted: `Scheme:`, `Build:`, `Icons:` and Meta lines, the `##` labels of this deck, labels that only introduce a list (`Cards`, `Tiles`…), and link targets in brackets. "·" and "→" don't count.

## How to read this deck

- **Headline** ≤ 9 words. **Body** = the one sentence (two in a hero) under it. **Bullets** = 3 or 4 facts, each naming an action, a limit, a screen or a number.
- **Heading** = a visible section title on pages where the deck's `##` label is not the heading (agent pages, Details, FAQ).
- **Scheme** = what the illustrator draws and what moves. Abstract and layered: skeleton cards, agent colours, the agent marks from `shared/marks/` (the v1 characters are retired: where a scheme note below says character, avatar or pose, read the agent's mark or wash tile, `brand/BRAND.md` §6), and real short labels where they help (**Scheme text**, counted). No screenshots, no rebuilt UI. "`shared/scenes/x.svg`" reuses a v2 scene; "NEW `name`" is a scheme to add to `scripts/build-scenes.mjs` with the same play contract (`is-playing`, end state under reduced motion). v3 schemes are larger than v2 scenes: 720×480 for feature blocks, 1200×640 for heroes, with three planes (back: faint skeleton rows; mid: cards; front: characters and labels).
- Agent colours: Nova peony, Atlas tangerine, Iris violet, Echo cyan, Sage lime, Juno emerald. Claire is her grey ring-and-tick glyph, never a seventh agent.
- Pronouns: Nova, Iris, Echo, Juno are "she". Atlas and Sage are "it".
- Primary CTA: **Try the live demo** (heroes, final CTAs) and **Try the demo** (nav) → `https://mbousendorfer.github.io/protopulse/`, new tab, orange. Secondary buttons are stroked. Buttons never full width.
- Every number from the demo sits next to "Fernway" or "in the demo". No logos, testimonials or market stats.
- Prices appear on the home pricing teaser and on pricing.html only, each time labelled illustrative.

---

# Nav and footer (all pages)

Unchanged from v2 (`site/SHELL.md`): agorapulse `v2` · Product ▾ (The Desk · Autonomy · Trust) · Agents ▾ (Meet the team, then the six) · Pricing · Try the demo.

Footer columns: **Product** (The Desk · Autonomy · Trust · Pricing) · **Agents** (Meet the team · Nova · Atlas · Iris · Echo · Sage · Juno) · **More** (Try the demo · agorapulse.com).
Legal line: Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.

---

# index.html

## Meta

- Title: Agorapulse v2 · Your social media team
- Description: Six AI agents run your inbox, publishing, insights, listening, strategy and video within limits you set per action, and bring you the decisions. A 2028 product concept with a live demo.

## 1 · Hero

- **Kicker:** Agorapulse used to be your tool.
- **Headline:** Now it's your team.
- **Body:** Six AI agents run your inbox, posts, reports, listening, campaigns and video within limits you set. They bring you the decisions, each with its reason and an Undo.
- **CTA:** Try the live demo · See pricing (→ pricing.html)
- **Note:** 14-day trial · full team · no card
- **Note:** The demo runs on Fernway, a fictional brand. No sign-up.
- **Scheme text:** Needs you
- **Scheme:** NEW `hero-desk` (1200×640). A Desk panel in the centre with three tab pills along its top edge. The six characters sit around it in working pose. From the left, skeleton items stream in from eight small channel glyphs; most curve off to an agent (the item shrinks to a dot in that agent's colour, the avatar bumps, a small "handled" tray fills); three land in the "Needs you" tab and stack. A plain "You" box rests above the panel with Claire's avatar beside it. Back plane: faint skeleton log rows drifting up. Characters keep their idle loop after the story.

## 2 · Works with

- **Headline:** Connect the channels you already run.
- **Body:** Sign in once per profile, and each agent works the channels in its department.
- **Icons:** Instagram, TikTok, LinkedIn, Facebook, YouTube, X, Google Reviews, Trustpilot. Official glyphs only, name in `title` and `aria-label`, no visible names.

## 3 · The problem

- **Headline:** Your morning is eight tabs.
- **Body:** Inbox, calendar, reports, then a look at what competitors posted overnight. Every tool now has an AI button, and you still do the work around it.
- **Bullets:**
  - You read every comment to find the four that need you.
  - Monday morning goes on your boss's report.
  - Your 52-minute live waits on YouTube for someone to cut it.
- **Scheme text:** 8 tabs · 3 decisions
- **Scheme:** NEW `before-after` (960×420), two panels side by side. Left: eight overlapping tab skeletons, each with a small sparkle button; a cursor hops from tab to tab while a clock hand sweeps a full turn. Right: one Desk card with three decision rows in agent colours, the six avatars small behind it, a single tick. The left panel greys out as the right one settles.

## 4 · Meet the team

- **Headline:** Six agents, one department each.
- **Body:** Each has a job, a schedule and a setting per action.
- **Cards** (character, name · department, job, three things, autonomy summary). The whole card links to the agent page (`aria-label` "Meet Nova"). Card hover: blue border and the character plays its wave pose.
  - **Nova · Community** · Answers comments, DMs and reviews.
    - Shipping questions · Spam · Complaint drafts
    - 9 actions · 4 on her own
  - **Atlas · Publishing** · Plans the week and publishes it.
    - Weekly plan · Best slots · Ideas
    - 7 actions · 1 on its own
  - **Iris · Insights** · Turns your numbers into a brief.
    - Morning brief · Weekly report · Anomalies
    - 4 actions · 2 on her own
  - **Echo · Listening** · Watches competitors and trends.
    - Mentions · Price changes · Trends for Atlas
    - 7 actions · 2 on her own
  - **Sage · Strategy** · Turns a brief into a campaign.
    - Campaign plans · Pillars · Calendar moments
    - 5 actions · 1 on its own
  - **Juno · Video** · Cuts your videos into clips.
    - Captions · Framing per network · Dubbing
    - 8 actions · 2 on her own
- **Line:** Claire, a person, approves what the team escalates.
- **Scheme:** the six `shared/marks/<id>-tile.svg` in the cards (`.team-card`), the mark's signature plays once on entry; `shared/marks/claire-tile.svg` beside the Claire line, under the grid.

## 5 · The Desk

- **Headline:** Everything that needs you, on one screen.
- **Body:** Open one screen: Iris has written the brief, and only what needs you is waiting.
- **Bullets:**
  - Iris's brief at 07:00, every count named.
  - Three tabs with their counts: Needs you, Worth a look, Good news.
  - "Send 4 ready" sends only the replies Nova is sure of, with one Undo.
  - Focus mode, with keyboard shortcuts.
- **Link:** Learn more about the Desk (→ product/desk.html)
- **Scheme text:** Send 4 ready
- **Scheme:** NEW `desk-day` (720×480). Back plane: a sun arc rises over a mountain line. Mid plane: Iris's violet brief card writes three lines and four counters. Front: three tab columns fill with items in agent colours; four peony replies converge into one stack under an orange "Send 4 ready" that is pressed; an "A" keycap taps and the first Needs you item leaves while the next one lifts. Built from `brief`, `desk-triage` and `desk-batch`.

## 6 · Autonomy you set per action

- **Headline:** You set how far each agent goes.
- **Body:** Every action has its own setting.
- **Interactive control:** a real segmented control, Suggest · Draft · Act, bound to one complaint card. One line shows per step; all three are counted.
  - Suggest: Nova proposes a reply. You write it.
  - Draft: Nova drafts it. Nothing goes out until you confirm.
  - Act: Nova sends it. Undo · 9 min left.
- **Bullets:**
  - Press, legal, safety, competitors, pillars and words in someone's voice never reach Act.
  - Agents ask for more with evidence: 46 of 50 replies approved unchanged.
  - Two undos in 24 hours and the agent goes back to drafting.
- **Link:** Learn more about autonomy (→ product/autonomy.html)
- **Scheme:** NEW `autonomy-board` (720×480), extends `autonomy-dial`. Six agent rows, each with a three-stop track; knobs slide in and settle on their default step; four rows end on a closed padlock. The Nova row is the live control: moving it redraws the card on the right (outline bubble → full draft with an Approve shape → sent, with an undo ring).

## 7 · Every action explained and undoable

- **Headline:** Every action shows its work.
- **Body:** Each card names the agent, its reason, the Playbook rule, its confidence and its sources.
- **Bullets:**
  - Sources you can open: "Order #48102 · Shopify".
  - "Undo · 9 min left". What can't be undone says so first.
  - Every agent action lands in the Activity log.
  - Handoffs stay on the card: Spotted by Echo → drafted by Atlas → needs you.
- **Link:** Learn more about trust (→ product/trust.html)
- **Scheme text:** Why you're seeing this
- **Scheme:** NEW `explain-chain` (720×480). A card in the centre; a blue "?" chip is pressed and a panel unfolds with four rows (why, rule, confidence bar, source chip). A cyan dot leaves Echo, turns tangerine at Atlas and lands on the card, leaving two stacked avatars on it. An undo ring counts down in the corner. Back plane: log rows scroll up and stop.

## 8 · Approve plans, not posts

- **Headline:** Approve the plan, not forty posts.
- **Body:** Approve a whole set, take items out, or ask for a new version.
- **Bullets:**
  - Every Thursday Atlas drafts next week: 14 posts on 5 networks in the Fernway demo.
  - Sage turns a brief into a campaign with one number goal and who does what.
  - When a live campaign leaves 85 to 120% of plan, Sage proposes a fix.
- **Link:** Meet Atlas (→ agents/atlas.html) · Meet Sage (→ agents/sage.html)
- **Scheme text:** Approve plan (12 of 14)
- **Scheme:** NEW `plan-campaign` (720×480). Top: a five-day grid fills with 14 tangerine tiles; two lift out leaving dashed slots; a tick stamps the rest and an orange button is pressed. Bottom: Sage's lime curve draws over a dashed plan line inside a shaded 85–120% band. Three idea chips, each with numbered evidence dots, drop into empty slots of the grid.

## 9 · Every department covered

- **Headline:** Six departments, worked end to end.
- **Body:** Each agent owns one Agorapulse module.
- **Tiles** (module · agent, two bullets, mini scheme). Tile hover: blue border.
  - **Inbox · Nova**
    - Messages answered within 1 hour
    - Rules from your labels
  - **Publishing · Atlas**
    - 3 posts per profile a day at most
    - Your Media library, no stock photos
  - **Insights · Iris**
    - Weekly report, shared once you say yes
    - Drops explained with their likely cause
  - **Listening · Echo**
    - Negative spikes at 3× the usual volume
    - Competitor price cuts, overnight
  - **Strategy · Sage**
    - The pillars and cadence Atlas plans from
    - Calendar moments 3 weeks ahead
  - **Video · Juno**
    - 5 clips per video at most
    - Held without a signed release
- **Scheme:** NEW mini schemes, 240×160, one per tile, no text: `mini-inbox` (bubbles sort into a stack and a spam bin), `mini-plan` (tiles drop into a week), `mini-brief` (bars fold into lines), `mini-signal` (a line spikes, a radar ring pings), `mini-campaign` (a curve climbs inside a band), `mini-clip` (a film strip splits into three vertical frames).

## 10 · How it works

- **Headline:** Set up today. Your first Desk tomorrow at 07:00.
- **Steps:**
  1. **Connect your profiles.** Agents read your history and publish nothing without you.
  2. **The Playbook learns your voice** from your last 200 posts.
  3. **Choose Cautious, Balanced or Autonomous.** Cautious is the default.
  4. **Tomorrow at 07:00, your first Desk.** Atlas has 3 drafts ready today.
- **Scheme text:** Cautious · 07:00
- **Scheme:** NEW `setup-steps` (960×300). Four nodes on one line, lit in turn: channel glyphs plug into a socket; a Playbook card fills with lines read from a stack of post skeletons; a three-stop dial settles on Cautious; a sun rises behind a Desk card stamped 07:00.

## 11 · From the Fernway demo

- **Headline:** One month in the Fernway demo.
- **Body:** A fictional outdoor brand, 30 days into its demo workspace.
- **Stats** (number, then its name):
  - **478 of 526** · messages a week Nova answers on her own
  - **46 of 50** · complaint replies approved unchanged
  - **14 posts** · on 5 networks, approved as one plan
  - **123** · Activity lines, each with its reason: 88 done alone, 34 your calls, 1 undone
- **Note:** Demo data, not customer results.
- **Scheme:** NEW `demo-counters` (960×200). Each number counts up once; under "46 of 50" a 50-cell grid fills with 4 cells left grey; under "14 posts" five network glyphs light in turn.

## 12 · Built for your role

- **Headline:** Built for your role.
- **Columns:**
  - **Social media lead**
    - One Desk instead of eight tabs.
    - Brief any agent from ⌘K.
  - **Head of brand**
    - Press, legal and prices escalate to you.
    - Nothing sensitive goes out behind your back.
  - **Small team**
    - Nova assigns customer service to Léo and wholesale to Yanis.
    - Saved replies and Labels work as today.
- **Scheme:** a small marker on each column: the "You" box, `shared/marks/claire-tile.svg`, two initials (L, Y).

## 13 · Control and governance

- **Headline:** What stays in your hands.
- **Checklist** (tick icon per row):
  - Daily caps: Nova sends 200 public replies and refunds €300 at most.
  - Escalation rules route injuries, press and legal to you or Claire.
  - Locked actions stay locked on every plan.
  - A Playbook of your rules, facts, words and voice.
  - Pause any agent with one button.
  - Agents never see your network passwords.
  - Export posts, mentions and reports.
- **Scheme:** NEW `guardrails` (720×480), extends `locked`. The six avatars inside a soft fenced zone; two caps hang on the fence as tags; an item tries to leave the zone, a padlock shuts and the item reroutes up to the "You" box with Claire beside it.

## 14 · Pricing teaser

- **Headline:** One price per workspace. No AI credits.
- **Rows** (card hover: blue border):
  - **Core team** · Nova, Atlas and Iris · 2 seats · $149 a month
  - **Full team** · all six agents · 3 seats · $399 a month
  - **Multi-brand** · up to 5 brands · 8 seats · $899 a month
- **Note:** Billed annually. Illustrative pricing for a 2028 product concept.
- **Link:** See pricing (→ pricing.html)

## 15 · FAQ

Build: disclosure list, all items closed.

- **Heading:** Questions
- **Q:** Can I trust it with our accounts?
  **A:** Risky actions start on Draft: nothing goes out until you confirm.
- **Q:** Will it sound like us?
  **A:** The Playbook learns from your last 200 posts, then from your edits.
- **Q:** What if an agent gets it wrong?
  **A:** Undo it. Two undos in 24 hours and it goes back to drafting.
- **Q:** Does this replace my job?
  **A:** Agents take the sorting and first drafts. Press, legal and pillars stay with people.
- **Q:** Which networks?
  **A:** Instagram, TikTok, LinkedIn, Facebook, YouTube, X, Google Reviews and Trustpilot.
- **Q:** What about our data?
  **A:** Export it any time. After a trial, we keep it 30 days, then delete it.
- **Q:** How does the trial work?
  **A:** 14 days, no card, all six agents. Then they go back to Suggest until you choose a plan.
- **Q:** I use Agorapulse today. What changes?
  **A:** Inbox, Publishing and Listening keep their names. This is a 2028 concept: your account doesn't change.

## 16 · Final CTA

- **Headline:** Meet your team.
- **Body:** Run a Tuesday morning as Sam, Fernway's social media lead.
- **CTA:** Try the live demo · See pricing (→ pricing.html)
- **Scheme:** `shared/marks/team-on-dark.svg` on a navy band; the six play their mark signatures once, left to right, then rest.

---

# product/desk.html

## Meta

- Title: The Desk · Agorapulse v2
- Description: One screen that tells you what needs you. The brief at 07:00, three tabs, batches with one Undo, Focus mode and keyboard shortcuts.

## 1 · Hero

- **Kicker:** The Desk
- **Headline:** Everything that needs you, on one screen.
- **Body:** The Desk is the one screen you open in the morning. Your agents handled the routine overnight, and only what needs you is waiting, sorted by urgency.
- **CTA:** Try the live demo · See pricing (→ ../pricing.html)
- **Note:** In the Fernway demo, Nova handled 142 conversations on her own.
- **Scheme text:** Good morning, Sam.
- **Scheme:** NEW `desk-hero` (1200×640). A sun arc rises behind an empty panel. Six streams of skeleton items flow in from the six characters around it; most turn into dots that settle in a "handled" tray at the side, a short stack stays in the panel. Iris's violet lines write themselves across the top, then the greeting appears.

## 2 · The morning brief

- **Headline:** Iris writes the brief before you arrive.
- **Body:** Two or three sentences on the night, named counts, and one line per thing to do.
- **Bullets:**
  - Ready after 07:00, with an illustration that follows the time of day.
  - Counts named in text: Handled alone, Need you, With Claire, Undone by you.
  - In the Fernway demo: "Nova handled 142 conversations on her own. Four need you this morning."
  - Folds to one line after "Got it". The Shift board shows 24 hours of agent activity underneath.
- **Scheme text:** Good morning, Sam
- **Scheme:** `shared/scenes/brief.svg` at 720 wide, with a NEW back layer: six thin coloured lines (the Shift board) draw left to right under the card.

## 3 · Three tabs

- **Headline:** Decisions, signals and good news, apart.
- **Body:** The day splits into three tabs that stay visible with their count, so a signal never hides under a pile of decisions.
- **Bullets:**
  - Needs you holds decisions, sorted by urgency. The first one is open when you arrive.
  - Worth a look holds what to read without deciding: anomalies, competitor moves, trends.
  - Good news comes with a next step: "Add to the weekly report" or "Make a similar post".
  - Filter by agent from one compact menu, and every tab keeps its count.
- **Scheme text:** Needs you · Worth a look · Good news
- **Scheme:** NEW `desk-lanes` (720×480), extends `desk-triage`. Nine items drop in; six fly to their agents; the rest sort into three lanes, a count above each; the first Needs you card lifts forward and the others dim.

## 4 · One decision at a time

- **Headline:** One item open, with everything you need.
- **Body:** The detail panel shows one item with its context, its draft and its sources, and moves you on when you decide.
- **Bullets:**
  - Each item says who routed it: "Nova needs you · Complaint · 07:41".
  - Drafts show their sources, the rules applied and a confidence score.
  - "3 of 12" at the top, the next item named at the bottom.
  - Options come numbered, with one marked Recommended. Press 1 to 9 to pick.
- **Scheme text:** 3 of 12
- **Scheme:** NEW `desk-detail` (720×480). A card with a routing line (peony avatar, label bars), a draft block in peony tint, two source chips sliding in under it, and a "3 of 12" pill; a tick, the card slides left, the next one slides in.

## 5 · Batches

- **Headline:** Similar items arrive as one batch.
- **Body:** From two similar items up, the Desk groups them so you approve the set in one move.
- **Bullets:**
  - Batches for Nova's replies, Atlas's posts to approve and the Playbook rules agents propose.
  - "Send 4 ready" sends only drafts at confidence 80 or more, with no passage to check.
  - "Review one by one" opens each item in a drawer, with the post as it will look on the network.
  - One batch writes one line in the Activity log and comes back with one Undo.
- **Scheme text:** Send 4 ready
- **Scheme:** `shared/scenes/desk-batch.svg` at 720 wide, with a NEW fifth card that stays aside with one underlined word.

## 6 · Focus and the keyboard

- **Headline:** Clear the queue without the mouse.
- **Body:** Press F for Focus: full screen, Needs you only, one item at a time, until the queue is empty.
- **Bullets:**
  - A approves, E edits, R rejects with a reason, S snoozes.
  - J and K move between items. Z undoes your last decision.
  - C sends the item to Claire, and ? lists every shortcut.
  - ⌘K briefs any agent: "What needs me today?"
- **Scheme text:** A · E · R · S · C
- **Scheme:** NEW `focus-keys` (720×480). A row of five keycaps; each one is pressed in turn and the card above reacts (tick, pencil, cross, clock, Claire's avatar); after the last, a tent under a calm sky fades in for the empty queue.

## 7 · Details

- **Heading:** The small things
- **Details** (grid of six, icon + bold label + one line):
  - **Snooze.** S, then 1 to 4. The item comes back at the time you chose: "Back at 14:00".
  - **Ask Claire.** The item waits in Waiting on Claire and returns with her answer on it.
  - **Done.** Everything you decided today, what it did, and Undo while it's reversible.
  - **Discuss.** Talk a draft through with its agent: "make it shorter", "use the exchange reply".
  - **Select many.** Shift-click a range or "Select all", then one action and one Undo.
  - **All clear.** "Nothing needs you right now. Your agents will tap you when something does."

## 8 · FAQ

- **Heading:** Questions about the Desk
- **Q:** What if I skip a morning?
  **A:** Items wait in Needs you, sorted by urgency, and Later brings snoozed ones back on time. Nova warns you 15 minutes before a response target is missed.
- **Q:** Does the Desk replace Inbox and Publishing?
  **A:** No. Each department keeps its own screen, with its own decisions on top. The Desk collects what waits for you across all six.
- **Q:** How do I tell an agent to stop doing something?
  **A:** Write "don't…" in the item's thread. It becomes a proposed Playbook rule, already applied to the draft.

## 9 · Next

- **Link:** Next: Autonomy (→ autonomy.html)
- **CTA:** Try the live demo

---

# product/autonomy.html

## Meta

- Title: Autonomy · Agorapulse v2
- Description: Suggest, Draft or Act, set per action. Presets to start, locked actions, promotion requests with evidence, and agents that step back on their own.

## 1 · Hero

- **Kicker:** Autonomy
- **Headline:** You set how far each agent goes.
- **Body:** Every action has its own setting: Suggest, Draft or Act. Raise it when an agent earns it, lower it when it slips.
- **CTA:** Try the live demo · See pricing (→ ../pricing.html)
- **Note:** In the Fernway demo, 478 of Nova's 526 messages a week run on their own.
- **Scheme text:** Suggest · Draft · Act
- **Scheme:** NEW `autonomy-hero` (1200×640). Six rows, one per agent, each with its character at the left and a three-stop track; knobs slide in and settle on different stops; four rows close on a padlock; a volume line writes itself under Nova's row.

## 2 · Three steps

- **Headline:** Suggest, Draft, Act.
- **Body:** Each step changes what reaches you, and the card shows the change as soon as you move the control.
- **Bullets:**
  - Suggest: the agent proposes, and you do it.
  - Draft: the agent prepares it, and nothing goes out until you confirm.
  - Act: the agent does it within its limits, logs it, and you can undo.
  - Switch an action to Act and its waiting items leave the Desk: "Handled on its own after you switched to Act."
- **Scheme:** `shared/scenes/autonomy-dial.svg` at 720 wide, made clickable (same control and card as Home §6, without its three lines).

## 3 · Presets to start

- **Headline:** Start Cautious. Adjust one action at a time.
- **Body:** A preset moves every unlocked action according to its risk, and you take it from there.
- **Bullets:**
  - Cautious, Balanced or Autonomous, per agent or for the whole team, with Undo.
  - New workspaces start on Cautious.
  - Set one action by hand and the preset reads Custom.
  - One line gives the volume. In the Fernway demo: "478 of 526 messages a week run on their own."
- **Scheme text:** Cautious · Balanced · Autonomous
- **Scheme:** NEW `presets` (720×480). Nine Nova action rows in three bands (Low risk, Medium risk, Always you); the preset switch moves from Cautious to Balanced and the Low risk knobs slide to Act together while the locked band does not move.

## 4 · Always you

- **Headline:** Some calls always stay with a person.
- **Body:** Locked actions sit on Suggest, and no preset, plan or promotion moves them.
- **Bullets:**
  - Nova: replies to press, legal, safety or injuries. She routes them with a holding reply.
  - Atlas: anything that names a competitor. It drafts, you publish.
  - Sage: the editorial pillars. It shows the data, you reweigh them.
  - Juno: changing words in someone's voice. She points out the word, you decide.
- **Scheme text:** Always you
- **Scheme:** `shared/scenes/locked.svg` at 720 wide, with a NEW layer: four rows behind the card, each closing on its own padlock in the agent's colour.

## 5 · Promotion requests

- **Headline:** Agents ask for more, with evidence.
- **Body:** When you keep approving the same drafts, the agent asks to act alone and shows you why.
- **Bullets:**
  - The request arrives on the Desk: "You approved 46 of my last 50 complaint replies without changes."
  - Expand it to read all 50 replies and the diff on the 4 you changed.
  - Answer Allow, Try for a week or Not yet.
  - Try for a week goes back to Draft after 7 days, with a review.
- **Scheme text:** 46 of 50 approved unchanged
- **Scheme:** `shared/scenes/promotion.svg` at 720 wide, with NEW buttons rising under the grid (Allow, Try for a week, Not yet) and the middle one pressed.

## 6 · Stepping back

- **Headline:** Agents step back on their own.
- **Body:** Undo the same action twice in 24 hours, and the agent proposes to go back to drafting it.
- **Bullets:**
  - "You undid 2 of my shipping refunds today. I'll go back to drafting them until you say otherwise."
  - Answer OK or Keep me on Act.
  - Promotion history keeps every request, every answer and every step back.
  - Agents never promote themselves. They ask, and you answer.
- **Scheme text:** I'll go back to drafting them.
- **Scheme:** NEW `step-back` (720×480). Two undo arrows spin on a peony row; its knob slides from Act back to Draft; Nova's avatar nods and her line appears in a bubble.

## 7 · Guardrails and escalation

- **Headline:** Limits that hold at every step.
- **Body:** Guardrails cap what an agent can do in a day, and escalation rules decide who sees what first.
- **Bullets:**
  - Nova refunds €300 a day at most. Atlas posts 3 times per profile per day at most.
  - Escalation runs before the setting: an injury reaches you even with complaints on Act, with a holding reply drafted.
  - Send each rule to you or to Claire.
  - Edit every rule in one place: Agents › Escalation.
- **Scheme:** NEW `escalation-route` (720×480). Messages flow toward Nova; one marked with a small cross is caught by a rule gate and reroutes up to "You" and Claire, while the rest continue to Nova.

## 8 · Details

- **Heading:** The small things
- **Details** (grid of six):
  - **Pause.** One button stops an agent's work until you resume it.
  - **Track record.** 30 days per agent: handled alone, escalated, approved unchanged, undone.
  - **Per-action example.** Open any action to see what each step does for Fernway, and how often you approved it unchanged.
  - **Schedules.** Each agent keeps its own hours: Nova and Echo cover every day, Atlas works Monday to Friday.
  - **Response targets.** Messages 1 hour, comments 4 hours, reviews 24 hours.
  - **Alert rules.** Iris and Echo's alerts, editable, sent to the Desk or to Claire.

## 9 · FAQ

- **Heading:** Questions about autonomy
- **Q:** Do higher plans give agents more freedom?
  **A:** No. Suggest, Draft and Act work the same on every plan, and locked actions stay locked on Enterprise too.
- **Q:** Can an agent promote itself?
  **A:** No. It asks on the Desk with its evidence, and only your answer changes the setting.
- **Q:** Where should we start?
  **A:** On Cautious. Raise single actions as each agent's track record grows, starting with low-risk ones like hiding spam.

## 10 · Next

- **Link:** Next: Trust (→ trust.html)
- **CTA:** Try the live demo

---

# product/trust.html

## Meta

- Title: Trust · Agorapulse v2
- Description: Every agent action shows who, why, which rule, what confidence and which source, with Undo while it's reversible. Your corrections become the Playbook.

## 1 · Hero

- **Kicker:** Trust
- **Headline:** Every action shows its work.
- **Body:** Each card says which agent acted, why, on which rule, with what confidence and from which source. Anything reversible keeps its Undo.
- **CTA:** Try the live demo · See pricing (→ ../pricing.html)
- **Note:** In the Fernway demo, about 120 Activity lines over 3 days, each with its reason.
- **Scheme text:** Order #48102 · Shopify
- **Scheme:** NEW `trust-hero` (1200×640). A card in the centre; five slots fill one after another (agent dot, reason bar, rule bar, confidence bar, source chip); behind it, a column of Activity rows scrolls and one row's undo ring counts down.

## 2 · Why you're seeing this

- **Headline:** The reason, on every card.
- **Body:** Open "Why you're seeing this" and the agent shows its reasoning in two sentences, its rule and its sources.
- **Bullets:**
  - The agent, the reason in one sentence and the Playbook rule it applied.
  - A confidence score on every draft. Batches send only those at 80 or more.
  - Sources you can open: "Exchanges up to €150 without asking · Nova's limits".
  - The passage it's unsure of, underlined: "Léa wrote GR20 but tagged the Tour du Mont Blanc in her story."
- **Scheme text:** Why you're seeing this
- **Scheme:** `shared/scenes/explain.svg` at 720 wide.

## 3 · Undo with a clock

- **Headline:** Undo, with the time left.
- **Body:** Anything an agent did alone shows how long you have to take it back.
- **Bullets:**
  - "Undo · 9 min left" on everything reversible.
  - Atlas keeps a 30-minute Undo. A batch has one Undo for all its items.
  - What can't be undone says so first: an email to sales "can't be unsent".
  - Undo a clip decision on the Desk and its posts come off the calendar too.
- **Scheme text:** Undo · 9 min left
- **Scheme:** `shared/scenes/undo.svg` at 720 wide.

## 4 · The Activity log

- **Headline:** Read what your team did overnight.
- **Body:** Activity lists every agent action, grouped by day, with Undo and Redo while they're possible.
- **Bullets:**
  - Time, agent, action, object, reason and rule on every line: about 120 lines over 3 days in the demo.
  - Statuses: Done, Approved by you, Edited by you, Rejected, Undone, Redone.
  - Filter by agent, by status or by reversible only.
  - Open a line to see before and after, with its sources.
- **Scheme:** NEW `ledger` (720×480). Skeleton rows stream up, each starting with a coloured agent dot; a filter chip narrows them to peony rows; one row expands into a before/after pair.

## 5 · Handoffs in the open

- **Headline:** You see who passed what to whom.
- **Body:** When one agent spots something and another drafts it, the card keeps the chain.
- **Bullets:**
  - Spotted by Echo → drafted by Atlas → needs you.
  - Stacked avatars on the card show every agent involved.
  - During a negative spike Echo pauses Atlas's posts for 24 hours, and both cards say so.
  - Settle an event in Listening and all its Desk cards clear.
- **Scheme text:** Spotted by Echo → drafted by Atlas
- **Scheme:** `shared/scenes/handoff.svg` at 720 wide.

## 6 · The Playbook

- **Headline:** Your corrections become the Playbook.
- **Body:** The Playbook holds your brand's rules, facts, words and voice, and every agent reads it.
- **Bullets:**
  - Each rule says where it came from: "Learned from your edit on Nov 18".
  - Agents spot your patterns: "You removed emojis from 9 of my last 10 LinkedIn drafts. Make it a rule?"
  - Paste any text into "Try a message" to see which rules it breaks.
  - When a fact is missing, the agent asks once: "Atlas won't guess. Tell it once and it goes into the Playbook facts."
- **Scheme text:** Add to Playbook
- **Scheme:** `shared/scenes/playbook.svg` at 720 wide.

## 7 · Refusals

- **Headline:** Agents say no, and say why.
- **Body:** When the Playbook rules something out, the agent refuses in one sentence and gives the reason.
- **Bullets:**
  - "I can't mention the Ridge 40L: it isn't announced."
  - Atlas never uses stock photos or a visual with an expired licence.
  - No agent invents a promo code or a price. Atlas asks, then saves your answer.
  - Nova never answers press. She routes it to you with a holding reply.
- **Scheme:** NEW `refusal` (720×480). A tangerine draft tile heads for a calendar slot, bounces off a thin Playbook line, and Atlas's refusal appears in a bubble.

## 8 · Details

- **Heading:** The small things
- **Details** (grid of six):
  - **Claire's queue.** Waiting on Claire, with her answer back on the card.
  - **Rule scope.** "Nova only", "Shared with Atlas", "Shared · all agents".
  - **Pause a rule.** Stop it without deleting it, with Undo.
  - **Voice.** Sliders from warm to neutral, playful to serious, short to detailed.
  - **Alert rules.** A paused alert rule never fires.
  - **Exports.** Posts and mentions as CSV, reports as Markdown.

## 9 · FAQ

- **Heading:** Questions about trust
- **Q:** How does an agent know what's true about our products?
  **A:** From the Playbook facts: products, prices, returns, warranty and support hours. When a fact is missing, the agent asks once and saves your answer.
- **Q:** Who sees the numbers?
  **A:** Iris shares reports with your team and approvers only. Nothing leaves the workspace until a person sends it.
- **Q:** Can I see what an agent did last night?
  **A:** Open Activity and filter by agent, or ask ⌘K: "What did Nova do overnight?"

## 10 · Next

- **Link:** Next: Meet the team (→ ../agents/)
- **CTA:** Try the live demo

---

# agents/index.html

Structure and layout: brand/AGENTS-BLOCKS.md §2. Each section is one text fence, read verbatim by scripts/build-agent-pages.mjs.

## Meta

- Title: The agents · Agorapulse v2
- Description: Nova, Atlas, Iris, Echo, Sage and Juno: one department each, a setting for every action, and they report to you.

## Hero

```text
One team, six departments.
Meet the team that reports to you.
Each agent owns one Agorapulse module, works within the limits you set per action, and brings the decisions to your Desk.
In the Fernway demo, the six handle 231 items alone and 18 wait for you.
```

## Six

```text
One department each.
Each agent owns one module, shows its work and has a setting for every action.
Nova · Community. Answers comments, DMs and reviews across 8 inboxes.
  Answers product and shipping questions alone.
  Drafts complaint replies with the order attached.
  Routes press, legal and injuries to you.
Atlas · Publishing. Plans the week and publishes it.
  Drafts next week every Thursday.
  Moves posts to better slots the same day.
  Refuses what the Playbook rules out.
Iris · Insights. Turns your numbers into a brief.
  Writes the brief at 07:00.
  Writes the weekly report on Mondays.
  Raises anomalies with the likely cause.
Echo · Listening. Watches competitors, mentions and trends.
  Tags and files every mention.
  Raises competitor price changes overnight.
  Hands trends to Atlas.
Sage · Strategy. Turns a brief into a campaign.
  Asks for one number goal.
  Tracks live campaigns day by day.
  Keeps the pillars and the cadence.
Juno · Video. Cuts your videos and lives into clips.
  Cuts 15 to 60 second captioned clips.
  Frames one version per network.
  Dubs in four languages.
```

Alt (crops, in card order): "Nova's Inbox in the Fernway demo" / "Atlas's plan for the week" / "Iris's signals on the Desk" / "Echo's competitor benchmark" / "Sage's Trail Week campaign" / "Juno's clips"

## Handoffs

```text
Echo spots it, Atlas drafts it, you decide.
Agents pass work to each other in the open, and the card shows every step.
Echo. Sees the "packing my bag" format grow 4× in a week and hands it over.
Atlas. Drafts a Ridge version and slots it at Iris's best time.
You. The card reaches your Desk: spotted by Echo, drafted by Atlas, needs you.
```

## Claire

```text
And a person for the hard calls.
Claire approves what the team escalates: press, sensitive topics, statements, prices and promo codes. In the Fernway demo she is Head of Brand and replies in about a minute.
```

## Human

```text
Some calls always stay with a person.
Locked actions sit on Suggest. No preset, plan or promotion moves them.
Nova. Press, legal, safety and injuries go to you with a holding reply.
Atlas. Any post that names a competitor. It drafts, you publish.
Echo. An answer to a competitor, and the first message to a creator.
Sage. The editorial pillars. It shows the data, you reweigh them.
Juno. Words in someone's voice. She points out the word, you decide.
```

## Faq

```text
Questions about the team
Who does an agent answer to?
To you. Claire approves what you escalate, and every action has a setting you choose.
Do the agents work together?
Yes, in the open. The card keeps the chain, and each step has its own Undo.
Can I stop one?
One button pauses an agent, and its work waits for you on the Desk.
```

## Close

```text
Run a morning with all six.
You play Sam, Fernway's social media lead, on a Tuesday with all six at work.
No sign-up. Your first Desk opens in the demo.
```

---

# Agent pages · structure (Web v7, brand/AGENTS-BLOCKS.md)

Each agent page has 8 blocks: hero, handles, feature (the distinctive block, the page's one wash), day, autonomy, works,
faq, close. The order differs per agent (set in scripts/agent-pages.mjs, not here). Each section below is a text fence
read verbatim by the generator; "Alt" lines under a fence are the alt text of the capture that fence goes with.

# agents/nova.html

## Meta

- Title: Nova · Community · Agorapulse v2
- Description: Nova answers comments, DMs and reviews across 8 inboxes, within limits you set, and routes press, legal and injuries to a person.

## Hero

```text
Comments, DMs and reviews used to wait for you.
Nova answers what the Playbook covers.
She drafts the rest with the order already looked up, and routes press, legal and injuries to a person.
In the Fernway demo, 478 of Nova's 526 messages a week run on their own.
```

Alt (hero): "The Inbox in the Fernway demo: Nova handled 23 of today's 42 alone; the first of 13 waiting is a creator asking €1,800 for 3 reels, marked Your call."

## Handles

```text
What Nova handles
Product and shipping questions, from the Playbook facts: returns in 30 days, free exchanges, a lifetime warranty on bottles.
Spam and bots, hidden before you open the Inbox, each with an Undo.
Complaints and reviews, drafted with the Shopify order and her reason attached.
Inbox rules: label, assign, hide and mark reviewed.
Assignments to your team: customer service to Léo, wholesale to Yanis.
Response targets: a warning 15 minutes before one is missed.
```

## Feature

```text
Similar replies arrive as one batch.
Nova groups drafts that look alike, so you check the set once.
1 Four of six selected. Send 4 selected sends the drafts at 80 or more confidence.
2 Two passages to check. The doubtful word is underlined, so you read it first.
3 One Undo. The batch writes one line in Activity and comes back as one.
```

Alt: "A batch in the Fernway demo: 6 replies Nova drafted, 4 of 6 selected, Send 4 selected; two carry Passage to check."

## Day

```text
A day with Nova
From the Fernway demo workspace.
02:14 Hides 12 spam comments under the Storm Jacket reel.
06:30 Answers 9 shipping questions from the Playbook facts.
07:41 Drafts a reply to a broken strap on a Ridge 28L, with Order #48102 attached.
08:12 Asks for more: "You approved 46 of my last 50 complaint replies without changes."
10:05 Routes a journalist's DM to you with a holding reply.
```

## Autonomy

```text
Autonomy, action by action.
Starting settings. Change any step except the locked one.
| Answer product and shipping questions | Low | Act |
| Hide spam and bots | Low | Act |
| Apply Inbox rules | Low | Act |
| Refund shipping costs, up to €15 | Medium | Act |
| Answer complaints | Medium | Draft |
| Send an exchange or a replacement, up to €150 | Medium | Draft |
| Send a discount code, up to 15% | Medium | Draft |
| Reply to reviews on Google and Trustpilot | Medium | Draft |
Always yours
Reply to press, legal, safety or injuries. They always go through a person: Nova routes it to you with context and a holding reply.
Limits
200 public replies a day at most.
€300 of refunds a day at most.
Creators over 50k followers, refunds over €150 and prices go to a person first.
```

## Works

```text
How Nova hands off
"I'll answer the shipping questions. The journalist is yours."
Echo shortlists creators, and Nova drafts the first DM as a card for you.
Sage asks her to label every Trail Week conversation.
Iris counts the shop visits her replies bring.
Léo and Yanis answer what she assigns them, and she stays out of their threads.
```

## Faq

```text
Questions about Nova
What does Nova never answer alone?
Press, legal, safety and injuries. She routes them to you with context and a holding reply.
How does she know what is true?
From the Playbook facts. When one is missing, she asks once and saves your answer.
Can I take back a reply?
Every reply sent on Act shows its Undo with the time left, and what can't be undone says so first.
```

## Close

```text
Hand Nova the shipping questions.
Open the Inbox in the Fernway demo and see what she answers and what she sends to you.
[Try the live demo]  [Next: Atlas]
New workspaces start on Cautious.
```

---

# agents/atlas.html

## Meta

- Title: Atlas · Publishing · Agorapulse v2
- Description: Atlas plans the week, writes posts, picks slots and recycles winners, with the evidence behind each idea. Anything naming a competitor stays with you.

## Hero

```text
Monday used to start with a blank calendar.
Atlas drafts the week by Thursday.
It writes posts, picks slots and recycles winners, with the numbers behind each idea. You approve the plan once.
In the Fernway demo, next week's plan holds 14 posts on 5 networks.
```

Alt (hero): "Atlas's plan for the week of 1 December, Trail Week, in the Fernway demo: 14 posts on 5 networks, coverage per network and Approve plan (14 of 14)."

## Feature

```text
A week you approve in one move.
On Thursday Atlas builds the plan from what worked and the cadence Sage set.
1 The plan. Trail Week, with coverage per network and what changes if you approve.
2 The calendar. Approved posts land in Publishing, with Needs you and Draft states in view.
3 The Undo. On Act, a 30-minute Undo puts the calendar back as it was.
```

Alt: "The Publishing calendar in the Fernway demo, 24 to 30 November: posts per day with their networks, and Needs you and Draft states."

## Handles

```text
What Atlas handles
Next week's plan, built on Thursday from what worked.
Ideas: 8 open at most, each with its strongest number and a link to its source.
Same-day moves to a better slot, using Iris's best times.
Empty slots, filled with visuals from your Media library.
Failed posts, retried with a safe fix once you say yes.
```

Alt (handles): "Why Atlas suggests this, in the Fernway demo: the rain-test carousel at 6.4% engagement, 3 times the usual, with a link to Insights."

## Day

```text
A day with Atlas
From the Fernway demo workspace.
Tue 07:30 Moves the Storm Jacket post to 20:00, Iris's best time for Instagram.
Tue 09:10 Refuses a line in a draft: "I can't mention the Ridge 40L: it isn't announced."
Tue 11:00 Fills an empty Friday slot with a repair tip and a photo from Media.
Tue 15:20 Asks once for the weekend sale promo code and saves it to the Playbook facts.
Thu 16:00 "Next week's plan is ready: 14 posts on 5 networks." Sam approves the plan.
```

## Autonomy

```text
Autonomy, action by action.
Starting settings. On Act, Atlas keeps a 30-minute Undo.
| Move a post to a better slot, same day | Low | Act |
| Retry a failed post with a safe fix | Low | Draft |
| Build next week's plan | Medium | Draft |
| Recycle a top post, rewritten | Medium | Draft |
| Fill a slot left empty | Medium | Draft |
| Publish trend posts | Medium | Suggest |
Always yours
Publish anything that names a competitor. Atlas drafts it, and you publish it.
Limits
3 posts per profile per day at most.
No stock photos and no visual with an expired licence.
During a critical alert from Echo or Iris, the next 24 hours of posts pause.
```

## Works

```text
How Atlas hands off
"Your week is drafted by Thursday. You approve it once."
Iris gives it the best time for each network.
Sage sets the pillars and the cadence it plans to.
Echo hands it trends, and Juno sends her best clips to its calendar.
Claire gets any post that quotes a price.
```

## Faq

```text
Questions about Atlas
Can Atlas post without me?
On Act it moves a post to a better slot the same day. Next week's plan starts on Draft: you approve it.
Why is it suggesting this idea?
Every idea shows its strongest number and a link to its source. Eight stay open at most.
Will it name a competitor?
Never alone. Atlas drafts it, and you publish.
```

## Close

```text
Approve a week.
Open Atlas's plan in the Fernway demo, move one post and approve.
[Try the live demo]  [Next: Iris]
New workspaces start on Cautious.
```

---

# agents/iris.html

## Meta

- Title: Iris · Insights · Agorapulse v2
- Description: Iris writes the morning brief and the weekly report, and spots anomalies. Every number she writes has its name and its source.

## Hero

```text
Numbers used to start with an export.
Iris writes the brief at 07:00.
Every number has its name and its source, and every brief ends with one thing to do.
In the Fernway demo, Iris spots TikTok views per video down 38% since Thursday.
```

Alt (hero): "Worth a look in the Fernway demo: Iris flags TikTok views per video down 38% since Thursday, with what to test next."

## Feature

```text
A brief with its sources.
The brief, the reports and Explore read the same numbers, so they always match.
1 Named counts. Need you 18, 3 urgent, and handled alone 231 since 18:40 yesterday, in the Fernway demo.
2 A source on every number. Reach is up 8% to 412k for 17 to 23 November, with its chart.
3 One thing to do. Each report ends with a next step, like Ask Atlas to test hooks.
```

Alts: "The morning brief in the Fernway demo: counts by name and one row per agent." / "Iris's weekly report, 17 to 23 November: reach up 8% to 412k, engagement steady at 3.1%, a reach chart, Shared with Claire."

## Day

```text
A day with Iris
From the Fernway demo workspace.
07:00 Writes the brief: 231 items handled alone since 18:40 yesterday, and 18 that need you.
07:05 Raises an anomaly: TikTok views per video down 38%, all four videos open with a 5 to 7 second intro.
09:30 Flags the Storm Jacket carousel as the best post this month: 6.4% engagement, 214 saves.
11:00 Notes that 62% of your TikTok audience is under 25 and offers to brief Atlas.
Mon 08:00 Writes the weekly report and waits for you before sharing it with Claire.
```

## Handles

```text
What Iris handles
The morning brief, ready after 07:00, with named counts and one thing to do.
The weekly report on Mondays, and the reports you schedule for 08:00.
Anomalies, each with the likely cause, her confidence and the rule that raised it.
Reports on request: "A monthly report for Claire on Instagram and TikTok."
Audience and ROI: who follows you, and the sessions, orders and revenue each network brings.
```

Alt (handles): "The command bar in the Fernway demo: How did TikTok do last week? Iris answers 1,840 views per video, down 38%, with a chart and her sources."

## Works

```text
How Iris hands off
"The brief is on your Desk at 07:00. I report to you. Literally."
Atlas gets her best times and her audience briefs.
Juno gets each clip's performance against the network average.
Sage gets her numbers for the end-of-campaign recap.
Echo gives her your share of voice against competitors.
```

## Autonomy

```text
Autonomy, action by action.
Starting settings. Iris has no locked action. On Act, she takes the option she recommends for an anomaly, with Undo.
| Write and share the morning brief | Low | Act |
| Raise anomalies | Low | Act |
| Recommend content from your audience | Low | Draft |
| Write and share the weekly report with Claire | Medium | Draft |
Starts with you
Sending the weekly report to Claire starts on Draft, so what reaches your boss, and when, stays your call.
Limits
Reports go to you and Claire only.
A paused alert rule never fires.
Each alert rule goes to the Desk or straight to Claire, as you set it.
```

## Faq

```text
Questions about Iris
Who gets the reports?
You and Claire only.
Can I ask her something between briefs?
Press ⌘K: "How did TikTok do last week?" She answers with a chart and her sources.
What does she do on an anomaly?
She names the likely cause, her confidence and the rule that raised it, and suggests a fix for Atlas.
```

## Close

```text
Read tomorrow's brief.
Open the Desk in the Fernway demo at 07:00 and read what Iris wrote overnight.
[Try the live demo]  [Next: Echo]
Your first brief arrives the morning after you connect.
```

---

# agents/echo.html

## Meta

- Title: Echo · Listening · Agorapulse v2
- Description: Echo watches competitors, mentions and trends, and turns signals into moves for the other agents. Answering a competitor in public stays with you.

## Hero

```text
Your feed used to be a tab you checked.
Echo brings the conclusion first.
She listens across your mentions, 4 competitors and 11 saved searches, then names the move and the agent who makes it.
In the Fernway demo, Echo raised Peakline's Aero 30 cut to €99 at 00:40.
```

Alt (hero): "Listening, Competitors, in the Fernway demo: four competitor moves Echo spotted, from Peakline to Basecamp Co., and a side-by-side table."

## Handles

```text
What Echo handles
Mentions, tagged and filed by product, press, creator and competitor.
Competitor launches, price changes and posts that take off.
Trends that fit your brand, handed to Atlas with examples.
Creators who talk about you, when the audience is 10k or more and nobody else has signed them.
```

## Feature

```text
A signal arrives with its moves.
When negative volume reaches 3× the usual in an hour, Echo raises it with three moves ready.
1 The spike. It lands on the Desk with the likely cause and the rule that fired.
2 Three moves ready. Each names the agent who makes it, like pausing Atlas.
3 Your call. A negative spike starts on Draft, so the pause and the statement wait for you.
```

Alt: "Echo's item in the Fernway demo: a creator with 84k followers keeps posting the Ridge; creators above 50k always go to you, 80% confident, three numbered options."

## Works

```text
How Echo hands off
"I read the feed so you get the conclusion."
Atlas gets her trends and counter-post ideas.
Nova gets the mentions waiting for a reply: 36 this morning in the Fernway demo.
Claire gets a statement request when a spike hits.
Sage gets a campaign brief when a signal calls for one.
```

## Day

```text
A day with Echo
From the Fernway demo workspace.
00:40 Peakline cuts the Aero 30 to €99. Echo raises it with a counter-move ready.
03:00 Tags and files the night's mentions by product, press and creator, each with Undo.
08:20 "Three of your followers asked if you'll match."
10:15 @camille.outdoors posts the Ridge in 3 unpaid stories. At 84k followers, she comes to you.
14:00 The "packing my bag" format grew 4× this week. Echo hands it to Atlas.
```

## Autonomy

```text
Autonomy, action by action.
Starting settings. On Act, a negative spike makes Echo pause Atlas and ask Claire for a statement, with a 30-minute Undo.
| Tag and file mentions | Low | Act |
| Raise competitor events | Low | Act |
| Hand a trend to Atlas | Low | Draft |
| Shortlist creators for a collab | Low | Draft |
| Handle a negative spike | Medium | Draft |
| Tell the sales team by email | Medium | Draft |
| Propose a counter-move to a competitor | Medium | Suggest |
Always yours
Publish an answer to a competitor. Echo proposes the move, and you publish it through Atlas.
The first message to a creator. Nova drafts the DM as a card, and you send it.
Limits
Each alert rule fires once an hour at most.
Up to 6 competitors and 15 searches.
Past the cap, a new one is refused, with a link to the limit.
```

## Faq

```text
Questions about Echo
What counts as a spike?
3× the usual negative volume in an hour. Each alert rule fires once an hour at most.
Can Echo answer a competitor?
She proposes the move. You publish it through Atlas.
How many competitors can she watch?
Up to 6, with 15 saved searches. Past the cap, a new one is refused with a link to the limit.
```

## Close

```text
Read what Echo found overnight.
Open the Desk in the Fernway demo and follow one signal from Echo to Atlas to you.
[Try the live demo]  [Next: Sage]
New workspaces start on Cautious.
```

---

# agents/sage.html

## Meta

- Title: Sage · Strategy · Agorapulse v2
- Description: Sage turns briefs into campaign plans with one number goal, tracks live campaigns, and keeps the pillars and cadence. The pillars stay yours.

## Hero

```text
A campaign used to start with a deck.
Sage starts it with one number.
It asks for a goal, then returns phases, posts and who does what, and tracks the campaign day by day.
In the Fernway demo, Trail Week aims for 300 challenge sign-ups and stands at 154 on day 2.
```

Alt (hero): "The Trail Week campaign in the Fernway demo: 154 of 300 challenge sign-ups on day 2 of 14, planned against actual, and Sage's adjustments to apply or decline."

## Handles

```text
What Sage handles
Campaign plans from a one-line brief: goal, messages, phases, posts per phase and who does what.
Live campaigns, tracked against their trajectory, with a fix when one drifts.
The pillars and weekly cadence that Atlas plans to and Iris reports on.
Calendar moments, three weeks ahead: first snow, last order date, the first hike of the year.
A monthly review on the 1st, and a recap at the end of each campaign.
```

## Feature

```text
A campaign you read at a glance.
Sage draws the planned curve and the actual one, and proposes a fix when they part.
1 Goal and trajectory. 154 of 300 sign-ups on day 2 of 14, in the Fernway demo.
2 A fix, with its reason. Instagram is at 41% of its target and TikTok at 118%: move 2 posts to TikTok.
3 Apply or decline. A fix waits for you unless the action is on Act.
```

Alt: "The Trail Week progress chart in the Fernway demo: 154 of 300 challenge sign-ups on day 2 of 14, the actual curve above the planned one, 128% of trajectory."

## Day

```text
A day with Sage
From the Fernway demo workspace.
07:30 Trail Week, day 2: "Instagram is at 41% of its target. TikTok is at 118%. Move 2 posts to TikTok?"
09:00 Flags the Community pillar under target and proposes more of it in next week's mix.
11:30 "First snow is due in 3 weeks. Here are the ideas for Atlas."
14:00 Sends the Gift guide that lasts plan for review, with its goal, phases and who does what.
16:45 Asks for a goal on a new brief: "Pre-orders, sign-ups or revenue?"
```

## Autonomy

```text
Autonomy, action by action.
Starting settings. On Act, Sage launches a plan itself, with a 30-minute Undo that pulls its posts and its Inbox rule.
| Reallocate tasks between agents during a campaign | Low | Act |
| Plan for calendar moments | Low | Suggest |
| Turn a brief into a campaign plan | Medium | Draft |
| Adjust cadence when a network underperforms | Medium | Draft |
Always yours
Change the editorial pillars. Pillars define the brand: Sage shows you the data, and you reweigh them.
Limits
One number goal per campaign.
Two live campaigns at a time by default. Approve is disabled past it, with the reason.
A fix is proposed when a live campaign leaves 85 to 120% of its trajectory.
```

## Works

```text
How Sage hands off
"Give me the goal. I'll give you the plan, and who does what."
Atlas receives every campaign post on its calendar.
Nova labels the campaign's conversations.
Iris writes the recap with the final numbers.
Echo sends it a brief when a signal calls for a campaign.
```

## Faq

```text
Questions about Sage
How many campaigns can run at once?
Two by default, a limit you can raise. Approve is disabled past it, with the reason.
When does Sage propose a fix?
When a live campaign leaves 85 to 120% of its trajectory.
Can Sage change the pillars?
No. It shows the data, and you reweigh them. Shares must add up to 100%.
```

## Close

```text
Brief Sage with one number.
Open Trail Week in the Fernway demo and apply or decline one of Sage's adjustments.
[Try the live demo]  [Next: Juno]
New workspaces start on Cautious.
```

---

# agents/juno.html

## Meta

- Title: Juno · Video · Agorapulse v2
- Description: Juno cuts your videos and lives into captioned clips, frames one per network, dubs them in your languages and explains each pick. Words in someone's voice stay yours.

## Hero

```text
A 52-minute live used to sit in the archive.
Juno cuts it into clips.
She captions each clip, frames one version per network, dubs it in your languages and says why she picked it.
In the Fernway demo, Juno cut 3 clips from the Storm Jacket upload on the GR20.
```

Alt (hero): "Juno's clip editor in the Fernway demo: the transcript with a filler and a pause to cut, a caption fix from 28 to 28L, the 9:16 preview and caption styles."

## Day

```text
A day with Juno
From the Fernway demo workspace.
06:15 Spots a new upload on the channel: the Storm Jacket on the GR20.
06:40 Cuts 3 clips and fixes two product names in the captions.
07:00 Frames each clip for TikTok, Reels, Shorts and LinkedIn, then dubs it in four languages.
08:30 Holds one clip: "Hugo is on screen without a signed release." The other two wait for your review.
16:00 "Fabric goes last" got 8.4k views, 14% of your TikTok average. She offers a recut with the product in the first 2 seconds.
```

## Feature

```text
Clips come with their reason.
Juno scores each cut, says why she picked it and sends the best to Atlas.
1 A pick, with its footage. Her first clip to send, virality 88 in the Fernway demo.
2 One framing per network. TikTok, Reels, Shorts and LinkedIn, with your brand kit applied.
3 Send 6 to Atlas. Clips scored 80 or more reach the calendar; on Act she sends them herself, with a 10-minute Undo.
```

Alt: "Juno's pick to send first in the Fernway demo: a clip cut from a long video with its virality score, and Send 6 to Atlas."

## Handles

```text
What Juno handles
Clips of 15 to 60 seconds from your uploads, lives and webinars, each with a score and her reason.
Captions, with product names fixed: "Ridge 28" becomes "Ridge 28L".
Dubbing in French, German, Spanish and Italian, in the same voice.
Hook trials: two openings on Reels for 24 hours, and the winner goes out.
Recuts for clips that did worse than usual.
```

## Autonomy

```text
Autonomy, action by action.
Starting settings. Her best clips are the ones scored 80 or more.
| Fix captions | Low | Act |
| Reframe and apply the brand kit | Low | Act |
| Draft clips from new videos | Medium | Draft |
| Translate and dub clips | Medium | Draft |
| Send her best clips to Atlas's calendar | Medium | Draft |
| Trial hooks before sending | Medium | Draft |
| Recut clips that did worse than usual | Medium | Draft |
Always yours
Change words in someone's voice. Juno points out the word she would change, and you decide.
Limits
15 to 60 seconds, 90 on LinkedIn, with captions and the brand kit on every clip.
5 clips per video per week at most.
Guests and customers on screen only with a signed release.
```

## Works

```text
How Juno hands off
"Your 52-minute live, cut into clips. Each one comes with its reason."
Atlas puts her clips on the calendar.
Iris reports each clip against the network average, and raises Good news past 1.5×.
Echo's lesson shapes her recuts: show the product in the first 2 seconds.
```

## Faq

```text
Questions about Juno
What does she do without a signed release?
She holds the clip. Guests and customers appear on screen only with one.
Which networks does she cut for?
TikTok, Reels, Shorts and LinkedIn. A network whose length limit the clip misses gets no post.
How does she fix product names?
In the captions, and your correction becomes a Playbook rule that she applies next time.
```

## Close

```text
Cut one video.
Open Juno's clip editor in the Fernway demo and fix one caption.
[Try the live demo]  [Next: Nova]
New workspaces start on Cautious.
```

---

# agents.html (root)

Redirect only: meta refresh to `agents/`, plus one visible link "The agents are here" (→ agents/).
