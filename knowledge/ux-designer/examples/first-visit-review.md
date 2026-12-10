# Example: first-visit flow review (phone, 390x844)

Rule used: docs/hig-onboarding.md ("quick, optional, in context; postpone non-essential setup").

**Journey:** ad link to /shop, then product, then Add to bag.

| Step | What the shopper sees | Problem | Fix (owner) |
|---|---|---|---|
| 1 /shop loads | cookie banner + newsletter popup at the same time | two interruptions before any product | popup waits for 2nd page view or 30 s (storefront-developer) |
| 2 product | photo fills the screen; price below the fold | price is the first question | price + variant under the title, first screen (ui-designer) |
| 3 Add to bag | drawer opens, no confirmation text | unsure it worked | "Added: 1 item" line in drawer (storefront-developer) |

Hand-off to product-lead: 3 fixes, step 1 first (blocks everything else). Ask store-conversion for the before/after metric: add-to-cart rate on mobile.
