# product-lead memory

- 2026-12-09: Agent built (development team). See `docs/dev/README.md`.
- 2026-12-09: First dev week (specs only, run as a subagent, so Andrés played Gabriela, Paula, Sofía,
  Tomás and Lucía). Picks: phone buy bar (price + Add to bag hidden under the stylist dock on phones),
  remove site-made claims + hide raw Shopify tags, ERP read-only `list_project_tasks` (build after the
  current ERP sessions, Juan Pablo's yes). Report: `docs/reports/dev-weekly/2026/2026-12-08-dev-weekly.md`.
- Cloud sessions here can't reach osmossi.com, Shopify, cdn.shopify.com or the store's Supabase
  (403). Workable fallback: run the storefront locally from a copy (scratch folder, `npm install`,
  `npx vite`) and serve real product text from Shopify MCP (read-only) through Playwright routes;
  label photos as placeholders. Lovable analytics and ERP Store results do work.
- Sofía agreed: origin line ("Handmade in Colombia") waits for Ópalo's confirmed facts; Tomás: claims
  change is tracked done/not done, not measured. `store-knowledge.ts` still says "eco-conscious
  materials" (backlog #5, needs red-team + redeploy).
