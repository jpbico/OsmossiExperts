# Google Trends Help: FAQ about Google Trends data

- **Source:** https://support.google.com/trends/answer/4365533
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Trends shows an anonymized, categorized, aggregated sample of Google searches.
- Data is normalized by place and time so terms can be compared; values are relative, not search counts.
- Low-volume and duplicate searches and irregular (e.g. automated) activity are filtered out.
- Statistical noise can show as spikes; Trends is not a scientific poll.
- Use it as one data point among others; it differs from Autocomplete and Ads keyword volumes.

## How Osmossi applies it (our rules, not the source's)
- Report Trends as relative interest (0-100) with region and period, never as 'searches'.
- Confirm a spike with a second source (Pinterest Trends, Shopify search terms) before acting.
