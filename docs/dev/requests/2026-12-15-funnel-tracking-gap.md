# Check why orders (2) outnumber adds to bag (1) in the site funnel
From: Sofía (store-conversion), with Tomás's report as the source · Date: 2026-12-15
Where: storefront · Pages or screens: `src/lib/analytics.ts`, `src/stores/cartStore.ts`, `src/components/CartDrawer.tsx`, `src/components/CookieConsent.tsx`, ERP Store results funnel
Status: draft · accepted by product-lead ☐

## The partner's problem
The ERP funnel for Dec 9–15 shows 58 visits, 30 product views, **1 add to bag, 1 checkout started, 2 orders** (ERP `get_store_results`, read 2026-12-15; Shopify orders are not consent-gated, the other steps are). Tomás' weekly KPI (`docs/reports/weekly/2026/2026-12-07-weekly-kpi.md`) says the funnel "cannot be trusted this week". Partners decide page work from this number (the phone buy bar will be measured with it), so a silent undercount will mislead them.

## Evidence (no customer names)
- Order A: Dec 11, 6:31 pm ET, $169.34. Path: first visit source `osmossi.com`, then the Shopify checkout page. Two abandoned checkouts by the same buyer on Dec 10 at 8:12 and 8:13 pm ET. She used the site's bag and its Checkout button.
- Order B: Dec 12, 11:57 am ET, $206.10, WELCOME10. First visit source `osmossi.com`, landing page `shop.app/checkout/.../shoppay` (a Shop Pay checkout).
- Code facts (read 2026-12-15, `main`):
  1. `trackEvent` returns before inserting unless cookie consent is `accepted` (`analytics.ts` line 42). Visitors who ignore or decline the banner leave no events, including `page_view`, yet they can order.
  2. `add_to_cart` fires only after a successful increase through the site's bag (`cartStore.ts` line 110). A bag stored from an earlier day and sent straight to Checkout gives `checkout_started` with no add that day.
  3. `summarizeFunnel` (`lib/mcp/activity.ts`) counts distinct sessions per step independently, not as a chain.
  4. Buying with Shop Pay from outside the site's bag produces none of the four events.
- My guess: this is mostly consent and path, not a broken event. **I cannot confirm it**: I can't read `site_events` from the marketing session.

## What we'd like
1. **Check, no code change** (storefront-developer or integrations-engineer, read-only): from `site_events` for Dec 9–15, list per session (session ids only, no personal data): did it have `page_view`, `product_view`, `add_to_cart`, `checkout_started`, with timestamps. Tell us whether the 1 add and the 1 checkout were the same session, and whether they match Order A's evening on Dec 10 (about 8 pm ET). Add the answer to `docs/dev/handoffs/`.
2. **Ask Andrea or Juan Pablo** to open osmossi.com in a clean browser, accept cookies, add a bag piece, check out, and confirm the rows appear. And once without accepting, to confirm nothing is written.
3. **Decide with Juan Pablo (his gate: new trackers, `context/approval-gates.md`)**, only if the check shows many orders with no events:
   - Option A: leave it. Report orders and checkouts from Shopify; show the site funnel as "consenting visitors only".
   - Option B: a consent-free, aggregate-only count (a number per day, no session id, no cookie, no ad-platform data) for add to bag and checkout, shown separately in ERP Store results. Needs a privacy review by `security-engineer` and Juan Pablo's yes.
4. Whatever is decided: say in ERP Store results that site steps count visitors who accepted cookies (one line, EN/ES).

## How we'll know it worked
Today: add to bag 1 vs orders 2 (Dec 9–15). Target: the check names the cause, and the ERP page states what the site steps count. Not measurable beyond that at this traffic.

## Deadline or campaign it supports
Before Tomás compares the phone buy bar (14 days before vs after publish). Not urgent for Christmas.
