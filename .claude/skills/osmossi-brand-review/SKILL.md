---
name: osmossi-brand-review
description: "Check any Osmossi customer-facing draft (design, Reel, caption, Pin, ad, product page, email, DM template) against the brand rules and the claims rules before it goes to Andrea - logo, colors, fonts, true-to-life product, wording, claims and proof, country of origin, creator disclosure, emojis, links, sizes and safe zones - and return PASS or FIX with specific fixes. Use on every draft."
---

# osmossi-brand-review

Owner agent: `content-studio`. Also used by: `distribution-ads`, `store-conversion`, `loyalty`, `marketing-lead`. Runs on every draft; nothing reaches Andrea without it.

## Checklist
**Visual**
- [ ] Every product, box and logo on every page is a real supplied asset (compare each image's
      `mediaId` with the assets you imported; open every page's thumbnail). Any AI-redrawn product,
      invented packaging or fake logo text → FIX, rebuild from a template
- [ ] Logo exactly as supplied: not recolored, stretched, cropped or redrawn; enough contrast
- [ ] Colors from the brand kit only (main: Beige Sand `#D6C2A1`, Green `#3E5139`)
- [ ] Fonts: Playfair Display (headlines), Lora (body) only
- [ ] Product color, size, materials true to life; no shape or pattern changes
- [ ] Text minimal, legible on a phone, inside safe zones
- [ ] Right size for the format (`context/content-formats.md`); carousel slides all the same ratio
- [ ] Reels: hook in 1–2 s, on-screen text, logo end frame, music mood noted (Instagram library)

**Words**
- [ ] Voice: casual, enthusiastic, respectful; English with natural Spanish
- [ ] No "one of a kind", "last one", "we make"; Osmossi curates
- [ ] No invented artisan facts or numbers; no stereotypes or clichés
- [ ] No blanket discounts; offers only as approved value offers
- [ ] Up to 2 emojis, elegant; none in Pin titles
- [ ] 3–5 hashtags; alt text present; CTA present
- [ ] Link goes to the product page (or the gift guide), with UTMs

**Facts**
- [ ] Product shown is in stock; price matches the store
- [ ] No other brands' imagery, copyrighted music or characters

## Output
`Brand review: PASS` or `Brand review: FIX` followed by each failed item and the exact fix
(before → after). Fix what you can yourself and re-run before handing to Andrea.

## Research basis (docs/research, 2026-12-02)
- **Claims and compliance checklist** (`06-threats-and-risks.md` §4–5). Add these to every review:
  - Hours, techniques, artisan numbers and impact claims are confirmed in writing by a partner. Never use "fair trade" without certification, or "sustainable"/"eco" without proof.
  - Origin: product and packaging say "Made in Colombia". Anything carrying a U.S. address also says "Contents made in Colombia" next to it. Nothing suggests "Made in USA".
  - "Wayuu" appears only for Wayuu-made pieces. Communities and partners are credited. Osmossi "curates" and never "makes".
  - Creator and gifted posts carry #ad or Instagram's paid-partnership label. No celebrity is implied to endorse Osmossi.
  - Offers match Shopify exactly, including WELCOME10's limits: first order, full-price pieces only.
- Other agents use this review for ads (`distribution-ads`), pages and DM templates (`store-conversion`), emails (`loyalty`), and as the final gate before approval (`marketing-lead`).
