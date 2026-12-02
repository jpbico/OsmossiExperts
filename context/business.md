# Osmossi: business context

Osmossi curates and sells handmade Colombian accessories and home decor (Wayuu weaving, palm fiber and
beadwork) to Latina women in the US. Store: [osmossi.com](https://www.osmossi.com)
(Shopify `osmossi.myshopify.com`, Basic plan, USD, Eastern time).

## Catalog (from Shopify, 2026-11-19)
43 products, 42 active. Most products have only 1–2 units in stock.
**Always read live stock and prices from Shopify; this table is a snapshot.**

| Line | Vendor | Products | Price (USD) |
|------|--------|----------|-------------|
| Wayuu & palm bags: Macuira totes, Pompoms mochilas, Camila, Kai, Half Moon, Full Moon, Fresh Romance | Pausayu | 18 | 169–229 |
| Beaded bum bags: Ravello, Turin, Metz, Vernier, Oslo, Tanta, Quíos, Zadar, Montreal, Nature, Lucca, Noir | Opalo | 12 | 499 |
| Beaded mini bags: Victoria, Raining Gold/Silver/Amber, Braidy Rain, Amber Feather | Opalo | 6 | 467–488 |
| Palm hats: Elegant Hat, Rainbow Hat | Pausayu | 2 | 149–159 |
| Placemats: Gold Key, Carmen Gold Blue, Gold Rainbow | Pausayu | 3 | 37 each (Gold Key set of 4 is a $148 draft) |
| Wall decor: Cielo, Eclipse | Pausayu | 2 | 209–229 |

The **bags** are the core line and the main price-benchmark set.

## Storefront links
- Product page: `https://www.osmossi.com/product/<handle>`
- Collection: `https://www.osmossi.com/shop?collection=<handle>` (the home page lists collections)

## Shipping (from Shopify, 2026-11-19)
- Ships from **Boca Raton, FL**.
- US Standard: **free on orders $70+**, $8 under $70. US Express: $15.
- International: 27 countries via USPS / DHL Express (calculated rates).

## Costs and margin
**Costing mode: INTERIM.** Change this line to `FULL` once the ERP costing program has
overwritten the Shopify cost with the total cost.

- **Minimum margin: 30%** on the price actually paid (Juan Pablo, 2026-12-02).
- **Shopify unit cost** (`inventoryItem.unitCost`) is currently the **product cost only**. It
  excludes freight, duties, packaging and overhead (Juan Pablo, 2026-12-02). The plan is to
  calculate the full cost in the Osmossi ERP and then overwrite the Shopify cost with it.
- **Until then, agents use this interim assumption** (set by Claude on 2026-12-02 and labeled
  as an assumption; partners can change any line):

  | Cost | Interim assumption | Basis |
  |---|---|---|
  | Duties | +12.5% of Shopify cost | Section 301 tariff on Colombian goods since 2026-07-24; assumes 0% normal duty under the U.S.–Colombia TPA (`docs/research/06-threats-and-risks.md`) |
  | Inbound freight, broker and per-package fees | +15% of Shopify cost | Working assumption confirmed by Juan Pablo (2026-12-02) until better data |
  | Packaging (pouch, hummingbird gift box, wrap, tag) | +$8 per unit | Assumption; replace with ERP actuals |
  | Outbound shipping paid by Osmossi | $12 per order | Assumption; free U.S. shipping from $70 |
  | Payment fees | 3% of the price paid | Shop Pay / card processing, approximate |
  | Overhead (salaries, software, rent) | not allocated per unit | The 30% margin must cover it |

  **Landed cost per unit = Shopify cost × 1.275 + $8.**
  **Margin = (price paid − landed cost − $12 shipping − 3% of price paid) ÷ price paid.**
- **When the mode is FULL:** use the Shopify cost as the total cost. Then don't add the duty,
  freight or packaging lines; only add outbound shipping and payment fees if the ERP cost excludes
  them, which the ERP program should say.
- Where Shopify has no cost (2026-12-02: Full Moon Bag, the three placemat sets), say so and
  don't estimate it.
- **Approved exception:** WELCOME10 on Opalo bum bags gives about a 26% margin (interim). Juan
  Pablo accepts this as the cost of first sales (2026-12-02). Report it, but don't flag it as a
  breach. Any other offer below 30% still needs his yes.

## Goals
- Revenue: **$5,000–6,000 per month**, growing **10–20% year over year**.
- Baseline: the store is live and **waiting for its first sale** (as of 2026-11-19).

## Team
- **Juan Pablo**: final decision maker.
- **Andrea**: approves content and publishing.
- **Lucelly**: partner; no marketing role for now.

## Systems
- Osmossi ERP (CRM › Marketing: social calendar, month plan, week focus, trends, store results)
- Shopify (catalog, orders, customers, analytics, discounts)
- Canva (design), SharePoint (Leales assets), Lovable (site), Meta Ads, Instagram, Pinterest
- Shopify Email (newsletter), WhatsApp Business +1 728-227-3544 (sales chat)
