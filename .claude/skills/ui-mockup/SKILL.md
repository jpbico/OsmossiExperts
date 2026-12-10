---
name: ui-mockup
description: Produce buildable UI mock-ups for an Osmossi storefront or ERP screen - phone first, then desktop, English and Spanish, with every state (default, loading, empty, error, sold out, success) - using the real Tailwind tokens and shadcn components, plus a component spec developers can copy. Use after the UX flow is agreed and before a developer builds.
---

# ui-mockup

Owner agent: `ui-designer`. Shared with `storefront-developer`. Status: **built 2026-12-10**.

## Inputs
The spec (problem, flow from `ux-designer`), approved words from marketing, the design guide
(`storefront-design-guide`), current screenshots of the screen.

## Steps
1. Inventory what exists: the current screen, the components in `src/components/ui/` and similar
   patterns elsewhere on the site. Reuse first.
2. Phone 390 × 844: lay out the screen top to bottom; primary action within thumb reach; mind the
   docked stylist chat at the bottom on phones.
3. Desktop 1440 × 900 with the chat docked left (about 20%).
4. Every state: default, loading (skeletons, no layout jump), empty, error (plain words), sold out,
   success. Spanish version of each screen with text that runs longer.
5. Build the sketch as a small HTML file with Tailwind classes from the real config and screenshot it
   with Playwright; save in `docs/dev/ux/mockups/YYYY-MM-DD-<topic>/`.
6. Write the component spec in the feature spec's "UI" section:
   `Component | Tokens (colour, type, spacing) | Size | States | Motion | Accessibility`.
7. Run `osmossi-brand-review` on the look; send to Andrea for approval through `product-lead`.

## Rules
- Tokens and existing components only; a new component needs a reason in the spec.
- Real product photos only; placeholders are marked as placeholders.
- Check contrast (≥ 4.5:1 text, ≥ 3:1 large text and controls) and tap size (≥ 44 px).
