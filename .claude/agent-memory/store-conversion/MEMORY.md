# store-conversion memory

- 2026-12-08: Agent built. Baseline audit in `docs/conversion/2026-12-08-baseline.md`.
- Funnel numbers in storefront `site_events` include partners' tests; 19 of 20 abandoned checkouts
  since Oct 2026 were partners (Juan Pablo, Andrea). Leave them out.
- No sale since 2026-09-21. Every active product is over $70, so U.S. shipping is always free.
- Reviews: 0 on active products. Never invent reviews.
- Ópalo pages lack origin and maker facts; waiting on partners for confirmed facts.
- The `run-analytics-query` Shopify tool was removed from the connector; use `site_events` and orders.
