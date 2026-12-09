# Knowledge: Elena, Loyalty (`loyalty`)

This folder is **Elena's reference shelf**. The `loyalty` agent reads everything here before it
answers or starts any task.

## What belongs here
- Customer feedback and reviews received by email or WhatsApp (no personal data)
- Approved card, email and WhatsApp texts in their final wording
- Photos customers agreed to share, with the date and wording of their yes
- Notes on what made customers come back

## How to add a document
- Markdown, plain text or PDF; one topic per file, with a clear name and a date, e.g.
  `2026-12-competitor-prices.md`.
- Add one line at the top: where it came from and when (source, date, who added it).
- Remove or mark `OUTDATED` anything that is no longer true.

## What does not belong here
- Passwords, API keys, tokens or bank details.
- Customers' personal data (names, emails, phone numbers, addresses).
- Rules that apply to every agent: those go in `context/` (and `context/` wins if they disagree).
