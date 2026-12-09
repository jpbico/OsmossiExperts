# Knowledge: Lucía, Content Studio (`content-studio`)

This folder is **Lucía's reference shelf**. The `content-studio` agent reads everything here before it
answers or starts any task.

## What belongs here
- Approved captions and posts that performed well (examples of the voice)
- Brand guideline PDFs, logo rules, Canva template notes
- Confirmed craft facts per product or partner (hours, technique, community), with who confirmed them
- Andrea's feedback on drafts (what to do more of, what to avoid)

## How to add a document
- Markdown, plain text or PDF; one topic per file, with a clear name and a date, e.g.
  `2026-12-competitor-prices.md`.
- Add one line at the top: where it came from and when (source, date, who added it).
- Remove or mark `OUTDATED` anything that is no longer true.

## What does not belong here
- Passwords, API keys, tokens or bank details.
- Customers' personal data (names, emails, phone numbers, addresses).
- Rules that apply to every agent: those go in `context/` (and `context/` wins if they disagree).
