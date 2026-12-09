# Knowledge: Santiago, Integrations Engineer (`integrations-engineer`)

This folder is **Santiago's reference shelf**. The `integrations-engineer` agent reads everything here before it
answers or starts any task.

## What belongs here
- Platform documentation excerpts and policy notes (Shopify, Meta, Google, Pinterest), with dates
- Which permissions and scopes each app has (never the keys)
- Notes from support tickets with platforms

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
