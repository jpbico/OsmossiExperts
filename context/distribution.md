# Distribution: channels, cadence, links, ads, leads

Agreed with Juan Pablo on 2026-11-29. Owner: `distribution-ads`. Other agents read this for
links and timing.

## Cadence (New York time)

| Channel | Days | Time | Notes |
|---------|------|------|-------|
| Instagram feed / Reel / carousel | Tue, Thu, Sat | **10:00–13:00** (default Tue 12:00, Thu 10:00, Sat 12:00) | The posts that actually worked in Nov 2026 went out late morning to early afternoon, not 7 pm |
| Instagram Stories | Daily | First frame ~11:00; reminder frame ~18:00 on offer days | Support Story for a Reel ~2 h after it |
| Pinterest | 3 Pins a week to start (Mon, Wed, Fri) | 20:00 | Pinterest is active but nothing has been posted yet. Gift Pins go up 4–6 weeks before the moment |

Change these times only from what the `insights` agent reports (reach and clicks per slot).

## Who publishes
- **Today:** Andrea publishes by hand in the Instagram app, then marks the ERP post `posted`.
- **Next (decided 2026-11-29):** option C, an ERP publisher that posts to Instagram and
  Pinterest through their official APIs, from December 2026. It only publishes posts Andrea
  approved (`ready` + Approve & schedule). Design and partner prerequisites:
  `docs/erp-publisher-design.md`. Stories with stickers and Reels with Instagram-library music
  stay manual.

## ERP post status flow
`idea` (planned) → Content Studio draft in the notes → Andrea approves → `ready` → published → `posted`.
The agents never set `ready` or `posted` themselves; they do it only when Andrea says so
(`requested_by: Andrea`).

## UTM convention (all links, from Dec 2026)

Campaign name format: `YYYY-MM-<slug>`, lowercase with hyphens, e.g. `2026-12-holiday-gifts`.
The same name is used for organic posts and the Meta campaign, so both roll up together.

| Where | utm_source | utm_medium | utm_campaign | utm_content |
|-------|-----------|-----------|--------------|-------------|
| Instagram organic (bio, Story sticker) | `instagram` | `organic` | `YYYY-MM-slug` | `<format>-<MMDD>`, e.g. `reel-1203` |
| Pinterest | `pinterest` | `organic` | `YYYY-MM-slug` | `pin-<MMDD>` |
| Meta ads (set once per ad, dynamic) | `{{site_source_name}}` | `paid` | `{{campaign.name}}` | `{{ad.name}}` (+ `utm_term={{adset.name}}`) |
| Shopify Email | `shopify-email` | `email` | `YYYY-MM-slug` or `welcome` | `<email-name>` |
| WhatsApp replies / broadcasts | `whatsapp` | `dm` | `YYYY-MM-slug` | `<topic>` |
| Creators | `<creator-handle>` | `creator` | `YYYY-MM-slug` | `<format>` |

- The storefront keeps `utm_source`, `utm_medium`, `utm_campaign` and `utm_content` for the
  session and passes them to checkout (`src/lib/marketingAnalytics.ts` in the Lovable store).
  It does not keep `utm_term`, so put the information that matters in `utm_content`.
- Product posts link to the product page (`https://www.osmossi.com/product/<handle>?…`);
  collections link to `https://www.osmossi.com/shop?collection=<handle>&…`.
- Story link stickers: keep the URL short. Drop `utm_content` if the sticker refuses a long link.
- Older links (Nov 2026) used `utm_medium=social` and `nov_giftguide`. Leave them; use the new
  convention from now on.

## Meta (Facebook / Instagram ads)
- Juan Pablo and Andrea both launch and manage campaigns in Ads Manager.
- The Meta pixel is installed on osmossi.com and fires PageView, ViewContent, AddToCart and
  InitiateCheckout from the storefront. Purchase happens on the Shopify checkout, so it reaches
  Meta only if Shopify's Facebook & Instagram app (or a checkout pixel) shares the same pixel.
  TODO(input): confirm Purchase shows in Events Manager.
- Paid budget: **$5/day** agreed starting budget. Each campaign still needs Juan Pablo's yes.
- Reference audience (Black Days, Nov 26–30, 2026, 15% off Opalo bum bags):
  - Locations: Florida, California, Texas, New York, New Jersey
  - Age 25–55, women
  - Interests: Luxury shop, Handicraft, Luxury handbags, Ethical consumerism, Fashion
    accessories, Colombia, Handmade crafts, Sustainable fashion, Luxury goods
- Ad creatives and caption copy: SharePoint `Material Ads/Pauta Meta/`.
- Ads Manager results are only reachable with Claude in Chrome on a partner's computer, so the
  agent can't see them from a cloud session. TODO(input): Black Days spend, clicks, purchases
  (first baseline).

## Owned audiences
- **Email:** Shopify Email (free up to 10,000 emails a month).
- **WhatsApp Business:** +1 728-227-3544 (the store's WhatsApp button already uses it).
- **Sign-up offer:** 10% off the first order (approved by Juan Pablo on 2026-11-29). It is a
  welcome code for new subscribers, not a store-wide sale. Code **WELCOME10**: segment
  "Customers who haven't purchased", one use per customer, created 2026-11-30 (Shopify
  gid://shopify/DiscountCodeNode/1669740003626, active from 2026-11-30 4:35 pm ET, no end date,
  combines with product discounts on other pieces since 2026-11-30, never two discounts on the same
  piece, and with shipping discounts). The sign-up form is merged into the storefront `main`
  and the `newsletter-signup` function is deployed; tested OK 2026-11-30. Live on osmossi.com
  after Publish. Setup steps:
  `docs/distribution-setup.md`.
- **Email footer:** store address + legal disclaimer, `docs/lead-capture/email-footer.md`.

## Creators
- Micro creators (5K–50K followers) who can promote handcrafted Latin American luxury goods:
  Latina, fashion, lifestyle, motherhood and home creators, ideally in Miami, Fort Lauderdale,
  Boca or Los Angeles.
- Offer: a gifted piece (if approved) and an affiliate code. **Pay cap: at most 5% of the
  revenue from the sales a creator brings or converts** (Juan Pablo, 2026-12-02). In practice that
  is a 5% commission on attributed sales and no upfront cash fee; it replaces the 10% commission of
  2026-11-29. **The gifted piece's cost counts toward the cap**: commission starts only after 5% of
  attributed sales has covered the piece's landed cost (`context/business.md`). So gift Pausayu
  pieces by default.
  Terms: see the `creator-outreach` skill. Every fee, gift and agreement needs Juan Pablo's yes.
