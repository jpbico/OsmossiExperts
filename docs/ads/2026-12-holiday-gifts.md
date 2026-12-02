# Meta campaign spec (DRAFT): 2026-12-holiday-gifts

**Status: draft for review · TRIAL RUN requested by Juan Pablo on 2026-12-02.** Nothing has been
created in Ads Manager. A partner launches it after both approval boxes are ticked.

Prepared by `distribution-ads` on 2026-12-02 (skills `meta-campaign-builder`, `hero-product-picker`,
`budget-split`, `brand-voice-copy`, `osmossi-brand-review`; margin math from `trade-cost-watch`).

## Summary

**Campaign:** `2026-12-holiday-gifts` · Objective **Sales** (optimize for **AddToCart**) ·
**Thu 2026-12-10 → Wed 2026-12-16** (7 days) · **$5/day** campaign budget · **Total $35**

Why these dates: the last week to order for Christmas delivery. Standard shipping cut-off is
probably Dec 13 and Express Dec 17 (still to be confirmed, see Questions). It is the "2–3 weeks
before a gifting moment" window in `budget-split`. It starts Thursday so the Tue 12/8 organic
Reel gets its 48-hour check first (rule: only boost what already works organically).

**Black Days results are not available.** Ads Manager can only be read with Claude in Chrome on a
partner's computer, and this was a cloud session. There is no baseline yet for CTR, CPC or cost
per add-to-cart. **Juan Pablo or Andrea: please paste the Black Days numbers** (spend, reach,
impressions, link clicks, CTR, CPC, add-to-carts, checkouts, purchases, and whether Purchase shows
in Events Manager). Until then, this spec uses outside benchmarks only.

**Check first:** SharePoint `Material Ads/Pauta Meta/Campana Alcance` (modified 2026-12-01) holds
Ravello and Macuira videos, which suggests a reach campaign may already be planned or running. If
one is live, don't run both on top of the $5/day. Tell me and I'll merge this spec into it.

## Hero product (`hero-product-picker`, live Shopify 2026-12-02)

| Rank | Product (link) | Line | Stock | Score (line + moment + trend + freshness) | Why now |
|---|---|---|---|---|---|
| **1 (advertise)** | [Bum Bag – Ravello](https://www.osmossi.com/product/opa006) | Opalo bum bag, $499 | **2** | 3 + 2 + 2 + 0 = **7** | Red, pink and silver: the holiday palette. Approved ad assets already exist (gift-box video and 4:5 image). Not fresh (Black Days hero), but no other bum bag has holiday colors plus 2 units plus ready creative |
| 2 (backup) | [Bum Bag – Oslo](https://www.osmossi.com/product/opa004) | Opalo bum bag, $499 | 2 | 3 + 1 + 2 + 0 = 6 | Teal, mint, coral, ivory and gold. Swap in if the Ravello drops to 0 |
| 3 (backup) | [Bum Bag – Turin](https://www.osmossi.com/product/opa008) | Opalo bum bag, $499 | 2 | 3 + 1 + 2 + 1 = 7 | Fresh, but colors not described on the product page and no approved ad creative |
| Alt. (lower risk) | [Mini Bag – Victoria](https://www.osmossi.com/product/opa013) | Opalo mini bag, $488 | 2 | 2 + 2 + 2 + 1 = 7 | Gold and silver; much better margin (below). Organic hero on Sat 12/12 |

Stock rule: at $35 the campaign should bring 0–1 purchases (benchmark cost per purchase
$36–40), so 2 units cover it. If the Ravello sells out, **pause the ad the same day** and swap to
Oslo (needs new creative) or end the run.

## Ad set

**Name:** `latina-luxury-advplus`

| Setting | Value |
|---|---|
| Conversion location | Website · pixel event **AddToCart**. The storefront fires it. Purchase happens on the Shopify checkout and is **not confirmed** to reach the pixel (`context/distribution.md` TODO). Switch to Purchase once Events Manager shows it with some volume |
| Locations | Florida, California, Texas, New York, New Jersey (Black Days reference) |
| Age · gender | 25–55 · women |
| Detailed targeting (as an **Advantage+ audience suggestion**) | Luxury shop, Handicraft, Luxury handbags, Ethical consumerism, Fashion accessories, Colombia, Handmade crafts, Sustainable fashion, Luxury goods |
| Languages | English and Spanish (all) |
| Placements | Advantage+ placements (Instagram Feed, Reels, Stories; Facebook Feed, Reels) |
| Budget | Campaign budget $5.00/day · end date Wed 2026-12-16 23:59 ET |
| One change to test (next run, not this one) | Either add Hispanic-heritage interests (Shakira, Sofía Vergara, Latina magazines), or a retargeting ad set (site visitors 30 days + IG engagers 60 days) once there is traffic. One variable at a time |

Note: `budget-split` names Miami–Fort Lauderdale–Boca and Los Angeles as the core. The five-state
reference audience includes them. Keeping the reference set means this run can be compared with
Black Days once its numbers arrive.

## Ads (1–2 from approved assets)

| Ad name | Asset (SharePoint) | Format |
|---|---|---|
| `reel-ravello-a` | `Ravello Box What's Inside 9x16_v9.mp4` (`4 - Marketing/Biblioteca generar contenido/Material Ads/Pauta Meta/Campana Alcance`, 2026-12-01) | Reel 9:16 |
| `image-ravello-a` | `osmossi_bumbag-giftbox_ig-feed_4x5_optA_v2.jpg` (`Material Ads/Pauta Meta`, 2026-11-20) | Image 4:5 |

Andrea: confirm both files are final and have **no** Black Days "15%" text or "One of a kind" on them.
Better option if it qualifies: run the **Tue 12/8 organic Reel** as the ad ("use existing post"),
so it keeps its likes and saves. Only if it passes the 48-hour check (top third of recent posts
for saves or link taps).

**Primary text A** (adapted from the SharePoint caption "Some gifts get opened once…", which said
"Latin American artisans"; changed to Colombia to match the store):
> Some gifts get opened once. This one stays a gift. 🎁
> The Ravello is hand-beaded by artisans in Colombia, bead by bead, with a cascading fringe in red, pink and silver. Handmade in small batches and curated by our family for yours.
> Shop the Ravello at osmossi.com

**Primary text B:**
> For the woman who taught you where you come from. 🤍
> A red hand-beaded bum bag, made by hand in small batches by artisans in Colombia. Worn crossbody from Nochebuena to every day after.
> Free U.S. shipping and 15-day returns.

**Headlines (max 40 characters):** A "Hand-beaded in Colombia. Gift-ready." (36) · B "The Ravello: a gift with roots" (30)
**CTA:** Shop now
**Website URL (no UTMs):** `https://www.osmossi.com/product/opa006`
**URL parameters (set on every ad; duplicates keep them):**
```
utm_source={{site_source_name}}&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}
```
The storefront drops `utm_term`, so the ad name in `utm_content` is the field that matters.

If Andrea confirms that every Ravello order ships in the hummingbird box, text A can add
"It arrives in our hummingbird gift box." Until then, "Gift-ready" in headline A refers to the
gift itself, not the packaging. Andrea can swap to headline B if she prefers to avoid it.

### Brand review (`osmossi-brand-review`, words and facts)

| Check | Result |
|---|---|
| Up to 2 emojis, elegant | PASS (1 each) |
| No "one of a kind", "last one", "limited", "we make"; Osmossi curates | PASS |
| No offer or discount wording | PASS (no offer in this campaign) |
| Origin "artisans in Colombia" | **CHECK.** The Ravello product page doesn't state the origin, and the Advent Day 1 note says "origin to confirm". The same wording was already published on Nov 26. Juan Pablo or Andrea: confirm in writing |
| "Wayuu" used only for Wayuu-made pieces | PASS (not used for Opalo beadwork) |
| Gift-box claim | **CHECK** (see above) |
| "Free U.S. shipping and 15-day returns" | Free Standard shipping from $70 (Shopify, 2026-11-19); the bag is $499. 15-day returns per the Black Friday notes. **CHECK** the returns policy page before launch |
| Link goes to the product page with UTMs | PASS |
| Product in stock, price matches | PASS (2 units, $499) |

## Offer check

Shopify discounts read on 2026-12-02: **Black Days: EXPIRED** (2026-11-26 → 2026-11-30 11:30 pm ET).
**WELCOME10: ACTIVE** (10%, full-price pieces only, new customers, one use; never shown in ads).
No other discount exists.
This campaign carries **no offer**. Result: **PASS**. If someone uses WELCOME10 on the Ravello, see
the margin table (an approved exception).

## Margin check (`trade-cost-watch`, costing mode INTERIM; interim assumption)

Formula from `context/business.md`: landed cost = Shopify cost × 1.275 + $8;
margin = (price paid − landed cost − $12 shipping − 3% of price paid) ÷ price paid. Minimum 30%.

| Product | Shopify cost | Landed cost | Price paid | 3% fees | Margin $ | Margin % | Result |
|---|---|---|---|---|---|---|---|
| Ravello, full price | $232.95 | $305.01 | $499.00 | $14.97 | $167.02 | **33.5%** | PASS |
| Ravello + WELCOME10 | $232.95 | $305.01 | $449.10 | $13.47 | $118.62 | **26.4%** | Approved exception (Juan Pablo, 2026-12-02); reported, not flagged |
| Victoria, full price (alt.) | $180.24 | $237.81 | $488.00 | $14.64 | $223.55 | 45.8% | PASS |
| Victoria + WELCOME10 | $180.24 | $237.81 | $439.20 | $13.18 | $176.21 | 40.1% | PASS |
| Macuira Black, full price (ref.) | $39.00 | $57.73 | $199.00 | $5.97 | $123.30 | 62.0% | PASS |

Lowest Ravello price that keeps 30%: ($305.01 + $12) ÷ 0.67 = **$473.15**.

**What the ad spend does to it** (ad spend is not in the 30% formula; shown so Juan Pablo sees the
full picture). If the whole $35 run brings one Ravello sale:
- full price: $167.02 − $35 = $132.02, **26.5%** of $499
- with WELCOME10: $118.62 − $35 = $83.62, **18.6%** of $449.10

Break-even on product margin: up to $167 of ad spend per full-price Ravello sale (overhead not
counted). The same $35 on the Victoria would leave $188.55 (38.6%). If Juan Pablo wants paid to
protect the 30% after ad cost, advertise the Victoria (or a Pausayu piece) instead of a bum bag.

## Watch (what success looks like)

At $5/day, expect about 1,000–2,300 impressions for the run (CPM $15–36), 10–70 link clicks, and
0–1 purchases. This run is for **learning**: the first add-to-cart baseline.

| Metric | Target | Benchmark (source) |
|---|---|---|
| Link CTR | above 1% (skill minimum); good is 2.4–3.2% | U.S. e-commerce link CTR ~2.4–3.2% (`docs/research/05`, Triple Whale via Moondesk / AdBacklog, accessed 2026-12-02) |
| CPC (link) | under $1.00 | Fashion jewelry CPC ~$1.72 (Noble Growth, accessed 2026-12-02) |
| CPM | read only | U.S. e-commerce ~$15–23; fashion jewelry ~$36 |
| Cost per add-to-cart | record it (first baseline) | none yet |
| Cost per purchase | record it | U.S. e-commerce ~$36–40 |

**Stop rules:**
1. After **$25 spent with no add-to-cart** (day 5): pause and swap the creative (the Victoria or a different Ravello asset).
2. After **3 days**, if link clicks are below 0.5% of reach: pause (`budget-split`).
3. If the Ravello stock reaches 0: pause the same day.

**Thursday check (Dec 10 and Dec 17):** I read the numbers a partner pastes (or Claude in Chrome on
a partner's computer, read only) and draft any change as steps for the partner.

## Launch steps for the partner (Ads Manager)

1. Confirm no other campaign is running (Black Days off; "Campana Alcance" status).
2. Create campaign → **Sales** → name `2026-12-holiday-gifts` → Advantage+ campaign budget **$5.00 daily**.
3. Ad set `latina-luxury-advplus`: Website, pixel Osmossi, event **AddToCart**; start Thu 2026-12-10 00:00, end Wed 2026-12-16 23:59 (New York); audience as in the table, interests as an Advantage+ audience **suggestion**; Advantage+ placements.
4. Ad `reel-ravello-a`: upload the Reel (or use the existing Tue 12/8 post), primary texts A and B, headlines A and B, CTA Shop now, Website URL `https://www.osmossi.com/product/opa006`, and paste the URL parameters above.
5. Duplicate the ad → rename `image-ravello-a` → swap in the 4:5 image. Check that the URL parameters were kept.
6. Preview on Instagram Reels, Feed and Stories. Check that the link opens the Ravello page.
7. Publish. Tick "Launched by" below.

## Approval

| Gate | Who | Box |
|---|---|---|
| Spend ($35, 7 days, $5/day) | Juan Pablo | ☐ |
| Creative and copy (Reel, image, texts A/B, headlines) | Andrea | ☐ |
| Origin "artisans in Colombia" confirmed in writing | Juan Pablo or Andrea | ☐ |
| Launched by | ☐ (name) | on ☐ (date) |

## Questions

1. **Juan Pablo / Andrea:** Black Days results (above) and whether Purchase shows in Events Manager.
2. **Juan Pablo:** is a campaign from `Campana Alcance` already running or planned?
3. **Juan Pablo:** is the Ravello (bum bag, 26.5% after ad cost) acceptable as the paid hero, or do you want the Victoria (38.6%)?
4. **Andrea:** do Ravello orders ship in the hummingbird box? Are both asset files final and free of Black Days text?
5. **Juan Pablo:** confirm the order-by dates. If confirmed, a variant C text with "Order by Dec 13 for Christmas delivery" can run Dec 10–13 only.
