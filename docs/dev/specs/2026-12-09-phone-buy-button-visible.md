# Show the price and "Add to bag" on a phone product page without scrolling
Status: approved by ☑ Juan Pablo (2026-12-13) ☐ Andrea (look, carrito/bolsa) · built ☑ (storefront `bf0ffb0`, on main 2026-12-13) · live ☐ (Juan Pablo publishes)
Requested by: Juan Pablo (dev week 2026-12-08) · Repo: storefront · Owner agent: storefront-developer (Nicolás)
Written by Andrés (product-lead) with Gabriela (ux-designer); marketing input from Sofía and
Tomás. First run: all roles played by Andrés.

## Problem (customer's view)
She taps a Story link to a bum bag on her phone. She sees the title, a photo and the stylist
chat. The price, "2 units available" and **Add to bag are hidden under the chat dock**: on a
390 × 844 screen the button starts at 790 px and the dock covers everything below 694 px (local
render of `@22397c1` with real Shopify product data, 2026-12-09; screens
`docs/dev/ux/screens/2026-12-09/06-phone-pdp-ravello-en.png`, `07-…-es.png`). She must scroll to
learn the price. Desktop is fine (screen 09).

Evidence:
- 53% of visitors are on phones (Lovable analytics, Nov 9 – Dec 9: mobile 540, desktop 464).
- Product pages are where buying starts: 89 product viewers → 39 added to bag in 30 days (ERP Store
  results, 2026-12-09, partners' tests included); last week only 3 of 52 visits added to bag (5.8%,
  target ≥ 8%; `docs/reports/weekly/2026/2026-11-30-weekly-kpi.md`).
- UX audit finding #1 (`docs/dev/ux/2026-12-09-ux-audit.md`).

**Sofía (store-conversion):** "Her doubt in her words: *'How much is it? … oh, it's $489, never
mind.'* When the price shows up only after she scrolls past a chat box, it feels like it was hidden.
Price, stock and the button together, calm, in the first screen. No new sales words: the price and
'Add to bag' are enough."

## Proposed experience
Phone first (below the desktop breakpoint, `lg` = 1024 px):
1. On arrival, a slim **buy bar** sits directly above the stylist dock: price (with the sale price
   rules `PriceDisplay` already applies) on the left, **Add to bag** on the right, 48 px tall,
   tokens only (`bg-background`, `btn-heritage`), thin top border. It uses the dock height the
   layout already publishes (`--stylist-dock-h`), so the dock and the bar never overlap.
2. When the page's own price/Add to bag row scrolls into view, the bar hides (no two buttons on
   screen); when it scrolls away, the bar comes back.
3. Sold out: the bar shows the price and a disabled "Sold Out" (existing words), same as the page.
4. Tapping Add to bag in the bar behaves exactly like the page button: same `addItem` call, same
   explicit outcome (added / limit / failed), same toast, same tracking (only on `added`;
   storefront `AGENTS.md`, cart outcome rule).
5. The page's own Add to bag button becomes **full width on phones** (design guide).
6. Desktop: no change.

Words: **no new customer-facing text.** It reuses `product.addToBag`, `product.soldOut` and
prices. Andrea still approves the look (screenshots before release).
Open word question for Andrea (not blocking this spec): Spanish says "Añadir al Carrito" while
English says "Bag" and the design guide says "Agregar a la bolsa". Draft options, for Andrea:
"Agregar a la bolsa" / "Tu bolsa" **or** keep "carrito" everywhere. TODO(confirm: Andrea).

Mock-up: none yet; Gabriela draws it on the preview screenshots during the build review.

## Acceptance criteria
- [ ] On a 390 × 844 screen, opening `/product/opa006` shows the price and an Add to bag button
      fully visible above the stylist dock, without scrolling, in English and Spanish.
- [ ] Same on 360 × 740 and 430 × 932, and with the chat dock expanded to its compact state with a
      reply (dock taller): the bar stays above the dock.
- [ ] Only one Add to bag is visible at a time (bar hides when the in-page button is on screen).
- [ ] One tap adds one unit; a second tap on a 1-unit piece shows the existing stock-limit message;
      tracking fires once per successful addition only (existing tests still pass; add one test for
      the bar using the same handler).
- [ ] Sold-out product: bar shows "Sold Out" disabled.
- [ ] Desktop (1440 × 900) product page unchanged (screenshot compare).
- [ ] Bar is reachable by keyboard and has a clear spoken name ("Add to Bag, $489.00").
      Tap targets ≥ 44 px, contrast ≥ 4.5:1, respects reduced motion (no slide animation).
- [ ] No new console errors; Lighthouse mobile performance on a product page not lower than the
      baseline in `docs/dev/qa/2026-12-09-site-quality-baseline.md` (re-measured with products).
- [ ] `bun run test`, type check and build pass.

## Measurement
**Tomás (insights):** "Metric: **added to bag ÷ product viewers, phones only**, from `site_events`
(product_view → add_to_cart by session, device from user agent), excluding lovable.dev and internal
traffic. Baseline: not split by device yet — today's whole-site figure is 39 of 89 product viewers
(44%) over 30 days and 3 of 52 visits added in Dec 3–9 (ERP Store results, read 2026-12-09), with
partners' visits inside. I'll compute the phone-only baseline for the 14 days before release and
read the same number 14 days after. Expect it to go up; with ~50 real visits a week, call it a
signal, not proof, unless the change is large." Read in the first Monday report ≥ 14 days after
Juan Pablo publishes.

## Build notes
- Files: `src/pages/ProductDetailPage.tsx` (bar + IntersectionObserver on the existing price row;
  extract the add handler so both buttons share it), possibly a small `src/components/MobileBuyBar.tsx`;
  read `--stylist-dock-h` (set in `src/components/stylist/StylistLayout.tsx`).
- Keep rules in storefront `AGENTS.md`: cart outcome and tracking rule; stylist docked at the
  bottom on mobile, no floating bubble; price display checks automatic-discount eligibility (reuse
  `automaticDiscountPrice` + `PriceDisplay`, do not duplicate logic).
- The page bottom padding (`pb-44`) may need the bar's height added so the footer isn't covered.
- No new data, tables, secrets, trackers or Shopify fields.

## Risks and approvals
- Risk: bar + dock take ~200 px of an 844 px screen. If the photo feels squeezed, Gabriela's fallback
  is to shrink the dock on product pages only (needs an `AGENTS.md` note). Decide at preview review.
- Rollback: revert the commit; nothing stored.
- Approvals: **Andrea** (look, and the bolsa/carrito word choice); **Juan Pablo** publishes. No
  credits, no data or platform changes.
