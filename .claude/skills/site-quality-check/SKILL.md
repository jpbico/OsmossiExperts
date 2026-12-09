---
name: site-quality-check
description: Measure the technical quality shoppers and Google feel on osmossi.com - Core Web Vitals and Lighthouse scores on phone, accessibility (WCAG 2.2 AA basics), technical SEO (titles, descriptions, canonical URLs, structured data, product-share previews, sitemap, robots), broken links and console errors - before and after a change. Use in every release check and monthly.
---

# site-quality-check

Owner agent: `qa-release`. Shared with `ux-designer`, `storefront-developer`,
`integrations-engineer`. Status: **built 2026-12-09**.

## Budgets (phone, mid-range device, 4G)
| Measure | Budget |
|---|---|
| Largest Contentful Paint | ≤ 2.5 s |
| Interaction to Next Paint | ≤ 200 ms |
| Cumulative Layout Shift | ≤ 0.1 |
| Lighthouse performance / accessibility / SEO / best practices | ≥ 85 / ≥ 95 / ≥ 95 / ≥ 95 |
| JS shipped on first load | no growth > 10% without a reason in the spec |

## How
- Lighthouse with the pre-installed Chromium (`CHROME_PATH=/opt/pw-browsers/chromium` in cloud
  sessions, `--headless --no-sandbox`), mobile preset, on: home, shop, one product page, one
  collection. Run 3 times; report the median.
- Accessibility: Lighthouse plus a manual pass (keyboard only; screen reader labels on buttons,
  forms, the bag and the chat; focus visible; 200% zoom).
- SEO: each product page has a unique title (≤ 60 chars) and description (≤ 155), canonical URL,
  Product structured data with price and availability, social preview (the bilingual static share
  pages); `sitemap.xml` and `robots.txt` reachable; no `noindex` on shop pages.
- Links and errors: crawl the main pages for 404s and console errors.

## Output
A table `Page | LCP | INP | CLS | Perf | A11y | SEO | BP | Issues` with the before and after, and
each issue with where to fix it. Product words and SEO fields that live in Shopify go to
`store-conversion`, not into code.
