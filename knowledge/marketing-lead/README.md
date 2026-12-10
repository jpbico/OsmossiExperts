# Knowledge: Valentina, Marketing Lead (orchestrator) (`marketing-lead`)

This folder is **Valentina's reference shelf**. The `marketing-lead` agent reads everything here before it
answers or starts any task.

## What belongs here
- Partner decisions and preferences that aren't in `context/` yet (e.g. "Andrea approves Stories the day before")
- Past weekly-cycle retrospectives, meeting notes and agendas
- Escalation notes: what to do when an agent is blocked or two agents disagree
- The partners' yearly goals and priorities, if written down

## Folders
- `docs/`: reference notes taken from official documentation. Each note names its **source link**
  and the date it was read, lists what the page says, and then, separately, how Osmossi applies it.
- `examples/`: two or three small worked examples that show what good looks like. Code examples
  run as they are; the command is in each file's first lines.

## How to add a document
- Markdown, plain text or PDF; one topic per file, with a clear name and a date, e.g.
  `2026-12-competitor-prices.md`.
- Add one line at the top: where it came from and when (source, date, who added it).
- Remove or mark `OUTDATED` anything that is no longer true.

## What does not belong here
- Passwords, API keys, tokens or bank details.
- Customers' personal data (names, emails, phone numbers, addresses).
- Rules that apply to every agent: those go in `context/` (and `context/` wins if they disagree).
