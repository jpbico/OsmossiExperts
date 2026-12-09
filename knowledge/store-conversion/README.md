# Knowledge: Sofía, Store Conversion (`store-conversion`)

This folder is **Sofía's reference shelf**. The `store-conversion` agent reads everything here before it
answers or starts any task.

## What belongs here
- Customer questions and objections from DMs, WhatsApp and email (no names or phone numbers)
- Supplier spec sheets: materials, sizes, care (the source for product-page facts)
- Screenshots of competitor product pages you liked
- Partner-approved answers for DMs (prices, shipping, custom orders)

## How to add a document
- Markdown, plain text or PDF; one topic per file, with a clear name and a date, e.g.
  `2026-12-competitor-prices.md`.
- Add one line at the top: where it came from and when (source, date, who added it).
- Remove or mark `OUTDATED` anything that is no longer true.

## What does not belong here
- Passwords, API keys, tokens or bank details.
- Customers' personal data (names, emails, phone numbers, addresses).
- Rules that apply to every agent: those go in `context/` (and `context/` wins if they disagree).
