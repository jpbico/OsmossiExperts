---
name: post-purchase-thank-you
description: Draft Osmossi's post-purchase messages - the handwritten-style card in the box, the order confirmation touch, the delivery thank-you with who made her piece and how to care for it, and a WhatsApp follow-up - in English and Spanish. Use when building or refreshing the post-purchase flow, and for each new order's personal card.
---

# post-purchase-thank-you

Owner agent: `loyalty`. Status: **built 2026-12-09** (timing and channels proposed; insert card waiting for partners' yes).

## Inputs
- The order: products, delivery date, customer language tag (`lang-es` / `lang-en`), marketing consent,
  first or repeat order. Never copy names or emails into repo files.
- Craft facts per piece (`authenticity-storytelling`; only confirmed facts) and care text from the product page.

## The flow (proposed)
| # | When | Channel | Message |
|---|---|---|---|
| 1 | In the box | Printed card (+ handwritten first name and signature) | Thank you, who made it, care, WhatsApp, review QR |
| 2 | Order confirmation | Shopify notification (edit the template once) | One warm line + "we pack by hand in about 1 business day" |
| 3 | Delivered + 2 days | Shopify Email automation or partner email | Thank-you, the story of her piece, care tips, WhatsApp help |
| 4 | Delivered + 3 days, only if she wrote first or opted in | WhatsApp, sent by a partner | "Did it arrive well? Any questions about care?" |

## Steps
1. Pick the right version by language and by product family (Wayuu palm bags, hand-beaded Ópalo bags,
   hats, home décor), each with its own care and maker lines.
2. Write it: thanks → who made it → care in 2–3 lines → help on WhatsApp → (email only) one soft link
   (her product's collection, not a discount).
3. Run `osmossi-brand-review`; save to `docs/loyalty/post-purchase-flow.md`.

## Rules
- No offer in the thank-you; the review and repeat steps come later.
- Don't promise the gift box or a delivery date.


## Research basis (docs/research, 2026-12-02)
- Thank her in a way that reflects her culture: who made her piece, and how to care for it (`02`).
- Invite a WhatsApp question channel for after-sales; she already uses it.
