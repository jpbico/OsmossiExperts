---
name: product-page-optimizer
description: "Propose improvements to Osmossi product pages - titles, descriptions, image order, a \"How it's made\" proof block, origin, size on a person, FAQs (price, care, gift box, shipping, returns), reviews, alt text and SEO - and catch typos, wrong names and unproven claims. Use before a campaign sends traffic to a page, and when a page gets views but no adds to bag."
---

# product-page-optimizer

Owner agent: `store-conversion`. Status: **built 2026-12-08**.

## Inputs
- The product handle(s): this week's hero and promoted pieces first (`docs/distribution/` hand-off,
  ERP week focus), then pages with product views but no adds (`funnel-diagnosis`).
- Shopify product: title, descriptionHtml, media alt text, SEO title/description, vendor, tags,
  variants, stock, compare-at price.
- The live page on osmossi.com (`/product/<handle>`) and the page code if a layout change is needed.
- Approved craft facts (`authenticity-storytelling`, `context/brand.md`).

## Checklist (score each: OK / FIX / MISSING)
1. **Title**: piece name + what it is + material/technique ("Macuira Handwoven Palm Bag – Blue").
   Same pattern within a collection. No typos.
2. **First two lines** answer "what is it and why is it special": handmade, by whom (partner brand
   and community where confirmed), and **Handmade in Colombia**.
3. **Proof of craft block**: hours or technique, materials, partner. Only confirmed facts.
4. **Size and fit**: dimensions in cm and inches, strap length, what fits inside (phone, wallet),
   and a photo on a person among the first 3 images.
5. **Images**: first image clean and true to life; then on a person, detail of the craft, scale.
   Every image has descriptive alt text (piece, color, technique), never empty or just the name.
6. **Care** and "every piece is unique" note.
7. **Service answers on the page**: free U.S. shipping from $70, free 15-day returns, Shop Pay pay
   in 4, gift box (only where true), WhatsApp help. Check the page already shows them before proposing.
8. **Reviews**: count and stars show when the piece has reviews; if none, propose a review request
   (`review-ugc-request`), never invented reviews.
9. **SEO**: SEO title ≤ 60 characters and meta description ≤ 155, with the buyer's search words
   (e.g. "handwoven Wayuu bag", "beaded bum bag", "Colombian handmade").
10. **Claims and accuracy**: no "sustainable", "eco", "ethical", "fair trade" without proof; the
    description names the right product; prices and offers match Shopify.

## Steps
1. Read the product in Shopify (look up by handle; never guess IDs) and open the live page.
2. Score the checklist. Fix the highest-traffic pages first.
3. Write the before/after for each FIX, and say where it is changed: Shopify field (title,
   description, alt text, SEO) or storefront (layout, site-wide text; English and Spanish).
4. Run `osmossi-brand-review` on the new copy.
5. Save to `docs/conversion/YYYY-MM-DD-pages.md` with status `draft · approved by ☐ · live ☐`.

## Output format
Per product: a table `# | Checklist item | Score | Current | Proposed | Where`, then the full
proposed description (English) ready to paste. Site-wide fixes (that apply to every page) go in a
separate section so they are done once in code.

## Rules
- Draft only; a partner approves and applies product changes. Prices are an approval gate.
- Don't invent dimensions, hours, communities or materials: mark them `TODO(confirm)`.

## Research basis (docs/research, 2026-12-02)
- Every page answers both objections: proof of craft (`authenticity-storytelling`) and styled, wearable photos (`02`).
- Show the service advantages competitors lack or charge for: free shipping from $70 (Lombia's threshold is $100), free 15-day returns, Shop Pay installments, the gift box, and WhatsApp help (`03`).
- Mark "Made in Colombia" clearly. Keep every claim provable (`06` §5).
