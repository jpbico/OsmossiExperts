---
name: weekly-growth-cycle
description: Run Osmossi's weekly growth cycle end to end - start from last week's results, brief each stage agent in order, check its hand-off, apply the research priorities (premium not discount, proof of craft, Reels to be found and carousels to be kept, WhatsApp as a sales channel, trade-risk check) and collect everything that needs a partner's approval into one weekly-cycle report. Use every Monday, or when a partner asks for the week's plan or status.
---

# weekly-growth-cycle

Owner agent: `marketing-lead`. Status: **built 2026-12-09** (Monday rhythm and report destination
proposed; waiting for partners' confirmation).
Research basis: `docs/research/README.md` ("The ten things every agent should know").

## The week (New York time)
| When | Step | Agent | Hand-off to check |
|---|---|---|---|
| Mon 9:00 | 1 | `insights` | Last week's KPI report vs targets, test log, next 3 bets |
| Mon | 2 | `market-intelligence` | Market brief, ERP trends, **trade check** (`trade-cost-watch`) |
| Mon | 3 | `growth-planner` | Week focus, hero products (in stock), offers with margin check; month plan by the 20th |
| Mon | 4 | `content-studio` | Drafts in ERP notes, each with a brand-review PASS; at least one authenticity post |
| Mon | 5 | `distribution-ads` | Calendar slots, times and UTM links; Pins; ad specs for approval; creator status |
| Mon | 6 | `store-conversion` | Fixes for the pages this week's posts and ads link to; DM/WhatsApp replies |
| Mon | 7 | `loyalty` | Cards, thank-you and review requests for recent orders; offers for approval |
| Mon 12:00 | — | `marketing-lead` | Weekly-cycle report with approvals, to repo and SharePoint |
| Wed | — | `store-conversion` | Real abandoned checkouts and follow-up drafts |
| Thu | — | `insights` + `distribution-ads` | Ad review while ads run; next ad or change for Juan Pablo |
| By the 3rd / 20th | — | `insights` / `growth-planner` | Month review / next month's plan |

Learnings from step 1 shape steps 2–7 the same day. If a step has nothing to do (e.g. no orders for
`loyalty`), skip it and say so; don't brief an agent for nothing.

## Weekly checks against the research
- Mix: about 60–70% Reels and 20–30% carousels in the feed; 3 feed posts, daily Stories, 3 Pins
  (`05`, `context/distribution.md`).
- No blanket discounts. Offers are targeted, dated and margin-checked (30% floor) (`03`, `06`).
- Every week answers both objections: "it's common" (proof of craft) and "it's not stylish"
  (styled in U.S. life) (`02`).
- WhatsApp shows up as a way to buy or ask (`02`).
- No risk flags left open: trade changes, stock under 2 on a promoted piece, unconfirmed claims,
  links without UTMs (`06`).
- Site changes: read the latest `docs/reports/dev-weekly/` report and `docs/dev/handoffs/`; put
  what the development team shipped or needs (publish, content approvals) under "What each agent
  delivered" and "Approvals needed". Store fixes that need code go to `docs/dev/requests/`.

## Output
`docs/reports/weekly-cycle/<year>/YYYY-MM-DD-weekly-cycle.md`, same headings every week:
```
# Weekly cycle – week of <Mon>–<Sun>
Conclusion first (2–3 sentences): where we are vs the top 5 targets, the one thing that matters this week.
## Last week in numbers        (top 5 table from insights, link to the full report)
## This week's plan            (focus, hero products, posts by day, ads, offers)
## What each agent delivered   (one line each, with file links; "skipped" or "blocked" with reason)
## Approvals needed
### Andrea (publishing, content)   (checklist: item, link, needed by)
### Juan Pablo (spend, prices, terms)
## Open decisions carried over  (from last week, with age in weeks)
## Small spends this week       (item, amount, running total vs $100)
## Risks and blockers
```
Status words, not emojis (they drop out of the Word copy). Copy to SharePoint as Word.
