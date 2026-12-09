---
name: trust-offer-audit
description: "Audit the trust signals and offers a buyer sees on osmossi.com - shipping, returns, Shop Pay installments, reviews, contact and WhatsApp, origin, secure checkout, policies, the welcome offer - against Osmossi's real Shopify settings and competitors' current offers. Use monthly, before a campaign, or when conversion drops."
---

# trust-offer-audit

Owner agent: `store-conversion`. Status: **built 2026-12-08**.

## Inputs
- Shopify: shipping rates (delivery profiles), active discounts, refund/shipping/privacy policies.
- Storefront: announcement bar, footer, product page badges, `store-knowledge.ts` promises,
  reviews table.
- Latest `competitor-scan` (offers, thresholds, sign-up discount, returns) from `market-intelligence`.

## Steps
1. **Truth check:** every promise on the site matches Shopify (free-shipping threshold, return
   window and exclusions, installments, discount terms). A mismatch is the first fix.
2. **Presence check:** where the buyer sees each signal: home, product page (near Add to bag),
   bag, checkout, footer, mobile. Score Seen / Hidden / Missing.
3. **Competitor check:** compare with the latest scan. Note where Osmossi is better (say it louder)
   and where it is behind (propose a fix). Never answer with a sitewide sale.
4. **Social proof:** reviews per product, customer photos, Instagram proof. If thin, plan the ask
   with `review-ugc-request`.
5. Any offer idea goes through `trade-cost-watch` (30% floor) before it's proposed.

## Output format
`docs/conversion/YYYY-MM-trust-audit.md`: table `Signal | Truth (matches Shopify?) | Where seen |
Competitors | Proposal | Owner`, then the top 3 fixes in priority order.

## Rules
- Policy or offer changes are Juan Pablo's call; site changes need a partner's yes.

## Research basis (docs/research, 2026-12-02)
- Compare against competitors' current offers from the latest `competitor-scan` (`03`). Keep offers targeted; never answer with a sitewide sale.
- Trust signals that matter for this buyer: reviews and real-customer photos (46% are more likely to buy with reviews, `02`), a WhatsApp contact, clear origin and returns.
