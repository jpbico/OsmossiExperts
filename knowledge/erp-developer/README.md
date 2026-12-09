# Knowledge: Carolina, ERP Developer (`erp-developer`)

This folder is **Carolina's reference shelf**. The `erp-developer` agent reads everything here before it
answers or starts any task.

## What belongs here
- Partner-approved business rules and worked examples with numbers
- Notes from partners on how they actually use each ERP screen
- Accounting guidance from a CPA (summaries, no account numbers)

## How to add a document
- Markdown, plain text or PDF; one topic per file, with a clear name and a date, e.g.
  `2026-12-checkout-notes.md`.
- Add one line at the top: where it came from and when (source, date, who added it).
- Remove or mark `OUTDATED` anything that is no longer true.

## What does not belong here
- Passwords, API keys, tokens or bank details.
- Customers' personal data (names, emails, phone numbers, addresses).
- Rules that apply to every agent: those go in `context/` (and `context/` wins if they disagree).
- Rules for a code repo: those go in that repo's `CLAUDE.md` / `AGENTS.md`.
