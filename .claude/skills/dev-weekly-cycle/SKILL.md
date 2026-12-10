---
name: dev-weekly-cycle
description: Run the Osmossi development team's week - collect requests from the partners and the marketing agents, rank the backlog by customer impact, spec and build the top items, get marketing's review of the preview, run release checks, hand results back to marketing and list what each partner must approve or publish. Use every Tuesday (after the Monday marketing cycle), or when a partner asks for the dev plan or status.
---

# dev-weekly-cycle

Owner agent: `product-lead`. Status: **built 2026-12-09** (rhythm proposed; waiting for partners'
confirmation).

## The week (New York time)
The dev week starts the day after the marketing cycle, so it builds on Monday's findings.
| When | Step | Who | What |
|---|---|---|---|
| Tue | 1 Intake | `product-lead` | Read the Monday weekly-cycle report (`docs/reports/weekly-cycle/`), new `docs/conversion/` audits, open `docs/dev/requests/`, last week's `docs/dev/handoffs/` results from `insights` |
| Tue | 2 Rank | `product-lead` | Update `docs/dev/backlog.md`: score each item (below), pick at most 2 storefront items + 1 ERP item for the week |
| Tue | 3 Consult | `marketing-feedback-loop` (before) | Ask `store-conversion` and `insights` what problem each pick solves and how it will be measured |
| Tue–Wed | 4 Spec | `ux-designer` (flow) + `ui-designer` (screens) + `product-lead` | `feature-spec` for each pick; `security-engineer` adds security criteria when relevant; content and design go to Andrea for approval |
| Wed–Thu | 5 Build | `storefront-developer`, `erp-developer`, `integrations-engineer` | `ship-change` on approved specs only |
| Thu | 6 Review | `marketing-feedback-loop` (preview) + `security-engineer` + `qa-release` | Marketing reviews the Lovable preview; Sebastián reviews security-relevant diffs; Paula runs `release-check` |
| 1st Tue of month | — | `security-engineer` | `vulnerability-watch`, to-do list in the dev report |
| Fri | 7 Report | `product-lead` | Hand-offs to marketing, weekly dev report, publish requests to Juan Pablo |
| +7–14 days | 8 Measure | `insights` | Before/after numbers for each shipped item, in the next Monday report |

If a step has nothing to do, skip it and say so.

## Ranking the backlog
Score each item 1–3 on three questions, multiply, and rank (ties: smaller effort first):
- **Shoppers helped:** how many visits touch it (pages with the most product views first; mobile
  counts double since most traffic is from Instagram).
- **Size of the block:** does it stop a purchase (3), cause doubt (2), or polish (1)?
- **Confidence:** backed by numbers or repeated customer questions (3), one marketing audit (2), a
  hunch (1).
Effort S / M / L is noted, not scored. Bugs that break buying jump the queue.

## Output
`docs/reports/dev-weekly/<year>/YYYY-MM-DD-dev-weekly.md` (date = the Tuesday):
```
# Dev week – <Tue date>
Conclusion first (2–3 sentences): what shipped, what customers will notice, what is waiting.
## Shipped to preview / live   (item, what changed for the shopper, hand-off link)
## In progress                 (item, owner agent, next step)
## Marketing feedback          (who said what about which preview; what we changed)
## Results of earlier changes  (from insights: before/after, or "not enough data yet")
## Approvals needed
### Juan Pablo (publish, credits, data and platform changes)
### Andrea (customer-facing words and design)
## Backlog top 5               (rank, item, score, effort)
## Risks and blockers
```
Status words, not emojis. Keep it to one page and link to details.

## Rules
- Never more work in progress than the team can finish this week.
- Every shipped item has a hand-off for marketing; nothing ships silently.
