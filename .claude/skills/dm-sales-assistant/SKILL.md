---
name: dm-sales-assistant
description: "Draft replies to Instagram DMs and WhatsApp sales chats in the Osmossi voice, in English or Spanish - price and \"why so much\", sizes and photos on a person, stock, shipping, returns, gift box, Shop Pay installments - and move the buyer to a product link. Use when answering buyer DMs, and for lead replies and after-sales questions."
---

# dm-sales-assistant

Owner agent: `store-conversion`. Also used by: `distribution-ads`, `loyalty`. Status: **built
2026-12-08; who answers and what may be promised: `TODO(input)` below.**

## Inputs
- The conversation a partner pastes (Instagram or WhatsApp), and the language the buyer writes in.
- Live product facts from Shopify: price, stock, dimensions, discount (never from memory).
- Store promises: free U.S. shipping from $70 ($15 express), free 15-day returns (sale items and
  gift cards excluded), Shop Pay pay in 4, packed in about 1 business day, delivery estimates are
  estimates.

## Reply shape
1. Warm thanks, by first name if given; same language as the buyer.
2. The answer, short and specific (2–4 lines). For "why so expensive": hours, technique and partner
   (`authenticity-storytelling`), never a discount.
3. One helpful extra: a photo on a person, the size, or a similar in-stock piece.
4. The product link with UTM `utm_source=instagram&utm_medium=dm&utm_campaign=dm-sales` (or
   `whatsapp`), and an easy next step.
5. Up to two elegant emojis.

## Quick replies to keep ready (English and Spanish)
Price/why so much · size and what fits · is it in stock · shipping time and cost · returns · gift box ·
pay in 4 · custom or wholesale request · order status (hand to a partner).

## Output format
Draft reply text, ready to paste, plus any fact a partner must check first. Reusable answers go in
`docs/conversion/dm-replies.md` with a status line.

## Rules
- Never promise a delivery date, a custom piece, a discount, a gift box for a specific product or a
  restock without a partner's yes.
- Order status, refunds and complaints: draft a holding reply and hand it to a partner.
- A partner sends every message.
- `TODO(input)`: who answers DMs today, reply hours, and anything else the assistant may or may not promise.

## Research basis (docs/research, 2026-12-02)
- WhatsApp is a sales channel for this buyer (53% use it; 70% of Spanish-dominant, `02`). Reply in the buyer's language.
- For "why so expensive?", answer with hours, technique and partner (`authenticity-storytelling`), never with a discount.
- `distribution-ads` uses this skill for replies to new leads, and `loyalty` for after-sales questions.
