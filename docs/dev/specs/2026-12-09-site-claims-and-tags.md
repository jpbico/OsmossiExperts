# Say only what we can prove: remove "eco", "sustainable" and "fair trade" from the site, and hide raw product tags
Status: draft · approved by ☐ (Andrea: words/design) ☐ (Juan Pablo: claims, as in task 14) · built ☐ · live ☐
Requested by: Juan Pablo (dev week 2026-12-08) · Repo: storefront · Owner agent: storefront-developer (Nicolás)
Written by Andrés (product-lead) with Gabriela (ux-designer); words by Lucía (content-studio),
buyer's view by Sofía, metric by Tomás. First run: all roles played by Andrés.

## Problem (customer's view)
The site's own words (not the Shopify product texts) make claims Osmossi can't prove, in the
places a new visitor reads first, and product pages print internal SEO tags as tiny chips.
`context/brand.md` and the store-conversion claims rule: no "sustainable" or "eco" without proof;
"fair trade" is a certification claim we can't support (`docs/conversion/2026-12-08-baseline.md`, B).

Where it shows today (code `@22397c1`):
| Where the shopper sees it | Current English | Current Spanish |
|---|---|---|
| Home hero icon label (every visitor; `/` is the most viewed page, 563 views in 30 days) | Eco-Conscious | Eco-Consciente |
| Footer, every page | "…Original designs, sustainable practices, and artisan excellence." | "…Diseños originales, prácticas sostenibles y excelencia artesanal." |
| Our Story (24 views) | "…values authenticity, sustainability…"; "…ensuring fair trade practices…"; cards "Sustainable / Eco-friendly materials and responsible sourcing", "Fair Trade" | "…la sostenibilidad…"; "…asegurando prácticas de comercio justo…"; "Sostenible", "Comercio Justo" |
| Google result and share preview (home) | "Original designs, eco-conscious handcrafted goods … artisan ceramics, textiles, bags…" | (English only) |
| Our Story / Shop descriptions for Google | "…sustainable, fair-trade…"; "…ceramics, textiles…" (we sell no ceramics) | — |
| Product pages | Shopify tags as 9 px chips: "sustainable fashion", "Sustainable Luxury", "Slow Fashion", "kangaroo bag", "red fanny pack", "women's tote." (9 of 40 active products have sustainable/eco tags; Turin shows one run-on tag) | same tags |

**Sofía (store-conversion):** "At $169–$489 she is looking for a reason to doubt. 'Fair Trade'
without a seal, and 'kangaroo bag' under a hand-beaded piece, give her one. The product texts are
being cleaned in Shopify (Juan Pablo's task 14); the site must say the same thing. Proof beats
adjectives: handmade, small batches, the artisans' region, the hours, when confirmed."

## Proposed experience
1. Replace the claims above with the drafts below (all words are **drafts for Andrea**).
2. Product pages: **stop showing tags**. Tags stay in Shopify and keep working for search and
   "You may also like" (`ProductSearch.tsx`, `RelatedProducts.tsx`).
3. Our Story icons: the "fair-trade" and "sustainable" pictures go with the words; Andrea picks
   replacements from the existing set or the Canva kit (no new drawing by developers).
   TODO(confirm: Andrea) which icons.
4. Unused strings with the same claims (`hero.subtitle`, `values.subtitle`, `values.eco.desc`,
   component `ValueProposition.tsx`, not rendered today) are corrected too, so they can't come back.

### Draft words (Lucía, content-studio) — for Andrea's approval
> Brand check run (`osmossi-brand-review`): no eco/sustainable/fair-trade claims, "curate" not
> "make", "handmade in small batches" per brand rules, no "one of a kind". Spanish written, not
> translated word for word. Origin stays "Latin America" until each brand's country is confirmed.

| Key | English draft | Spanish draft |
|---|---|---|
| `values.eco.title` (hero label) | Handmade | Hecho a Mano |
| `values.eco.desc` | Made by hand, in small batches, by Latin American artisans. | Hecho a mano, en pequeños lotes, por artesanos de América Latina. |
| `values.subtitle` | Every piece carries a Latin American craft tradition and the hands that keep it alive. | Cada pieza lleva una tradición artesanal latinoamericana y las manos que la mantienen viva. |
| `hero.subtitle` | Handmade pieces from Latin American artisans, curated with care. | Piezas hechas a mano por artesanos de América Latina, seleccionadas con cariño. |
| `footer.tagline` | Handcrafted goods from Latin America, made in small batches and curated by a family in the U.S. | Artesanía de América Latina, hecha en pequeños lotes y seleccionada por una familia en EE. UU. |
| `about.lead` | Osmossi was born from a family's love for Latin America's artisan traditions. We curate handmade pieces for people in the U.S. who want to stay close to their roots and love well-made, authentic design. | Osmossi nació del cariño de una familia por las tradiciones artesanales de América Latina. Seleccionamos piezas hechas a mano para quienes viven en EE. UU. y quieren seguir cerca de sus raíces, con un diseño auténtico y bien hecho. |
| `about.body` | Every piece is handmade by artisans and independent brands from Latin America, with techniques rooted in their communities and a contemporary eye. We choose each one for its craft and the story behind it. | Cada pieza está hecha a mano por artesanos y marcas independientes de América Latina, con técnicas arraigadas en sus comunidades y una mirada contemporánea. Elegimos cada una por su oficio y la historia que la acompaña. |
| `about.sustainable` → title | Handmade | Hecho a Mano |
| `about.sustainableDesc` | Made by hand, in small batches | Hecho a mano, en pequeños lotes |
| `about.fair` → title | Close to the Makers | Cerca de Quienes lo Hacen |
| `about.fairDesc` | We work with artisan communities and independent brands. TODO(confirm: Juan Pablo) whether "directly" is true for every brand | Trabajamos con comunidades artesanas y marcas independientes. |
| Home meta + Organization description (`Index.tsx`, `index.html`) | Handmade bags, hats and home décor by Latin American artisans, curated by Osmossi, a family-run store in the U.S. | — (English only today) |
| Our Story meta (`AboutPage.tsx`) | Osmossi is a family-run U.S. store curating handmade Latin American bags and home décor, and the artisans behind them. | — |
| Shop meta (`ShopPage.tsx`, default) | Browse the Osmossi catalog: handmade Latin American bags, hats, wall décor and placemats. | — |

Kept as is (no claim problem): "Original Designs", "Premium Quality", "Curated with Purpose",
"Cultural Bridge". Flag for Andrea, not changed here: `values.quality.desc` says "techniques passed
down through generations": true only if confirmed per brand. TODO(confirm: Andrea).

## Acceptance criteria
- [ ] Searching the built site (`dist/` and `src/`) for `sustainab`, `eco-`, `eco `, `ecológic`,
      `sostenib`, `fair trade`, `fair-trade`, `comercio justo`, `ceramics` finds no customer-visible
      text (test added to `src/i18n` or `src/lib` that fails if these words return to translations,
      `index.html` or page meta).
- [ ] Product pages show no tag chips, in English and Spanish, phone and desktop; search for
      "fanny pack" and related products still work (existing tests pass).
- [ ] Home hero on 390 px shows the new label without wrapping worse than today, in both languages.
- [ ] Our Story shows Andrea's chosen icons; no broken images.
- [ ] Words match the approved table exactly (copy-paste from the approved version of this file).
- [ ] No new console errors; Lighthouse SEO on home and Shop not lower than baseline
      (`docs/dev/qa/2026-12-09-site-quality-baseline.md`).

## Measurement
**Tomás (insights):** "Honest answer: this change can't be measured on its own at ~50 real visits
a week. Track it as **done/not done** (zero unproven claims on the site, checked by the test) and
watch two numbers without crediting them to this change: home bounce rate (47%, Lovable analytics,
Nov 9 – Dec 9) and added to bag ÷ product viewers (39 / 89 in 30 days, ERP Store results,
2026-12-09, partners included). Google's snippet for the home page should show the new description
within a few weeks of publish: check in Search Console if Juan Pablo has it (TODO(input))."

## Build notes
- Files: `src/i18n/translations.ts`, `index.html` (meta description, og/twitter description,
  Organization JSON-LD), `src/pages/Index.tsx`, `src/pages/AboutPage.tsx` (text + icons),
  `src/pages/ShopPage.tsx` (default meta), `src/pages/ProductDetailPage.tsx` (remove the tags block,
  lines 352–358), `src/components/ValueProposition.tsx` (unused: delete or fix),
  `src/assets/fair-trade.png`, `sustainable.png`, `eco-conscious.png` (remove if unused after).
- Shopify-side work is **not** in this spec: product description claims (Gold Key, Eclipse) are
  Juan Pablo's task 14; tags can stay as they are.
- Product-share static pages are generated from Shopify at build: they use product text, not these
  strings; no change.
- **Found during the spec, not in scope:** the stylist chat's store facts
  (`supabase/functions/_shared/store-knowledge.ts`, `ABOUT`) say "value fair pay and eco-conscious
  materials", and the assistant may repeat what store info states. Fixing it is a separate,
  follow-up change because storefront `AGENTS.md` requires `chatCompliance.test.ts`, a
  `shop-assistant` redeploy and a `scripts/chatbot-redteam.mjs` run logged in
  `docs/ai-chatbot-governance.md`. Added to the backlog (#5). The search synonyms for
  "sustainable" in `product-search.ts` only match shoppers' words and can stay.

## Risks and approvals
- Claims are a legal/brand matter: **Andrea** approves the words; **Juan Pablo** confirms "directly"
  and that removing "fair trade" matches his task 14 decision.
- SEO: changing the home description may move the Google snippet for a while; low traffic from
  Google today (5 visits in 30 days, ERP Store results).
- Rollback: revert the commit. No data, credits or platform changes; Juan Pablo publishes.
