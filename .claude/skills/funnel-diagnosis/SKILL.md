---
name: funnel-diagnosis
description: Find where osmossi.com visitors drop - visit, product view, add to bag, checkout, order - by traffic source (Instagram, Pinterest, ads, email, WhatsApp, direct) and by product, and name the likely cause and the agent who should fix it. Use when sales lag traffic, when a funnel step is off target in the weekly report, or before Store Conversion picks pages to fix.
---

# funnel-diagnosis

Owner agent: `insights`. Also used by: `store-conversion`. Status: **built 2026-12-09**.

## Inputs
- ERP `get_store_results` (funnel, sources, countries; 7/30/90 days).
- Shopify orders and abandoned checkouts (partners' tests excluded).
- Product views by product (ask `store-conversion`, which reads the storefront events), the week's
  posts and ads (which product and UTM each pushed).

## Steps
1. Rate of each step vs the guide below; mark the weakest step.
2. Split by source and by product where the numbers allow (say when they are too small: < 30 visits).
3. Name the likely cause with the evidence, and the fix owner:
   | Weak step | Usual causes | Fix owner |
   |---|---|---|
   | Visit → product view (< 40%) | Landing on home, not the product; wrong link or UTM | `distribution-ads` |
   | Product view → add to bag (< 10%) | Price doubt, no proof of craft, no size on a person, no reviews | `store-conversion` |
   | Add to bag → checkout (< 40%) | Shipping or total surprise, code confusion | `store-conversion` |
   | Checkout → order (< 30%) | Payment, trust, delivery date | `store-conversion` (`checkout-recovery`) |
4. Small numbers: say it plainly; one order changes everything. Prefer counts over percentages under 30.

## Output format
A section in the weekly report (or `docs/reports/weekly/...` addendum): funnel table, weakest step,
cause, owner, and one test to run.


## Research basis (docs/research, 2026-12-02)
- Use UTMs (`context/distribution.md`) to split the funnel by source: Instagram organic, paid, Pinterest, email, WhatsApp.
- `store-conversion` uses the diagnosis to choose which pages to fix first.
