---
name: trade-cost-watch
description: Watch U.S. trade rules that change Osmossi's landed cost (Section 301 tariff on Colombian goods, de minimis, IEEPA refunds, the U.S.-Colombia TPA) and check that prices, promotions and bundles keep a safe margin after duties, shipping and fees. Use weekly for the trade check, and before any price change, discount, bundle or import order.
---

# trade-cost-watch

Owner agent: `market-intelligence` (weekly trade check). Also used by: `growth-planner` (margin
check before prices, promotions and bundles).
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
1. Get the piece's **unit cost** from the partners. TODO(input): unit costs per product and supplier.
2. **Landed cost** = unit cost + duties (normal HTS rate or TPA preference, plus Section 301 12.5%
   if it applies) + freight + broker and per-package fees + payment fees (Shop Pay ~3%).
3. **Margin after offer** = (price − discount − landed cost − shipping we pay) ÷ (price − discount).
4. Flag any offer that drops margin below the floor. TODO(input): minimum margin (still pending
   from Juan Pablo, see `docs/plans/2026-11-decisions.md`).

## Output
- Trade check: `No change since <date>`, or a list of changes (date, rule, source URL, likely
  impact, action for partners).
- Margin check: a table of product · price · offer · landed cost · margin · PASS/FLAG.

## Rules
- This isn't legal or customs advice. The broker confirms before every import order.
- Price changes and discounts are Juan Pablo's approval gate.
