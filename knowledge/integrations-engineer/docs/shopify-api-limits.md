# Shopify: API limits

- **Source:** https://shopify.dev/docs/api/usage/rate-limits (now /docs/api/usage/limits)
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Limits keep the platform stable and fair; rate limits differ per API (GraphQL Admin, REST Admin, Storefront).
- Rate limiting uses a leaky-bucket algorithm; figures for each API are documented with that API.
- Avoid throttling by requesting only needed data and caching.
- Input arrays are capped at 250 items.
- Pagination is limited to a maximum of 25,000 objects.

## How Osmossi applies it (our rules, not the source's)
- Batch product lookups in groups of at most 250 IDs.
- Build-time Admin snapshots (discounts, share pages) keep the last good copy if Shopify throttles or fails.
