# ux-designer memory

- 2026-12-09: Agent built (development team). See `docs/dev/README.md`.
- 2026-12-09: First UX audit `docs/dev/ux/2026-12-09-ux-audit.md` (local render, placeholder photos).
  Key patterns: on phones the stylist dock covers the bottom ~150 px (top at 694 of 844), so anything
  important must sit above `--stylist-dock-h`; product pages print Shopify tags as 9 px chips; Spanish
  mixes "carrito" with English "bag". Desktop product page is fine. Measure positions with a
  Playwright probe (getBoundingClientRect), not by eye.
