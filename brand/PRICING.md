# Agorapulse v2 · Pricing model

Illustrative pricing for a 2028 product concept. Nothing here is a commercial decision. Page copy: `copy/pricing.md`.

Decided by Matt before this doc: the model is **hire your agents**. Price per workspace, human seats included, Nova + Atlas + Iris on every plan, Echo, Sage and Juno on higher plans or hired one by one, capacity written in plain words, no credits, autonomy never paywalled, locked actions locked on every plan.

**Conflict to resolve:** `BRAND.md` (Don'ts) and `MESSAGING.md` (Rules) still say "No pricing, no plan names". The pricing page overrides that for `pricing.html` only. Update those two lines when the page ships; the home and agent pages stay price-free.

---

## 1 · Research

Read on 2026-11-30. List prices in USD unless noted. "Not read" means the public page did not expose the figure to our fetch; third-party figures are marked as such and are not confirmed.

### Full social media suites

| Tool | Unit | Plans (annual / monthly billing) | Users | AI | Trial | Source |
|---|---|---|---|---|---|---|
| Agorapulse (today) | per user | Standard $79 / $99 · Professional $119 / $149 · Advanced $149 / $199 · Custom | per user; 10 profiles, extra profile $10 / $15 | AI writing, alt text, report summaries, MCP on all plans; reply suggestions on Custom only | 30 days, no card, then a free plan | agorapulse.com/pricing |
| Hootsuite | per user | Standard $99 / $149 · Professional $199 / $299 · Advanced $399 / $499 · Enterprise | each seat at the plan rate | "Wisdom" assistant, 100 AI credits / month on every plan; smart replies from Professional | 14 days, card requirement not stated | hootsuite.com/plans |
| Sprout Social | per seat | Essentials $79 / $99 · Standard $199 · Professional $299 · Advanced $399 (annual) · Enterprise | each seat at the plan rate | Trellis agent, 100 credits / seat / month; Trellis Plus add-on $28 / $35 per seat for 1,000 more credits | 30 days, no card | sproutsocial.com/pricing |
| Vista Social | per plan, users included | Prices not read on the page. Third party (PricingSaaS, Oct 2026): Professional $99 · Advanced $199 · Scale $449 monthly, 20% off yearly | 2 / 3 / 4 users, 15 / 30 / 70 profiles | 1,000 / 2,000 / 3,500 AI credits a month; $10 per 1,000 extra credits | 14 days, no card | vistasocial.com/pricing, pricingsaas.com |
| Sendible | per plan, unlimited users | Prices not read on the page. Third party (Socialync, Oct 2026): Core $35 · Plus $99 · Premium $199 monthly, about 15% off yearly. Toolradar (Nov 2026) says Core, Plus, Premium were removed; the live page still lists them | unlimited; 6 / 18 / 42 profiles | "Unlimited AI credits", AI Assist | 14 days, no card | sendible.com/pricing, socialync.io, toolradar.com |
| Buffer | per channel | Essentials $5 · Team $10 per channel / month, annual ($60 / $120 a year); monthly-billed price not shown | Team: unlimited | AI Assistant included, no price | 14 days, card not stated | buffer.com/pricing |

### Agentic inbox tools (from our teardown artifact, Nov 24-25, 2026)

| Tool | Entry price | Unit | Notes |
|---|---|---|---|
| ReplyZen | $29 / mo | 500 AI replies; replies and moderations on two counters | card required, charged on day 14 |
| Blabla.ai | €29 / mo | flat per workspace, team included, unlimited actions on paid plans | free plan (100 actions), no card |
| SmartReply | $49 / mo | 300 credits; 1 credit per comment, message or action; automatic overage about $0.16 | card required |
| EngageBeast | $59-149 / mo | AI credits, cost per action not shown | card required, charged on day 7 |
| Pinpoint | about $1,000+ / mo | sales-led, monthly contract, not public | no self-serve trial |

Internal direction recorded in that artifact: a low flat base (about €40-50) plus credits priced by action value. This model drops the credits and keeps the low entry.

### What we take from it

- Suites charge **per seat**, from $79 to $399 a month each. A team of three on Agorapulse Professional pays $357 a month (annual); on Hootsuite Professional, $597; on Sprout Professional, $897.
- Every suite that meters AI uses **credits** (Hootsuite, Sprout, Vista, and three of the five inbox tools). None says what a credit buys in work you recognise. The product spec lists "opaque AI credits" as an anti-pattern.
- The tools priced per workspace with the team included (Blabla, Sendible, Vista) are the cheapest to start and the easiest to read.
- SmartReply bills overage on its own. Nobody tells you in advance what an agent does when it runs out.
- No-card trials are the norm for suites (Agorapulse, Sprout, Vista, Sendible). Three of the inbox tools charge the card on day 7 or 14.

---

## 2 · Rationale

1. **Per workspace, not per seat.** The agents do the volume, so the number of humans stops tracking the value. Per-seat pricing would also tax the approver, the one person the trust loop needs. Seats stay in the plan as a limit, priced low.
2. **Capacity in the agent's own unit.** Nova counts conversations, Atlas posts, Echo topics, Sage campaigns, Juno videos. You can check each number against your own week. No pooled counter, no conversion table.
3. **Trust is not an upsell.** Suggest, Draft and Act exist for every agent on every plan. The locked actions (press, legal, safety and injuries for Nova; naming a competitor for Atlas; the pillars for Sage; words in someone's voice for Juno) stay locked on Enterprise too. Selling autonomy would push teams to buy freedom before the agent earned it.
4. **At capacity, the agent drafts.** It never stops, never acts beyond its limit, never bills overage. This matches the product: autonomy steps down, work keeps coming, the human sends.
5. **Approvers are free.** Claire's role (approve, decline, comment on escalations) costs nothing. More approvers means more escalations answered, which is the behaviour we want.
6. **Core team first.** Nova, Atlas and Iris cover the jobs every buyer already pays a suite for (inbox, publishing, reports). Echo, Sage and Juno map to today's add-ons and higher tiers (listening, campaigns, video).

---

## 3 · The model

All prices USD. Annual = monthly × 10 / 12 ("2 months free"), rounded.

| Plan | Annual billing | Monthly billing | Agents | Seats | Social profiles | Brands |
|---|---|---|---|---|---|---|
| Core team | $149 / mo | $179 / mo | Nova, Atlas, Iris | 2 | 10 | 1 |
| Full team | $399 / mo | $479 / mo | all six | 3 | 20 | 1 |
| Multi-brand | $899 / mo | $1,079 / mo | all six, per brand | 8 | 60 | up to 5, one Playbook each |
| Enterprise | from $2,000 / mo | annual only | all six | custom | custom | custom; SSO, audit log export, capacity sized to volume |

### Capacity per month

| Agent | Unit | Core team | Full team | Multi-brand |
|---|---|---|---|---|
| Nova | conversations handled (answered, hidden or routed, counted once) | about 1,500 | about 5,000 | about 15,000 |
| Atlas | posts drafted and scheduled | up to 100 | up to 300 | up to 900 |
| Iris | morning brief + weekly report | daily | daily | daily, per brand |
| Echo | listening topics | hire, 5 | 5 | 15 |
| Sage | live campaigns at a time | hire, 3 | 3 | 10 |
| Juno | videos cut into clips (up to 5 clips each) | hire, 4 | 4 | 12 |

Fernway check: Nova handled 142 conversations in one night of the demo, about 4,300 a month at that pace, so Fernway fits Full team. Atlas's weekly plan of 14 posts on 5 networks is about 60 posts a month, well inside 300.

### Add-ons

| Add-on | Annual | Monthly | Rule |
|---|---|---|---|
| Hire one agent (Echo, Sage or Juno) | $99 / mo | $119 / mo | Core team only. With all three hired, Core team costs $446, more than Full team, so the upgrade is the obvious step. Capacity = the Full team column. |
| Extra seat | $29 / mo | $35 / mo | any plan |
| Approver seat | free | free | approve, decline and comment on escalations; cannot work the Desk |
| Double one agent's capacity | $59 / mo | $71 / mo | per agent, cancel any month |

### At capacity

- At 80%, the agent says so on the Desk, with the number: "4,000 of 5,000 conversations this month."
- At 100%, it switches to Draft until the 1st. It keeps reading, sorting and drafting; you send. Locked actions stay locked as always.
- You can double its capacity for the rest of the month, upgrade, or wait. Nothing is charged without a click.
- It never stops silently and never bills overage.

### Trial

14 days, no card, all six agents at Full team capacity, recent history imported so the Desk isn't empty on day 1. On day 15 the team goes back to Suggest and waits for a plan. Data kept 30 days, then deleted.

---

## 4 · Risks and open questions

- **Inference cost not modelled.** Capacity numbers are sized for buyers, not checked against model cost. Juno (transcription, dubbing in 4 languages) and Echo (volume of mentions read) are the likely cost drivers. A finance pass must set the real ceilings.
- **Revenue against today's per-user plans.** A 3-person team on Agorapulse Professional pays $357 today and $399 on Full team. A 10-person team on Professional pays $1,190 today; on Full team with 7 extra seats, $602. Large teams pay less unless they need Multi-brand. Model this against the real ARPA before any decision.
- **"Conversation" needs a definition.** Counted once per thread per 24 hours, whatever Nova does with it? To decide with product.
- **Free approver seats can be abused** as read-only seats. Mitigation: approvers see only what is escalated to them.
- **Echo's unit.** "Topics" hides volume: one topic on a big brand can be 100k mentions. A mentions ceiling per topic may be needed; if so, write it in mentions, never credits.
- **Currency.** Fernway is in Europe. EUR prices to decide (round equivalents, VAT shown).
- **Agencies.** Multi-brand caps at 5 brands. Agencies with 20 brands land on Enterprise at once; a per-brand price may fit better. Not explored.
- **Not read:** Vista Social and Sendible list prices (the pages render them client-side); Hootsuite and Buffer card requirement for the trial; Sprout monthly-billed prices above Essentials. Agentic inbox tool prices come from our own teardown and were not re-checked.
