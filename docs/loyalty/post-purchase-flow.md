# Post-purchase flow (first drafts)

Agent: `loyalty`, 2026-12-09. Status: `draft · approved by ☐ (Andrea: texts, Juan Pablo: card printing) · live ☐`.
Ready for the first real order. Facts used: store promises in the storefront
(`store-knowledge.ts`), product care texts in Shopify; maker lines only where confirmed.
**Before printing:** confirm that every Ópalo piece is made in Colombia (task 10); the card says so for all pieces.

## 1. In-box card (A6 / 4×6 in, printed; first name and signature by hand)
Front: Osmossi logo, hummingbird, "Gracias".

**English**
> Dear ________,
> Thank you for bringing this piece home. It was made by hand in Colombia, one stitch, one bead at a
> time, and we packed it for you ourselves.
> **Caring for it:** wipe gently with a soft, dry cloth; keep it away from water, perfume and oils;
> store it in a dry place.
> **Questions?** Write to us on WhatsApp: +1 728-227-3544.
> **Love it?** Scan to leave a review — it helps the artisans' work reach more people. [QR]
> With love, ________ · Osmossi family

**Español**
> Querida ________:
> Gracias por llevar esta pieza a casa. Fue hecha a mano en Colombia, puntada a puntada, chaquira a
> chaquira, y la empacamos nosotros mismos para ti.
> **Cuídala así:** límpiala con un paño suave y seco; lejos del agua, el perfume y los aceites;
> guárdala en un lugar seco.
> **¿Preguntas?** Escríbenos por WhatsApp: +1 728-227-3544.
> **¿Te encantó?** Escanea y déjanos tu reseña: ayuda a que el trabajo de los artesanos llegue más lejos. [QR]
> Con cariño, ________ · Familia Osmossi

QR → `https://osmossi.com/shop?utm_source=insert-card&utm_medium=print&utm_campaign=review-request`
(the card is generic; the email asks for the product-specific review).

## 2. Order confirmation (Shopify notification, one line to add)
> Gracias for your order! We pack every piece by hand in about 1 business day and will email you when it ships.

## 3. Delivered + 2 days — thank-you and care (email)
**Subject:** Your piece is home 🤍 · **Preview:** Who made it, and how to keep it beautiful
> Hi ________,
> Your [product] has arrived — we hope it already feels like yours.
> [Maker line by family, only confirmed facts:]
> - Wayuu palm bags (Pausayú): "Wayuu artisans in La Guajira wove it by hand from natural palm; a Macuira bag takes about 37 hours."
> - Hand-beaded Ópalo pieces: `TODO(confirm)` maker and hours (task 10).
> - Hats: "Hand-woven palm with a hand-braided Wayuu band, about 7 hours of work."
> **Care:** [care text from her product page].
> If anything isn't right, we're on WhatsApp at +1 728-227-3544 — returns are free within 15 days.
> P.S. Know someone who'd love handmade from Colombia? [Referral line, once the offer is approved.]
UTM: `utm_source=shopify-email&utm_medium=email&utm_campaign=post-purchase&utm_content=thank-you`.

## 4. Delivered + 7–10 days — review and photo request (email, one reminder 7 days later)
**Subject:** How's your [product]? · **Preview:** 2 minutes, and it helps the artisans
> Hi ________, it's the Osmossi family. Would you tell other women what you think of your [product]?
> Stars and a few honest words are enough. → [Leave a review](https://osmossi.com/product/<handle>?utm_source=shopify-email&utm_medium=email&utm_campaign=review-request)
> And if you have a photo wearing it or at home, reply with it — we'd love to see it. (If we'd like to
> share it, we'll ask you first.)
Spanish version for `lang-es` in the same tone. Rights wording when a photo arrives: see
`.claude/skills/review-ugc-request/SKILL.md`.

## 5. Repeat and referral — see `repeat-referral.md` (offer waiting for Juan Pablo).

## Set-up steps for a partner (after approval)
1. Print 50 cards (both languages, front/back) — Juan Pablo approves the cost.
2. Shopify › Settings › Notifications › Order confirmation: add the line in step 2.
3. Shopify › Marketing › Automations: create the post-purchase thank-you (step 3) and review request
   (step 4) from Shopify Email's post-purchase templates, or send them by hand for the first orders.
