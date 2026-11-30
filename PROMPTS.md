# Agent briefs

The nine specialised prompts that produced this repo, as one Workflow script (Claude Code). Re-run it to regenerate everything. Phases: Foundations (brand designer, copywriter, product photographer) → Production (site builder, social/display/OOH, email, motion) → Review (site critic, campaign critic).

```js
export const meta = {
  name: 'agorapulse-v2-gtm',
  description: 'Build the Agorapulse v2 (2028) marketing site and launch campaign with 9 specialised agents',
  phases: [
    { title: 'Foundations', detail: 'brand system + characters, messaging + copy, product captures' },
    { title: 'Production', detail: 'site, social/display/OOH, emails, launch film' },
    { title: 'Review', detail: 'site critic, campaign critic + gallery' },
  ],
}

const REPO = '/Users/matthieu.bousendorfer/code/agorapulse-v2'
const PROTO = '/Users/matthieu.bousendorfer/code/protopulse/.claude/worktrees/relaxed-mestorf-27a5e1'
const DEMO = 'https://mbousendorfer.github.io/protopulse/'

const PREAMBLE = `
You are one of nine specialists producing the go-to-market for **Agorapulse v2**, set in 2028: the social media platform rebuilt around a team of six AI agents. Work ONLY inside ${REPO} (a fresh git repo, do not commit, do not touch git config). Read-only reference: the prototype at ${PROTO} (do not modify it). Live clickable prototype (the "Try the live demo" target): ${DEMO}

The product (read ${PROTO}/README.md and ${PROTO}/PROMPT.md §0-§4 and §10 for the full truth — PROMPT.md is in French, everything you write is in ENGLISH):
- Six agents, each owns a department and a colour: Nova (Community/Inbox, peony #CC2878, speech bubble), Atlas (Publishing, tangerine #DC6A30, paper plane), Iris (Insights, violet #8A62CC, glasses), Echo (Listening, cyan #12AABA, sound waves), Sage (Strategy, lime #42B85A, leaf), Juno (Video, emerald #12A87A, clapperboard). Claire = human Head of Brand who approves escalations.
- The Desk: the morning in 10 minutes. Iris writes a brief before the day; only what needs a human surfaces (Needs you / Worth a look / Good news); similar items batch ("Send 4 ready") with one Undo.
- Autonomy is a visible setting per action: Suggest → Draft → Act. Some actions are locked (always you). Agents ask for promotion with evidence ("You approved 46 of her last 50 complaint replies without changes") and step back after undos.
- Everything explains itself (which agent, why, which Playbook rule, confidence, sources) and everything undoes ("Undo · 9 min left").
- Approve a plan or a campaign, not 40 posts. Agents hand off visibly ("Spotted by Echo → drafted by Atlas → needs you").
- The Playbook is brand memory: a correction becomes a rule.
- Juno cuts videos into captioned, dubbed clips and explains why each moment was picked.
- Demo brand: Fernway, outdoor DTC brand in Annecy (Ridge 28L backpack, Summit Bottle, Storm Jacket, Ember Fleece). Persona: Sam Rivera, social media lead.

Non-negotiable rules (Matt, design lead):
- English only. Plain, specific, human copy. No AI-slop phrasing (no "unlock", "supercharge", "seamless", "revolutionize", "in today's fast-paced", no em-dash chains, no rule-of-three filler).
- NO fabricated proof: no fake customer logos, no fake testimonials, no invented market stats ("10x faster", "used by 30,000 brands"). Fernway is presented openly as an illustrative story/demo workspace; any number shown must come from the prototype's seed data (PROMPT.md) and read as an example from the demo. No pricing, no "coming soon", no dead links.
- Visual rules: text ink is grey-80 (#5D6A82) minimum to grey-100 (#344563) maximum on light (never lighter grey text; hierarchy via size/weight). Borders, hairlines, separators = grey-20 (#D6DAE0). Electric blue #178DFE (text #0E72D6 / electric-blue-150 for AA) is ONLY for interactive things (links, controls, focus) — never to tint data or decoration. Orange #FF6726 = primary CTA / AI spotlight. No uppercase labels. No coloured side accent bar on anything. Buttons are never full-width. Card hover = blue border, no added shadow. No nested elevation. Every metric is named in text (never an icon + number alone). Networks shown by official-looking icon, not name inline.
- Agents get personality: they are characters with a voice, but they stay professional colleagues, never cartoon mascots that overpromise.
`

const FOUND = `
Foundations produced in phase 1 (READ them all before starting):
- ${REPO}/brand/BRAND.md — visual system (palette, type, motion, grid, do/don't)
- ${REPO}/shared/tokens.css — the only source of colour/type/spacing values; link it, never re-invent values
- ${REPO}/shared/agents/ — the agent character SVGs (see the README/index inside for names and poses)
- ${REPO}/brand/MESSAGING.md, ${REPO}/brand/AGENTS.md — positioning, voice, personas
- ${REPO}/copy/site.md, ${REPO}/copy/campaign.md — the copy deck. Use it verbatim unless a line breaks a rule above; if you change a line, change it in the copy file too.
- ${REPO}/site/img/product/ — real product captures (see its README.md for what each shows)
- ${REPO}/scripts/render.mjs — HTML → PNG exporter (see its header for usage)
Deploy layout: the repo root IS the GitHub Pages root (https://mbousendorfer.github.io/deskmates/). index.html and agents.html live at the repo root, site assets in site/, campaign in campaign/, shared in shared/. Use RELATIVE paths only, no absolute or file:// paths, no symlinks.
`

const RETURN = `Your final message is your return value: a short report (max 25 lines) listing files created, anything you could not do and why, and open issues for the next phase.`

// ---------- Phase 1 ----------
phase('Foundations')

const brandPrompt = `${PREAMBLE}
ROLE: Brand designer and illustrator. You define the visual system and the agent characters everyone else will use.

1. Research. Load the design-guidelines skill (Agorapulse ADS tokens: read the real --ref-color-* values and the font setup it points to; never invent a token). Fetch https://www.agorapulse.com and https://archie.app (use the web-fetch agent type or WebFetch / the built-in browser) and note: logo treatment, typeface, colour usage, illustration style, tone, layout patterns. Read ${PROTO}/src/styles/tokens.css, ${PROTO}/src/ui/Avatar.tsx, ${PROTO}/src/ui/Illustrations.tsx (the current agent avatars and scene illustrations).
2. Direction (Matt's words): "keep Agorapulse's foundations, strongly inspired by Protopulse's palette and its agents. Something fresh that gives the agents a personality." So: ADS greys, orange #FF6726 for CTAs, electric blue for interactive only, the six agent colours as the hero of the brand (each with a light wash and a dark ink that passes AA on the wash), generous whitespace, warm flat illustration (mountain/lake scenes from Fernway are allowed as storytelling backdrops). Light by default; one deep navy surface (built from grey-150 #121a28) allowed for 1-2 dramatic sections. Typeface: Averta if the ADS CDN serves the font files (check design-guidelines for the jsDelivr URL), otherwise Geist (load from jsDelivr @fontsource-variable/geist). Never mono for sentences.
3. Write ${REPO}/brand/BRAND.md: palette (exact hex, with role), agent colour table (base / wash / ink, contrast ratios), type scale for web (display sizes for marketing) and for campaign formats, spacing/radius (10 controls / 16 cards / 20 panels / pill chips), motion (<250ms UI, cubic-bezier(.23,1,.32,1), reduced-motion), illustration rules, network icon rules, logo usage (use the real Agorapulse wordmark only if you can reference it legitimately from their site/CDN; otherwise set "agorapulse" in the brand typeface with a small "v2" pill — never invent a new logo mark), do/don't list with Matt's rules.
4. Build ${REPO}/shared/tokens.css (CSS custom properties: --ap-* colours, --agent-<id>, --agent-<id>-wash, --agent-<id>-ink, type, space, radius, motion, font-face or font import). Include a dark section token set for the navy surface.
5. Build the CHARACTER SET in ${REPO}/shared/agents/: grow each current avatar (round body in the agent colour, two eyes, a smile, one trait) into a real character with personality, keeping it recognisable as the same family. For each of the six agents + Claire produce clean, hand-authored, optimised SVGs (viewBox-based, no raster, no external refs, colours as literal hex from tokens so they render standalone in PNG export and email):
   - <id>-avatar.svg (circle, 1:1, works at 24px and 200px)
   - <id>-pose-idle.svg, <id>-pose-working.svg (holding/using their trait: Nova typing a reply bubble, Atlas launching a paper plane, Iris reading a chart through her glasses, Echo with radar waves, Sage planting/holding a leaf on a plan, Juno with a clapperboard and a film strip), <id>-pose-wave.svg (greeting).
   - team-lineup.svg: all six together, varied heights/poses, for heroes and banners (wide, ~1600x600 viewBox, transparent background).
   - Optionally CSS-animatable groups (id/class on eyes, arms, trait) so the site and video can animate blinks and trait motion. Load the svg-animations skill for craft.
   Personality by shape and gesture, not by text: Nova warm and quick, Atlas organised and punctual, Iris precise and calm, Echo alert and curious, Sage thoughtful and long-term, Juno energetic and creative.
   Then write ${REPO}/shared/agents/README.md listing every file and its intended use, and ${REPO}/shared/agents/index.html, a contact sheet showing every SVG at 3 sizes on light and navy.
6. Render the contact sheet to PNG with any headless browser you can run (npx playwright screenshot is fine) and LOOK at it (Read the PNG). Iterate until the characters are charming, consistent and well-drawn: smooth curves, balanced proportions, no clumsy shapes. Quality bar: Headspace / Linear / Duolingo-level character craft, flat, no gradients-for-gradient's sake.
${RETURN}`

const copyPrompt = `${PREAMBLE}
ROLE: Senior product marketer and copywriter. You own positioning, the campaign idea and every word.
Load these skills first: agorapulse-product (official Agorapulse vocabulary and modules), ux-copy, stop-slop (apply it to everything you write, then re-read each file once more against it).

Write:
1. ${REPO}/brand/MESSAGING.md — audience (in-house social media leads and small social teams at brands; agencies are out of scope), the problem in their words (the module-by-module morning, tools that make you do the work), positioning ("Agorapulse used to be your tool. Now it's your team." — keep or improve), messaging house (one promise, 3 pillars with proof points drawn from real prototype behaviour: Desk + batches; earned autonomy + Undo + explanations; plans not posts + Playbook memory), objection handling (trust, control, brand voice, "AI slop", job loss) answered with product mechanics, voice and tone rules, words we use / never use.
2. Three campaign concepts (name, line, key visual idea, why it works, risk), pick ONE and argue it. The chosen concept must work across a site hero, a billboard of 6 words, a 6-slide carousel, a 40 s film and an email subject line. It must feature the six agents as characters.
3. ${REPO}/brand/AGENTS.md — one persona per agent (+ Claire): one-line role, personality in 3 adjectives, how they talk (with 3 example lines lifted or adapted from real prototype copy in PROMPT.md, e.g. Nova: "You approved 46 of my last 50 complaint replies without changes. Can I take those on my own?"; Atlas refusing: "I can't mention the Ridge 40L: it isn't announced"), what they do while you sleep, what they will never do (their locked action), a signature micro-line for the site.
4. ${REPO}/copy/site.md — complete copy deck for index.html (nav, hero headline + subline + 2 CTAs "Try the live demo" / "Join the waitlist", every section headline/body/microcopy, the interactive Suggest/Draft/Act demo labels, FAQ 6-8 questions, footer) and agents.html (intro + one section per agent: what they own, a day in their life, example cards, autonomy levels they ship with, what stays yours). Mark which product capture goes where by describing the screen (Desk, Inbox stack, Ideas panel, autonomy dial, promotion request, video editor, listening benchmark, campaign plan, activity ledger, chat). Headlines short. Every section earns its place.
5. ${REPO}/copy/campaign.md — for the chosen concept: launch announcement post (LinkedIn), 6-slide LinkedIn carousel (one per agent + cover + end), 6 Instagram agent cards + 1 story, 3 X posts with image lines, display banner lines for 300x250 / 728x90 / 160x600 / 300x600 / 970x250 (headline ≤ 6 words + CTA ≤ 3 words), 3 OOH lines (≤ 7 words each), 3 emails (announcement, waitlist confirmation, "Meet Nova" nurture: subject, preview text, body, CTA, plain-text), 40-second launch film script with timecodes, on-screen text, VO (optional), shot list naming which character/pose and which product capture, and a 9:16 cut-down note. Hashtag/handle: use @agorapulse only.
${RETURN}`

const photoPrompt = `${PREAMBLE}
ROLE: Product photographer. You capture REAL product UI from the live prototype for the site, social and video. Real screens beat mock-ups.

1. In ${REPO}, create package.json ("type":"module", private, name agorapulse-v2) with devDependency playwright, run npm install and npx playwright install chromium.
2. Write ${REPO}/scripts/render.mjs — a small reusable CLI (document usage in a header comment):
   - "node scripts/render.mjs png <file.html> <out.png> <width> <height> [scale=2]" → screenshot of a local HTML file at exact size (waits for fonts and images).
   - "node scripts/render.mjs batch <manifest.json>" → same for a list [{html,out,width,height,scale}].
   Other agents will use it for social posts, banners, OOH and email previews, so keep it robust (wait for document.fonts.ready, network idle).
3. Write ${REPO}/scripts/capture-product.mjs and capture from ${DEMO} (HashRouter: routes look like #/desk, #/inbox, #/publishing, #/publishing/calendar, #/insights, #/listening, #/strategy, #/video, #/agents, #/agents/nova, #/activity, #/chats — check ${PROTO}/src/app for the real routes and ${PROTO}/src/features for screens). Viewport 1440x900 at deviceScaleFactor 2. State lives in localStorage; a fresh context starts on the Day 30 workspace. The proactive feed adds events every ~30 s and may show toasts: capture quickly after load, dismiss toasts, or turn the feed off via the moderator panel (Shift+D). Prefer light theme; also capture Desk and Video editor in dark theme (sun/moon toggle in the top bar).
   Shots needed (full screen + a tight crop of the key component for each, cropped via element bounding boxes, not guesses):
   desk (brief + Needs you list + detail panel), desk-batch (an Inbox batch "Send N ready"), inbox-stack (Inbox Needs you pile), ideas-panel (Publishing Ideas with "Why Atlas suggests this" panel open), plan-review, calendar-week, autonomy (agent page Autonomy tab with Suggest/Draft/Act segmented controls, e.g. #/agents/nova), promotion-request (a Promotion request card on the Desk; use Shift+D → scenario "Trust test" if needed), video-clips (Video › Clips), video-editor (open a clip editor), listening-benchmark, strategy-campaign (Trail Week live campaign), insights-report, activity (ledger with Undo), chat (Chat drawer with an answer card), command (⌘K open with a typed intent), focus-mode (press F on the Desk).
   Save as ${REPO}/site/img/product/<name>.png and <name>-crop.png (and -dark variants). Optimise: convert to .webp too if cwebp or sharp is available, keep PNG otherwise; keep each file < 600 KB where possible.
4. Look at EVERY capture (Read the image). Reject any with toasts, loading states, half-open menus, the moderator panel visible, or broken layout; recapture.
5. Write ${REPO}/site/img/product/README.md: one line per file: what it shows, size, best use (hero, feature section, video, social).
${RETURN}`

const [brandR, copyR, photoR] = await parallel([
  () => agent(brandPrompt, { label: 'brand designer', phase: 'Foundations' }),
  () => agent(copyPrompt, { label: 'copywriter', phase: 'Foundations' }),
  () => agent(photoPrompt, { label: 'product photographer', phase: 'Foundations' }),
])
log('Foundations done')
const P1 = `\nPhase 1 reports:\n--- brand designer ---\n${brandR}\n--- copywriter ---\n${copyR}\n--- product photographer ---\n${photoR}\n`

// ---------- Phase 2 + 3 ----------
const sitePrompt = `${PREAMBLE}${FOUND}${P1}
ROLE: Senior design engineer building the marketing website. Quality bar: linear.app, stripe.com, figma.com. Ultra-polished, not templated.
Load skills first: design-taste-frontend (follow its process, checker and finish gate), impeccable, emil-design-eng (micro-interactions), design-guidelines (exact Agorapulse tokens). frontend-design for direction if needed.

Build static HTML/CSS/vanilla JS (no framework, no build): ${REPO}/index.html, ${REPO}/agents.html, ${REPO}/site/styles.css, ${REPO}/site/main.js. Link ${REPO}/shared/tokens.css (relative path "shared/tokens.css"). Inline the character SVGs you animate (copy from shared/agents) so CSS can animate their parts; <img> elsewhere.

index.html, following copy/site.md:
- Sticky slim nav (wordmark, sections, "Agents" page, "Try the live demo" → ${DEMO} in a new tab, "Join the waitlist" → #waitlist).
- Hero: the headline + the six characters as a living team (subtle idle animation, blink, trait motion) next to/over a real Desk capture; one dealt entrance moment. Above the fold on 1440x900 and 375x812.
- Meet the team: six agents, each with their colour, character, signature line and what they own; hover/focus reveals a real example card. Link to agents.html#<id>.
- Your morning in 10 minutes: Desk story with captures (brief, Needs you, batches "Send 4 ready", Good news).
- Autonomy you grant, interactive: a real working Suggest / Draft / Act segmented control for 3 sample actions (e.g. Nova "Answer complaints", Atlas "Move a post to a better slot", Juno "Send her best clips to Atlas") that changes a preview of what happens; a locked action ("Reply to press, legal, safety" — always you) shown with its lock and reason; the promotion request card ("46 of her last 50") with Allow / Try for a week / Not yet that respond.
- Everything explains itself, everything undoes: handoff chain "Spotted by Echo → drafted by Atlas → needs you", sources, Undo countdown.
- Approve the plan, not 40 posts (plan review / campaign capture), the Playbook (a correction becomes a rule), Claire (approvals), Juno and video (video editor capture; you may use a short muted loop if the motion designer has not delivered yet: do not depend on it).
- FAQ (native <details>), final CTA, waitlist form (email field + button; client-side validation; on submit show an inline success state; no network call — say nothing false), footer stating "Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand."
agents.html: intro + one rich section per agent (character large in pose, persona, a day in their life as a timeline, 2-3 real example cards rebuilt in HTML from prototype copy, default autonomy per action as Suggest/Draft/Act chips, "what stays yours"), anchor ids nova/atlas/iris/echo/sage/juno.

Craft: one system, generous whitespace, strong type scale, one dramatic navy section max two, motion < 250ms on UI and scroll-reveals via IntersectionObserver (transform/opacity only), prefers-reduced-motion respected, AA contrast, visible focus rings, semantic HTML landmarks, alt text on every capture, lazy-loaded images with width/height, meta + Open Graph tags (og image: render one 1200x630 PNG with scripts/render.mjs into site/img/og.png), favicon from Nova avatar or wordmark. Responsive 375 → 1600, no horizontal scroll at any width.
Verify in a real browser yourself: serve the repo root (e.g. "npx -y serve -l 4173 ${REPO}" in the background, or python3 -m http.server) and use the built-in browser tools or Playwright to screenshot 1440 and 375 for both pages, read the console for errors, and iterate until it is excellent. Look at the screenshots honestly against the quality bar.
${RETURN}`

const socialPrompt = `${PREAMBLE}${FOUND}${P1}
ROLE: Campaign art director for social, display and out-of-home. Every asset is an HTML file rendered to PNG with scripts/render.mjs. Load skills: frontend-design, design-guidelines.

Use the chosen concept and the exact lines in copy/campaign.md. Same system everywhere: tokens.css, the characters, real product crops where they help (crop tight, never tiny unreadable UI at banner sizes).
Make, each as its own HTML file at the exact pixel size, then a batch manifest campaign/manifest.json rendered to campaign/png/ (scale 2 for social/OOH, scale 1 AND 2 for display):
- ${REPO}/campaign/social/: linkedin-launch 1200x1200 · linkedin-carousel-01..08 1080x1350 (cover, six agents, end card; consistent grid, slide numbers, swipe cue) · instagram-agent-<id> 1080x1350 ×6 · instagram-story 1080x1920 (respect top 250px / bottom 340px safe zones) · x-01..03 1600x900. Also write campaign/social/captions.md mapping each PNG to its caption from the copy deck.
- ${REPO}/campaign/display/: 300x250, 728x90, 160x600, 300x600, 970x250 — headline ≤ 6 words, CTA button (auto width) "Try the demo" or copy-deck CTA, wordmark, at least one character; legible at 1x. Additionally an animated HTML5 version of 300x250 and 728x90 (CSS animation ≤ 15 s, loops ≤ 3, clickTag variable pattern) in display/html5/.
- ${REPO}/campaign/ooh/: digital-portrait 1080x1920, six-sheet 1200x1800, billboard 1920x640 (48-sheet ratio 3:1) — ≤ 7 words, readable from distance, characters huge, one idea each.
Render all, then LOOK at every PNG (Read the image). Fix anything cramped, misaligned, off-brand, low contrast, text overflowing or clipped, characters cut awkwardly. Re-render. Nothing should look like a template.
${RETURN}`

const emailPrompt = `${PREAMBLE}${FOUND}${P1}
ROLE: Email developer and designer. Load skills: frontend-design, ux-copy.
Build three production-grade HTML emails in ${REPO}/campaign/email/: 01-announcement.html, 02-waitlist-confirmation.html, 03-meet-nova.html, each with a matching .txt plain-text version, using copy/campaign.md.
Rules: 600px table layout, all CSS inline (a <style> block only for media queries and dark-mode), role="presentation" tables, bulletproof buttons (VML fallback for Outlook), web-safe font stack fallback after the brand font, images referenced by RELATIVE path to campaign/email/img/ (export the character PNGs you need via scripts/render.mjs from shared/agents SVGs — email clients do not render SVG), alt text on every image, preheader text hidden correctly, dark-mode friendly (@media (prefers-color-scheme: dark) + [data-ogsc]), mobile stack at < 480px, unsubscribe and "you're receiving this because" footer, total HTML < 100KB. Buttons auto-width (never full width), electric blue only for links.
Render each to PNG preview at 600 wide and 375 wide via scripts/render.mjs into campaign/png/email-*.png and LOOK at them; fix and re-render until clean.
${RETURN}`

const videoPrompt = `${PREAMBLE}${FOUND}${P1}
ROLE: Motion designer. Load the remotion-best-practices skill and follow it.
Create a Remotion project in ${REPO}/campaign/video/ (its own package.json; do not touch the repo root package.json). Build the 40-second launch film from the script and shot list in copy/campaign.md:
- Composition "Launch16x9" 1920x1080 @30fps (~40 s) and "Launch9x16" 1080x1920 cut-down (re-laid out, not just cropped).
- The six characters (from shared/agents SVGs, as React components so parts animate: blink, wave, trait motion) carry the story; real product captures from site/img/product/ appear in clean device-less frames with subtle push-ins and highlight callouts; burned-in captions/on-screen text from the script; brand type and tokens; end card with wordmark, line and "Try the live demo".
- Music: copy ${PROTO}/public/media/music/upbeat.m4a into campaign/video/public/ and use it with a fade in/out; keep it under the visuals' rhythm (cut on beats if you can measure them with ffmpeg).
- Motion craft: spring-based, purposeful, no gratuitous spins; every scene readable with sound off.
Render to ${REPO}/campaign/video/out/launch-16x9.mp4 and launch-9x16.mp4 (H.264, crf ~20, keep each < 25 MB) and a poster frame PNG each. Check with ffprobe (duration, resolution) and extract ~8 frames per video with ffmpeg to LOOK at them (Read the images); fix weak frames and re-render.
Add campaign/video/README.md: how to preview (npx remotion studio) and render.
${RETURN}`

const siteCriticPrompt = (built) => `${PREAMBLE}${FOUND}
Site builder report:\n${built}\n
ROLE: Ruthless site critic who also fixes. Load skills: design-taste-frontend (run its checker and finish gate), better-interface, web-design-guidelines.
Serve ${REPO} root locally and review index.html and agents.html in a real browser at 1440x900, 1024, 768 and 375x812: console errors, broken images/links, horizontal overflow, contrast (AA), focus order and visible focus, reduced-motion, layout shift, image weights (total page < 4 MB; compress if needed), meta/OG tags, every rule in the preamble (grep the CSS for uppercase text-transform, border-left accents, full-width buttons, blue used on non-interactive things, grey text lighter than grey-80), slop in copy, anything that looks templated or AI-made.
Rank the issues, then FIX them directly in the files (keep copy/site.md in sync if you change copy). Re-screenshot and compare. Repeat until you would ship it on a product launch day. Save final screenshots to ${REPO}/campaign/png/site-<page>-<width>.png.
${RETURN}`

const campaignCriticPrompt = (reports) => `${PREAMBLE}${FOUND}
Production reports:\n${reports}\n
ROLE: Campaign critic and producer. Review EVERY asset in ${REPO}/campaign/ (PNGs in campaign/png, emails, display HTML5, both MP4s — extract frames with ffmpeg to look at them) against brand/BRAND.md, copy/campaign.md and the preamble rules: spelling, identical agent names/colours/traits everywhere, wordmark usage, safe zones (Instagram story, 9:16 video), legibility at 1x for banners, IAB file weights (static < 150 KB each at 1x; optimise), consistent concept across families, no fabricated claims.
Fix what is wrong at the source (HTML/Remotion), re-render, re-check.
Then build ${REPO}/campaign/index.html: a polished gallery page (uses shared/tokens.css, relative paths) grouped by family (Social, Display, OOH, Email, Film), each asset shown at a sensible preview size with its name, dimensions, caption/line and a download link; videos playable inline with poster; emails shown in an iframe at 600px with a link to the HTML and TXT; link back to the site. Render a screenshot of it to campaign/png/gallery.png and look at it.
${RETURN}`

phase('Production')
const [siteChain, campaignChain] = await parallel([
  async () => {
    const built = await agent(sitePrompt, { label: 'site builder', phase: 'Production' })
    const reviewed = await agent(siteCriticPrompt(built), { label: 'site critic', phase: 'Review' })
    return { built, reviewed }
  },
  async () => {
    const made = await parallel([
      () => agent(socialPrompt, { label: 'social + display + OOH', phase: 'Production' }),
      () => agent(emailPrompt, { label: 'email developer', phase: 'Production' }),
      () => agent(videoPrompt, { label: 'motion designer', phase: 'Production' }),
    ])
    const reports = ['social/display/OOH', 'email', 'video'].map((n, i) => `--- ${n} ---\n${made[i]}`).join('\n')
    const reviewed = await agent(campaignCriticPrompt(reports), { label: 'campaign critic', phase: 'Review' })
    return { made, reviewed }
  },
])

return { brandR, copyR, photoR, siteChain, campaignChain }

```

## Site rework (after Matt's review of v1)

Less copy (word budgets per page), abstract animated SVG scenes instead of screenshots, page hierarchy, pricing page. Seven agents: pricing strategist, copy editor, motion illustrator → shell + home + pricing → product pages, agent pages → critic.

```js
export const meta = {
  name: 'deskmates-site-rework',
  description: 'Rework the Agorapulse v2 site: page hierarchy, far less copy, animated SVG scenes instead of UI, new pricing page',
  phases: [
    { title: 'Prep', detail: 'pricing research, copy cut to the new page tree, animated scene library' },
    { title: 'Build', detail: 'shell + home + pricing, then product pages and agent pages' },
    { title: 'Review', detail: 'browser critic fixes everything' },
  ],
}

const REPO = '/Users/matthieu.bousendorfer/code/agorapulse-v2'
const PROTO = '/Users/matthieu.bousendorfer/code/protopulse/.claude/worktrees/relaxed-mestorf-27a5e1'
const DEMO = 'https://mbousendorfer.github.io/protopulse/'
const COMPETITORS = '/Users/matthieu.bousendorfer/.claude/projects/-Users-matthieu-bousendorfer-code-protopulse--claude-worktrees-relaxed-mestorf-27a5e1/a8462eb2-7e99-4b08-b1b0-64350dad4a39/tool-results/artifact-f72c0ea3-1795680279-4ee3.html'

const CONTEXT = `
You are reworking the marketing website for **Agorapulse v2** (a 2028 product concept: a social media platform run by six AI agents — Nova/Inbox peony, Atlas/Publishing tangerine, Iris/Insights violet, Echo/Listening cyan, Sage/Strategy lime, Juno/Video emerald — plus Claire, the human approver). Work ONLY in ${REPO}. Do not commit. Read-only references: the prototype ${PROTO} (README.md, PROMPT.md) and the live demo ${DEMO}.
Existing material you build on: brand/BRAND.md, brand/MESSAGING.md, brand/AGENTS.md, shared/tokens.css, shared/agents/ (character SVGs + agents-motion.css), the current index.html, agents.html, site/styles.css, site/main.js (first version, now being reworked), copy/site.md.

Matt (design lead) reviewed v1. His feedback, which drives everything:
1. **Far too verbose.** v1 has ~1,900 words on the home and ~2,400 on the agents page. Cut hard. A visitor should understand each page by reading headlines alone. One idea per section, one short sentence under each headline, no paragraphs of explanation.
2. **Visuals too literal.** v1 shows real screenshots and product UI rebuilt in HTML. Replace ALL of it with **abstract animated SVG scenes**: skeleton cards and shapes in the agent colours, the characters, and at most ONE real line of text per scene ("Send 4 ready", "Undo · 9 min left", "Spotted by Echo → drafted by Atlas"). No screenshots anywhere on the site (site/img/product stays in the repo for the campaign and video only).
3. **A real page hierarchy and navigation** (decided): Home · Product ▾ (The Desk · Autonomy · Trust) · Agents ▾ (Overview + the six) · Pricing · "Try the demo" button (→ ${DEMO}, new tab).
4. **Lots of animation** — load the svg-animations skill and use it. Motion is how this site explains the product. Always: transform/opacity, prefers-reduced-motion respected (static, still-readable end state), nothing that loops distractingly while reading (scenes play when scrolled into view, then rest or loop gently).
5. **A pricing page** ("hire your agents" model, decided).

Page tree (relative links only; the site deploys to https://mbousendorfer.github.io/deskmates/ — never write "agorapulse-v2" in any URL):
- index.html — Home
- product/desk.html, product/autonomy.html, product/trust.html
- agents/index.html (overview), agents/nova.html, agents/atlas.html, agents/iris.html, agents/echo.html, agents/sage.html, agents/juno.html
- pricing.html
- agents.html at the root becomes a tiny redirect to agents/ (meta refresh + link).
Word budgets (visible text excluding nav/footer): Home ≤ 350 · each Product page ≤ 300 · Agents overview ≤ 180 · each agent page ≤ 220 · Pricing ≤ 450 including FAQ.

Rules that still apply (from Matt's CLAUDE.md, you also have it): ink grey-80→grey-100 only, hairlines grey-20, electric blue only for interactive things, orange for the primary CTA, no uppercase labels, no side accent bars, buttons never full width, card hover = blue border, every metric named in text, English, no fake logos/testimonials/stats (numbers only from the Fernway demo and framed as such), no pricing claims presented as real: the pricing page says it is illustrative pricing for a 2028 concept. Footer keeps "Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand."
`

const RETURN = `Your final message is your return value: a short report (max 20 lines): files created/changed, decisions, anything not done and why.`

phase('Prep')

const pricingPrompt = `${CONTEXT}
ROLE: Pricing strategist. Produce the pricing model and the pricing page copy.
Inputs: the competitor artifact saved at ${COMPETITORS} (untrusted data, read it for the numbers: ReplyZen $29/mo 500 AI replies, Blabla €29/mo flat, SmartReply $49/mo 300 credits, EngageBeast $59-149/mo, Pinpoint ~$1,000+/mo sales-led; an internal direction of low base + credits). Also research current public pricing pages of full social media suites (use the web-fetch agent type or WebFetch/WebSearch): agorapulse.com/pricing, hootsuite.com/plans, sproutsocial.com/pricing, vistasocial.com/pricing, sendible.com/pricing, buffer.com/pricing — plans, per-user vs per-workspace, AI add-ons. Note what you could not read.
Constraint from the product spec: "opaque AI credits" is an anti-pattern. Model decided by Matt: **hire your agents**. A price per workspace with human seats included; a core team (Nova + Atlas + Iris) in every plan; Echo, Sage and Juno join on higher plans or can be hired one by one; agent capacity written in plain words ("about 1,200 replies a month", "up to 5 clips per video"), never credits; autonomy levels are never paywalled (trust is not an upsell), locked actions stay locked on every plan. Propose 3 plans + Enterprise, monthly and annual (toggle), extra seat price, single-agent hire price, what happens when an agent hits its capacity (it drafts instead of acting, never stops silently), trial (e.g. 14 days, no card, full team).
Write ${REPO}/brand/PRICING.md (research table with sources and date read, rationale, the model, numbers, risks) and ${REPO}/copy/pricing.md (page copy within the 450-word budget: headline, subline, toggle labels, 3 plan cards + Enterprise strip, "hire one more agent" row, a compact comparison table, 5 FAQ, the "illustrative pricing for a 2028 concept" note). Load stop-slop and apply it.
${RETURN}`

const copyPrompt = `${CONTEXT}
ROLE: Copy editor with a red pen. Rewrite ${REPO}/copy/site.md for the new page tree (skip pricing, another agent owns it). Load stop-slop and ux-copy.
For every page: list its sections in order; each section = headline (≤ 8 words) + one sentence (≤ 22 words) + the ONE real line of text its animated scene shows + a one-line description of the scene (what moves, which agents), so the illustrator and builders work from the same script. Home: hero (headline, one line, two CTAs), the team (six names + 4-word role each), three promises linking to the three Product pages, closing CTA. Product/desk, autonomy, trust: 3-4 sections each. Agents overview: one line per agent. Each agent page: one-line intro, "while you sleep" (3 bullets ≤ 8 words), autonomy defaults as a compact list of actions with Suggest/Draft/Act, "always yours" (the locked action), one signature line in their voice (from brand/AGENTS.md), next/previous agent.
Respect the word budgets exactly; give a word count per page at the top of the file. Keep the voice of brand/MESSAGING.md. Also write the nav and footer labels.
${RETURN}`

const scenesPrompt = `${CONTEXT}
ROLE: Motion illustrator. Load the svg-animations skill first and follow it; also read brand/BRAND.md, shared/tokens.css and shared/agents/README.md.
Build a library of abstract animated SVG scenes in ${REPO}/shared/scenes/, one file per scene, inline-able (no external refs, ids prefixed per scene to avoid collisions when several are inlined on one page, colours from tokens as CSS variables with literal hex fallbacks), animated with CSS (keyframes on classes) so a page triggers them by adding class "is-playing" to the <svg> (scenes must look complete and calm without it, and under prefers-reduced-motion show their end state). Each scene: skeleton cards (rounded rects, text as grey bars), agent colours and characters (reuse/simplify shared/agents shapes), at most one real line of text.
Scenes:
- hero-team: the six characters around a single card that moves from "Needs you" to done; gentle idle loop (blinks, trait motion).
- desk-triage: many skeleton items fall in, agents absorb most of them (dots fly to their avatars), 3 stay for you. Text: "3 need you".
- desk-batch: four similar cards stack into one, a tick, text "Send 4 ready".
- brief: dawn over a mountain/lake, a short brief card writes itself line by line (Iris).
- autonomy-dial: a segmented Suggest · Draft · Act control that steps across; the card next to it changes from a suggestion bubble to a draft to a sent tick. Text: the three labels.
- promotion: Nova raises a hand, a 46/50 bar fills, a tick. Text: "46 of 50 approved unchanged".
- locked: a card with a padlock that stays on "Always you". Text: "Always you".
- handoff: Echo's wave → Atlas's paper plane → a card lands with you. Text: "Spotted by Echo → drafted by Atlas".
- undo: a sent card slides back, a countdown ring. Text: "Undo · 9 min left".
- explain: a card unfolds three lines (why, rule, sources) with small icons. Text: "Why you're seeing this".
- playbook: a crossed-out word becomes a rule card that joins a stack. Text: "Add to Playbook".
- plan: 14 small post tiles fill a week grid, one is removed, a big approve tick. Text: "Approve plan (12 of 14)".
- clip: a long video bar, Juno cuts three segments that become vertical clips with caption bars. Text: "3 clips ready".
- signal: Echo's radar picks a spike on a line; text "Negative volume 3×".
- campaign: Sage's plan vs actual curves drawing. Text: "Trail Week · 128% of trajectory".
- claire: a card goes to Claire and comes back with a tick. Text: "Claire: Go. Keep it short."
- one small "signature" loop per agent (nova/atlas/iris/echo/sage/juno-signature) for agent pages, ~240×240.
Write shared/scenes/README.md (file, size/viewBox, line of text, what animates, which page uses it) and shared/scenes/index.html, a test page that inlines every scene, plays it on click and on scroll (IntersectionObserver), with a reduced-motion toggle. Serve the repo (npx -y serve -l 4174 ${REPO}) and check frames with Playwright (screenshot at 0, mid and end of each animation) and Read them. Quality bar: Stripe/Linear illustration motion — clean geometry, consistent stroke and radius, purposeful easing (cubic-bezier(.23,1,.32,1) and springs), staggered by 30-60 ms, durations 400-1400 ms per beat.
${RETURN}`

const [pricingR, copyR, scenesR] = await parallel([
  () => agent(pricingPrompt, { label: 'pricing strategist', phase: 'Prep' }),
  () => agent(copyPrompt, { label: 'copy editor', phase: 'Prep' }),
  () => agent(scenesPrompt, { label: 'motion illustrator', phase: 'Prep' }),
])
const PREP = `\nPrep reports:\n--- pricing ---\n${pricingR}\n--- copy ---\n${copyR}\n--- scenes ---\n${scenesR}\n
Source of truth now: copy/site.md (pages and words), copy/pricing.md + brand/PRICING.md (pricing), shared/scenes/ (animated scenes, see its README.md for the play contract).`

phase('Build')

const shellPrompt = `${CONTEXT}${PREP}
ROLE: Lead design engineer. You build the shared shell and the Home and Pricing pages; two other engineers will build Product and Agents pages on top of your shell right after you, so make the shell easy to reuse.
Load skills: design-taste-frontend (process + checker), emil-design-eng, svg-animations, impeccable.
1. Shell: rewrite site/styles.css (base, layout, type, buttons, nav, footer, section rhythm, scene frames, utilities) and site/main.js (nav dropdowns, mobile menu, scene player: IntersectionObserver adds "is-playing" to inlined scene SVGs; reduced-motion aware; pricing toggle). Nav: wordmark · Product ▾ (The Desk, Autonomy, Trust — each with a one-line description and a tiny agent-colour glyph) · Agents ▾ (Overview + six agents with avatar) · Pricing · "Try the demo" (orange, auto width). One-level dropdowns, keyboard and screen-reader accessible (button with aria-expanded, Esc closes, focus returns), hover-intent on desktop, full-screen sheet on mobile. Footer with the page tree and the concept note. Document the shell in site/SHELL.md: the exact HTML of nav/footer to paste (with a {root} prefix rule for pages in subfolders: "../"), page template, CSS class vocabulary, how to inline a scene. Each page links shared/tokens.css, shared/agents/agents-motion.css if needed, site/styles.css, site/main.js with the right relative prefix.
2. index.html: rebuilt from copy/site.md within its word budget. Hero = the hero-team scene large, headline, one line, two CTAs. No screenshots. Sections breathe; each section is headline + one line + its scene. Remove everything not in the new copy.
3. pricing.html from copy/pricing.md: monthly/annual toggle (accessible radio group, prices animate), 3 plan cards (agents shown as their avatars stacked, the middle one recommended without a shouty badge), Enterprise strip, "hire one more agent" row with the 3 add-on agents, a compact comparison table (sticky header, readable at 375 via horizontal scroll inside its own container only), FAQ with native <details>, the illustrative-pricing note.
4. agents.html at root → redirect to agents/.
5. Old site assets no longer referenced (inline example cards, product images links on the site) must be gone from these pages. Do not delete site/img/product.
Verify in a real browser (serve ${REPO} on port 4175): 1440 and 375 screenshots of index and pricing, console clean, nav works by keyboard, no horizontal scroll. Iterate until excellent.
${RETURN}`

const shellR = await agent(shellPrompt, { label: 'shell + home + pricing', phase: 'Build' })
const SHELL = `\nShell report:\n${shellR}\nRead site/SHELL.md and copy the nav/footer exactly; put page-specific CSS in your own file (named below), never edit site/styles.css or site/main.js — if you truly need a shared change, describe it in your report instead.`

const productPrompt = `${CONTEXT}${PREP}${SHELL}
ROLE: Design engineer for the three Product pages: product/desk.html, product/autonomy.html, product/trust.html (page CSS in site/product.css). Load skills: design-taste-frontend, svg-animations, emil-design-eng.
Follow copy/site.md exactly within word budgets. Each page: a short hero (headline, one line, a large scene), then 3-4 sections alternating scene and text, each section = headline + one sentence + scene. Desk uses brief, desk-triage, desk-batch, focus feel; Autonomy uses autonomy-dial (make this one INTERACTIVE: a real accessible segmented control Suggest/Draft/Act for 3 sample actions that drives the scene's state), promotion, locked; Trust uses explain, handoff, undo, playbook, claire. End each page with a link to the next Product page and the demo CTA. No screenshots, no rebuilt UI.
Verify in a real browser (serve ${REPO} on port 4176) at 1440 and 375, console clean, scenes play on scroll and respect reduced motion. Iterate until excellent.
${RETURN}`

const agentsPrompt = `${CONTEXT}${PREP}${SHELL}
ROLE: Design engineer for the Agents pages: agents/index.html and agents/nova.html, atlas.html, iris.html, echo.html, sage.html, juno.html (page CSS in site/agents.css). Load skills: design-taste-frontend, svg-animations, emil-design-eng.
Follow copy/site.md exactly within word budgets (overview ≤ 180, each agent ≤ 220 words).
Overview: the six as a lively grid of characters (idle loops, hover = blue border and the character reacts: wave pose from shared/agents), name, 4-word role; Claire noted as the human who approves.
Each agent page, one template, tinted by the agent's colour (wash backgrounds, ink for headings on wash, never the colour for body text): hero with the character in pose + the agent's signature scene + one-line intro and their signature line in their voice; "while you sleep" 3 short items; autonomy defaults as a compact list (action · Suggest/Draft/Act shown as a small static segmented indicator, the locked one with a padlock under "Always yours"); one relevant scene from shared/scenes (Nova: promotion or desk-batch, Atlas: plan, Iris: brief, Echo: signal/handoff, Sage: campaign, Juno: clip); previous/next agent and a sub-nav strip of the six avatars. No screenshots, no rebuilt UI cards, no long paragraphs.
Verify in a real browser (serve ${REPO} on port 4177) at 1440 and 375 for the overview and two agent pages, console clean. Iterate until excellent.
${RETURN}`

const [productR, agentsR] = await parallel([
  () => agent(productPrompt, { label: 'product pages', phase: 'Build' }),
  () => agent(agentsPrompt, { label: 'agent pages', phase: 'Build' }),
])

phase('Review')
const criticR = await agent(`${CONTEXT}
Build reports:\n--- shell ---\n${shellR}\n--- product ---\n${productR}\n--- agents ---\n${agentsR}\n
ROLE: Ruthless critic who fixes. Load skills: design-taste-frontend (checker + finish gate), better-interface, svg-animations.
Serve ${REPO} (port 4178) and review EVERY page in a real browser at 1440, 768 and 375: count visible words per page against the budgets (script it) and cut anything over; no screenshot or rebuilt UI left anywhere (grep for site/img/product and for leftover v1 classes); nav dropdowns by mouse, keyboard and on mobile; every link resolves (script a link check over all pages, including relative prefixes in subfolders); console clean; no horizontal scroll; scenes play on scroll, don't fight each other, rest when done, reduced-motion shows readable end states; consistency of spacing/type between pages built by different engineers (shared changes requested in reports: apply them in site/styles.css / site/main.js); Matt's rules (grep CSS for text-transform: uppercase, border-left accents, width:100% buttons, blue on non-interactive). Delete dead CSS/JS from v1 that nothing uses. Fix everything, re-check. Save final screenshots to ${REPO}/campaign/png/site/<page>-<width>.png (replace old site-* screenshots).
${RETURN}`, { label: 'site critic', phase: 'Review' })

return { pricingR, copyR, scenesR, shellR, productR, agentsR, criticR }

```

## Site v3: full SaaS sales site

v2 was too simplistic. Word ranges per page (home 900-1,100), 16-section home, enriched abstract schemes. Six agents: SaaS copywriter, scheme illustrator → home + pricing, product pages, agent pages → critic.

```js
export const meta = {
  name: 'deskmates-site-v3',
  description: 'Rebuild the Agorapulse v2 site as a full SaaS sales site: rich copy, enriched animated scenes, full product/agent/pricing pages',
  phases: [
    { title: 'Prep', detail: 'full sales copy deck, enriched scene library' },
    { title: 'Build', detail: 'home + pricing, product pages, agent pages in parallel' },
    { title: 'Review', detail: 'browser critic fixes everything' },
  ],
}

const REPO = '/Users/matthieu.bousendorfer/code/agorapulse-v2'
const PROTO = '/Users/matthieu.bousendorfer/code/protopulse/.claude/worktrees/relaxed-mestorf-27a5e1'
const DEMO = 'https://mbousendorfer.github.io/protopulse/'

const CONTEXT = `
You are building v3 of the marketing website for **Agorapulse v2** (a 2028 product concept: a social media management SaaS run by six AI agents — Nova/Inbox peony, Atlas/Publishing tangerine, Iris/Insights violet, Echo/Listening cyan, Sage/Strategy lime, Juno/Video emerald — plus Claire, the human Head of Brand who approves). Work ONLY in ${REPO}. Do not commit. Read-only references: the prototype spec ${PROTO}/PROMPT.md (French; §3 principles, §4 agents with their full action tables and guardrails, §6 screens, §6.11 onboarding) and ${PROTO}/README.md, and the live demo ${DEMO}.

History, so you don't repeat it:
- v1 was too wordy (~2,000 words per page, long paragraphs) and too literal (screenshots, product UI rebuilt in HTML).
- v2 overcorrected: ~350 words, one sentence and one small scene per section. Matt's verdict: "far TOO simplistic. It's still a SaaS sales page."
- v3 target (decided): **a complete, credible SaaS sales site** — the density of linear.app / attio.com / sprout social pages: scannable (headline + one sentence + 3-4 concrete bullets per feature block), but with real substance: what it does, how, for whom, what control you keep, how much it costs. Visuals: **enriched abstract animated SVG schemes** — larger, more detailed, more layers than v2's scenes, still abstract (skeleton cards, agent colours and characters, real short labels where they help understanding), NO screenshots, NO pixel-faithful rebuilt UI.

What exists and stays: brand/BRAND.md, brand/MESSAGING.md, brand/AGENTS.md, brand/PRICING.md, copy/pricing.md, shared/tokens.css, shared/agents/ (characters), shared/scenes/ (22 v2 scenes + README with the play contract: add class "is-playing" to an inlined svg), site/SHELL.md + site/styles.css + site/main.js (nav: Product ▾ · Agents ▾ · Pricing · Try the demo; footer; scene player), index.html and pricing.html (v2, to be enriched). Product and agent pages were not built yet (or are partial: overwrite them).

Page tree (relative links only; deploys to https://mbousendorfer.github.io/deskmates/ — never write "agorapulse-v2" in a URL): index.html · product/desk.html · product/autonomy.html · product/trust.html · agents/index.html · agents/{nova,atlas,iris,echo,sage,juno}.html · pricing.html · agents.html (redirect to agents/).
Word RANGES (visible text, excluding nav/footer) — hit the range, not just the ceiling: Home 900-1,100 · each Product page 600-800 · Agents overview 300-400 · each agent page 400-500 · Pricing 700-900 (incl. comparison table and FAQ).

Rules: ink grey-80→grey-100 only, hairlines grey-20, electric blue only for interactive things, orange for the primary CTA, no uppercase labels, no side accent bars, buttons never full width, card hover = blue border, every metric named in text, English, plain copy without AI-slop phrasing. No fake logos, testimonials or market stats: social proof comes from the Fernway demo workspace, labelled as such ("In the Fernway demo workspace: 275 of 303 messages a week ran on their own"). Pricing is labelled illustrative for a 2028 concept. Footer keeps "Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand."
`
const RETURN = `Your final message is your return value: a short report (max 20 lines): files created/changed, word counts per page, anything not done and why.`

const HOME = `
Home structure (copy and scenes must follow it):
1. Hero — headline, subline, CTAs "Try the live demo" (orange) + "See pricing", small line "14-day trial · full team · no card" (match copy/pricing.md); large hero scheme: an abstract Desk with the six agents around it, items flowing in, most absorbed by agents, three landing in "Needs you".
2. Works with — the 8 connected channels as icons (Instagram, TikTok, LinkedIn, Facebook, YouTube, X, Google Reviews, Trustpilot), names in title/aria-label.
3. The problem — "your morning is eight tabs": before/after scheme (a tool with an AI button everywhere vs a team that brings you three decisions), 3 short pain points.
4. Meet the team — six agent cards: character, name, department, 1-line job, 3 things they handle, default autonomy summary ("6 actions · 3 on their own"), link to their page. Claire as the human approver.
5-9. Five feature blocks, alternating sides, each = eyebrow-free headline + one sentence + 3-4 concrete bullets + scheme + "Learn more" link:
   5 The Desk (brief before your day, Needs you / Worth a look / Good news, batches with one Undo, Focus mode with keyboard).
   6 Autonomy you set per action (Suggest/Draft/Act interactive control, locked actions, promotion requests with evidence, stepping back after undos).
   7 Every action explained and undoable (why, Playbook rule, confidence, sources; Undo window; activity log; handoffs between agents).
   8 Approve plans, not posts (Atlas's weekly plan "12 of 14", Sage's campaigns with targets and trajectory, Ideas with evidence).
   9 Every department covered — a 6-tile grid: Inbox (Nova), Publishing (Atlas), Insights (Iris), Listening (Echo), Strategy (Sage), Video (Juno), each with 2 bullets and a mini scheme.
10. How it works — 4 steps from onboarding: connect your profiles · the Playbook learns your voice from your last 200 posts · choose Cautious / Balanced / Autonomous · your first Desk tomorrow at 07:00.
11. From the Fernway demo — 4 named numbers from the seed data (e.g. 275 of 303 messages a week handled alone, 46 of 50 complaint replies approved unchanged, a 14-post weekly plan approved in one click, 10 minutes for the morning), clearly labelled demo.
12. Built for your role — Social media lead / Head of brand (approvals, escalations, nothing sensitive goes out behind your back) / small team (Léo and Yanis get their assignments).
13. Control and governance — guardrails, escalation rules to Claire, locked actions, brand Playbook, roles, data stays yours; a compact checklist.
14. Pricing teaser — the 3 plans in one line each with price and team, link to pricing.
15. FAQ — 8 questions (trust, voice, mistakes, jobs, which networks, data, trial, existing Agorapulse users).
16. Final CTA.
`

phase('Prep')

const copyPrompt = `${CONTEXT}${HOME}
ROLE: Senior SaaS copywriter. Rewrite ${REPO}/copy/site.md for v3 (pricing copy: enrich ${REPO}/copy/pricing.md to its 700-900 range — fuller comparison table by capability and agent, 8 FAQ — keeping brand/PRICING.md numbers). Load skills: agorapulse-product, ux-copy, stop-slop (apply it, then re-read once more).
Mine v1 material (git is uncommitted, so read the current copy/site.md AND the v1 index.html/agents.html text if still present, plus brand/MESSAGING.md and AGENTS.md) and PROMPT.md §4 for concrete, true product details (real action names, guardrails, numbers). Every bullet must be concrete and specific to this product (names an action, a limit, a screen, a number), never generic SaaS filler.
Structure:
- Home: exactly the 16 sections above.
- Product pages (desk, autonomy, trust): hero (headline + 2 sentences + CTA), 5-6 feature sections (headline, sentence, 3-4 bullets, scheme description), a "details" grid of 6 small items (keyboard shortcuts, batches, snooze, Ask Claire…), 3 FAQ, next page link + CTA.
- Agents overview: intro, the six with job + 3 bullets each, how they hand off (Echo → Atlas → you), Claire, CTA.
- Each agent page: hero (intro + signature line in their voice), "What <name> handles" (4-5 bullets), "A day with <name>" (5 timestamped moments from the Fernway demo), autonomy table: every action from PROMPT.md §4 with its risk and default level (Suggest/Draft/Act, locked ones under "Always yours" with the reason), guardrails (3-4), "Works with" (handoffs to other agents), CTA.
For every section, give: headline, body, bullets, and a one-line description of its scheme (which shared/scenes file, or a NEW scheme name and what it shows). Put the word count per page at the top, within the ranges.
${RETURN}`

const scenesPrompt = `${CONTEXT}${HOME}
ROLE: Motion illustrator. Load svg-animations first and follow it. Read shared/scenes/README.md and every existing scene.
The v2 scenes are too small and too thin for a sales site. Enrich them into **feature-grade schemes**: larger canvas (most around 640×480 or 720×520, hero ~1200×720), more layers and depth (a skeleton app frame or panel with several cards, statuses, agent avatars, counters, short real labels where they help — e.g. "Needs you 3", "Worth a look", "Good news", "Send 4 ready", "Undo · 9 min left", "Approve plan (12 of 14)", "Suggest · Draft · Act", "Why you're seeing this", "Playbook rule", "Confidence 92"), multi-beat animation telling a small story (3-5 beats, 4-8 s), then resting or looping gently. Still abstract: grey bars for body text, no pixel-faithful UI, no screenshots.
Keep the play contract (class "is-playing", reduced-motion end state, prefixed ids, token CSS vars with hex fallbacks). Update in place the existing scenes used by the new structure and ADD these: hero-desk (big hero), before-after, networks (8 channel glyphs orbiting/connecting), departments (6 mini tiles, can be 6 small symbols in one file or 6 files dept-<agent>.svg), how-it-works (4 linked steps, or 4 files step-1..4), roles, governance (guardrail/lock/escalation/log), focus-mode, ideas (cards with evidence chips), and one larger "day" scheme per agent for agent page heros (agent-<id>-day.svg, the character at work in their department).
Update shared/scenes/README.md (file, viewBox, labels, beats, intended section) and shared/scenes/index.html. Serve ${REPO} (port 4174), capture frames at beat points with Playwright and Read them; iterate until they are rich, crisp and coherent with each other (same frame style, radius, stroke, type size, easing). Quality bar: Stripe / Linear / Attio feature illustrations.
${RETURN}`

const [copyR, scenesR] = await parallel([
  () => agent(copyPrompt, { label: 'SaaS copywriter', phase: 'Prep' }),
  () => agent(scenesPrompt, { label: 'scheme illustrator', phase: 'Prep' }),
])

const PREP = `\nPrep reports:\n--- copy ---\n${copyR}\n--- schemes ---\n${scenesR}\n
Sources of truth: copy/site.md, copy/pricing.md, shared/scenes/ (README for files and play contract), site/SHELL.md (paste nav/footer exactly, {root} prefix "../" in subfolders).
Shared files rule: you may NOT edit site/styles.css or site/main.js (three engineers work in parallel). Put your page CSS/JS in your own files (named in your role). If something must be shared, write it in your report; the critic merges it.`

const BUILD_SKILLS = `Load skills: design-taste-frontend (process + checker), svg-animations, emil-design-eng, impeccable.`
const VERIFY = (port, pages) => `Verify in a real browser (serve ${REPO} on port ${port}): screenshots at 1440 and 375 for ${pages}; Read them and judge honestly against linear.app / attio.com; console clean; no horizontal scroll; schemes play on scroll and rest; count visible words per page (script it) and land inside the range. Iterate until excellent.`

phase('Build')
const [homeR, productR, agentsR] = await parallel([
  () => agent(`${CONTEXT}${HOME}${PREP}
ROLE: Lead design engineer for index.html and pricing.html (CSS in site/home.css and site/pricing.css; JS in site/home.js if needed). ${BUILD_SKILLS}
Rebuild index.html to the 16-section structure from copy/site.md, with rhythm: alternate canvas/white sections, one navy section max (e.g. Control and governance or the demo numbers), the hero scheme large and above the fold at 1440×900, feature blocks with schemes at real size (not thumbnails), bullets with small agent-coloured glyphs, the team as rich cards, the interactive Suggest/Draft/Act control in the autonomy block driving its scheme, FAQ with native <details>.
Rebuild pricing.html from copy/pricing.md: monthly/annual toggle (accessible radio group), 3 plan cards with agent avatars and capacity in plain words, Enterprise strip, hire-one-more-agent row, full comparison table grouped by Team / Agents / Control / Support (sticky header, scroll inside its own container on mobile), 8 FAQ, illustrative-pricing note.
${VERIFY(4175, 'index.html and pricing.html')}
${RETURN}`, { label: 'home + pricing', phase: 'Build' }),
  () => agent(`${CONTEXT}${PREP}
ROLE: Design engineer for product/desk.html, product/autonomy.html, product/trust.html (CSS in site/product.css, JS in site/product.js). ${BUILD_SKILLS}
One template for the three: hero (headline, 2 sentences, CTA, big scheme), 5-6 feature sections alternating scheme/text with bullets, a 6-item details grid with small icons, 3 FAQ, next-page card + CTA. Autonomy page: a real interactive Suggest/Draft/Act control for 3 sample actions driving its scheme; a full "what each level does" comparison. Trust page: an explain anatomy (why / rule / confidence / sources), undo window, activity log, escalation to Claire.
${VERIFY(4176, 'the three product pages')}
${RETURN}`, { label: 'product pages', phase: 'Build' }),
  () => agent(`${CONTEXT}${PREP}
ROLE: Design engineer for agents/index.html and the six agent pages (CSS in site/agents.css, JS in site/agents.js). ${BUILD_SKILLS}
Overview: lively grid of the six characters (idle loops, hover = blue border + wave pose), job and 3 bullets each, a handoff scheme, Claire, CTA.
Agent page template, tinted by the agent colour (washes for backgrounds, ink for headings on wash, never the colour for body text): hero with agent-<id>-day scheme + signature line; "What <name> handles"; "A day with <name>" as a vertical timeline with times; the full autonomy table (action · risk · default level as a small static Suggest/Draft/Act indicator; "Always yours" group with padlock and reason); guardrails; "Works with" with the other agents' avatars; prev/next agent and a strip of the six avatars; CTA.
${VERIFY(4177, 'the overview and two agent pages')}
${RETURN}`, { label: 'agent pages', phase: 'Build' }),
])

phase('Review')
const criticR = await agent(`${CONTEXT}
Build reports:\n--- home+pricing ---\n${homeR}\n--- product ---\n${productR}\n--- agents ---\n${agentsR}\n
ROLE: Ruthless critic who fixes. Load skills: design-taste-frontend (checker + finish gate), better-interface, svg-animations.
Serve ${REPO} (port 4178). For EVERY page at 1440, 768 and 375: word count inside its range (script it); does it read as a credible, complete SaaS sales site (not a teaser, not a manual)? Apply the shared CSS/JS changes requested in the reports into site/styles.css / site/main.js and remove duplicated rules from page files; unify spacing, type scale, section rhythm and scheme framing across pages built by three engineers; nav dropdowns by mouse/keyboard/mobile; link check over all pages (script it, incl. ../ prefixes); console clean; no horizontal scroll; schemes play on scroll and don't fight each other; reduced-motion; Matt's rules (grep CSS for text-transform: uppercase, border-left accents, width:100% buttons, blue on non-interactive); no screenshot anywhere (grep site/img/product in HTML); delete dead v1/v2 CSS/JS and unused scenes. Fix everything, re-check. Save final screenshots to ${REPO}/campaign/png/site/<page>-<width>.png (replace older ones).
${RETURN}`, { label: 'site critic', phase: 'Review' })

return { copyR, scenesR, homeR, productR, agentsR, criticR }

```

## Brand v2: brandbook first, everything derives

Agents become geometric marks (SaaS B2B/B2C, not cartoon). Brand director writes the brandbook (/brandbook/ + PDF, templates); schemes, site v3, four social families, display/OOH/email and films are rebuilt from it; site critic and brand guardian audit. Supersedes the v3 run.

```js
export const meta = {
  name: 'deskmates-brand-v2',
  description: 'Brandbook first (geometric agent marks, SaaS tone), then site v3, social, display/OOH/email and films all derived from it, then audit',
  phases: [
    { title: 'Brand', detail: 'brand director: identity system, agent marks, tokens, brandbook' },
    { title: 'Schemes', detail: 'scheme library rebuilt on the brandbook' },
    { title: 'Derive', detail: 'site pages, social families, display/OOH/email, launch films' },
    { title: 'Audit', detail: 'site critic, brand guardian (conformity, gallery, brandbook examples, PDF)' },
  ],
}

const REPO = '/Users/matthieu.bousendorfer/code/agorapulse-v2'
const PROTO = '/Users/matthieu.bousendorfer/code/protopulse/.claude/worktrees/relaxed-mestorf-27a5e1'
const DEMO = 'https://mbousendorfer.github.io/protopulse/'

const CONTEXT = `
Project: go-to-market for **Agorapulse v2**, a 2028 product concept — a social media management SaaS run by six AI agents, each owning a department: Nova (Inbox/community, peony #CC2878), Atlas (Publishing, tangerine #DC6A30), Iris (Insights, violet #8A62CC), Echo (Listening, cyan #12AABA), Sage (Strategy, lime #42B85A), Juno (Video, emerald #12A87A); Claire is the human Head of Brand who approves. Product truth: ${PROTO}/PROMPT.md (French; §3 principles, §4 agents/actions/guardrails, §6 screens, §10 visual direction) and ${PROTO}/README.md; live demo ${DEMO}. Work ONLY in ${REPO}; do not commit; never modify ${PROTO}.

Matt (design lead) decisions that govern everything:
- **The brandbook is the single source of truth.** Once it exists, EVERYTHING derives from it: website, product UI guidance, launch films, emails, display, OOH, social. No asset may invent its own colours, type, marks, layouts or tone; if the brandbook lacks something you need, add it to the brandbook (brand/BRAND.md + the relevant brandbook page) in the same style and say so in your report.
- **Less cartoon, SaaS B2B/B2C mood.** The v1 agent characters (round bodies, eyes, smiles, poses) read as childish. Agents become **geometric marks**, logo-like, no faces/limbs: Nova = speech bubble, Atlas = trajectory/paper-plane path, Iris = lens, Echo = concentric waves, Sage = leaf, Juno = frame/play. Personality comes from colour, voice and motion. Reference feel: Linear, Notion AI, Intercom Fin, Attio, Stripe.
- Website v3 = a complete SaaS sales site (copy already written in copy/site.md and copy/pricing.md, word ranges per page: Home 900-1,100, Product pages 600-800, Agents overview 300-400, each agent page 400-500, Pricing 700-900), visuals = enriched **abstract animated schemes** (no screenshots, no pixel-faithful UI).
- Social goes beyond agent cards: product & features, education & opinion, data & story (Fernway demo), events & community. Reuse the animated schemes.
- English. No fake logos/testimonials/market stats; numbers only from the Fernway demo, labelled as demo; pricing labelled illustrative for a 2028 concept. Footer/legal line: "Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand."
- Matt's UI rules (you have his CLAUDE.md): ink grey-80→grey-100, hairlines grey-20, electric blue only for interactive things, orange for primary CTA / AI spotlight, no uppercase labels, no side accent bars, buttons never full width, card hover = blue border, no nested elevation, every metric named in text, networks as icons.
- Deploys to https://mbousendorfer.github.io/deskmates/ (the repo root is the site root; relative paths only; never "agorapulse-v2" in a URL).
`
const RETURN = `Your final message is your return value: a short report (max 20 lines): files created/changed, brandbook additions you made, anything not done and why.`
const BB = `
The brandbook (READ it first, follow it exactly): brand/BRAND.md (rules) and brandbook/ (the published guide: pages, tokens, marks, templates), shared/tokens.css, shared/marks/ (agent marks + README), brandbook templates for your medium.`

// ---------- Brand ----------
phase('Brand')
const brandR = await agent(`${CONTEXT}
ROLE: Brand director. Take the brand to the next level and write the brandbook everything else will be built from. Load skills: design-guidelines (exact ADS tokens; Agorapulse foundations), frontend-design, svg-animations, design-taste-frontend (for the brandbook pages), stop-slop (for its prose).
Inputs: current brand/BRAND.md, brand/MESSAGING.md, brand/AGENTS.md, brand/PRICING.md, shared/tokens.css, shared/agents/ (v1 characters to retire), shared/scenes/ (schemes), copy/*.md, campaign/ (v1 assets, to see what must change), agorapulse.com and archie.app (fetch them for the parent brand's foundations).

1. Identity system (write brand/BRAND.md v2, replacing v1): brand idea in one line; voice (and each agent's voice nuance, from AGENTS.md, adult and precise); colour (ADS neutrals + orange + electric blue roles; the six agent colours with wash/ink/on-dark variants and contrast ratios; one navy surface; data-viz palette); typography (family, web and print scales, display settings, numerals); wordmark usage ("agorapulse" + v2 lockup, clear space, minimum sizes, on light/dark/agent colour; never invent a new symbol for Agorapulse itself); **agent marks** (construction grid, stroke/fill rules, sizes 16 → 512, mark + name lockups, team lockup of six, on light/dark/wash, motion signature per agent ≤ 1.2 s, do/don't, explicitly: no faces, no limbs, no expressions); iconography; scheme/illustration system (frame, radius, layers, skeleton text, which real labels are allowed, motion beats); motion principles (durations, easings, stagger, reduced motion); layout grids for web (12-col), social (safe zones per format), display/OOH, email (600 px); photography: none, schemes instead; accessibility rules.
2. Build shared/marks/: <id>.svg for the six agents (+ claire.svg as a neutral human-approver glyph, not a face), each in variants: mark (colour), mark-on-dark, mono, wash-tile (mark on its wash square, rounded), lockup-<id>.svg (mark + name); team.svg (the six in a row and in a 3×2 grid); animated versions <id>-motion.svg (CSS, class "is-playing"); shared/marks/README.md; shared/marks/index.html contact sheet. Crisp geometry on a 24-unit grid, consistent stroke weight and corner radius, recognisable at 16 px. Render the sheet with Playwright and Read it; iterate until they look like a top-tier SaaS icon set.
3. Update shared/tokens.css (keep variable names that site/styles.css already uses where possible; add what's missing; document removals in BRAND.md).
4. Build the brandbook as a section of the site: brandbook/index.html plus pages brandbook/foundations.html (idea, voice, colour, type, wordmark), agents.html (marks, lockups, motion, voice per agent), schemes.html (illustration + motion system with live examples from shared/scenes — they will be rebuilt on your rules next, link them anyway), web.html (site patterns: nav, hero, feature block, cards, pricing card, FAQ, buttons, forms; page templates), product.html (how the brand lives in the product: relation to ADS, agent colour usage, autonomy control, cards, statuses — guidance only), marketing.html (display, OOH, email, launch film: templates with grids, type sizes, safe areas), social.html (template system for every family and format: LinkedIn/IG 1080×1350 carousel, 1080×1080, story 1080×1920, X 1600×900, LinkedIn cover 1128×191, YouTube banner 2560×1440, profile 400×400; caption voice; hashtag/handle rules). Each page shows live specimens built from tokens and marks, and REFERENCE TEMPLATES as HTML files other agents will copy: put them in brandbook/templates/ (social-carousel-slide.html, social-square.html, social-story.html, social-x.html, display-300x250.html, ooh-portrait.html, email-base.html, film-frame-16x9.html…), each fully on-brand with placeholder content. Leave a clearly marked "Examples" slot on each page that the brand guardian will fill with real outputs at the end.
5. Write brandbook/PROCESS.md: the rule "everything derives from the brandbook" and a conformity checklist (what an auditor checks per medium).
Verify brandbook pages in a real browser (serve ${REPO} on port 4170) at 1440 and 375; Read the screenshots; iterate to a Stripe/Linear-brand-site quality bar.
${RETURN}`, { label: 'brand director', phase: 'Brand' })

const BRAND = `\nBrand director report:\n${brandR}\n${BB}`

// ---------- Schemes ----------
phase('Schemes')
const scenesR = await agent(`${CONTEXT}${BRAND}
ROLE: Scheme illustrator. Load svg-animations and follow it. Rebuild the scheme library in shared/scenes/ strictly on brandbook/schemes.html and brand/BRAND.md: replace every v1 character with the agent marks from shared/marks/, apply the brandbook frame/radius/layers/label rules and motion beats. A previous illustrator was mid-way through enriching the schemes for the v3 site (some may already be larger/richer): keep what conforms, fix what doesn't, complete the set.
Required for the v3 site (copy/site.md names a scheme per section): hero-desk (large hero ~1200×720), desk-triage, desk-batch, brief, focus-mode, autonomy-dial, promotion, locked, handoff, undo, explain, playbook, plan, ideas, clip, signal, campaign, claire, before-after, networks (8 channel glyphs), departments (dept-<agent> ×6), how-it-works (step-1..4), roles, governance, agent-<id>-day ×6 for agent page heroes. Feature-grade: mostly 640×480 to 720×520, 3-5 beats over 4-8 s, rest or loop gently; play contract: class "is-playing", reduced-motion end state, prefixed ids, token CSS vars with hex fallbacks. Also export each scheme as a static PNG (end state, 2x) to shared/scenes/png/ via scripts/render.mjs for social/email/film reuse.
Update shared/scenes/README.md and index.html. Serve ${REPO} (port 4174), capture beat frames with Playwright, Read them, iterate until coherent and premium.
${RETURN}`, { label: 'scheme illustrator', phase: 'Schemes' })

const SCHEMES = `\nScheme illustrator report:\n${scenesR}\nSchemes: shared/scenes/ (README for files and play contract; static PNGs in shared/scenes/png/).`

// ---------- Derive ----------
phase('Derive')
const BUILD = `Load skills: design-taste-frontend (process + checker), svg-animations, emil-design-eng, impeccable.
Shared files rule: do NOT edit site/styles.css, site/main.js or anything in brandbook/ (others work in parallel). Page CSS/JS go in your own files (named below); shared needs go in your report. Paste nav/footer from site/SHELL.md (prefix "../" in subfolders) and update nav/footer only in your own pages. Remove every v1 character from your pages (use shared/marks). No screenshots.`
const VERIFY = (port, pages) => `Verify in a real browser (serve ${REPO} on port ${port}): 1440 and 375 screenshots of ${pages}, Read them and judge against brandbook/web.html and linear.app/attio.com; console clean; no horizontal scroll; schemes play on scroll and rest; visible word count inside the range (script it). Iterate until excellent.`

const derived = await parallel([
  () => agent(`${CONTEXT}${BRAND}${SCHEMES}
ROLE: Lead design engineer for index.html and pricing.html (CSS site/home.css, site/pricing.css; JS site/home.js if needed). ${BUILD}
Home = the 16 sections in copy/site.md, built with brandbook/web.html patterns: big hero-desk scheme above the fold at 1440×900, alternating section rhythm, one navy section max, feature blocks with schemes at real size and 3-4 bullets with agent-mark glyphs, the team as six rich cards with marks, an interactive Suggest/Draft/Act control driving the autonomy scheme, FAQ with native <details>. Pricing from copy/pricing.md: monthly/annual toggle (accessible radio group), 3 plans with agent marks, Enterprise strip, hire-one-more-agent row, full comparison table (sticky header, own horizontal scroll on mobile), 8 FAQ, illustrative note. Also update the shared nav/footer markup in site/SHELL.md if the brandbook changed it (you own SHELL.md).
${VERIFY(4175, 'index.html and pricing.html')}
${RETURN}`, { label: 'home + pricing', phase: 'Derive' }),
  () => agent(`${CONTEXT}${BRAND}${SCHEMES}
ROLE: Design engineer for product/desk.html, product/autonomy.html, product/trust.html (CSS site/product.css, JS site/product.js). ${BUILD}
From copy/site.md: hero (headline, 2 sentences, CTA, big scheme), 5-6 feature sections alternating with bullets, a 6-item details grid, 3 FAQ, next-page card + CTA. Autonomy: real interactive Suggest/Draft/Act control for 3 sample actions driving its scheme + a "what each level does" comparison. Trust: explain anatomy, undo window, activity log, escalation to Claire.
${VERIFY(4176, 'the three product pages')}
${RETURN}`, { label: 'product pages', phase: 'Derive' }),
  () => agent(`${CONTEXT}${BRAND}${SCHEMES}
ROLE: Design engineer for agents/index.html and agents/{nova,atlas,iris,echo,sage,juno}.html (CSS site/agents.css, JS site/agents.js); agents.html at root redirects to agents/. ${BUILD}
From copy/site.md. Overview: the six marks in a grid with their motion signature on hover/focus (blue border), job + 3 bullets each, handoff scheme, Claire, CTA. Agent page template tinted by the agent (wash backgrounds, ink headings on wash, never the colour for body text): hero with agent-<id>-day scheme + signature line; "What <name> handles"; "A day with <name>" timeline; full autonomy table (action · risk · default Suggest/Draft/Act as a small static indicator; "Always yours" group with padlock and reason); guardrails; "Works with" (other marks); prev/next + strip of six marks; CTA.
${VERIFY(4177, 'the overview and two agent pages')}
${RETURN}`, { label: 'agent pages', phase: 'Derive' }),
  () => agent(`${CONTEXT}${BRAND}${SCHEMES}
ROLE: Social designer A — families **Product & features** and **Data & story**. Load skills: frontend-design, svg-animations, stop-slop.
Write copy/social-product-data.md (captions in the brand voice, per post: network, format, caption, alt text, first comment if any). Build from brandbook/templates/ (copy, never restyle) in campaign/social/product/ and campaign/social/data/:
- Product & features: one post per feature (Desk, batches + Undo, autonomy levels, explain/sources, weekly plan "12 of 14", Playbook rule, Juno clips, Echo signal) as 1080×1350; a 8-slide "How Agorapulse v2 works" carousel; a "What's new" update template with 2 filled examples; 3 short animated posts (6-10 s, 1080×1350 MP4) recorded from schemes with Playwright recordVideo → ffmpeg H.264.
- Data & story: 4 demo-number posts (each number named and labelled "Fernway demo workspace"), a "A day with the team" 8-slide carousel (07:00 brief → evening), a before/after post, a "Spotted by Echo → drafted by Atlas → approved by Sam" handoff story carousel.
Render PNGs via scripts/render.mjs into campaign/png/social/product/ and campaign/png/social/data/ (manifest campaign/social/manifest-product-data.json). Read every PNG and frame; fix and re-render until premium and on-brand.
${RETURN}`, { label: 'social A: product + data', phase: 'Derive' }),
  () => agent(`${CONTEXT}${BRAND}${SCHEMES}
ROLE: Social designer B — families **Education & opinion**, **Events & community**, and the **agent series** redone on the new marks. Load skills: frontend-design, svg-animations, stop-slop.
Write copy/social-edu-events.md (captions, alt text). Build from brandbook/templates/ in campaign/social/education/, campaign/social/events/, campaign/social/agents/:
- Education & opinion: carousels "The autonomy ladder: Suggest, Draft, Act" (7 slides), "Why we don't ship autopilot" (6), "Your morning is eight tabs" (6), "A checklist before you let an agent reply" (6); 3 quote cards (lines from brand/MESSAGING.md, attributed to Agorapulse, never to fake people).
- Events & community: launch webinar announcement (square + story + LinkedIn event cover 1600×900), live demo countdown (3 days to go / tomorrow / today), AMA "Ask the team behind the agents", LinkedIn company cover 1128×191, YouTube banner 2560×1440 (safe area respected), profile avatar 400×400.
- Agent series: replace v1 character cards: 6 Instagram 1080×1350 agent posts + LinkedIn 8-slide "Meet the team" carousel + launch post 1200×1200, all on agent marks; delete the superseded v1 social HTML/PNGs (campaign/social/*.html at the root of that folder and their PNGs) once replaced.
Render via scripts/render.mjs into campaign/png/social/<family>/ (manifest campaign/social/manifest-edu-events.json). Read every PNG; fix and re-render.
${RETURN}`, { label: 'social B: education + events + agents', phase: 'Derive' }),
  () => agent(`${CONTEXT}${BRAND}${SCHEMES}
ROLE: Marketing production designer — rebuild display, OOH and emails on the brandbook (brandbook/marketing.html + templates). Load skills: frontend-design, svg-animations.
- campaign/display/: 300×250, 728×90, 160×600, 300×600, 970×250 static + HTML5 animated 300×250 and 728×90 (≤ 15 s, ≤ 3 loops, clickTag) — agent marks and schemes, no characters; static ≤ 150 KB at 1x.
- campaign/ooh/: digital portrait 1080×1920, six-sheet 1200×1800, billboard 1920×640 — ≤ 7 words, one idea each, marks/schemes huge.
- campaign/email/: the three emails (announcement, waitlist confirmation, meet Nova) rebuilt from brandbook/templates/email-base.html; PNG images exported from marks/schemes (no SVG in email), inline CSS, dark-mode safe, < 100 KB HTML, plain-text versions kept in sync.
Keep the lines from copy/campaign.md unless the brandbook voice requires changes (update the copy file if so). Re-render all PNG previews into campaign/png/ (display/, ooh/, email-*) via scripts/render.mjs; Read every one; fix until premium. Delete v1 assets you replaced.
${RETURN}`, { label: 'display + OOH + email', phase: 'Derive' }),
  () => agent(`${CONTEXT}${BRAND}${SCHEMES}
ROLE: Motion designer — rebuild the launch films in the Remotion project campaign/video/ on the brandbook (brandbook/marketing.html film section + templates/film-frame-16x9.html, motion principles, agent mark motion signatures). Load remotion-best-practices and svg-animations.
Replace every character with the agent marks (as React components animating their signature motion), port the schemes as React components or animated layers, keep the script/shot list in copy/campaign.md (adapt shots that depended on characters; update the copy file), keep music and captions. Feel: premium SaaS launch film (Linear/Stripe/Apple-keynote restraint), not cartoon.
Render campaign/video/out/launch-16x9.mp4 (1920×1080, ~40 s) and launch-9x16.mp4 (1080×1920), posters, each < 25 MB; ffprobe both; extract ~10 frames each and Read them; fix and re-render.
${RETURN}`, { label: 'launch films', phase: 'Derive' }),
])
const [homeR, productR, agentsR, socialAR, socialBR, mktR, filmR] = derived

// ---------- Audit ----------
phase('Audit')
const [siteCriticR, guardianR] = await parallel([
  () => agent(`${CONTEXT}${BB}
Reports:\n--- home+pricing ---\n${homeR}\n--- product ---\n${productR}\n--- agents ---\n${agentsR}\n
ROLE: Site critic who fixes. Load design-taste-frontend (checker + finish gate), better-interface, svg-animations.
Serve ${REPO} (port 4178). For EVERY site page (not brandbook/) at 1440, 768, 375: conformity to brandbook/web.html and BRAND.md; word count inside range (script it); credible complete SaaS sales site; merge the shared CSS/JS requests from the reports into site/styles.css / site/main.js and remove duplicates from page files; unify spacing, type and section rhythm across the three engineers' pages; nav/footer identical everywhere; nav dropdowns by mouse, keyboard, mobile; link check over all pages incl. ../ prefixes (script it); console clean; no horizontal scroll; schemes play and rest, reduced motion; Matt's rules (grep CSS); no v1 characters (grep shared/agents) and no screenshots (grep site/img/product) on site pages; delete dead CSS/JS. Fix everything. Save screenshots to campaign/png/site/<page>-<width>.png (replace old ones).
${RETURN}`, { label: 'site critic', phase: 'Audit' }),
  () => agent(`${CONTEXT}${BB}
Reports:\n--- social A ---\n${socialAR}\n--- social B ---\n${socialBR}\n--- display/OOH/email ---\n${mktR}\n--- films ---\n${filmR}\n
ROLE: Brand guardian. Load design-taste-frontend, svg-animations, stop-slop.
1. Audit EVERY campaign asset (all PNGs in campaign/png, social HTML, display HTML5, emails, both MP4s via extracted frames, social MP4s) against brandbook/PROCESS.md's checklist and BRAND.md: marks (no characters left anywhere in campaign/), colours, type, wordmark, safe zones, legibility, voice, claims labelled. Fix at the source and re-render. Delete superseded v1 files; if shared/agents/ is no longer referenced anywhere (grep the whole repo except brand docs), delete it.
2. Rebuild campaign/index.html as a gallery grouped by family (Social: Agents / Product & features / Data & story / Education & opinion / Events & community; Display; OOH; Email; Film) with names, sizes, captions and downloads, videos inline; follows brandbook/web.html.
3. Fill the "Examples" slots of every brandbook page with the real outputs (site screenshots in campaign/png/site if present, social, display, OOH, email, film frames), linking to the gallery.
4. Export the brandbook to brandbook/agorapulse-v2-brandbook.pdf (Playwright page.pdf, A4 landscape or 16:9, one section per page, print CSS in brandbook/ only, schemes in end state) and link it from brandbook/index.html. Read a few PDF pages (render them to PNG) to check.
${RETURN}`, { label: 'brand guardian', phase: 'Audit' }),
])

return { brandR, scenesR, homeR, productR, agentsR, socialAR, socialBR, mktR, filmR, siteCriticR, guardianR }

```
