# Google Analytics: Measure ecommerce

- **Source:** https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Ecommerce events measure shopping behavior: product popularity and promotion effects.
- Events include view_item_list, select_item, view_item, add_to_cart, remove_from_cart, begin_checkout, purchase, refund, and promotion events.
- Each event carries an `items` array; items accept up to 27 custom parameters.

## How Osmossi applies it (our rules, not the source's)
- GA4 keeps the product handle as item_id (AGENTS.md); Meta gets numeric variant IDs.
- add_to_cart fires only for a successful quantity increase.
- purchase is recorded by Shopify checkout, not by our pages.
