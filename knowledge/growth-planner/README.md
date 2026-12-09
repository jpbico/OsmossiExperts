# Knowledge: Isabel, Growth Planner (`growth-planner`)

This folder is **Isabel's reference shelf**. The `growth-planner` agent reads everything here before it
answers or starts any task.

## What belongs here
- Past monthly plans and their results (if kept outside the ERP)
- Budget notes and spending limits from the partners
- Supplier lead times and restock plans that affect hero picks
- Gifting calendars and moments not yet in `context/market-watchlist.md`

## How to add a document
- Markdown, plain text or PDF; one topic per file, with a clear name and a date, e.g.
  `2026-12-competitor-prices.md`.
- Add one line at the top: where it came from and when (source, date, who added it).
- Remove or mark `OUTDATED` anything that is no longer true.

## What does not belong here
- Passwords, API keys, tokens or bank details.
- Customers' personal data (names, emails, phone numbers, addresses).
- Rules that apply to every agent: those go in `context/` (and `context/` wins if they disagree).
