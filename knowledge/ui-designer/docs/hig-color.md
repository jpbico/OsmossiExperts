# Apple HIG: Color

- **Source:** https://developer.apple.com/design/human-interface-guidelines/color
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Color enhances communication, evokes the brand, gives visual continuity and communicates status and feedback.
- Use color consistently; never use the same color to mean different things.
- Check colors in different lighting, contrast settings, and light/dark appearances.
- Don't rely on color alone to convey information; give another cue for people who can't see the difference.
- System colors adapt across light and dark modes; apply accent color sparingly.
- Use suitable color spaces/profiles so colors look consistent across devices.

## How Osmossi applies it (our rules, not the source's)
- One meaning per brand color: e.g. Green #3E5139 for primary actions, never also for errors.
- Sale price: strike-through and a text label, not only a color change.
- Mustard Gold #C79A2E fails as text on white (2.60:1, see examples/contrast-check.mjs): use it for decoration or large display only.
