# Example: a primary button spec (what good looks like)

Source rules: docs/hig-color.md, docs/hig-accessibility.md, context/brand.md. Contrast checked with `contrast-check.mjs`.

| Token | Value | Why |
|---|---|---|
| `--btn-primary-bg` | Green #3E5139 | one meaning: the main action |
| `--btn-primary-fg` | #FFFFFF | 8.60:1 on Green, passes body text |
| `--btn-height` | 48px | above the 44px house minimum |
| `--btn-radius` | 4px | matches cards |
| font | Lora 16px, 600 | body font; Playfair stays for headlines |
| focus | 2px Navy #243A4A outline, 2px offset | visible without color alone |
| disabled | 40% opacity **and** `aria-disabled` + label "Sold out" | text, not only color |

Not allowed: Mustard Gold #C79A2E text on white (2.60:1, fails). Use it only as a decorative rule or a large badge with Navy text.
