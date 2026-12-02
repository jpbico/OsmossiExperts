# distribution-ads memory

## Decisions (Juan Pablo, 2026-11-29)
- Keep Tue/Thu/Sat feed posts + daily Stories; schedule late morning to early afternoon (10:00–13:00), the times that actually worked in November, not 7 pm.
- Pinterest is active but has never been posted. Partners want automatic posting (see docs/distribution-setup.md §5).
- Andrea publishes by hand today; automation (Meta Business Suite or another tool) is wanted later.
- Juan Pablo and Andrea both run Ads Manager. The Meta pixel is installed (storefront fires PageView/ViewContent/AddToCart/InitiateCheckout).
- Welcome offer: 10% off the first order for email sign-ups (same as Lombia). Email tool: Shopify Email.
- WhatsApp Business: +1 728-227-3544.
- Creators: micro (5K–50K); offer a mix of gift, fee and affiliate code.

## Facts learned
- November 2026 calendar: 10 Pinterest entries planned, all still `idea`.
- The Black Friday Story link sticker failed with the long UTM URL. Keep sticker links short.
- The storefront (Lovable project 8221713c-…) has no newsletter form. It stores 4 UTM keys (not utm_term) and passes them to checkout.
- Meta Ads Manager isn't reachable from a cloud session (no Claude in Chrome); it needs a partner's computer.
- The December 2026 month plan was empty on 2026-11-29. `growth-planner` must fill it before scheduling December.

## Decisions (Juan Pablo, 2026-11-29, round 2)
- WELCOME10 starts the day the sign-up form goes live. Segment "Customers who haven't purchased" (gid://shopify/Segment/655943991594), one use per customer. Not created yet; create it on go-live day.
- Sign-up form built in code (storefront repo, branch claude/newsletter-signup), with no Lovable credits. Rule: build in code and push to GitHub, don't spend Lovable credits.
- Publishing automation: option C (ERP publisher), start in December. Design in docs/erp-publisher-design.md.
- Creator affiliate commission: 10% (superseded 2026-12-02, see below).
- Email footer: store address + Osmossi disclaimers (docs/lead-capture/email-footer.md).

## 2026-11-30
- Form merged to storefront main. Lovable does NOT deploy edge functions synced from GitHub: a changed function needs one short Lovable chat message "Deploy the existing edge function <name>... do not change code" (about 0.4 credits).
- Test sign-up OK: the customer was created SUBSCRIBED with tags newsletter-welcome, signup-footer, lang-en. Test customer: juanpabloamtest1@live.com (to delete once confirmed).
- WELCOME10 created (DiscountCodeNode/1669740003626): 10%, all products, segment "Customers who haven't purchased", once per customer, combines with shipping only, starts 2026-11-30.

- Storefront main 3f1b1d9 (2026-11-30): links with ?discount=CODE apply the code at Shopify checkout (kept 14 days); Shopify-style links (/products/x, /collections/y, /discount/CODE, /cart, /policies/...) redirect to our routes. Use /product/<handle> in our own links; Shopify's /products/ links also work now.

- 2026-11-30: WELCOME10 changed to combine with product discounts (Juan Pablo). Shopify applies one product discount per piece. A code can only sit next to a sale in the same order if BOTH are set to combine with product discounts, so set future sales that way. Customers are told: "WELCOME10 doesn't combine with other discounts on the same piece."

- 2026-11-30: the sign-up function tags returning buyers `newsletter-returning` (no WELCOME10). Customers get the same "Gracias" either way, so the form can't reveal who has ordered. Welcome automation: condition on orders = 0 → WELCOME10 series, else the "Welcome back" email. The bag note says WELCOME10 is first-order only.

- 2026-11-30: storefront published (Lovable deployment d582cd7a, main cd845ef): sign-up form, discount links, Shopify-link redirects and bag sale/code totals are live. Test customer juanpabloamtest1@live.com deleted.

- 2026-12-02: WELCOME10 now applies only to the hidden automatic collection "WELCOME10 eligible (full price)" (gid://shopify/Collection/524698255658, handle welcome10-eligible, rule: compare-at price is empty). Marked-down pieces keep their reduced price. The storefront bag mirrors this (main 1924b66). Customer wording: "WELCOME10 doesn't apply to pieces already marked down."

- 2026-12-02 (Juan Pablo): creator pay is at most 5% of the revenue they bring or convert, so commission is 5% and there's no upfront fee. Minimum margin is 30%. Unit costs are in Shopify (inventoryItem.unitCost).

- 2026-12-02 (Juan Pablo): a gifted piece counts toward the creator's 5%, so commission starts only after 5% of attributed sales has covered the piece's landed cost. Gift Pausayu pieces by default.

## Open items
- Black Days ad results (baseline), and whether Purchase reaches the pixel.
- Andrea: turn on the welcome automation (condition orders = 0 → WELCOME10 series, else Welcome back). Sign-ups before that get no welcome email.
- Shopify Email welcome flow (Andrea).
- ERP publisher: Pinterest Standard access, Meta system user, access to the ERP repo.
