# Site-quality baseline – 2026-12-09 (first run)

By **Paula (qa-release)**, played by Andrés (product-lead) in this first run (the team could not
call its own agents). Skill: `site-quality-check`. Code: `jpbico/osmossi-storefront@22397c1`.
Status: baseline only; no change was tested.

## Verdict first
**Not a release check, a starting line.** Measured on a local production build, not on
osmossi.com (blocked from this session). Three things to fix early: the **home page jumps**
(layout shift 0.40, budget 0.1), **every page's first HTML tells Google its canonical URL is the
home page**, and the **sitemap lists no product pages**. Accessibility is 87–90 (budget 95).

## How it was measured, and what that means
- `vite build` + `vite preview` of a copy of the repo in a scratch folder (the repo was not
  changed; build plugins could not reach Shopify and kept the committed snapshots, as designed).
- Lighthouse 12, mobile preset (simulated mid-range phone on 4G), Chromium from
  `/opt/pw-browsers`, `--headless --no-sandbox`, 3 runs per page, **median** reported.
- **Caveat:** Shopify and Supabase were unreachable, so pages loaded **without products or
  photos** (the product page showed "Product Not Found"). Real pages carry more images and data:
  treat performance numbers as the app shell's best case, not the live score. Accessibility,
  SEO and best-practice findings on the shell are real. INP can't be measured in a lab run
  (Total Blocking Time shown instead).
- Not measured: live Core Web Vitals (no field data reachable), broken links on the live site,
  product-share pages as served, Product structured data with real data (checked in code only).

## Scores (median of 3)
| Page | LCP | TBT (INP proxy) | CLS | Perf | A11y | SEO | BP | Issues |
|---|---|---|---|---|---|---|---|---|
| Budget | ≤ 2.5 s | — | ≤ 0.1 | ≥ 85 | ≥ 95 | ≥ 95 | ≥ 95 | |
| Home `/` | 6.6 s | 139 ms | **0.396** | **50** | 90 | 100 | 96 | Footer shifts when collections load; hero image is LCP |
| Shop `/shop` | 4.3 s | 167 ms | **0.176** | 70 | 87 | 92 | 96 | Two conflicting canonicals; sort select unlabeled |
| Product `/product/opa006` (empty) | 4.3 s | 120 ms | 0.001 | 78 | 90 | 100 | 96 | Shell only |
First Contentful Paint 3.0–3.3 s on all pages. Total page weight (home, no products) 923 KiB.

## First-load JavaScript (from the build)
| Chunk | gzip |
|---|---|
| index (app) | 111.2 kB |
| vendor-supabase | 53.4 kB |
| vendor-react | 53.1 kB |
| vendor-forms (react-hook-form, zod; preloaded on every page) | 24.6 kB |
| vendor-query | 11.1 kB |
| **Total preloaded on first visit** | **≈ 253 kB** (baseline for the "no growth > 10%" rule) |
Images in the first screen: `hero-bg.jpg` 192 kB; hero icons `eco-conscious.png` 91 kB,
`original-designs.png` 132 kB, `premium-quality.png` 89 kB (shown at 40–48 px).
`fair-trade.png` (101 kB) and `sustainable.png` (74 kB) ship for Our Story.

## Issues and where to fix them
| # | Issue | Evidence | Fix | Where | Owner |
|---|---|---|---|---|---|
| Q1 | Home layout shift 0.40 | Lighthouse: the footer moves as the product rows appear | Reserve height for the rows (skeletons sized like the carousel) | `Index.tsx`, `FeaturedCarousel.tsx` | Nicolás |
| Q2 | First HTML canonical is `https://osmossi.com/` on **every** route; a second canonical is added after the app runs | `index.html` line 9 + `SEO.tsx` line 27; Lighthouse on /shop: "Multiple conflicting URLs" | Remove the static canonical from `index.html` (the share pages and `SEO.tsx` set their own) | `index.html` | Nicolás, Santiago to check the share pages |
| Q3 | Sitemap has 8 static URLs, no product pages | `public/sitemap.xml` | Generate product URLs at build time, like the share pages | `scripts/`, `vite.config.ts` | Santiago |
| Q4 | Meta description and Organization data say "eco-conscious … ceramics, textiles" | `index.html` lines 13, 18, 59, 60; `Index.tsx` | New words from spec `2026-12-09-site-claims-and-tags.md` | same | Nicolás after Andrea approves |
| Q5 | Contrast below 4.5:1 | Footer `text-cream/40`, `text-cream/50`, `text-gold/70` headings, newsletter button | Use full-strength tokens | `Footer.tsx`, `NewsletterSignup.tsx` | Nicolás |
| Q6 | Spoken name ≠ visible label | Language toggle ("ES" vs "Switch language to Español"), chat dock button ("Show chat") | Start the aria-label with the visible text | `LanguageToggle.tsx`, `StylistLayout.tsx` | Nicolás |
| Q7 | `aria-expanded` / `aria-autocomplete` not allowed on a plain search box | Lighthouse `aria-allowed-attr`; `ProductSearch.tsx` lines 162–164 | Give the input `role="combobox"` (it has a suggestion list) | `ProductSearch.tsx` | Nicolás |
| Q8 | Sort `<select>` has no label; image thumbnails are unnamed buttons | Lighthouse; code | `aria-label` | `ShopPage.tsx`, `ProductDetailPage.tsx` | Nicolás |
| Q9 | Text at 8–9 px on product pages | AI-image note 8 px, tag chips 9 px | ≥ 12 px (tags removed by spec 2) | `ProductDetailPage.tsx` | Nicolás |
| Q10 | Heading order skips levels | Lighthouse `heading-order` (footer `h4` without an `h3` before it) | Use the right levels | `Footer.tsx` | Nicolás |
| Q11 | Heavy hero icons | 89–132 kB PNGs at 48 px | SVG or 2× WebP (< 10 kB each) | `src/assets/` | Nicolás |
| Q12 | `package-lock.json` out of sync with `package.json` (`npm ci` fails; `bun.lock` is current) | `npm ci` error, 2026-12-09 | Delete or regenerate the npm lock so only one lock file is used | repo root | Nicolás (ask Juan Pablo which tool is canonical: TODO(confirm)) |
Console errors on the local build were only the blocked network calls (not a site problem) and
one React warning about an unknown prop in development mode.

## What's fine
robots.txt allows shop pages and blocks account/admin pages and lists the sitemap; product pages
build Product structured data (price, availability, rating only when reviews exist); bilingual
static share pages exist (84 files in `public/share/`, English and Spanish pairs); `lang="en"` on the
document; reduced motion respected on the header.

## Next measurement
Rerun on the Lovable preview or osmossi.com from a session that can reach them (or a partner's
computer), with products loaded, before and after each storefront spec this week.

Paula (qa-release)
