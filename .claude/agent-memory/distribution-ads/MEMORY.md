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

## 2026-12-02 trial run (dry run for Juan Pablo; no ERP or Shopify writes)
- Outputs: docs/distribution/2026-12-07-week.md, docs/ads/2026-12-holiday-gifts.md, docs/creators/shortlist.md, docs/creators/brief-and-dms.md.
- ERP: the Dec 2026 month plan and the week focus for 12-07 are still empty. There is no ERP tool to set the week focus or month plan (growth-planner or a partner sets them). The proposed slug is `2026-12-holiday-gifts`.
- ERP: the Advent "24 Days" Stories (Dec 1–24) are scheduled at 11:30, not 11:00. They were kept: it's a consistent series inside the window.
- ERP: all 10 November Pinterest posts were never posted (still `idea`). The proposal is to move 3 of them into December rather than create duplicates.
- Shopify: Black Days EXPIRED 2026-11-30 11:30 pm ET. The `black-days` collection still exists with the "One of a kind" image. Marked-down (compare-at) pieces: Elegant Hat, Cielo, Eclipse, the 3 placemat sets. They're not WELCOME10-eligible. Placemat sets are now $120, not $148.
- Shopify: the `holiday-gift-guide` collection has 17 products (in stock, $120–$499), published to 6 channels. `Collection.publishedOnCurrentPublication` is deprecated in API 2026-10; use resourcePublicationsCount or publishedOnPublication.
- Shopify: the query filter `vendor:Opalo AND title:'Bum Bag*'` returned nothing; `vendor:Opalo` alone works.
- Product pages: Ravello doesn't state its origin (the Advent note says "origin to confirm"). The Macuira page says "sustainable", which is a claims risk. Tell store-conversion.
- SharePoint `Material Ads/Pauta Meta/Campana Alcance` (2026-12-01) has Ravello Box and Macuira Weaving videos. A reach campaign may be planned. Ask before adding a second campaign.
- Margin finding: on Opalo bum bags, a 5% creator commission alone gives 28.5% (below 30%); with a 10% code, 21.4%. Proposed: leave bum bags out of creator codes and commission (Juan Pablo to decide). Paid at $35/run on a full-price Ravello sale gives ~26.5% after ad cost; on the Victoria, 38.6%.
- The creator-outreach skill example "Camila ~$45" is off: Camila cost $36 → landed $53.90 (Pompoms is the ~$45 piece).
- Creator research: Firecrawl scrape of public instagram.com profile pages works (0 credits, via its matched provider) and shows followers, bio and ~3 recent posts with likes and comments. Firecrawl search with site:instagram.com snippets gives follower counts. Paid creator databases (influencers-club, Oriane) were NOT used (credits, beyond public). Modash public list pages are mostly off-niche.
- First creator shortlist: 10 names, top 3 @masvinoplease (LA, 🇨🇴), @valeriapinedar (Miami), @nicolemdragon (Miami/Bogotá). Status: all "to contact". Refresh every 2 weeks (next ~2026-12-16).
- Tool limits this session: no Claude in Chrome (cloud), so no Ads Manager reads. Black Days results are still missing. No Bash tool in this agent (use Grep/Read on saved tool-result files). Several marketing MCP servers (ahrefs, klaviyo, hubspot, etc.) failed to connect; not needed.

- 2026-12-03: ERP publisher (Module 11) built in jpbico/osmossi-partner-portal (commit 2f762fc). Approvers are Andrea and Juan Pablo. It's off and in dry run by default. Meta app "Osmossi ERP" (2070237383639204) with system user osmossi-publisher; IG business account 17841430926654508. Still pending: the cron job, the IG_BUSINESS_ACCOUNT_ID secret, Pinterest app plus Standard access, and publishing the ERP.

## 2026-12-15 weekly run (Dec 14-20), requested by Juan Pablo via Valentina
- ERP update_post notes limit is 5000 chars; Lucía's notes are near it, so append only short DISTRIBUTION lines and replace placeholders rather than adding blocks. update_post replaces notes: always send the full old text plus the append.
- Shopify: use `collectionByIdentifier(identifier:{handle:...})`, `collectionByHandle` is rejected. Shopify was reachable this run.
- All Dec 15-20 links verified (UTM campaign 2026-12-holiday-gifts). Created idea post 20e25281 (37 hours Reel, Fri 12-18 12:00). Older duplicate idea bdac03d0 (Dec 9) still open: lesson, list_posts the whole month before saying "no post exists".
- Pinterest: manual upload by Andrea is not blocked by the missing app approval. Proposed 3 hand-upload Pins (Dec 16, 18, 21).
- Holiday-gifts ad: launch status unknown; ask for Ads Manager paste. Ravello now $489 (spec still says $499). $5/day AddToCart will stay "Learning limited".
- Creators: no DM known sent; hold outreach until after Christmas (juan pablo decides).

## Open items
- Black Days ad results (baseline), and whether Purchase reaches the pixel.
- Andrea: turn on the welcome automation (condition orders = 0 → WELCOME10 series, else Welcome back). Sign-ups before that get no welcome email.
- Shopify Email welcome flow (Andrea).
- ERP publisher: Pinterest Standard access, Meta system user, access to the ERP repo.
- Juan Pablo: confirm the holiday order-by dates (Standard Dec 13, Express Dec 17); `docs/plans/2026-11-decisions.md` §2 is still open.
- Is the Black Days Meta ad off? Hide the `black-days` collection or fix its image (Andrea).
- Does every Ravello order ship in the hummingbird box? (Nov 28 rule: don't state which products ship in it.)
- Creator terms: bum-bag exclusion, whether gift shipping counts toward the 5%, payout method.
