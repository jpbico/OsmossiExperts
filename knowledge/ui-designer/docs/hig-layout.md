# Apple HIG: Layout

- **Source:** https://developer.apple.com/design/human-interface-guidelines/layout
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- A consistent layout that adapts across display sizes, orientations and multitasking helps people understand the app.
- Build visual hierarchy: arrange content by importance; use alignment and grouping for clarity.
- Use progressive disclosure to reduce clutter.
- Layouts must adapt to screen size, orientation and user preferences such as larger text.
- Size classes (compact vs. regular) describe the available space; design for both.
- Respect layout guides and safe areas so system UI does not cover content.

## How Osmossi applies it (our rules, not the source's)
- Phone (compact) is the main storefront case: price, size/variant and Add to bag belong in the first screen.
- Keep the docked stylist chat and sticky bars clear of iOS safe areas (notch, home indicator): use `env(safe-area-inset-*)`.
- Test with enlarged text (200%) as well as default size.
