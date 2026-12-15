# Weekly KPI report – week of Dec 7 – Dec 13, 2026

Agent: `insights` (Tomás). Targets: `context/kpi-targets.md` (suggested 2026-12-09, **still not
confirmed by Juan Pablo and Andrea**, so every status below is against suggested targets).
Partners' tests (orders, checkouts, sign-ups by Juan Pablo, Andrea, Lucelly) are left out.

**Conclusion first:** the first two sales happened (Dec 11 and Dec 12, $365.10 in ERP sales), so
the "first order by Dec 17" milestone is met and 2 of the 3 December orders are in. Both buyers
had signed up for email first, and one used WELCOME10. But 2 orders is not a trend, traffic is
still small (55 real visits), and the site's add-to-bag count (1) is lower than the orders (2), so
the funnel counts cannot be trusted this week. Instagram and ad numbers were not provided.

## Top 5 vs targets
| KPI | This week | Last week | Dec target | Status | Source |
|---|---|---|---|---|---|
| Orders (revenue) | 2 ($365.10) | 0 ($0) | First order by Dec 17; 3 in Dec | On track (first order met Dec 11; 2 of 3) | Shopify orders Dec 7–13 (New York) and ERP Store results; neither order is a partner test (see Notes) |
| Real visits | 55 (Dec 9–15 window) | ~48 (Dec 3–9) | 75 a week | Off (73% of target) | ERP Store results, 7 days to 2026-12-15: 58 visits minus 3 from lovable.dev; partner visits still inside |
| Add to bag ÷ visits (lead signal) | 1.7% (1 of 58) | 5.8% (3 of 52) | ≥ 8% | Off, but count is doubtful (2 orders vs 1 add) | ERP Store results funnel, Dec 9–15 |
| Real email sign-ups (+ WhatsApp) | 2 (WhatsApp: not provided) | 0 | 10 a week | Off | Shopify customers tagged `signup-*` created Dec 7–13, partners excluded. WELCOME10 used 1 time (1 order) |
| Instagram saves + shares per feed post | not provided | not provided | 10 per post | No data | Andrea to paste from Instagram › Insights |

## Funnel (ERP Store results, 7 days Dec 9–15)
The ERP window is rolling, so it does not match Mon–Sun: it misses Dec 7–8 and includes Dec 14–15.
| Step | Count | Rate of visits | Guide |
|---|---|---|---|
| Visits | 58 | 100% | |
| Viewed a product | 30 | 51.7% | ≥ 40% (on track) |
| Added to bag | 1 | 1.7% | ≥ 8% (off; doubtful count) |
| Started checkout | 1 | 1.7% | |
| Ordered | 2 | 3.4% | Orders ÷ visits, from Shopify |

Weakest step: product view → add to bag (1 of 30 = 3.3%, guide ≥ 10%). **Data caveat:** 2 orders
were placed in the window but only 1 add to bag and 1 checkout were counted, so the site is
missing events (or the buyers' adds were not recorded). Until that is checked we can't tell a
page problem from a tracking gap. 30-day view (Nov 16–Dec 15): 239 visits, 107 product views, 39
adds, 17 checkouts, 2 orders; checkouts and adds still include partners' tests.
Sources (Dec 9–15): direct 39, Instagram 3, lovable.dev 3, Facebook 1, igshopping 1, shopify-email 1
(+10 internal hidden). **Instagram sent 3 visits (last week 1).** Countries: U.S. 40, Colombia 18
(some may be partners; not separable). Abandoned checkouts Dec 7–13 in Shopify: 2, both from the
buyer of order 1, who then bought the next day.

## Content (ERP calendar, Dec 7–13)
| | Posted | Plan | Status |
|---|---|---|---|
| Feed posts | 2 (Velitas Reel Dec 7, Expoartesanías carousel Dec 11) | 3 | Close |
| Stories | 7 days (Advent days 7–13, plus a family Story on Dec 7) | 7 | On track |
| Pinterest Pins | 0 | 3 | Off (app pending) |

Left as `idea`: the artisan Reel "37 hours" × Expoartesanías (planned Dec 9), the only artisan
process post of the week. Category mix of the 9 posted: product 6, lifestyle 2, content curation 1,
artisan process 0 (ERP `list_posts`). December plan, all statuses: product 71%, lifestyle 17%,
artisan 6%, curation 6% (ERP `get_category_mix`, 35 posts). Best post by saves + shares: not
measurable without Instagram insights. The carousel link carries UTMs
(`utm_campaign=2026-12-expoartesanias`); Stories use product stickers.

## Ads
No ad results provided. The Black Days numbers (Nov 26–30) are still missing. The draft
`2026-12-holiday-gifts` ($5/day, Dec 10–16, `docs/ads/2026-12-holiday-gifts.md`) has no launch
confirmation in the repo; Facebook sent 1 visit. Juan Pablo or Andrea: was it launched? If yes,
paste Ads Manager numbers (spend, reach, clicks, adds, purchases). Margin guardrail (≥ 30%,
including the WELCOME10 order): not checked this week.

## 3 findings
1. **First sales came from people on the email list.** Both buyers had signed up (popup and
   footer) before buying; one bought 31 minutes after signing up, with WELCOME10 via the welcome
   email. 2 of 2 is a tiny sample, but it is the only conversion path we have seen so far.
2. **The funnel counts are unreliable right now.** 2 orders against 1 add to bag means the
   top-of-funnel numbers undercount, so last week's "3 adds" and this week's "1 add" can't be compared
   as a page-quality trend. Page fixes can't be judged until tracking is checked.
3. **Instagram is working a little, not yet enough.** 7 days of Stories plus 2 feed posts gave
   3 tracked Instagram visits (1 last week); direct (39 of 58) still dominates and includes us.
   The 3rd feed post and the artisan Reel were not posted.

## Next 3 bets
| Bet | Why (evidence) | Owner | Metric | Score (impact·confidence·ease) |
|---|---|---|---|---|
| Keep the WELCOME10 popup/footer sign-up front and centre and push it in Stories | 2 of 2 buyers were sign-ups; 2 real sign-ups vs target 10 | `distribution-ads` / `store-conversion` | Real sign-ups a week; orders from sign-ups | 3·2·3 |
| Check add-to-bag and checkout tracking, then re-read the funnel; measure the phone buy bar after publish | 2 orders vs 1 add; buy bar shipped, not published | `store-conversion` (with development) | Add to bag ÷ product viewers, phone only, 14 days before vs after publish | 3·3·2 |
| Post the 3rd feed post and the artisan Reel, with UTM links on Story link stickers | 2 of 3 feed posts; Instagram visits 1 → 3 | `content-studio` / `distribution-ads` | Instagram visits a week; saves + shares | 2·2·3 |

## Hand-off
- `growth-planner`: first-sale milestone met; 1 more order hits the Dec target of 3. Sign-ups feed sales, so keep the WELCOME10 offer in the plan.
- `content-studio`: post the 3rd feed post and the artisan Reel; add one artisan-process piece a week (0 posted this week).
- `distribution-ads`: UTMs on every Story link; confirm whether the holiday-gifts ad launched and get Black Days numbers.
- `store-conversion`: check the add-to-bag/checkout count gap; phone buy bar to measure after publish (14 days before vs after, phone only).
- `market-intelligence`: no change.

## Missing data
- Instagram insights (reach, saves, shares, followers) for Dec 7–13: Andrea.
- Black Days ad results, and whether `2026-12-holiday-gifts` ran: Juan Pablo or Andrea (Ads Manager).
- WhatsApp chats started: whoever answers WhatsApp.
- Confirmation that the 2 buyers and 2 sign-ups are not friends or family testing: Juan Pablo, Andrea or Lucelly.
- Exact Mon–Sun site visits (ERP shows rolling 7 days) and phone vs desktop split for the buy-bar baseline: development/`store-conversion`.

## Notes
- Order 1 ($159.00 in ERP sales, $169.34 in Shopify order total) differs by $10.34 (likely shipping or tax; not verified). Order 2 is $206.10 in both. WELCOME10 was applied to order 2.
- Development shipped (not yet published) a phone buy bar and one-bar stylist dock (`docs/dev/handoffs/2026-12-13-phone-buy-button-and-stylist-bar.md`). Test logged; measure after Juan Pablo publishes.
- Sources: ERP `get_store_results` (7 and 30 days, read 2026-12-15), ERP `list_posts` and `get_category_mix` (2026-12), Shopify Admin API orders, customers and abandoned checkouts (read 2026-12-15).
