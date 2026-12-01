# Product captures

Real screens from the live prototype (https://mbousendorfer.github.io/protopulse/), Fernway demo workspace, Day 30.
Captured at 1440x900 CSS px, 2x (2880x1800 full screens). Regenerate: `node scripts/capture-product.mjs [name ...]`.
Each shot has a .png (lossless master) and a .webp (q86, use this on the web). Crops are element bounding boxes at pad 0
(Web v4: the card's own border is the edge), clipped to the viewport. Re-shot on 1 December 2026: the prototype now draws
agents as their geometric marks (no faces) and its rail already says "agorapulse v2 · Fernway demo"; nothing is edited.

On the site: `<figure class="shot" style="--w:<png width / 2>">` (see site/styles.css). Add `shot--crop` only when the crop
has its own card border: desk-batch, autonomy, plan-review, insights-report, strategy-campaign, video-clips,
promotion-request, focus-mode, desk-brief, desk-detail, desk-detail-creator, playbook-rules. The others (inbox-stack, calendar-week,
listening-benchmark, ideas-panel, desk-tabs, chat, activity) keep the frame border.

Numbers as captured on 1 December (quote these, not older decks): the Desk says Need you 18 (3 urgent), Handled alone 231;
Nova's Autonomy card says 478 of 526 messages a week run on their own; the promotion request says 46 of 50 complaint
replies approved without changes; the plan says 14 posts on 5 networks, Approve plan (14 of 14); Activity counts 88 done
alone, 34 your decisions, 1 undone.

New in this round: desk-brief (greeting card + agent row, crop 1136 × 177), desk-tabs (tab row + Your call list,
1136 × 626), desk-detail (detail panel, 720 × 580), playbook-rules (Agents > Shared rules > Rules, 1136 × 619; the
prototype shows no "Learned from your edit" line). The sizes in the table below predate the pad-0 re-shoot; read the png.

| File | Shows | Size (px, png / webp) | Best use |
|---|---|---|---|
| desk.png / .webp | The Desk: greeting stats, per-agent counts, Needs you list, detail of the PFAS press question with sources, confidence and 3 options | 2880x1800, 593 KB / 255 KB | Hero |
| desk-crop.png / .webp | Crop: Needs you list + detail panel | 2304x1184, 372 KB / 173 KB | Feature section detail, social, video zoom |
| desk-detail-creator.png / -crop | The Desk with Echo's item open: a creator with 84k followers keeps posting the Ridge, creators above 50k always go to you, 80% confident, 3 numbered options (crop 720 × 408, pad 0, card border) | 2880x1800 / 1440x816 | The Desk page's one-item chapter |
| desk-batch.png / .webp | Desk with a batch open: "6 replies Nova drafted", 4 of 6 selected, "Send 4 selected", 2 passages to check | 2880x1800, 608 KB / 241 KB | Feature: batching |
| desk-batch-crop.png / .webp | Crop: Batch detail panel | 1472x1112, 211 KB / 81 KB | Feature section detail, social, video zoom |
| promotion-request.png / .webp | Desk card "Nova wants to answer complaints on her own" with evidence (46 of 50 approved), Allow / Try for a week / Not yet | 2880x1800, 549 KB / 233 KB | Feature: trust and promotion |
| promotion-request-crop.png / .webp | Crop: Promotion request detail panel | 1472x1024, 150 KB / 75 KB | Feature section detail, social, video zoom |
| focus-mode.png / .webp | Focus mode (F on the Desk): one card at a time, 1 of 18, keyboard hints | 2880x1800, 456 KB / 192 KB | Feature: the morning in 10 minutes, video |
| focus-mode-crop.png / .webp | Crop: Focus card | 1552x1612, 225 KB / 109 KB | Feature section detail, social, video zoom |
| inbox-stack.png / .webp | Inbox Needs you pile: @theo.wild creator request, "Your call" reason, Take over / Ask Claire, "Send all 5 ready" | 2880x1800, 309 KB / 121 KB | Feature: Inbox, social |
| inbox-stack-crop.png / .webp | Crop: Inbox stack card with nav | 1792x766, 114 KB / 47 KB | Feature section detail, social, video zoom |
| ideas-panel.png / .webp | Publishing Ideas with the idea panel open: "Why Atlas suggests this", 6.4% engagement source, Instagram preview, Schedule | 2880x1800, 417 KB / 165 KB | Feature: explainability |
| ideas-panel-crop.png / .webp | Crop: Idea panel with "Why Atlas suggests this" | 1232x1368, 143 KB / 64 KB | Feature section detail, social, video zoom |
| plan-review.png / .webp | Plan review: week of 1 December, Trail Week, 14 posts on 5 networks, network coverage, "What changes if you approve now", Approve plan | 2880x1800, 395 KB / 162 KB | Feature: approve a plan, not 40 posts |
| plan-review-crop.png / .webp | Crop: Plan head: 7-day grid, coverage, what changes | 2304x930, 180 KB / 78 KB | Feature section detail, social, video zoom |
| calendar-week.png / .webp | Publishing calendar, week 24 to 30 Nov, posts per day with network icons, Needs you and Draft states | 2880x1800, 514 KB / 223 KB | Feature: publishing, video b-roll |
| calendar-week-crop.png / .webp | Crop: Week grid | 2304x1102, 343 KB / 161 KB | Feature section detail, social, video zoom |
| autonomy.png / .webp | Nova agent page: promotion request above the Autonomy card with Suggest / Draft / Act per action, Low and Medium risk | 2880x1800, 376 KB / 160 KB | Feature: autonomy setting |
| autonomy-crop.png / .webp | Crop: Autonomy card (Suggest / Draft / Act) | 2304x1238, 190 KB / 80 KB | Feature section detail, social, video zoom |
| video-clips.png / .webp | Video > Clips: Juno summary, "Juno's pick to send first" with real footage, virality 88, Send 6 to Atlas | 2880x1800, 666 KB / 152 KB | Feature: Juno video |
| video-clips-crop.png / .webp | Crop: Juno's pick card | 2304x690, 376 KB / 58 KB | Feature section detail, social, video zoom |
| video-editor.png / .webp | Clip editor: transcript with filler and pause cuts, Juno caption fix from the Playbook, 9:16 preview with captions, caption styles, timeline | 2880x1800, 1200 KB / 247 KB | Feature: Juno video, video |
| video-editor-crop.png / .webp | Crop: Transcript, preview and caption styles | 2304x1050, 773 KB / 143 KB | Feature section detail, social, video zoom |
| listening-benchmark.png / .webp | Listening > Competitors: 4 competitor moves (Peakline, Norrø, Trailkind, Basecamp Co.) and the side-by-side table | 2880x1800, 388 KB / 184 KB | Feature: listening |
| listening-benchmark-crop.png / .webp | Crop: Competitor cards + side-by-side table | 2304x1410, 267 KB / 146 KB | Feature section detail, social, video zoom |
| strategy-campaign.png / .webp | Strategy > Trail Week live campaign: 154 of 300 sign-ups, planned vs actual chart, Sage's adjustments, goal side panel | 2880x1800, 371 KB / 157 KB | Feature: strategy |
| strategy-campaign-crop.png / .webp | Crop: Progress chart card (154 of 300) | 1584x710, 50 KB / 24 KB | Feature section detail, social, video zoom |
| insights-report.png / .webp | Insights weekly report 17 to 23 November written by Iris, with chart, share panel and follow-up questions | 2880x1800, 389 KB / 174 KB | Feature: insights |
| insights-report-crop.png / .webp | Crop: Report article (clipped at fold) | 1624x1410, 179 KB / 95 KB | Feature section detail, social, video zoom |
| activity.png / .webp | Agents > Activity ledger: timestamped actions per agent with "Undo · 7 min left", Undone / Redo rows | 2880x1800, 409 KB / 169 KB | Feature: everything undoes |
| activity-crop.png / .webp | Crop: Today's ledger with Undo buttons | 2304x840, 160 KB / 73 KB | Feature section detail, social, video zoom |
| chat.png / .webp | Chats: "Why is TikTok down?" answered by Iris with a metric card, then Atlas with a ready post card | 2880x1800, 330 KB / 135 KB | Feature: chat with the team, social |
| chat-crop.png / .webp | Crop: Thread with answer cards | 1632x1506, 184 KB / 85 KB | Feature section detail, social, video zoom |
| command.png / .webp | Command bar (Cmd K): "How did TikTok do last week?" routed to Iris, answer with chart, sources and next actions | 2880x1800, 522 KB / 196 KB | Feature: ask or brief an agent, video |
| command-crop.png / .webp | Crop: Command modal with answer | 1360x976, 129 KB / 68 KB | Feature section detail, social, video zoom |
| desk-dark.png / .webp | The Desk in dark theme | 2880x1800, 610 KB / 231 KB | Hero alternative, dark sections |
| desk-dark-crop.png / .webp | Crop: Needs you list + detail panel, dark | 2304x1184, 386 KB / 159 KB | Feature section detail, social, video zoom |
| video-editor-dark.png / .webp | Clip editor in dark theme | 2880x1800, 1225 KB / 231 KB | Video section on dark, video |
| video-editor-dark-crop.png / .webp | Crop: Editor panes, dark | 2304x1050, 779 KB / 132 KB | Feature section detail, social, video zoom |

PNG masters over 600 KB (no PNG optimiser installed): desk, desk-batch, desk-dark, video-clips, video-editor, video-editor-dark and its crop. All .webp files are under 300 KB.
