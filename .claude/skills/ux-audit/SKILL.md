---
name: ux-audit
description: Audit how easy and attractive osmossi.com is to shop - first impression, navigation and menus, search, collections and filters, product pages, bag and checkout hand-off, the stylist chat, sign-up pop-up, footer and policies - on a phone and a laptop, in English and Spanish, and rank the fixes by how many shoppers they block. Use monthly, before a campaign sends traffic, and when insights shows a drop.
---

# ux-audit

Owner agent: `ux-designer`. Shared with `product-lead`. Status: **built 2026-12-09**.

## Inputs
- The pages that get traffic this week (`docs/distribution/` hand-off, ERP week focus) and the
  funnel from `insights` (where shoppers drop).
- The latest `docs/conversion/` audit (don't repeat Sofía's copy findings; link them).
- The live site or the Lovable preview.

## Journeys to walk (phone first, then desktop; English, then Spanish)
1. **Instagram visitor**: lands on a product page from a link with UTMs → understands what it is,
   price, size, origin → adds to bag → reaches Shopify checkout.
2. **Browser**: home → shop → filter by type and color → product → bag.
3. **Searcher**: searches "wayuu bag", "bolso", "regalo para mamá" → useful results?
4. **Gift buyer**: finds gift ideas, gift box and shipping times, delivery estimate.
5. **Asker**: opens the stylist chat or WhatsApp with a question.
6. **Returning visitor**: wishlist, recently viewed, language remembered, discount link kept.

## Checklist (score each: OK / FIX / MISSING)
- **First 5 seconds**: what Osmossi sells and why it's special is clear above the fold.
- **Navigation**: at most 2 taps to any collection; labels in the shopper's words; back works.
- **Product page**: photos large and swipeable, price and "Handmade in Colombia" visible without
  scrolling, size on a person, add to bag reachable with the thumb, trust lines (shipping, returns,
  Shop Pay, WhatsApp) near the button.
- **Feedback**: every tap answers (added to bag, out of stock, error) in plain words.
- **Speed felt**: images appear fast, no layout jumps, no blocking pop-up before the shopper sees
  the product.
- **Consistency**: same buttons, fonts and spacing everywhere; brand palette only.
- **Accessibility**: contrast, tap size, alt text, focus order, readable at 200% zoom.
- **Language**: no English left on Spanish pages (and vice versa), no machine-sounding Spanish.

## Steps
1. Screenshot each journey step with Playwright (390 × 844 and 1440 × 900), save in
   `docs/dev/ux/screens/YYYY-MM-DD/`.
2. Score the checklist; for each FIX write: what the shopper experiences, the fix, where it is made,
   effort S/M/L.
3. Rank by shoppers affected × how badly it blocks buying.
4. Ask `store-conversion` for a buyer's-eye check of the top 5 (`marketing-feedback-loop`).
5. Save to `docs/dev/ux/YYYY-MM-DD-ux-audit.md`; add the top items to `docs/dev/backlog.md` as
   proposed.

## Output format
Conclusion first (the 3 changes that would help most), then a table
`# | Journey step | Score | What the shopper experiences | Proposed change | Where | Effort`, then
screenshots.
