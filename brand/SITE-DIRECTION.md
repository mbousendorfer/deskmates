# Site direction · Web v4

Owner: design (Matt). Status: the brief for the v4 rebuild of the sales site. Build agents read this file and
`brand/BRAND.md` (the brandbook) and nothing else for direction. Copy here replaces `copy/site.md` wherever they
differ; update the deck to match as you build.

## 0. Why v4

Matt's review of v3 and of the depth attempt, in his words: the depth effects are "too much", add nothing and
distract; "on a régressé en qualité"; the site looks less premium than the competitors. What we saw when we
rendered v3 at 1440:

- **Every visual is a wireframe.** Grey skeleton bars stand in for words in every scheme. It reads as an
  unfinished mock-up next to Buffer, Attio or Linear, which show their real product. Sprinklr does the same as v3
  (redrawn micro-UI) and is the least premium site in the benchmark.
- **The product never appears.** 19 real captures of the prototype sit in `site/img/product/`, and the site
  uses none of them.
- **Big empty panels.** Several stages render blank or half empty (the Nova hero panel, the brief scheme),
  and the grey plates are larger than what they hold.
- **The hero is a concept, not a promise.** "Now it's your team." doesn't say social media, agents or control.
- **The site contradicts itself.** "14-day trial · no card" in the hero and "Agorapulse v2 is not for sale" on
  pricing.

v4 fixes this by subtraction: real product UI as proof, one quiet treatment repeated everywhere, light grounds,
almost no motion, and copy that says what it is in the first line.

## 1. Messaging

### 1.1 Positioning

**One line (internal):** Agorapulse v2 is social media management run by six AI agents, one per department. They
do the routine work within limits you set per action, and they bring you the decisions, each with its reason and
an Undo.

**The difference, in one sentence we can defend:** other tools ask you to approve everything or trust a black box;
here you set Suggest, Draft or Act per action, agents earn more with evidence, and everything reversible has an
Undo. Emplifi says "you approve everything", Hootsuite and Sprout name agents and stay vague about control. We
lead with control you can see.

The campaign line "Agorapulse used to be your tool. Now it's your team." stays, and moves to the home page's
closing band. "They report to you." stays on the agents overview.

### 1.2 Home hero

| Option | Headline | Verdict |
|---|---|---|
| A | **Six AI agents run your social media. You make the calls.** | Chosen |
| B | Agorapulse used to be your tool. Now it's your team. | Closing band |
| C | Social media management that brings you the decisions. | Rejected |

**Why A.** Ten words name the category (social media), the twist (six AI agents) and the control (you make the
calls). It answers the first fear in the headline itself, the way Hootsuite's "Social can be chaotic. Hootsuite
keeps you calm." states problem and relief. B needs the reader to know Agorapulse already and never says social
media. C is safe and hides the agents, our one visible difference.

- **H1:** Six AI agents run your social media. You make the calls.
- **Subhead:** They answer the inbox, plan the week, write the reports and cut the clips, within limits you set
  per action. Each morning the Desk brings you what needs a person, with the reason and an Undo.
- **Primary CTA (orange):** Try the live demo → `https://mbousendorfer.github.io/protopulse/`, new tab.
- **Secondary CTA (stroked):** Meet the agents → `agents/index.html`. Pricing is illustrative for a concept; the
  second question a visitor has is "who are they", not "what does it cost". Pricing has its teaser lower down.
- **Fact line under the buttons:** The demo runs on Fernway, a fictional outdoor brand. No sign-up.

Delete "14-day trial · full team · no card" everywhere. The product is not for sale.

### 1.3 Proof pillars

Four pillars, each with one screen that proves it. Every home chapter maps to one.

1. **The Desk.** One screen sorts the day into Needs you, Worth a look and Good news. Proof: `desk`, `desk-batch`.
2. **Autonomy you set per action.** Suggest, Draft or Act; agents ask for more with evidence; some calls always
   stay with a person. Proof: `autonomy`, `promotion-request`.
3. **Every action explains itself.** Agent, reason, Playbook rule, confidence, sources, Undo with the time left.
   Proof: `ideas-panel`, `activity`, the Desk detail panel.
4. **Approve a plan, not forty posts.** Atlas drafts the week, Sage runs the campaign. Proof: `plan-review`,
   `strategy-campaign`.

### 1.4 How we talk about agents and AI

Learned from Fin, Sierra, Linear and Attio: name the agent, show its work, make control a headline.

- **The agent is the subject, the person decides.** "Nova drafted the reply." "Atlas won't guess." Never "our AI".
- **Claims are full sentences with a name in them** (Fin's pattern): "The Desk sorts your day into three piles."
  "Every action shows its work." No slogans of two fragments.
- **Show the output, not the adjective.** Quote real lines from the prototype: "You approved 46 of my last 50
  complaint replies without changes." "I can't mention the Ridge 40L: it isn't announced."
- **Say what it won't do.** Limits sell: "Nova never answers press. She routes it to you with a holding reply."
- **Control gets its own sections,** never a footnote (Fin's "you're in control", Sierra's "clear visibility").
- **One contrast with the old way, said once:** "Approve the plan, not forty posts." Don't stack contrasts.
- **Agents are colleagues with jobs, never people.** No "hire", "employees", "digital workers", "never sleeps",
  "while you sleep". They have schedules, track records and a Pause button.

### 1.5 Honest proof we can use

- **The live demo.** It is the strongest proof we have. Every page ends on it.
- **Real product UI** from the prototype, cropped and framed (section 3.5). Never redrawn.
- **Fernway demo numbers, labelled.** Each number sits next to "Fernway demo" or "in the Fernway demo", and has
  its name in text ("46 of 50 complaint replies approved unchanged"). A number quoted beside a capture matches the
  number in that capture.
- **"How you work today" vs "With your agents"**: a plain two-column comparison on the home page.
- **Quoted agent lines and refusals,** verbatim from the prototype.
- **How it starts:** four setup steps with their defaults (Cautious is the default).
- **A limits grid:** what always stays with a person, flat tiles, plain sentences.
- **An FAQ that answers the scary question first:** "Will an agent publish on its own?"

Never: customer logos, testimonials, ratings, awards, G2 badges, ROI studies, user counts, market stats.

### 1.6 Stop saying

| Stop | Why | Say instead |
|---|---|---|
| 14-day trial · no card · How does the trial work? | It's a 2028 concept, not for sale | The demo runs on Fernway. No sign-up. |
| Now it's your team. (as H1) | Concept first, no category | The A headline; keep the line for the close |
| 10 minutes · Sam's morning | Not measured, even in the demo | The Desk sorts your day into three piles |
| Hire your social media team (pricing H1) | Employee framing, job-loss fear | One price per workspace. No AI credits. |
| While you sleep, never sleeps, works the night | Pushes the "unsupervised" fear | Iris writes the brief at 07:00 |
| Six departments, worked end to end | Says nothing | Each agent owns one Agorapulse module |
| AI-powered, autopilot, seamless, unlock, effortless, magic | MESSAGING.md bans them | Name the action |
| Numbers without a name or a source | Brand rule | "275 of 303 messages a week, in the Fernway demo" |

## 2. Page structure

Every page uses the same section types: **hero**, **statement**, **chapter** (split, wide or full-width shot),
**tour** (tabs), **grid** (tiles or 3-up cards), **numbers band** and **band** (closing CTA), on varied grounds and at
three heights (sections 3.2 and 3.4). Copy below is final unless marked otherwise; reuse
`copy/site.md` for anything this file says to keep.

Capture names refer to `site/img/product/<name>.webp` (the `-crop` variant unless it says full). "NEW capture"
means add a shot to `scripts/capture-product.mjs` first (section 3.5.6).

### 2.1 Home (`index.html`) · 950 to 1,100 words

| # | Section | Job | Ground | Layout · rhythm |
|---|---|---|---|---|
| 1 | Hero | Say what it is, who decides, show it | White, canvas band behind the lower half of the frame | Centred text, full-width frame |
| 2 | Works with | Remove the "does it connect" doubt | Canvas (inside the hero's band) | One centred line |
| 3 | Today vs with your agents | The problem and the relief, side by side | White | **Statement**, loose (×1.25) |
| 4 | Chapter: the Desk | Pillar 1 | **Nova wash band** | Split, visual right |
| 5 | Chapter: autonomy | Pillar 2 | White | **Full-width product shot**, centred head, runs into the next band |
| 6 | Chapter: explains itself | Pillar 3 | **Atlas wash band** | Split, visual left |
| 7 | Chapter: plans | Pillar 4 | Canvas | Wide (Linear), white plate |
| 8 | The six agents | Who they are, one card each | White | **3-up grid** of linked cards |
| 9 | Fernway demo numbers | Labelled numbers | Canvas | **Numbers band**, tight (×0.5) |
| 10 | What stays with a person | Control as a grid | **Navy** (the page's one dark band) | 3 × 2 tiles |
| 11 | How it starts | Four steps, the defaults | White | Steps strip, tight (×0.5) |
| 12 | Pricing teaser | Complete the sales structure | Canvas | Split |
| 13 | FAQ | Answer the fears | White | FAQ split |
| 14 | Closing band | Repeat the promise, one action | Canvas | Centred band, loose (×1.25) |

Matt's review of the first v4 home: "tout est très uniforme, le rythme vertical est pas fou, tout est sur fond blanc
également". Every section repeated title left, bullets, plate right at one height on white. The sequence above fixes
it: full-bleed grounds that change at almost every section (white, canvas, two agent washes, one navy band), five
layouts, three section heights, and no two neighbours alike.

**1 · Hero.** Centred text: H1, subhead, CTAs and fact line from 1.2. Visual: `desk` **full** screen (2880 × 1800)
at the full 1200px content width in the product frame, no plate, no annotation, no overlay. The canvas band
starts at the frame's vertical middle and runs to the section's end, so the frame sits half on white, half on
canvas (Attio, Linear). Phones (< 768): `desk-crop` instead (section 3.5.4).

**2 · Works with.** One line, centred under the frame: "Works with the networks you already run." then 8 official
glyphs at 24px (Instagram, TikTok, LinkedIn, Facebook, YouTube, X, Google Reviews, Trustpilot), names in
`aria-label`. No body copy.

**3 · Today vs with your agents (statement).** The claim set at 64px/800, centred, with the lead under it; the
table below at full width, left-aligned. Headline: **From eight tabs to one Desk.** Lead: Today you visit every module
to find out whether anything needs you. With v2, the agents do the rounds and the Desk shows what's left.
A two-column table, hairlines grid-20, no icons, column heads 600 weight in sentence case:

| How you work today | With your agents |
|---|---|
| You read every comment to find the four that need you. | Nova answers what the Playbook covers. The rest waits in Needs you. |
| Monday morning goes on your boss's report. | Iris writes it on Monday at 07:00. You read it and press Share. |
| You build next week post by post. | Atlas drafts the week on Thursday. You approve the plan once. |
| Your 52-minute live waits for someone to cut it. | Juno cuts captioned clips and explains each pick. |

No visual.

**4 · Chapter, the Desk (split, visual right, on the Nova wash band).**
- H2: **Your morning fits on one screen.**
- Lead: The Desk sorts the day into Needs you, Worth a look and Good news. Similar items arrive as one batch, so
  six replies take one decision.
- Bullets: **Needs you** · decisions sorted by urgency, one open at a time. / **Send 4 ready** · sends only the
  drafts Nova is sure of, with one Undo. / **Focus** · press F and clear the queue from the keyboard.
- Link: More on the Desk → `product/desk.html`
- Visual: `desk-batch` straight on the Nova wash band, with the frame shadow. No plate, no overlay.

**5 · Chapter, autonomy (full-width product shot, white).** Centred head (H2, lead, link), the three bullets as a
row of three points, then the capture across the content width, cut by the top of the Atlas band (`.section--flush-end`
+ `.shot--cut`).
- H2: **You decide how far each agent goes.**
- Lead: Every action has its own setting: Suggest, Draft or Act. Raise it when an agent earns it, lower it when
  it slips.
- Bullets: **Cautious by default** · new workspaces draft everything risky. / **Earned with evidence** · "You
  approved 46 of my last 50 complaint replies without changes." / **Always you** · press, legal, safety and
  anything that names a competitor never reach Act.
- Link: More on autonomy → `product/autonomy.html`
- Visual: `autonomy`, no plate, running into the next band. No overlay on the home page.

**6 · Chapter, explains itself (split, visual left, on the Atlas wash band).**
- H2: **Every action shows its work.**
- Lead: Each card names the agent, its reason, the Playbook rule, its confidence and its sources. Activity lists
  everything the team did, with the time left to undo it.
- Bullets: **Sources you can open** · "6.4% engagement rate · Insights". / **Undo · 9 min left** · on everything
  reversible; what can't be undone says so first. / **Handoffs in the open** · Spotted by Echo → drafted by
  Atlas → needs you.
- Link: More on trust → `product/trust.html`
- Visual: `ideas-panel` ("Why Atlas suggests this"), the whole card straight on the Atlas wash band. No overlay.

**7 · Chapter, plans (wide, canvas band).**
- H2: **Approve the plan, not forty posts.**
- Lead: Every Thursday Atlas drafts next week. Approve it in one go, take posts out, or ask for another version.
- Bullets: **14 posts on 5 networks** · next week in the Fernway demo, approved as 12 of 14. / **Campaigns with
  one goal** · Sage plans Trail Week around 300 sign-ups. / **A fix when it drifts** · outside 85 to 120% of
  plan, Sage proposes one.
- Link: Meet Atlas → `agents/atlas.html` · Meet Sage → `agents/sage.html`
- Visual: `plan-review` on a white plate (the canvas band's plate).

**8 · The six agents (3-up grid).** Replaces the v4 team tour on the home page: the page already shows five
captures, and a grid of six cards gives the rhythm its one grid of equals. The tour pattern stays in the stylesheet.
- H2: **Six agents, one department each.**
- Lead: Each one owns an Agorapulse module, works on a schedule and has a setting for every action. Claire,
  Fernway's Head of Brand, approves what they escalate.
- 3 × 2 linked cards (`a.card.agent-card`): the 40px wash tile with the mark, name and department, the job line
  (h3), the two facts, "Meet Nova →". Whole card links; hover = blue border. The capture column below is for the
  agent pages.

| Agent | Capture | Job line | Facts | Link |
|---|---|---|---|---|
| Nova · Community | `inbox-stack` | Nova answers comments, DMs and reviews. | Messages answered within 1 hour · Rules from your labels | Meet Nova |
| Atlas · Publishing | `calendar-week` | Atlas plans the week and publishes it. | 3 posts per profile a day at most · Your media library, no stock photos | Meet Atlas |
| Iris · Insights | `insights-report` | Iris turns your numbers into a brief. | Brief at 07:00, report on Mondays · Drops explained with their likely cause | Meet Iris |
| Echo · Listening | `listening-benchmark` | Echo watches competitors, mentions and trends. | Competitor price cuts, overnight · Trends handed to Atlas | Meet Echo |
| Sage · Strategy | `strategy-campaign` | Sage turns a brief into a campaign. | One number goal per campaign · The pillars Atlas plans from | Meet Sage |
| Juno · Video | `video-clips` | Juno cuts your videos into clips. | Captioned, framed per network · Held without a signed release | Meet Juno |

Under the tour, one line with Claire's grey glyph: Claire, a person, approves what the team escalates.

**9 · Fernway demo numbers (numbers band, canvas, tight).**
- H2: **One month in the Fernway demo.**
- Lead: Fernway is a fictional outdoor brand. These numbers come from its demo workspace on day 30, not from
  customers.
- Four open cells, each under its own hairline, numbers at 48px; under each label, "Fernway demo" (14px grey-80): **275 of 303** messages a week Nova handled alone · **46 of 50**
  complaint replies approved unchanged · **14 posts** on 5 networks, approved as one plan · **About 120**
  Activity lines over 3 days, each with its reason.
- Link: Run the same morning in the demo (opens the demo).

**10 · What stays with a person (the navy band).** The page's one dark band: control is the chapter that should
feel different. Dark-ground inks (grey-10 text, grey-40 secondary, night-3 hairlines).
- H2: **What always stays with a person.**
- Lead: Agents work inside limits you can read, and these hold on every plan.
- Six flat tiles, 3 × 2 hairline grid, a 20px ADS line icon in grey-100, bold label, one sentence:
  **Locked actions** · Press, legal, safety and injuries go to a person, with a holding reply drafted. /
  **Daily caps** · Nova sends 200 public replies and €300 of refunds a day at most. / **Undo** · Everything
  reversible shows its window; a batch has one Undo. / **Activity** · Every agent action, with its reason and its
  rule. / **Pause** · One button stops an agent until you resume it. / **Your accounts** · Agents never see your
  network passwords, and you can export posts, mentions and reports.

**11 · How it starts.** Headline: **Set up today. Your first Desk tomorrow at 07:00.** Four numbered steps in a
row (keep `copy/site.md` §10 text). No visual.

**12 · Pricing teaser.** Keep `copy/site.md` §14 (three rows, the illustrative note, See pricing).

**13 · FAQ.** Six questions, all closed. First: **Will an agent publish on its own?** Only actions you set to
Act, within their daily caps. Everything risky starts on Draft, and nothing goes out until you confirm. Then keep
from `copy/site.md` §15: Will it sound like us? · What if an agent gets it wrong? · Does this replace my job? ·
Which networks? · I use Agorapulse today. What changes? Drop the trial and data-retention questions.

**14 · Closing band.** The six marks in a row (`shared/marks/team.svg`, 24px), then H2 **Agorapulse used to be
your tool. Now it's your team.**, the line "Run a Tuesday morning as Sam, Fernway's social media lead. No
sign-up.", and Try the live demo. Canvas ground, centred, loose padding, no visual.

### 2.2 The Desk (`product/desk.html`) · 600 to 800 words

1. **Hero.** Small label "The Desk" (600, 16px, grey-100), H1 **Your morning in ten minutes.**, lead from
   `copy/site.md` (Desk §1), Try the live demo + See pricing, fact line "In the Fernway demo, the Desk opens on 18
   items that need you and 228 handled alone." (the numbers in the capture). Visual: `desk` **full**, product
   frame, with three numbered markers: 1 the three piles, 2 the open item and its sources, 3 the agent row.
   The markers' meanings sit in a three-column row under the frame, one line each.
2. **Statement, the morning brief (white, loose).** Keep copy (Desk §2): the H2 at 64px centred, the lead, then
   `desk-brief` (greeting card + agent row, captured at pad 16, frame border) at full width and the three bullets
   as a row of points.
3. **Wide, three piles (canvas band, white plate).** Keep copy (Desk §3). Visual: `desk-signals` (the tab row with
   **Worth a look** open: Iris's TikTok anomaly and Echo's competitor move), so this section shows a signal, not
   the journalist's question again.
4. **Chapter, one decision at a time (split, white).** Keep the H2 (Desk §4); lead and bullets follow the item shown.
   Visual: `desk-detail-creator` (Echo's item: a creator with 84k followers keeps posting the Ridge, the escalation
   rule, 80% confident, three numbered options), canvas plate, two markers (why it reached you, the numbered options).
5. **Full-width shot, focus and the keyboard (white, runs into the Nova wash band).** Keep copy (Desk §6) under a
   centred head; the bullets as three points (Hand over takes the ⌘K line). Visual: `focus-queue` (Focus after one
   press of J: the numbered queue and item 2, the broken strap), `.shot--cut` into the batch band. The shortcuts
   are real `<kbd>` elements, not part of the image. (Moved up from 6 so two splits never sit side by side: one
   item, then the keyboard, then many at once.)
6. **Chapter, batches (split, flipped, Nova wash band).** Keep copy (Desk §5). Visual: `desk-batch` straight on
   the band with the frame shadow, no plate.
7. **Grid, the small things (canvas, tight).** Six tiles (Desk §7), no visuals.
8. **FAQ** (Desk §8), white. 9. **Band (the page's one navy band, loose):** Next: Autonomy, Try the live demo
   (label in `--ap-orange-label` on the navy orange).

The journalist's PFAS question is open once on the page, in the hero: sections 3, 4 and 5 open other items from
the same morning (Iris's anomaly, Echo's creator, the broken strap).

### 2.3 Autonomy (`product/autonomy.html`) · 600 to 800 words

1. **Hero.** Label "Autonomy", H1 **You decide how far each agent goes.**, lead (Autonomy §1), CTAs, fact line
   "In the Fernway demo, 275 of 303 messages a week run on their own." Visual: `autonomy` in the product frame on
   a canvas band, like the home hero.
2. **Chapter, Suggest · Draft · Act (split).** Keep copy (Autonomy §2). Visual: **live HTML**, the site's one
   interactive moment: an ADS segmented control (`.ap-tabs` look) bound to one complaint card built from ADS
   classes with real Fernway text. Clicking a step swaps the card state with a 180ms crossfade. Nothing autoplays.
   White, canvas plate.
3. **3-up cards, presets (canvas, tight).** H2 **Start Cautious. Adjust one action at a time.** Three plain cards
   (not links): Cautious, Balanced, Autonomous, each one sentence on what moves. No visual.
4. **Chapter, promotion requests (split, flipped, Nova wash band).** Keep copy (Autonomy §5). Visual:
   `promotion-request` straight on the band with the frame shadow.
5. **Statement, stepping back (white, loose).** Keep copy (Autonomy §6): the H2 at 64px, the lead, the agent's
   line as a quote (24px/600 grey-100, Nova's mark) on the centre line, the three bullets as points. No visual.
6. **Chapter, always you (split, canvas band).** Keep copy (Autonomy §4); each bullet starts with the agent's 20px
   mark and name. No visual: the list is the content. (Moved after the statement so two splits never sit side by
   side; it leads straight into the guardrails.)
7. **Tiles, guardrails (the page's one navy band).** Keep copy (Autonomy §7) as four tiles.
8. **Points, the small things (canvas, tight)** (Autonomy §8), six points, no icons. 9. **FAQ** (Autonomy §9),
   white. 10. **Band (canvas, loose):** Next: Trust.

### 2.4 Trust (`product/trust.html`) · 600 to 800 words

1. **Hero.** Label "Trust", H1 **Every action shows its work.**, lead (Trust §1), CTAs, fact line (Trust §1
   note). Visual: NEW capture `desk-detail` (the detail panel alone: sources, "96% confident", numbered options),
   product frame on a canvas band.
2. **Chapter, the reason on every card (split, Atlas wash band).** Keep copy (Trust §2). Visual: `ideas-panel`
   straight on the band with the frame shadow.
3. **Chapter, Activity and Undo (wide, white).** Merge Trust §3 and §4 under H2 **What your team did, and the time left
   to undo it.** Lead and four bullets picked from both. Visual: `activity`, canvas plate, one marker on
   "Undo · 7 min left".
4. **Chapter, handoffs (split, flipped, canvas band, white plate).** Keep copy (Trust §5). Visual: the page's one **scheme**: a flat chain
   Echo → Atlas → You, three nodes (mark + name + one real line each: "Spotted 'packing my bag' up 4× this week",
   "Drafted a Ridge version for Iris's best slot", "Needs you"), 1.5px grey-100 connectors, 720 × 240.
5. **Full-width shot, the Playbook (white, runs into the navy band).** Keep copy (Trust §6) under a centred head,
   the bullets as three points. Visual: `playbook-rules` (the rule list, captured at pad 6, frame border),
   `.shot--cut`.
6. **Refusals (the page's one navy band).** Keep copy (Trust §7); the four lines set as quotes in a 2 × 2 grid.
7. **Grid, the small things (canvas, tight)** (Trust §8). 8. **FAQ** (Trust §9), white. 9. **Band (canvas,
   loose):** Next: Meet the team.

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

### 2.7 Pricing (`pricing.html`) · 700 to 900 words

1. **Header (white, centred).** H1 **One price per workspace. No AI credits.**, subline (`copy/pricing.md` §1),
   the toggle, the concept note, always visible.
2. **Plan cards.** Three cards as today (they are the best part of v3); recommended plan carries the grey badge
   and the page's only orange button. Enterprise line under them.
3. **Grid, on every plan.** Suggest, Draft and Act on every agent · locked actions stay locked · approvers are
   free. Three tiles.
4. **Add one agent (text).** Keep the copy; replace the illustrated stage with three plain rows (mark, name,
   $99 a month, what it adds).
5. **Comparison table.** 6. **At capacity.** 7. **FAQ.** 8. **Band:** Try the live demo.

| # | Section | Ground | Layout · rhythm |
|---|---|---|---|
| 1–2 | Header + plan cards | White, canvas band behind the lower half of the cards | Centred text, 3 plan cards, Enterprise line |
| 3 | Every plan has the same controls | White | Centred head + 3 tiles, tight (×0.5) |
| 4 | Add one agent | Canvas | Split: text left, three rows right. Each row sits in its agent's wash, no border: plain rows, not links, so never the card look or its hover |
| 5 | Compare the plans | White | Wide head + full-width table |
| 6 | At capacity | **Navy** (the page's one dark band: the limits chapter) | **Statement**, loose (×1.25), three points under it |
| 7 | FAQ | White | FAQ split |
| 8 | Closing band | Canvas | Centred band, loose (×1.25) |

## 3. Visual system

### 3.1 Grid and widths

- 12 columns, content max **1200px** (`--ap-max`), gap `--ap-grid-gap`, side gutter `--ap-gutter` (16px at 375,
  48px at 1440). Breakpoints 375 · 768 · 1024 · 1440.
- Hero text: centred, H1 max **880px**, subhead max **640px**. The hero frame spans the full 1200px.
- Split chapter: text 5 columns, visual 7, text vertically centred on the plate. Flip sides on alternate splits.
  Under 1024px: text first, then the visual.
- Wide chapter (Linear): H2 over columns 1–6, lead + bullets + link over 7–12, then the plate across all 12.
- Reading width 680px (`--ap-max-text`) for FAQ, comparison table and text-only sections.
- One alignment axis per section: centred (hero, band, demo strip) or left (everything else). Never mixed.

### 3.2 Rhythm and spacing

- Section padding `--ap-section` (72 → 160px) between chapters. Every section is one idea and one visual at most.
- **Three section heights, on purpose:** loose (`.section--loose`, ×1.25) for the statement and the close; normal for
  chapters; tight (`.section--tight`, ×0.5) for strips (numbers, steps). A frame may run into the next band
  (`.section--flush-end` + `.shot--cut`), once or twice a page, never twice in a row.
- **Layouts alternate:** statement, split (sides alternate), full-width shot, wide, 3-up grid, numbers band, tiles,
  FAQ, band. Never more than two sections in a row with the same layout.
- Heading block to visual: 48px (32px under 768). H2 to lead: 16px. Lead to bullets: 24px. Bullets 12px apart.
- Spacing only from the 4px scale in `tokens.css` (`--ap-s*`). No one-off margins.
- Target length at 1440: home 10,500 to 12,500px (the rhythm pass measures about 12,200px). v3 is 14,900px.

### 3.3 Type (Averta, `tokens.css`)

| Role | Token | Size 375 → 1440 | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Hero H1 (every page) | `--ap-display-lg` | 36 → 64 | 800 | 1.05 | -0.025em |
| Section H2 | `--ap-display-md` | 30 → 48 | 700 | 1.1 | -0.02em |
| Chapter H2 inside a tour, card title | `--ap-display-sm` | 24 → 32 | 700 | 1.2 | -0.01em |
| Lead | `--ap-lead` | 18 → 21 | 400 | 1.5 | 0 |
| Bullet label + body | `--ap-body` | 16 | 600 + 400 | 1.6 | 0 |
| Stat number | `--ap-display-sm` | 24 → 32 | 800 | 1.1 | -0.01em |
| Small, notes, fact line | `--ap-small` | 14 | 400 | 1.5 | 0 |

- `--ap-display-xl` (88px) is retired on the site: at 88/800 Averta shouts. Premium comes from size steps and
  air, not mass (Brandwatch, Linear).
- H1 two lines at most at 1440, `text-wrap: balance`. Leads `text-wrap: pretty`.
- Ink: grey-100 for headings and body, grey-80 for leads under 18px, notes and secondary lines. Nothing lighter.
- Two-tone headings are allowed on section H2s only, twice a page at most: the claim at 700 grey-100, a second
  sentence at the same size, 400 grey-80. Never a colour change inside a heading (except an agent's name in its
  ink, BRAND §4).
- Sentence case. No uppercase, no eyebrows, no small caps.

### 3.4 Grounds and section sequence

- Heroes are **light**: white, with the canvas band behind the lower half of the hero frame. Never navy.
- Grounds are **full-bleed bands**, never a tinted box inside white: **white**, **canvas** (`--ap-canvas`), an
  **agent wash** (`.section--wash.is-<agent>`) and at most **one navy band** (`.section--navy.ap-navy`). The ground
  changes at almost every section; never three neighbours on the same ground.
- **Agent washes** (`--agent-*-wash`) colour a whole band only for that agent's chapter, with that agent's screen
  on it (Nova behind the Desk, Atlas behind "Why Atlas suggests this"), and the "A day with" section of its agent
  page. A plate in the agent's wash stays allowed on white. On a wash band the frame sits straight on the band, no
  plate, with the one shadow. Its onward link is a small stroked button (`.btn--secondary.btn--sm`): `--ap-blue-ink` text
  measures 4.0 to 4.3:1 on a wash, under the 4.5:1 floor.
- **One navy band at most, low on the page** (the limits or trust chapter, or the closing band), never the hero.
  Inks there: grey-10 text (14.7:1), grey-40 secondary (8.5:1), night-3 hairlines, blue-60 links, orange-80 CTA.
- Never: gradients, glows, grain, dot grids, texture, tilted bands, rounded section transitions.

### 3.5 Product UI

#### 3.5.1 The frame

- A capture sits in a `figure.shot`: `border-radius: 12px`, `border: 1px solid var(--ap-grey-20)`, white
  background, `overflow: hidden`. No OS chrome, no traffic lights, no browser bar (BRAND §8.5).
- **Crops have one edge, not two.** Today's `-crop` files carry 8px of app canvas around the card, so a frame
  border draws a second edge. Re-shoot every crop with `PAD = 0` (the script already supports `pad: 0`); a crop's
  frame then drops its own border (`border: 0`) and the card's border is the edge. Full screens keep the frame border.
- **One shadow level, only where the frame sits on a plate or a band:** `--ap-shadow-frame:
  0 1px 2px rgba(33,46,68,.06), 0 16px 40px -20px rgba(33,46,68,.18)`. Add it to `tokens.css`. Frames on plain
  white or canvas have the border and no shadow. Nothing inside the frame or around it adds another shadow.
- No tilt, no perspective, no scale-on-scroll, no parallax, no reflection.

#### 3.5.2 The plate

- A plate is a flat tinted panel holding one frame: `--ap-r-panel` (20px), padding 48px (24px under 768), the
  agent's wash or canvas (canvas on a white section, white with a grey-20 border on a canvas section).
- The frame may bleed off the plate's bottom or right edge (Notion, Linear). It never floats in the middle with
  empty plate around it: the plate is at most 64px larger than the frame on any side that doesn't bleed.

#### 3.5.3 Overlays and annotations

- **Overlay:** a second capture on top of the first, same plane, same frame and shadow, no tilt. At most one per
  frame, overlapping the frame by 20% of its own area at most, two overlays per page at most. The overlay obeys
  the scale rule too, so it is never small: `promotion-request` (736px CSS) needs about half the plate width. Use it only when
  the second screen makes the point (the promotion request over the autonomy card).
- **Markers:** numbered circles, 24px, grey-100 fill, white 13px/700 number, placed on the UI. Three per frame at
  most, on product pages only, never on the home page. Each number is explained in text next to or under the frame.
- Never: arrows, leader lines, sticky notes, highlight boxes, blur on parts of the UI, cursor pointers.

#### 3.5.4 Scale and phones

- Show a capture at **0.75 of its CSS size or more** (UI text at 10.5px or more). A crop wider than its column
  bleeds off the plate instead of shrinking.
- Under 768px: every frame shows a crop (never a full screen) at 0.5 scale or more, anchored top-left, bleeding
  right. Full screens switch to their `-crop` with `<picture>` and a media query.
- `.webp` only, `width` and `height` set, `loading="lazy"` except the hero, `alt` that says what the screen shows
  ("The Desk in the Fernway demo: 18 items need you, a journalist's question is open").

#### 3.5.5 Captures and the brand

- **Agents appear as their geometric marks, never as faces.** The prototype draws agent avatars with faces. Before
  any capture is used, `capture-product.mjs` swaps every agent avatar for its mark (`shared/marks/<id>.svg` on the
  agent's wash tile) the same way it swaps "Protopulse" for "Agorapulse", then re-captures all shots.
- Human avatars inside the UI (Sam, a journalist, a creator) stay: they are product content at UI size.
- Nothing else is edited in a capture. No retouched numbers, no invented states.

#### 3.5.6 New captures

Add to `SHOTS` in `scripts/capture-product.mjs`, same conventions (Day 30 seed, 1440 × 900 @2x, crops at pad 0):
`desk-brief` (greeting card + agent row), `desk-tabs` (tab row + Your call list), `desk-detail` (the detail
panel alone), `playbook-rules` (if the
prototype has a Playbook screen). Check the route in the live demo first; don't invent one.

### 3.6 Schemes

- Schemes explain what no screen shows: the org chart (agents overview), the handoff chain (trust). **One per page
  at most, none on the home page.**
- Flat line drawings: 1.5px grey-100 strokes, agent colours only on marks and wash tiles, real words at 14px or
  more, 960px wide at most. **No skeleton bars, no placeholder lines, no fake text.**
- Static. Retire the v3 scene SVGs from the site (`shared/scenes/*` stays for social and the brandbook).

### 3.7 Motion

- **On load:** the hero text fades in and rises 8px once (`--ap-reveal`, 600ms), the hero frame fades in 120ms
  later. Nothing else moves on load.
- **On interaction:** tab switch crossfade 180ms; segmented control 180ms; card hover border to electric blue
  120ms; FAQ plus turns 45°. A mark may play its signature once on hover of its tab or card.
- **On scroll:** nothing. No reveal, no fade-in, no count-up, no sticky scenes. (Brandwatch's scroll reveals left
  blank screens in our own capture.)
- One moving thing per viewport at most. Nothing loops.
- `prefers-reduced-motion: reduce`: no transitions; every element renders in its end state.

### 3.8 Components and rules that carry over

Nav and footer (`site/SHELL.md`), buttons (orange primary, stroked secondary, auto width, one orange per view),
links, cards (grey-20 border, 16px radius, hover = blue border, no lift), plan cards, FAQ, forms, the legal line
"Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand." in every footer.

Electric blue only on links and controls. Tabs show the active state with an underline under the label, never a
side bar. Every number has its name in text.

### 3.9 Banned in v4

- 3D tilt, perspective, `rotateX/Y`, floating card stacks, cards that drift or parallax.
- Glow blobs, radial lights, aurora bands, grain, noise, gradients on grounds or buttons.
- Skeleton bars and placeholder lines standing in for text, in schemes or anywhere.
- Navy or dark heroes; more than one dark band a page; a dark band above the fold.
- More than one overlay per frame; arrows, leader lines, highlight boxes on captures.
- Scroll-triggered reveals, count-ups, autoplaying tabs or carousels, loops.
- Decorative section dividers, wave or curved transitions, dot grids.
- The `--ap-depth-*`, `--ap-glow-*`, `--ap-grain*` tokens on any site page (they are Social v3 only).
- A capture shown with an agent face, a redrawn copy of the product, a stock photo, a person photo.
- Customer logos, quotes, ratings, badges, user counts; trial, signup or availability claims.

## 4. Checks before calling a page done

1. Render at 1440 and 390 (`scripts/check-site.mjs`, then read the screenshots).
2. First screen at 1440: H1, subhead, both buttons, fact line and the top of the hero frame are visible.
3. Every capture: no agent face, scale rule met, frame border grey-20, one shadow at most.
4. Grep the page for `perspective`, `rotate`, `blur(`, `radial-gradient`, `--ap-depth`, `--ap-glow`, `--ap-grain`,
   `text-transform: uppercase`: zero hits.
5. Every number in copy sits next to its name and "Fernway demo", and matches the capture beside it.
6. Word count in range; `scripts/check-links.mjs` passes; reduced motion shows the end state.
