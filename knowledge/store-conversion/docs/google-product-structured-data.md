# Google Search Central: Product structured data

- **Source:** https://developers.google.com/search/docs/appearance/structured-data/product
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Product markup can enhance results in Google Search, Images and Lens.
- Two kinds: product snippets (pages where you can't buy; reviews and ratings) and merchant listings (pages where you can buy; price, availability, shipping, returns, sizing).
- Richer product data makes more enhancements eligible.
- Use structured data together with Google Merchant Center feeds for the most visibility.

## How Osmossi applies it (our rules, not the source's)
- Our product pages are purchase pages: use the merchant-listing fields (examples/product-jsonld.json).
- Ratings markup only when approved reviews exist.
