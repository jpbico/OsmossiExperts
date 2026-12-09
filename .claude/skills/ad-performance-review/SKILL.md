---
name: ad-performance-review
description: Review Osmossi's Meta ad results - spend, reach, CPM, CTR, cost per landing-page view, add to bag and purchase - against the $5/day plan, the research benchmarks and the guardrails, and say what to pause, swap or scale. Use on Thursdays while ads run and when a campaign ends.
---

# ad-performance-review

Owner agent: `insights`. Also used by: `distribution-ads`. Status: **built 2026-12-09** (Meta not
connected: numbers are pasted by a partner).

## Inputs
- Ads Manager numbers pasted by Juan Pablo or Andrea (campaign, ad set, ad: spend, impressions,
  reach, CPM, link clicks, CTR, landing-page views, adds to cart, purchases, results by placement).
- The campaign spec in `docs/ads/` (objective, audience, budget, UTMs).
- Shopify orders and ERP visits with `utm_source=facebook|instagram&utm_medium=paid` for the same days.

## Steps
1. Check spend against plan ($5/day) and the dates.
2. Compare with benchmarks (`docs/research/05`): CPM ~$14–23, cost per purchase ~$36–40; guardrail
   in `context/kpi-targets.md` (≤ $40 per purchase; before purchases, ≤ $8 per add to bag).
3. Match Meta's numbers with the store's (visits and orders from paid UTMs); explain gaps.
4. Verdict per ad: **scale** (below guardrail), **keep** (learning, < 7 days or < $35), **swap
   creative** (CTR < 1%), **pause** (spent 2× the guardrail without a result).

## Output format
`docs/reports/ads/YYYY-MM-DD-<campaign>.md`: table `Ad | Spend | CTR | Landing views | Adds | Purchases |
Cost per result | Verdict`, then 3 lines for `distribution-ads`. Copy to SharePoint like the weekly report.

## Rules
- Changes in Ads Manager are a partner's action; spend changes are Juan Pablo's call.


## Research basis (docs/research, 2026-12-02)
- Judge results against the `05` benchmarks and the $5/day budget. Paid should amplify posts that already work.
- `distribution-ads` uses this review to decide what to pause, swap or scale.
