---
name: repeat-referral-offer
description: Design Osmossi's repeat-purchase and referral offers - modest, targeted, value-first (early access, gift wrap, the hummingbird box) and margin-checked against the 30% floor per product family - with the emails and the referral mechanics in Shopify. Use for retention campaigns, before a gifting moment, and when the monthly review shows few repeat buyers.
---

# repeat-referral-offer

Owner agent: `loyalty`. Status: **built 2026-12-09** (offer proposed, waiting for Juan Pablo).

## Inputs
- Shopify costs and prices (`trade-cost-watch` formula in `context/business.md`), customers with
  1+ orders, their language and consent.
- The moments calendar (`context/market-watchlist.md`) for the timing.

## Margin check (Shopify cost × 1.275 + $8 landed, $12 shipping, 3% fees; read 2026-12-09)
| Piece | Price | Full price | 10% off | 15% off | $25 off |
|---|---|---|---|---|---|
| Ópalo bum bag | $489 | 32.2% | **25.0%** | **20.7%** | **28.7%** |
| Ópalo mini bags | $467–488 | 46% | 40–41% | 37% | 43% |
| Macuira / Pompoms / Half Moon | $169–189 | 60–63% | 56–60% | 54–57% | 54–57% |
| Hats | $139–159 | 64–68% | 61–65% | 58–63% | 57–63% |
| Cielo / Eclipse wall décor | $199–219 | 53% / 41% | 48% / 35% | 45% / 31% | 47% / 34% |
Placemats and Full Moon: cost missing in Shopify, so no offer on them until it's entered.

**Rule from the table: no discount or credit on Ópalo bum bags** (any one goes under 30%; WELCOME10's
26% was a one-time approved exception). Everything else can carry a modest reward.

## Proposed offers (for Juan Pablo)
1. **Repeat (second order):** early access to new arrivals + free gift wrap; and for gifting moments
   (Mother's Day, Amor y Amistad) a code `GRACIAS15`: 15% off one Pausayú piece, once per customer,
   30 days, excludes Ópalo bags and sale items.
2. **Referral:** the friend gets the normal WELCOME10 by signing up; when she orders, the referrer gets
   **$25 off her next Pausayú or mini-bag order of $150+** (unique code per referrer, made by a
   partner in Shopify). No cash, no points app.
3. Timing: repeat email 30–45 days after delivery, never before the review step; referral invite in the
   delivery thank-you email's P.S. and on the in-box card.

## Steps
1. Re-run the margin table with current costs before every offer.
2. Draft the email(s), code settings (exact Shopify discount fields) and the conditions in plain words.
3. `osmossi-brand-review`; save to `docs/loyalty/repeat-referral.md` with status line.

## Rules
- Discounts are Juan Pablo's call; a partner creates them in Shopify. Never sitewide.
- Offer text must match the Shopify discount exactly (amount, products, dates, once per customer).


## Research basis (docs/research, 2026-12-02)
- Keep offers targeted and modest, never sitewide (`03`). Prefer value-adds (gift box, early access to new drops) over deeper discounts.
- Run `trade-cost-watch` for a margin check before any repeat or referral discount.
