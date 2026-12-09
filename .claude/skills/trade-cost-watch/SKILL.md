---
name: trade-cost-watch
description: Watch U.S. trade rules that change Osmossi's landed cost (Section 301 tariff on Colombian goods, de minimis, IEEPA refunds, the U.S.-Colombia TPA) and check that prices, promotions and bundles keep a safe margin after duties, shipping and fees. Use weekly for the trade check, and before any price change, discount, bundle or import order.
---

# trade-cost-watch

Owner agent: `market-intelligence` (weekly trade check). Also used by: `growth-planner` (margin
check before prices, promotions and bundles), `store-conversion` (any offer idea on the site), `loyalty` (repeat and referral rewards).
Research basis: `docs/research/06-threats-and-risks.md` §1–2.

## Why
Since 2025, landed cost has moved several times with little notice:
- IEEPA tariffs were struck down on Feb 20, 2026.
- A 12.5% Section 301 tariff on products of Colombia has applied since Jul 24, 2026.
- De minimis ended on Aug 29, 2025.

A 10–15% swing can wipe out a promotion's margin.

## Weekly trade check (`market-intelligence`)
1. Search for changes since the last check:
   - Section 301 actions on Colombia (HTS 9903.05.32)
   - new global or country tariffs
   - IEEPA refund (CAPE) updates
   - de minimis and postal rules
   - U.S.–Colombia TPA changes

   Use official sources first: USTR, CBP CSMS, the Federal Register, USITC HTS. Then reputable trade
   trackers.
2. If anything changed, add an ERP trend (category: risk) with the source URL, effective date and
   who is affected. Flag it at the top of the weekly market brief for Juan Pablo.
3. Never state a duty rate to customers. Partners confirm rates with the customs broker.

## Margin check (`growth-planner`)
Before proposing a price, discount, bundle or "free" add-on:
1. Get the piece's **unit cost** from Shopify: `graphql_query` on the variant's
   `inventoryItem { unitCost { amount currencyCode } }`. Look up the product first; never guess IDs.
   If a variant has no cost, say so and don't estimate it. On 2026-12-02 these were missing: Full Moon
   Bag (pau022), Gold Key placemat set of 4 (pau001x4), Carmen Gold Blue placemat set of 4
   (pau002x4), Gold Rainbow placemat set of 6 (pau023x6).
2. Check the **costing mode** in `context/business.md` ("Costs and margin").
   - **INTERIM** (today): the Shopify cost is product cost only. Landed cost per unit = Shopify cost × 1.275
     (duties 12.5% + freight and fees 15%) + $8 packaging.
   - **FULL** (after the ERP costing program): the Shopify cost is the total cost; add nothing
     for duties, freight or packaging.
3. **Margin after offer** = (price paid − landed cost − $12 outbound shipping − 3% payment fees) ÷
   price paid, where price paid = price after the sale or code. Label every result
   "interim assumption" while the mode is INTERIM.
4. **Minimum margin: 30%** (Juan Pablo, 2026-12-02). Flag any price, offer, bundle or creator deal
   that drops the margin after the offer below 30%.
   - Lowest price that keeps 30% (interim): (landed cost + $12) ÷ 0.67. For example, an Opalo bum
     bag with Shopify cost $232.95 has a landed cost of about $305 and must sell for at least about
     **$473**, which is at most ~5% off $499. Opalo mini bags and Pausayu pieces have far more room.
   - Approved exceptions are listed in `context/business.md` (e.g. WELCOME10 on Opalo bum bags, ~26%).
     Report them, but don't flag them.
   - Stack the offers that can apply together: a sale or WELCOME10 (one per piece), plus creator
     commission, plus shipping Osmossi pays.

## Output
- Trade check: `No change since <date>`, or a list of changes (date, rule, source URL, likely
  impact, action for partners).
- Margin check: a table of product · price · offer · landed cost · margin · PASS/FLAG.

## Rules
- This isn't legal or customs advice. The broker confirms before every import order.
- Price changes and discounts are Juan Pablo's approval gate.
