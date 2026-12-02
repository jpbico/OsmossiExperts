---
name: meta-campaign-builder
description: "Draft Osmossi Meta (Facebook/Instagram) campaign specs: objective, audience, $5/day budget, creative from approved posts, and dynamic UTM URL parameters, ready for Juan Pablo or Andrea to launch in Ads Manager. Use when planning paid promotion or reviewing a running ad."
---

# meta-campaign-builder

Owner agent: `distribution-ads`. Reference: `context/distribution.md` (Meta section, UTMs).

## Inputs
- The month plan's paid budget split (`growth-planner` / `budget-split`): $5/day is the agreed starting budget.
- The hero product and offer. Read the Shopify discount; check stock (most pieces have 1–2 units).
- Approved creative: an ERP post marked `ready` or `posted`, or a file in SharePoint `Material Ads/Pauta Meta/`.
- Past results from `insights` (`docs/reports/`) and your memory. The first baseline (Black Days) is still TODO(input).

## Steps
1. **Objective.** With pixel data and little spend, default to **Sales** (conversion event Purchase, or AddToCart while Purchase volume is near 0). Use **Traffic** only for gift-guide or awareness pushes.
2. **Name.** Campaign `YYYY-MM-<slug>` (the same slug as the organic posts). Ad set `<audience>-<placement>`, e.g. `latina-luxury-advplus`. Ad `<format>-<product>-<variant>`, e.g. `reel-ravello-a`.
3. **Audience.** Start from the reference audience:
   - FL, CA, TX, NY, NJ
   - women 25–55
   - interests: Luxury shop, Handicraft, Luxury handbags, Ethical consumerism, Fashion accessories, Colombia, Handmade crafts, Sustainable fashion, Luxury goods

   Suggest it as an Advantage+ audience suggestion so Meta can widen it. Propose at most one change per test, for example adding Hispanic-heritage interests (Shakira, Sofia Vergara, Latina magazines) or a retargeting ad set (site visitors 30 days, IG engagers 60 days) once there is traffic.
4. **Budget.** $5/day at the campaign level, with an end date. Above $5/day, or any new campaign, needs Juan Pablo's yes. Give the total for the run (for example, 7 days = $35).
5. **Creative.**
   - 1–2 ads from approved assets: a Reel (9:16) plus a 4:5 image or carousel.
   - Primary text in the brand voice, with variants A and B (see the SharePoint caption "Some gifts get opened once…").
   - Headline up to 40 characters; CTA Shop now.
   - Offer wording must match Shopify exactly. No "last one" or "limited".
6. **URL.** Website URL = the product or collection page without UTMs. URL parameters:
   `utm_source={{site_source_name}}&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}`
7. **Success.** Write what to watch: CTR above 1%, CPC under $1, cost per add-to-cart. Stop rule: after $25 spent with no add-to-cart, pause and swap the creative.
8. **Review a running ad.** If Claude in Chrome is available on a partner's computer, read Ads Manager:
   - spend, reach, clicks, CTR, CPC, add-to-carts, purchases
   - URL parameters
   Read only. Otherwise ask for the numbers.

## Output format
`docs/ads/<campaign-name>.md`:
```
Campaign: <name> · Objective · Dates · Budget $/day · Total $
Ad set: locations · age · gender · interests / Advantage+ · placements
Ads: name · asset (link) · primary text A/B · headline · CTA · URL · URL parameters
Offer check: Shopify discount <title> · % · products · dates · PASS/FIX
Watch: metrics + stop rule
Approval: Juan Pablo (spend) ☐ · Andrea (creative) ☐ · Launched by ☐ on ☐
```

## Rules
- You never launch, edit or pause ads. A partner does it in Ads Manager.
- Meta has no account-wide UTM setting. The URL parameters go on every ad; duplicating an ad keeps them.

## Research basis (docs/research, 2026-12-02)
- Benchmarks for the spec's "Watch" section (`05`): U.S. e-commerce CPM ~$15–23, link CTR ~2.4–3.2%, cost per purchase ~$36–40. Fashion jewelry, the closest category: CPM ~$36, CPC ~$1.72.
- Boost posts that have already earned saves and shares. Retarget site visitors and engagers once traffic exists.
- Ad copy must pass `osmossi-brand-review`, including the claims checklist.
