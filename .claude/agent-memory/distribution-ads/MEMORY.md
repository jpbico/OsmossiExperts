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

## Open items
- Black Days ad results (baseline), and whether Purchase reaches the pixel.
- WELCOME10 creation (start date), sign-up form build, Shopify Email flow, business address for the footer.
- Creator fee cap and commission rate.
- Publishing automation option A/B/C.
