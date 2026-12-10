# Meta: Handling duplicate Pixel and Conversions API events

- **Source:** https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Meta recommends a redundant setup: Pixel in the browser plus Conversions API from the server.
- Deduplicate by matching `event_id` and `event_name` between browser and server events.
- Alternative: match on `event_name` with `fbp` and/or `external_id`.
- Browser events need a unique eventID per event.
- Events must arrive within 48 hours of each other to be treated as duplicates.
- The page links tools to verify deduplication.

## How Osmossi applies it (our rules, not the source's)
- We send Pixel only after cookie consent and no GPC (AGENTS.md); any future CAPI must obey the same consent and send the same event_id.
- content_ids: numeric Shopify variant IDs (examples/utm-and-ids.mjs).
