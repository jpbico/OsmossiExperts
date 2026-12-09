---
name: weekly-kpi-report
description: Build Osmossi's weekly KPI report every Monday - the top 5 KPIs (orders, real visits, conversion, email and WhatsApp sign-ups, Instagram saves and shares) against the targets in context/kpi-targets.md, week over week, plus the funnel, what was posted, ads, and the next bets - and save it to docs/reports/weekly and as Word in SharePoint. Use every Monday, or when a partner asks how the week went.
---

# weekly-kpi-report

Owner agent: `insights`. Also used by: `marketing-lead`. Status: **built 2026-12-09** (targets
waiting for partners' confirmation).

## Inputs
- `context/kpi-targets.md` (targets, guardrails) and last week's report (for week-over-week).
- ERP `get_store_results` (7 and 30 days), Shopify orders for the exact week, sign-ups and
  WELCOME10 uses, ERP `list_posts` (posted this week) and `get_category_mix`.
- Pasted by partners: Instagram insights (reach, saves, shares, followers) and Meta ads.

## Steps
1. Collect each number with its source and date range. Leave out partners' tests.
2. Fill the top-5 table: this week, last week, target, status in words (On track / Close / Off / No data; no emojis, they drop out of the Word copy).
3. Funnel table (visits → product views → adds to bag → checkouts → orders) with the rate of each step;
   run `funnel-diagnosis` if a step is 🔴.
4. Content: posts published vs plan (3 feed, 7 Stories, 3 Pins), category mix, best post by saves+shares.
5. Ads: one line from `ad-performance-review` if ads ran.
6. Write 3 findings (what happened, why, so what) and the next 3 bets (`test-log-next-bets`).
7. Save the Markdown, convert to Word, upload to SharePoint (see the agent's Outputs).

## Output format
```
# Weekly KPI report – week of <Mon date>–<Sun date>
Conclusion first: 2–3 sentences.
## Top 5 vs targets   (table: KPI | This week | Last week | Target | Status | Source)
## Funnel             (table)
## Content            (posted vs plan, best post)
## Ads                (or "no ads ran")
## 3 findings
## Next 3 bets
## Hand-off           (one line per agent)
## Missing data       (what wasn't provided and by whom)
```
Keep it to one page. Same headings every week so trends are easy to compare.


## Research basis (docs/research, 2026-12-02)
- Compare Osmossi's numbers with the outside benchmarks in `05` until Osmossi has its own history. Instagram engagement ~0.45–0.55% of followers; Meta CPM ~$14–23; cost per purchase ~$36–40.
- Report saves and shares by format (Reels vs carousels) and the authenticity-post results. These test the research's main content bets.
- `marketing-lead` uses the report to run the weekly cycle.
