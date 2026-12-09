---
name: review-ugc-request
description: Draft Osmossi's review and photo (UGC) requests after delivery - email, WhatsApp and the QR on the in-box card - with the FTC-safe rules and clear usage-rights wording, plus the weekly list of delivered orders without a review. Use 7-10 days after delivery, for creators' gifted pieces, and when a customer posts a photo.
---

# review-ugc-request

Owner agent: `loyalty`. Also used by: `content-studio`, `store-conversion`. Status: **built 2026-12-09**.

## Inputs
- Orders delivered 7–10 days ago (Shopify fulfillment), product handle, language, consent.
- Reviews already on the storefront (approved reviews table, read by `store-conversion`).

## Steps
1. **Ask once, one reminder max** (day 7–10 after delivery; reminder 7 days later). Ask everyone who
   bought, never only happy customers.
2. **Make it easy:** a direct link to her product page's review form
   (`https://osmossi.com/product/<handle>?utm_source=shopify-email&utm_medium=email&utm_campaign=review-request`),
   "2 minutes, stars and a few words".
3. **Ask for a photo separately** (reply to the email or WhatsApp, or tag @osmossi.purpose), with the
   rights wording below.
4. **Gifted creators:** the same request; their review must say the piece was a gift.
5. **When a photo arrives:** a partner replies with the rights wording and waits for her "yes"; then
   log it in `docs/loyalty/ugc-log.md` (date, product, handle or "private", what we may use) and hand it
   to `content-studio` / `store-conversion`.

## Rights wording (EN / ES)
> "We'd love to share your photo on Osmossi's Instagram, Pinterest, website and emails, with credit to
> you. You keep the rights to your photo, and you can ask us to remove it anytime. Reply YES to agree."
>
> "Nos encantaría compartir tu foto en el Instagram, Pinterest, sitio web y correos de Osmossi, dándote
> el crédito. La foto sigue siendo tuya y puedes pedirnos retirarla cuando quieras. Responde SÍ para aceptar."

## Rules (FTC 16 CFR 465 and endorsement guides)
- No reward that depends on a positive review. A thank-you for any honest review is allowed only if
  disclosed on the page; none is proposed for now.
- Don't filter or hide negative reviews except spam or abuse; reply to them kindly.
- Never write or edit a review for a customer. Never ask partners, family or employees to review.


## Research basis (docs/research, 2026-12-02)
- Reviews and real-customer photos are conversion tools (46% more likely to buy, `02`). Ask after delivery, with clear usage-rights wording.
- `content-studio` reuses approved UGC (with rights) in posts, and `store-conversion` puts it on product pages.
