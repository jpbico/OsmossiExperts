# Google Analytics Help: URL builders and UTM parameters

- **Source:** https://support.google.com/analytics/answer/10917952
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Add UTM parameters to destination URLs to see which campaigns send traffic.
- Parameters include utm_source, utm_medium, utm_campaign (plus others such as utm_content, utm_term).
- Assign parameters consistently so reports stay accurate.
- URL builder tools exist for web and Android app ads; data appears in the Traffic acquisition report.

## How Osmossi applies it (our rules, not the source's)
- House convention: lower-case, hyphens, no spaces (examples/utm-and-ids.mjs in integrations-engineer).
- Session UTMs are appended to the Shopify checkout URL (AGENTS.md).
