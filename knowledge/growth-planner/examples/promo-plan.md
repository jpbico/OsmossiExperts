# Example: a promo plan that respects Shopify combinations and margin

Rules used: docs/shopify-discount-combinations.md, `margin_check.py`.
- Automatic 20% on the Holiday collection (product discount), Dec 12 to Dec 26, New York time.
- WELCOME10 stays a code and covers only the welcome10-eligible collection (no compare-at price). Whether it stacks on the automatic 20% depends on its combination setting in Shopify; `codeDiscounts.ts` must mirror that setting, and the bag skips sale items when it doesn't combine.
- Margin: 20% off a $68 bag with $30 landed cost is 44.9%, above the 30% floor. Deepest safe discount is 36%.
- Needs Juan Pablo's approval (discount). After approval, mirror any public code in `codeDiscounts.ts`.
