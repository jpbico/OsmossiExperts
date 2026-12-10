---
name: storefront-design-guide
description: Osmossi's design rules for the storefront and ERP screens - brand palette and Lora type from the theme files, spacing, buttons, photography, motion, bilingual text, mobile layout and accessibility - so every new screen looks like the same premium, warm, editorial brand. Use when designing or building any visible change.
---

# storefront-design-guide

Owner agent: `ui-designer`. Shared with `storefront-developer`. Status: **built 2026-12-09**.

## Sources of truth (read, don't copy values into new places)
- Brand: `context/brand.md` (palette with hex values, logo rules, voice, wording rules).
- Theme in the storefront repo: `tailwind.config.ts` (Lora for headings and body, colors as CSS
  variables) and `src/index.css` (the variables). Use the Tailwind tokens (`bg-primary`,
  `text-muted-foreground`, …); never hard-code hex colors in components.
- Components: shadcn/ui in `src/components/ui/`. Reuse before creating.

## Rules
- **Feel:** premium, warm, cultural, editorial. Generous white space, large photos, few words.
  Never cluttered, never "discount store" (no flashing badges, countdowns or red sale banners).
- **Type:** Lora throughout; at most 3 sizes on a screen; body at least 16 px on phones.
- **Buttons:** one primary action per screen; full-width on phones; at least 44 px tall; labels are
  verbs ("Add to bag", "Agregar a la bolsa").
- **Photos:** true color, the piece first; then on a person, detail of the craft, scale. Every
  image has alt text from Shopify or the translations file.
- **Motion:** subtle (≤ 200 ms), respects `prefers-reduced-motion`.
- **Text:** all strings in `src/i18n/translations.ts`, English and Spanish written by people
  (marketing), not machine-translated. Spanish can run 20–30% longer: test both.
- **Layout:** design at 390 px first; the stylist chat docks left on desktop and at the bottom on
  phones (storefront `AGENTS.md`), so pages must stay usable beside it.
- **Logo:** as supplied only.

## Checklist before hand-off
Tokens only · one primary action · tap targets ≥ 44 px · contrast ≥ 4.5:1 · both languages fit ·
reduced motion respected · consistent with existing pages.
