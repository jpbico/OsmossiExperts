# Osmossi expert roster: agents and skills

Reviewed 2026-12-02 against the research in `docs/research/` (market, customers, competitors,
trends, social content, threats and risks). This is the single place to see **which agents use
each skill**. A skill has one **owner** (the agent responsible for keeping it right) and can be
**shared**: preloaded by other agents through their `skills:` list in `.claude/agents/<agent>.md`.

**Status:**
- **Built:** ready to use.
- **Built, inputs pending:** works, but has `TODO(input)` items waiting on partners.
- **Outline:** written for an agent that isn't built yet; finished when that agent is built.

## What changed in this review
1. **Three new skills** came out of the research:
   - **`trade-cost-watch`**: tariffs, de minimis and refunds, plus a margin check. Comes from
     research `06` §1–2: a 12.5% Section 301 tariff on Colombian goods has applied since
     2026-07-24.
   - **`authenticity-storytelling`**: proof of craft and handmade-vs-machine education, without
     appropriation. Comes from `03`, `04` (opportunity #1) and `06` §3–5.
   - **`weekly-growth-cycle`**: the Marketing Lead's weekly runbook, carrying the research
     priorities.
2. **Four skills redefined** (wider scope):
   - **`osmossi-brand-review`** now reviews *any* customer-facing draft and adds a claims and
     compliance checklist: proof of claims, "Made in Colombia" / "Contents made in Colombia",
     no "fair trade" without certification, creator disclosure, WELCOME10 limits.
   - **`dm-sales-assistant`** now covers WhatsApp as a sales channel, bilingual replies, and
     "why so much?" answered with craft, never a discount.
   - **`product-page-optimizer`** adds a "How it's made" proof block, origin, and service
     advantages (free shipping from $70, free returns, Shop Pay, gift box, WhatsApp).
   - **`competitor-scan`** adds indirect competitors (NOVICA, Etsy and Amazon handmade,
     machine-made look-alikes) and tracks discount depth and sign-up offers.
3. **Fifteen skills are now shared** between agents (table below).
4. **Every existing skill** got a "Research basis" section with the facts and numbers it should
   use, citing the research file.

## Skills by stage, with the agents that use them
| Stage | Skill | What it does | Owner | Also used by | Status |
|---|---|---|---|---|---|
| 1 Market | `competitor-scan` | Direct and indirect competitors: products, prices, discount depth, offers | market-intelligence | none | Built |
| 1 Market | `trend-scout` | Trends (Pinterest, Google, Etsy, Amazon, Instagram) and holidays into the ERP | market-intelligence | none | Built |
| 1 Market | `audience-insights` | The U.S. Latina buyer: values, channels, segments, objections | market-intelligence | none | Built |
| 1 Market | `price-benchmark` | Osmossi's prices vs comparable bags; mid-to-premium check | market-intelligence | growth-planner | Built |
| 1 Market | **`trade-cost-watch`** (new) | Weekly trade-rule check plus landed-cost margin check | market-intelligence | growth-planner, store-conversion, loyalty | Built (costs from Shopify, 30% margin floor) |
| 2 Plan | `monthly-marketing-plan` | Month plan in the ERP format, now with a risks line | growth-planner | none | Built |
| 2 Plan | `hero-product-picker` | Hero products, in stock, Opalo first | growth-planner | distribution-ads | Built |
| 2 Plan | `gift-guide-bundle-builder` | Gift guides by recipient and price; bundles | growth-planner | content-studio | Built, inputs pending |
| 2 Plan | `budget-split` | Organic vs paid, $5/day; paid as amplifier | growth-planner | distribution-ads | Built |
| 3 Content | `brand-voice-copy` | Captions, alt text, Pin copy, ad copy, page and email words | content-studio | distribution-ads, store-conversion, loyalty | Built |
| 3 Content | `photo-edit` | Real photos graded and built in Canva templates | content-studio | none | Built |
| 3 Content | `reel-editor` | Reels and video Pins, hook in 1–2 s | content-studio | none | Built |
| 3 Content | `pinterest-pin-builder` | Pins and boards, 4–6 weeks ahead | content-studio | none | Built |
| 3 Content | `osmossi-brand-review` (redefined) | PASS/FIX on any customer-facing draft, including claims and compliance | content-studio | distribution-ads, store-conversion, loyalty, marketing-lead | Built |
| 3 Content | **`authenticity-storytelling`** (new) | Proof of craft, credit to communities, handmade-vs-machine education | content-studio | store-conversion, distribution-ads, loyalty | Built |
| 4 Attract | `content-calendar-scheduler` | ERP calendar slots, UTMs, weekly mix check | distribution-ads | none | Built |
| 4 Attract | `meta-campaign-builder` | Meta campaign specs with benchmarks and URL parameters | distribution-ads | none | Built, inputs pending |
| 4 Attract | `creator-outreach` | Micro creators, offer mix, briefs with disclosure | distribution-ads | none | Built (pay cap 5% of attributed revenue) |
| 4 Attract | `lead-capture` | WELCOME10, sign-up form, welcome emails, WhatsApp opt-in | distribution-ads | store-conversion | Built |
| 5 Convert | `product-page-optimizer` (redefined) | Product pages: proof block, origin, FAQs, reviews, SEO | store-conversion | none | Built |
| 5 Convert | `trust-offer-audit` | Trust signals and offers vs competitors | store-conversion | none | Built |
| 5 Convert | `checkout-recovery` | Recover carts with service, not discounts | store-conversion | none | Built |
| 5 Convert | `dm-sales-assistant` (redefined) | Instagram and WhatsApp sales replies, English/Spanish | store-conversion | distribution-ads, loyalty | Built |
| 6 Measure | `weekly-kpi-report` | KPIs vs targets and outside benchmarks | insights | marketing-lead | Built |
| 6 Measure | `funnel-diagnosis` | Where visitors drop, by UTM source | insights | store-conversion | Built |
| 6 Measure | `ad-performance-review` | Spend, CPA, creative winners vs benchmarks | insights | distribution-ads | Built |
| 6 Measure | `test-log-next-bets` | Test log and next 3 bets, seeded with the research's bets | insights | marketing-lead, growth-planner | Built |
| 7 Keep | `post-purchase-thank-you` | Thank-you and care, who made her piece | loyalty | none | Built |
| 7 Keep | `review-ugc-request` | Reviews and photo requests with usage rights | loyalty | content-studio, store-conversion | Built |
| 7 Keep | `repeat-referral-offer` | Modest, targeted repeat and referral offers with a margin check | loyalty | none | Built |
| 0 Lead | **`weekly-growth-cycle`** (new) | Weekly runbook, research checks, approvals list | marketing-lead | none | Built |

**30 skills:** 3 new, 4 redefined, 15 shared.

## Agents and the skills they load
| # | Agent | Status | Own skills | Shared skills it also loads | Total |
|---|---|---|---|---|---|
| 0 | `marketing-lead` | Built | weekly-growth-cycle | weekly-kpi-report, test-log-next-bets, osmossi-brand-review | 4 |
| 1 | `market-intelligence` | Built | competitor-scan, trend-scout, audience-insights, price-benchmark, trade-cost-watch | none | 5 |
| 2 | `growth-planner` | Built | monthly-marketing-plan, hero-product-picker, gift-guide-bundle-builder, budget-split | trade-cost-watch, price-benchmark, test-log-next-bets | 7 |
| 3 | `content-studio` | Built | brand-voice-copy, photo-edit, reel-editor, pinterest-pin-builder, osmossi-brand-review, authenticity-storytelling | gift-guide-bundle-builder, review-ugc-request | 8 |
| 4 | `distribution-ads` | Built | content-calendar-scheduler, meta-campaign-builder, creator-outreach, lead-capture | brand-voice-copy, osmossi-brand-review, authenticity-storytelling, hero-product-picker, budget-split, ad-performance-review, dm-sales-assistant | 11 |
| 5 | `store-conversion` | Built | product-page-optimizer, trust-offer-audit, checkout-recovery, dm-sales-assistant | brand-voice-copy, osmossi-brand-review, authenticity-storytelling, lead-capture, review-ugc-request, funnel-diagnosis, trade-cost-watch | 11 |
| 6 | `insights` | Built | weekly-kpi-report, funnel-diagnosis, ad-performance-review, test-log-next-bets | none | 4 |
| 7 | `loyalty` | Built | post-purchase-thank-you, review-ugc-request, repeat-referral-offer | brand-voice-copy, osmossi-brand-review, authenticity-storytelling, dm-sales-assistant, trade-cost-watch | 8 |

## Development team: skills and agents (added 2026-12-09)
| Skill | What it does | Owner | Also used by | Status |
|---|---|---|---|---|
| `dev-weekly-cycle` | Tuesday–Friday dev week after the marketing Monday; ranking; dev report | product-lead | none | Built |
| `feature-spec` | One-page spec with evidence, experience, acceptance criteria, metric, approvals | product-lead | ux-designer, erp-developer | Built |
| `marketing-feedback-loop` | Consult marketing before building, preview review before release, measurement after; requests from marketing | product-lead | ux-designer | Built |
| `ship-change` | Repo rules, checks, push to `main`, Lovable sync and function redeploy, never publish | product-lead | storefront-developer, erp-developer, integrations-engineer | Built |
| `ux-audit` | Shopper journeys on phone and desktop, both languages, ranked fixes | ux-designer | product-lead | Built |
| `storefront-design-guide` | Brand tokens, type, buttons, photos, motion, bilingual, accessibility | ui-designer | storefront-developer | Built |
| `ui-mockup` | Phone-first screens in every state with real tokens; component spec | ui-designer | storefront-developer | Built 2026-12-10 |
| `security-review` | Threat model and code review: secrets, RLS, functions, input, AI chats, tracking; PASS / FIXES / BLOCK | security-engineer | qa-release, storefront-developer, erp-developer, integrations-engineer | Built 2026-12-10 |
| `vulnerability-watch` | Monthly dependencies, RLS coverage, access and 2-step login, app scopes, secret rotation | security-engineer | integrations-engineer | Built 2026-12-10 |
| `site-quality-check` | Core Web Vitals, Lighthouse, accessibility, technical SEO budgets | qa-release | ux-designer, storefront-developer, integrations-engineer | Built |
| `release-check` | GO / NO-GO checklist before main and before publish | qa-release | none | Built |
| `tracking-change` | Pixel, GA4, UTMs, site_events with consent and privacy | integrations-engineer | storefront-developer, qa-release | Built |
| `shopify-integration` | Storefront vs Admin API, optional requests, snapshots, IDs | integrations-engineer | none | Built |
| `erp-module-build` | ERP rule-first build with tests, RLS, approved SQL | erp-developer | none | Built |

Marketing skill shared with the dev team: `osmossi-brand-review` (loaded by `ux-designer` and `ui-designer`).

## Why each share exists
- **One voice, one gate.** Every customer-facing word goes through `brand-voice-copy` and
  `osmossi-brand-review`, whichever agent writes it: posts, ads, pages, emails, DMs.
- **Proof of craft everywhere.** The buyer's first objection ("it's common") is answered the same
  way in posts, ads, pages and DMs (`authenticity-storytelling`).
- **WhatsApp is one conversation.** Leads (distribution-ads), sales (store-conversion) and
  after-sales (loyalty) use the same `dm-sales-assistant`.
- **Margin before offers.** No price, discount or bundle without `trade-cost-watch`.
- **Measure, then act.** Insights' reviews feed the agents that act on them: ads, pages, the plan
  and the weekly cycle.

## Open inputs that block skills
- `trade-cost-watch`: **resolved 2026-12-02**. Unit costs come from Shopify, and the minimum margin
  is 30%. Still open: costs missing for Full Moon Bag and the three placemat sets, and whether the
  Shopify cost already includes freight and duties.
- `creator-outreach`: **pay cap set 2026-12-02**. At most 5% of the revenue a creator brings, so
  commission is 5% and there's no upfront fee. A gifted piece counts toward the cap, so commission
  starts once 5% of attributed sales covers the piece's cost.
- `gift-guide-bundle-builder`, `meta-campaign-builder`: see their `TODO(input)` lines.
- Outline skills are completed when their agents are built (Store Conversion, Insights, Loyalty,
  Marketing Lead).
- Claims in `authenticity-storytelling` need partners' written confirmation (hours, communities,
  any impact claims).
