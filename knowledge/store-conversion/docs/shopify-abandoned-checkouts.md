# Shopify Help: Recovering abandoned checkouts

- **Source:** https://help.shopify.com/en/manual/orders/abandoned-checkouts (redirects to .../create-marketing/abandoned-checkouts)
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- A checkout is abandoned when a customer enters their email but doesn't finish; it counts as abandoned after ten minutes.
- Recovery works only for some sales channels (e.g. Online Store, Buy Button).
- You can review abandoned checkouts and payment events, and recover with automated or manual emails.
- The page lists when recovery emails aren't sent, payment failures, high-risk blocks and third-party gateway cases.
- Abandoned checkouts can become draft orders; reports show recovery email results.

## How Osmossi applies it (our rules, not the source's)
- Our headless storefront hands off to Shopify checkout; check which channel our checkouts are attributed to before counting on recovery emails.
- Use aggregate counts only; no customer emails in reports.
