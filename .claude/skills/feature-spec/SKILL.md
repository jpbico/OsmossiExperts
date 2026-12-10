---
name: feature-spec
description: Write a short, buildable spec for an Osmossi storefront or ERP change - the customer problem with evidence, the proposed experience on phone and desktop in English and Spanish, acceptance criteria, what to measure, files likely touched, risks and the approvals it needs. Use before any developer agent builds something, and when marketing proposes a site change.
---

# feature-spec

Owner agent: `product-lead` (with `ux-designer` for the flow, `ui-designer` for the screens and
`security-engineer` for security criteria). Status: **built 2026-12-09**.

## Template
Save as `docs/dev/specs/YYYY-MM-DD-<topic>.md`:
```
# <Title in plain words>
Status: draft · approved by ☐ (Andrea: words/design) ☐ (Juan Pablo: if gated) · built ☐ · live ☐
Requested by: <partner or agent> · Repo: storefront | ERP · Owner agent: <dev agent>

## Problem (customer's view)
What the shopper (or partner) tries to do, where it goes wrong, and the evidence: numbers with
source and date (insights, site_events), audit lines (docs/conversion/...), customer questions.

## Proposed experience
Step by step, on a phone first. Before/after screenshots or mock-up links. Exact words in English
and Spanish (from content-studio / store-conversion, approved by Andrea).

## Acceptance criteria
- [ ] Testable statements ("On a 390 px screen, the size guide opens from the product page in one tap").
- [ ] Works in English and Spanish. Keyboard and screen reader can use it.
- [ ] No new console errors; Lighthouse performance not lower than before.

## Measurement
Metric, baseline (value, source, date), expected direction, when insights reads it (7–14 days).

## Build notes
Files likely touched, data needed (Shopify fields, tables), tracking events, repo rules that apply
(AGENTS.md / CLAUDE.md lines).

## UI (ui-designer)
Component | Tokens | Size | States | Motion | Accessibility; mock-up links.

## Security (security-engineer, if relevant)
Threats, security acceptance criteria, review status.

## Risks and approvals
Privacy, credits, platform terms, prices or discounts touched (all gated), rollback plan.
```

## Rules
- One problem per spec. If it needs more than a week, split it.
- Never fill a `TODO(input)` with a guess; mark `TODO(confirm)` and name who confirms.
- Words customers see come from marketing, not the developers.
