# Pricing page copy · pricing.html

Use verbatim. The model, numbers and rationale live in `brand/PRICING.md`; change both together.

Range: 700 to 900 visible words including the comparison table and the FAQ (nav and footer excluded). This deck: 754, counting one price per figure (the monthly figures in brackets replace the annual ones, they never show together). Every line after a bold label, every list item and every table cell is visible; lines starting with `Build:` or `Scheme:` are notes for the build, not copy.

Build: prices in USD. The toggle defaults to Annual. Monthly figures are in brackets below; swap them in when the toggle is on Monthly. Annual is monthly × 10 / 12, rounded.

---

# pricing.html

## Meta

- Title: Pricing · Agorapulse v2
- Description: Illustrative pricing for a 2028 product concept. One price per workspace, a core team of three agents on every plan, capacity in plain words, and no AI credits.

## 1 · Header

- **Headline:** Hire your social media team.
- **Subline:** One price per workspace, with your people included. Nova, Atlas and Iris come with every plan. Add Echo, Sage and Juno when you need them.
- **Toggle:** Monthly · Annual, 2 months free
- **Concept note:** Illustrative pricing for a 2028 product concept. Agorapulse v2 is not for sale.

Build: the concept note sits under the toggle, small, always visible.

## 2 · Plan cards

Build: three cards, same height. Each card shows the agent characters it includes (small, in a row, names in `title` / `aria-label`). Full team has the soft badge and the orange primary CTA; the two others use a stroked button. All three CTAs open the live demo in a new tab. Card hover = blue border.

### Core team

- **Name:** Core team
- **Price:** $149 a month, billed annually ($179 billed monthly)
- **For:** One brand that needs its inbox, posts and reports covered.
- **Includes:** 2 seats · 10 social profiles
- **Bullets:**
  - Nova: about 1,500 conversations a month
  - Atlas: up to 100 posts a month
  - Iris: daily brief and weekly report
- **CTA:** Try the demo

### Full team

- **Badge:** The team in the Fernway demo
- **Name:** Full team
- **Price:** $399 a month, billed annually ($479 billed monthly)
- **For:** Adds listening, campaigns and video to the core team.
- **Includes:** 3 seats · 20 social profiles
- **Bullets:**
  - Nova: about 5,000 conversations a month
  - Echo: 5 listening topics
  - Sage: 3 live campaigns · Juno: 4 videos a month
- **CTA:** Try the demo

### Multi-brand

- **Name:** Multi-brand
- **Price:** $899 a month, billed annually ($1,079 billed monthly)
- **For:** Up to 5 brands, each with its own Playbook.
- **Includes:** 8 seats · 60 social profiles
- **Bullets:**
  - All six agents, working per brand
  - Iris writes one brief per brand
  - Three times the Full team capacity
- **CTA:** Try the demo

### Line under the cards

- **Line:** Every plan: Suggest, Draft and Act on every agent. Locked actions stay locked. Approvers are free.

## 3 · Enterprise strip

- **Label:** Enterprise
- **Line:** More than 5 brands, single sign-on, audit log export and capacity sized to your volume. From $2,000 a month, billed annually.

Build: no CTA on this strip (there is no sales team behind a concept).

## 4 · Hire one more agent

- **Headline:** Hire one more agent.
- **Subline:** On Core team, add Echo, Sage or Juno for $99 a month each ($119 billed monthly), with their Full team capacity.
- **Line:** Hiring all three costs more than Full team, so at that point the upgrade is the cheaper step.

Build: one row, three characters at rest, each with its Full team capacity as `title` text only; on scroll into view the hired one steps into the Core team line-up. Static end state under reduced motion.

## 5 · Comparison table

- **Headline:** Compare the plans.
- **Line:** Capacity is counted per month, in each agent's own unit.

Build: one table, three group rows (Agents, Workspace, On every plan). "Included" cells show a check icon with the word as visible text. Sticky plan header on scroll; on mobile, one plan column at a time behind `.ap-tabs`.

| | Core team | Full team | Multi-brand |
|---|---|---|---|
| **Agents** | | | |
| Nova · conversations handled | about 1,500 | about 5,000 | about 15,000 |
| Atlas · posts drafted and scheduled | up to 100 | up to 300 | up to 900 |
| Iris · morning brief and weekly report | daily | daily | daily, per brand |
| Echo · listening topics | $99 to hire, 5 | 5 | 15 |
| Sage · live campaigns at a time | $99 to hire, 3 | 3 | 10 |
| Juno · videos cut into clips, up to 5 each | $99 to hire, 4 | 4 | 12 |
| **Workspace** | | | |
| Seats | 2 | 3 | 8 |
| Approver seats | free | free | free |
| Social profiles | 10 | 20 | 60 |
| Brands, one Playbook each | 1 | 1 | up to 5 |
| **On every plan** | | | |
| The Desk, the brief and Focus mode | Included | Included | Included |
| Suggest, Draft and Act on every action | Included | Included | Included |
| Locked actions, always with a person | Included | Included | Included |
| Playbook: rules, facts, words and voice | Included | Included | Included |
| Activity log with Undo | Included | Included | Included |
| Chats and ⌘K briefs to any agent | Included | Included | Included |
| Exports: CSV and Markdown | Included | Included | Included |

- **Under the table:** Extra seat $29 a month ($35 monthly). Double one agent's capacity: $59 a month ($71 monthly). Nova counts a conversation once, whether she answers, hides or routes it.

## 6 · At capacity

- **Headline:** At capacity, an agent drafts instead of acting.
- **Line:** No agent stops working, and no plan bills overage.
- **Bullets:**
  - At 80%, the agent says so on the Desk: "4,000 of 5,000 conversations this month."
  - At 100%, it switches to Draft until the 1st. It keeps reading, sorting and drafting, and you send.
  - Double its capacity for the rest of the month, upgrade, or wait. Nothing is charged without a click.
- **Scheme text:** "5,000 conversations this month. I'll draft the rest until the 1st." · Nova
- **Scheme:** Nova's meter fills to 100%, her autonomy pill slides from Act to Draft, new cards stack up as drafts. No red, no warning icon.

## 7 · FAQ

- **Heading:** Questions about pricing
- **Q:** What happens when an agent reaches its capacity?
  **A:** It drafts until the 1st, and tells you at 80% and at 100%. No overage charges.
- **Q:** Why no AI credits?
  **A:** With credits, you can't tell what a reply costs. Here each agent counts its own work: conversations for Nova, posts for Atlas, videos for Juno.
- **Q:** What counts as a conversation?
  **A:** One thread Nova deals with, counted once, whether she answers it, hides it or routes it to you.
- **Q:** Do higher plans give agents more freedom?
  **A:** No. Autonomy works the same on every plan, and press, legal, safety, competitor mentions and the pillars always go to a person.
- **Q:** Who needs a seat?
  **A:** Anyone who works the Desk. People who only approve, like Claire in the demo, are free.
- **Q:** How does the trial work?
  **A:** 14 days, no card, all six agents, with your recent history imported so the Desk isn't empty on day 1. On day 15 your team goes back to Suggest and waits for you to pick a plan.
- **Q:** What happens to our data after the trial?
  **A:** We keep it 30 days, in case you pick a plan, then delete it.
- **Q:** Can I buy Agorapulse v2?
  **A:** No. It's a 2028 product concept, and these prices show how it could be sold. The live demo is free and needs no sign-up.
