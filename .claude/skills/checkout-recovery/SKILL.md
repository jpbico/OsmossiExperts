---
name: checkout-recovery
description: Draft abandoned-checkout follow-ups for Osmossi - the Shopify abandoned-checkout email, a personal WhatsApp follow-up for buyers who opted in, and the weekly list of real abandoned checkouts (partners' tests left out). Recover with service, not discounts. Use weekly and when setting up or refreshing the recovery flow.
---

# checkout-recovery

Owner agent: `store-conversion`. Status: **built 2026-12-08**.

## Inputs
- Shopify abandoned checkouts (last 7 days): date, total, products, whether the customer has email
  marketing consent or a WhatsApp opt-in.
- Stock of those products, active discounts (WELCOME10 rules), shipping and returns facts.

## Steps
1. **List the real ones:** leave out checkouts by the partners (Juan Pablo, Andrea, Lucelly) and
   obvious tests. Report by date, amount and products only.
2. **Guess the doubt** from the cart: high price → craft proof; bag → size on a person; gift
   season → delivery date and gift box; many items → returns are free.
3. **Draft the email** (Shopify's abandoned-checkout automation, one email ~1–4 h after, an optional
   second at 24 h): subject, preview, body, the checkout link, the doubt answered, WhatsApp help.
   English with a natural Spanish touch; Spanish version if the customer's tag is `lang-es`.
4. **Draft a WhatsApp note** only for buyers who wrote first or opted in.
5. Check every claim and stock level; run `osmossi-brand-review`.

## Output format
`docs/conversion/checkout-recovery.md` (the reusable templates, with status line) and, weekly, a
short list in the run hand-off: `Date | Total | Products | Doubt | Suggested follow-up`.

## Rules
- No recovery discount unless Juan Pablo approves it and it passes `trade-cost-watch`; it must not
  stack with or undercut WELCOME10.
- Email only to customers with marketing consent or through Shopify's abandoned-checkout email;
  WhatsApp only with opt-in. A partner turns on the automation and sends any personal message.

## Research basis (docs/research, 2026-12-02)
- Recover with service, not discounts: a reminder, an answer to the likely doubt (price → craft proof; size → photos on a person; gifting → delivery date and gift box), and a WhatsApp offer to help (`02`, `03`).
- Never add a recovery discount that stacks with or undercuts WELCOME10's rules.
