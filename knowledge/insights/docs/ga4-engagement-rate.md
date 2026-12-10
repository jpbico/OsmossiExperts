# Google Analytics Help: [GA4] Engagement rate and bounce rate

- **Source:** https://support.google.com/analytics/answer/12195621
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- An engaged session lasts longer than 10 seconds, or has a key event, or has 2 or more page views.
- Engagement rate = share of sessions that were engaged.
- Bounce rate = share of sessions that were not engaged.
- The page explains adding these metrics to reports and investigating low engagement.

## How Osmossi applies it (our rules, not the source's)
- Exclude partner/test traffic before reporting (examples/funnel.py).
- Always report the rate with its session count.
