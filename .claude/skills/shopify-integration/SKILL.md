---
name: shopify-integration
description: Rules and recipes for connecting Osmossi's storefront and ERP to Shopify - Storefront API for public catalog data, Admin API only at build time or in documented functions, optional requests for inventory and metaobjects, build-time snapshots for discounts and product shares, ID lookups, schema checks and the Shopify-style URL mapping. Use for any change that reads or writes Shopify data.
---

# shopify-integration

Owner agent: `integrations-engineer`. Status: **built 2026-12-09**.

## Rules (from the storefront `AGENTS.md`; it wins if they differ)
- **Public runtime = Storefront API only.** Admin credentials never reach a public route; the
  newsletter function is the single documented exception (create customer, set email consent).
- **Optional data in separate requests**: inventory and color-pattern metaobjects are merged in
  after the products load, so a missing permission never blocks products or collections.
- **Build-time snapshots** (`scripts/generate-automatic-discounts.ts`,
  `scripts/generate-product-shares.ts`): keep the last good snapshot if Shopify is down; Shopify
  changes appear on the next publish.
- **Cart and checkout are Shopify's**: the site shows estimates; Shopify is the source of truth.
- **Shopify-style URLs** map through `src/lib/shopifyPaths.ts`.

## Recipes
- Before any query or mutation: check fields with `mcp__Shopify__graphql_schema` and the docs with
  `mcp__Shopify__search_docs_chunks`; the API version changes quarterly.
- Look up IDs by handle or search; never guess them.
- Money is a decimal string in Shopify, integer cents in the ERP, with a currency code.
- Test with a recorded answer (fixture) in Vitest; never hit the live store from tests.

## Gates
Writes to Shopify (products, prices, discounts, customers, policies) are not dev work: they are
partner actions (prices and discounts: Juan Pablo). New Admin scopes need Juan Pablo's yes.
