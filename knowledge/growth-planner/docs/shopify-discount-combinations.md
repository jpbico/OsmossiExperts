# Shopify Help: Combining discounts

- **Source:** https://help.shopify.com/en/manual/discounts/discount-combinations
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Discount classes: product, order and shipping.
- Up to 25 automatic discounts can be active.
- An order can use at most 5 discount codes plus 1 shipping discount.
- Discounts don't combine by default; each must be set to combine with the others.
- Application order: product discounts, then order discounts, then shipping discounts.
- Some combinations depend on plan; test combinations and audit discounts regularly.

## How Osmossi applies it (our rules, not the source's)
- codeDiscounts.ts mirrors combinesWithProductDiscounts (AGENTS.md); a sale must also be set to combine in Shopify.
- Check every promo against the 30% margin floor (examples/margin_check.py).
