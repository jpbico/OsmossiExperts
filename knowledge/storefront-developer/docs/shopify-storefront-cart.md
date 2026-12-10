# Shopify: Create and update a cart with the Storefront API

- **Source:** https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- `cartCreate` creates a cart and can add lines (merchandise/variant ID + quantity).
- `cart(id:)` retrieves an existing cart.
- `cartLinesUpdate` changes line quantities.
- `cartMetafieldsSet` attaches custom data to a cart.
- `cartBuyerIdentityUpdate` updates buyer details and preferences.
- The cart provides a `checkoutUrl` for handing off to Shopify checkout.
- Requires Storefront API version 2022-10 or later; related objects: Cart, CartLine, CartCost.

## How Osmossi applies it (our rules, not the source's)
- Cart additions return an explicit outcome; confirm and track only real quantity increases (AGENTS.md).
- Append session UTMs and a stored ?discount= code to checkoutUrl; Shopify checkout stays the source of truth.
