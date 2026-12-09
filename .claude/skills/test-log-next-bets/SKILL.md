---
name: test-log-next-bets
description: Keep Osmossi's test log in docs/test-log.md - each experiment with its hypothesis, dates, metric, result and decision - and propose the next 3 bets ranked by expected impact and effort. Use at the end of each weekly cycle and in the monthly review.
---

# test-log-next-bets

Owner agent: `insights`. Also used by: `marketing-lead`, `growth-planner`. Status: **built 2026-12-09**.

## Inputs
- `docs/test-log.md`, this week's report, the month plan, store-conversion and distribution hand-offs.

## Steps
1. Add any test that started this week: hypothesis ("If we…, then … will rise, because…"), metric,
   start date, how long (at least 2 weeks or 30 visits per side, whichever is later).
2. Close tests that ended: result with numbers and source, decision (keep / drop / repeat).
3. Propose the next 3 bets. Score each 1–3 on impact, confidence and ease; pick the top 3. Each bet
   names its owner agent and the metric that will judge it.

## Output format
Test log row: `| Date | Test (hypothesis) | Metric | Result | Decision |`. Bets in the weekly
report: `Bet | Why (evidence) | Owner | Metric | Score`.

## Rules
- Small samples: say "not enough data" instead of a winner. Never stop a test early because of one sale.


## Research basis (docs/research, 2026-12-02)
- Seed the test log with the research's open bets: authenticity carousels vs product carousels (saves), bilingual vs English-only captions, home décor as a first purchase, WhatsApp CTA on high-price pieces (`04`, `05`).
- `growth-planner` takes the next bets into the monthly plan, and `marketing-lead` into the weekly cycle.
