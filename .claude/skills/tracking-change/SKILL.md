---
name: tracking-change
description: Add or change measurement on osmossi.com safely - Meta Pixel and Conversions API, GA4, UTMs, the site_events table and the ERP activity feed - so marketing gets trustworthy numbers without tracking visitors who declined. Use whenever an event, pixel, UTM rule or analytics ID is added or changed.
---

# tracking-change

Owner agent: `integrations-engineer`. Shared with `storefront-developer`, `qa-release`.
Status: **built 2026-12-09**.

## Where measurement lives (storefront)
- `src/lib/marketingAnalytics.ts`: Meta Pixel and GA4, behind empty-by-default ID constants; load
  only after cookie acceptance and without Global Privacy Control; page views sent manually per
  route; Meta gets numeric Shopify variant IDs, GA4 the handle; session UTMs appended to the
  checkout URL. `trackMarketingEvent` and `trackPageView` check `marketingAllowed()` every call.
- `site_events` table (anonymous insert with validated row-level security, admin-only read) and
  `src/lib/analytics.ts`: first-party funnel (page_view, product_view, add_to_cart,
  checkout_started) used by `insights` and the ERP Store Results.
- ERP activity feed: `supabase/functions/erp-activity` with `_shared/site-activity.ts`, kept in
  step with `src/lib/mcp/activity.ts` by a parity test.

## Steps
1. Ask `insights` which decision the new number serves and how it will be read
   (`marketing-feedback-loop`). No decision, no tracking.
2. Add the event in one place (the files above), with a test.
3. Consent: confirm nothing fires before acceptance, with GPC, or after the data-sharing opt-out.
4. Partners' own sessions: make sure `insights` can filter them out (document how).
5. Update `context/distribution.md` (UTM convention) or `docs/dev/integrations/<platform>.md`.
6. Hand-off to `insights`: event name, meaning, first date with data.

## Rules
- Adding a new tracker or ad platform, or sending new data to one, is Juan Pablo's call (and may
  need a privacy-policy update).
- Never send names, emails, phone numbers or addresses to ad platforms from the browser.
