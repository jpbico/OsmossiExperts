# Hand-off: phone buy bar + one-bar stylist dock (storefront)

From: storefront-developer (Nicolás), run by product-lead (Andrés) · 2026-12-13
Spec: `docs/dev/specs/2026-12-09-phone-buy-button-visible.md` (approved by Juan Pablo 2026-12-13)
Extra request from Juan Pablo the same day: on phones the closed stylist dock shows only its navy
bar, labelled "Ask your AI stylist", with an obvious way to open it.

## What changed (storefront repo, on main)
- `770b10c` Phone buy bar: `src/components/MobileBuyBar.tsx` (new), `src/pages/ProductDetailPage.tsx`.
  Price + Add to bag sit directly above the dock (`--stylist-dock-h`), same `PriceDisplay` props and
  the same `handleAddToCart` as the page button; hides while the page's own row is on screen. Page
  button full width on phones. Desktop unchanged. No new words.
- `bf0ffb0` One-bar dock: `src/components/stylist/StylistLayout.tsx`, `src/i18n/translations.ts`
  (`stylist.dockLabel`, `stylist.newAnswer`), `src/lib/aiShopView.test.ts`, `AGENTS.md` (one line).
  Closed dock = navy bar "Ask your AI stylist" / "Pregúntale a tu asesora de estilo IA" (wraps, never
  cut, so the AI disclosure shows), gold round arrow (bounce off with reduced motion), grab handle,
  dot for an unread answer, spinner while thinking. Tap opens the full chat.

## Tests
- `vitest run`: 176 passed (5 new for the buy bar, dock test updated to the new design).
- `tsc --noEmit -p tsconfig.app.json`: clean. `vite build`: OK.
- Local render with real Shopify product text and placeholder photos (store hosts are blocked from
  the build container): 360x740, 390x844, 430x932, en + es, desktop 1440x900; scroll hides the bar;
  one tap adds to bag; footer not covered; 0 console errors.

## Not checked (for qa-release)
- Dock with a real stylist answer (chat function not reachable from the build container): unread dot
  and spinner checked in code only.
- Second tap on a 1-unit piece (existing stock-limit logic, unchanged).
- Lighthouse mobile performance vs. the 2026-12-09 baseline.

## Needs a partner
- Andrea: approve the look (before/after screenshots sent to Juan Pablo), and the open word question
  "Añadir al Carrito" vs "bolsa".
- Juan Pablo: publish in the Lovable editor when ready. No function redeploy needed.
- Tomás: phone-only add-to-bag ÷ product viewers, 14 days before vs after publish.
