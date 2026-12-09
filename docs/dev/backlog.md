# Dev backlog

Ranked by `product-lead` with `dev-weekly-cycle` (score = shoppers helped × size of the block ×
confidence, each 1–3). Status: proposed · spec · approved · building · preview · live · measured ·
declined. Last ranked: 2026-12-09 (Andrés). Sources: `ux/2026-12-09-ux-audit.md` (U#),
`qa/2026-12-09-site-quality-baseline.md` (Q#), `docs/conversion/2026-12-08-baseline.md`.

| # | Item | Repo | Source | Score | Effort | Status | Spec / hand-off |
|---|---|---|---|---|---|---|---|
| 1 | Phone product page: price and Add to bag visible on arrival (bar above the stylist dock; full-width button) | storefront | U1; add to bag 5.8% of visits vs 8% target | 3·3·2 = 18 | S–M | spec (this week) | `specs/2026-12-09-phone-buy-button-visible.md` |
| 2 | Remove unproven claims from site text (hero, footer, Our Story, Google descriptions) and hide raw tags on product pages | storefront | U2, U3, Q4; baseline B | 3·2·3 = 18 | S | spec (this week) | `specs/2026-12-09-site-claims-and-tags.md` |
| 3 | Home first screen says what and where (hero line, first product row above the dock) | storefront | U4 | 3·2·2 = 12 | M | proposed | — |
| 4 | Origin line under the price ("Handmade in Colombia" + maker) from a Shopify field per brand | storefront + Shopify | U5; baseline C | 3·2·2 = 12 | M | proposed: waits for Ópalo's facts | — |
| 5 | Stylist store facts: drop "eco-conscious materials", check "fair pay" and "directly" (`store-knowledge.ts`) | storefront (function) | found while writing spec 2 | 2·2·3 = 12 | S (+ red-team; redeploy ~0.2 credits, pre-approved) | proposed | — |
| 6 | Technical SEO: one canonical per page (remove the static one in `index.html`), product URLs in the sitemap | storefront | Q2, Q3 | 1·2·3 = 6 | S–M | proposed | — |
| 7 | Accessibility basics: footer contrast, name/label mismatches, search combobox role, sort label, 8 px note | storefront | U8, U11, Q5–Q10 | 2·1·3 = 6 | S | proposed | — |
| 8 | Home speed: reserve space for product rows (layout shift 0.40), light hero icons | storefront | U12, Q1, Q11 | 3·1·2 = 6 | S–M | proposed | — |
| 9 | ERP connector: read project tasks (`list_project_tasks`) so approvals come from the source | ERP | weekly-cycle 2026-12-07, tooling risk | ERP pick (unblocks marketing reports) | S (+ maybe a read policy) | spec; build after current ERP sessions, with Juan Pablo's yes | `specs/2026-12-09-erp-project-tasks-read-tool.md` |
| 10 | Trust line under Checkout in the bag (free U.S. shipping, free returns, Shop Pay) | storefront | U7 | 2·2·1 = 4 | S | proposed | — |
| 11 | Shorter cookie banner on phones | storefront | U6 | 2·1·2 = 4 | S | proposed | — |
| 12 | One Spanish word for the bag ("bolsa" or "carrito"); shorter Spanish search placeholder | storefront | U9 | 2·1·2 = 4 | S | proposed: Andrea decides the word | — |
| 13 | Search results heading shows what was searched | storefront | U10 | 1·1·2 = 2 | S | proposed | — |
| 14 | Gift path on the site (gift box, holiday order-by date) | storefront | U16 | — | M | proposed: waits for the order-by decision (task 5) | — |
| 15 | ERP Store results without partners' own visits | ERP + storefront | weekly KPI 2026-11-30, finding 3 | — | M | proposed: needs a way to mark partner devices | — |
| 16 | One lock file in the storefront repo (npm lock is stale; bun lock current) | storefront (tooling) | Q12 | — | S | proposed | — |
| — | First UX audit (`ux-audit`) | storefront | dev team setup | — | M | done 2026-12-09 (local render, live site blocked) | `ux/2026-12-09-ux-audit.md` |
| — | First site-quality baseline (`site-quality-check`) | storefront | dev team setup | — | S | done 2026-12-09 (local build) | `qa/2026-12-09-site-quality-baseline.md` |
| — | Triage of the store-conversion baseline's storefront items | storefront | baseline 2026-12-08 | — | — | done: merged into #2 and #4; review stars already hidden until reviews exist | — |

Tie between #1 and #2: #2 is smaller, so it is built first. Product words, titles, alt text and SEO
fields are Shopify edits for a partner, not dev items: they stay in `docs/conversion/`.
