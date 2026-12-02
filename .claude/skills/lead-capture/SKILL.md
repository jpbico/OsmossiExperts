---
name: lead-capture
description: Design and maintain Osmossi's owned-audience capture - the 10% first-order welcome offer, the osmossi.com sign-up form, the Shopify Email welcome flow, and WhatsApp Business greeting, quick replies and opt-in. Use to set up or refresh email and WhatsApp capture, or to draft welcome and nurture messages.
---

# lead-capture

Owner agent: `distribution-ads`. Also used by: `store-conversion`. Reference: `context/distribution.md` (Owned audiences), setup steps in `docs/distribution-setup.md`.

## The offer (approved by Juan Pablo, 2026-11-29)
- **10% off the first order** for new email subscribers.
- One Shopify discount code (proposed: `WELCOME10`). Limits:
  - only for subscribers with no orders (customer segment)
  - one use per customer
  - doesn't combine with other product discounts
- It is a welcome code, not a store-wide sale. Never show it in posts or ads as "10% off everything". The form says "10% off your first order when you join".

## Pieces
1. **Sign-up form on osmossi.com** (Lovable storefront):
   - a footer form, plus a gentle pop-up: after 20 s or 50% scroll, at most once every 14 days, never at checkout.
   - fields: email (required), first name, birthday month (for later loyalty), and an optional WhatsApp number with its own consent box.
   - consent text: "Yes, send me Osmossi news and offers by email. Unsubscribe anytime."
   - it creates or updates the Shopify customer with email marketing consent `SUBSCRIBED` and tag `newsletter-welcome`.
2. **Shopify Email welcome flow** (Marketing › Automations › "Welcome new subscribers"). Three emails, brand voice, up to two emojis, English with a Spanish touch:
   1. Right away: "Bienvenida to Osmossi 🤍". Who we are (we curate Colombian artisan work), the code `WELCOME10`, 3 hero pieces, free shipping from $70. UTM `utm_source=shopify-email&utm_medium=email&utm_campaign=welcome&utm_content=email-1`.
   2. Day 3: the hands behind it. Artisan story, the gift box, one product.
   3. Day 7 (only if no order): a reminder of the code, the reassurances (free U.S. shipping from $70, 15-day returns, Shop Pay installments), and a link to WhatsApp for questions.
3. **WhatsApp Business** (+1 728-227-3544):
   - greeting message, away message (outside 9 am–7 pm New York)
   - quick replies: shipping, returns, gift box, sizes, how to pay in 4
   - catalog of the in-stock hero pieces, labels (new lead, asked price, ordered)
   - Broadcasts only to people who opted in.

## Steps
1. Read the current state: the Shopify discount (by code), the segment, whether the form exists (Lovable store `src/`), and whether the Shopify Email automation is on (ask a partner).
2. Draft or refresh whatever is missing, in `docs/lead-capture/`: form copy, the 3 emails (subject, preview, body, CTA, link), WhatsApp texts.
3. Monthly: report sign-ups, welcome code uses, and the welcome-email conversion rate (with `insights`).

## Output format
`docs/lead-capture/<piece>.md`. Each piece has a status line: `draft · approved by Andrea ☐ · live ☐`.

## Rules
- Creating or changing the discount is Juan Pablo's call. Sending emails or broadcasts is Andrea's. Changing the website is a partner's call (Lovable).
- Email needs clear opt-in. Every email has unsubscribe and the footer in `docs/lead-capture/email-footer.md` (business address + disclaimers).
- WhatsApp: message only people who wrote first or ticked the WhatsApp box.

## Research basis (docs/research, 2026-12-02)
- WELCOME10 matches the category standard (Lombia and Coper Shop give 10% for sign-ups), so don't go deeper. Compete on story and service instead (`03`).
- WhatsApp is a primary channel for this buyer (53%; 70% of Spanish-dominant), so keep WhatsApp opt-in alongside email (`02`).
- `store-conversion` uses this skill for the on-site form and pop-up.
