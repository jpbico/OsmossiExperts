---
name: erp-module-build
description: Build or change a module of the Osmossi ERP (jpbico/osmossi-partner-portal) the way its CLAUDE.md requires - business rule first in src/lib with hand-checked Vitest examples, then a simple screen for non-accountant partners, row-level security for each partner's data, SQL applied by Lovable only after approval, and the marketing agents' ERP tools kept stable. Use for every ERP change.
---

# erp-module-build

Owner agent: `erp-developer`. Status: **built 2026-12-09**.

## Steps
1. Read the ERP `CLAUDE.md` sections on product principles, financial rules, tech stack and git
   workflow, plus the module doc in `docs/modules/`.
2. Write the business rule in `src/lib/<module>/` with Vitest tests using hand-checked numbers
   (show the arithmetic in the test name or a comment).
3. Build the screen: one task per screen, plain labels, sensible defaults, totals visible, mobile
   usable, no accounting jargon.
4. Data: new tables or policies as SQL in the repo (`drizzle/migrations/` or `docs/sql/`), with
   row-level security so a partner sees only what they may. Apply through one Lovable message only
   after Juan Pablo approves it and the credits.
5. If an MCP tool or a CRM › Marketing screen changes, list which marketing agents use it
   (`grep` their `tools:` in `.claude/agents/`) and update them in the same change.
6. Checks and push: `ship-change`.

## Rules
- Money is integer cents with a currency code; times are New York.
- Finance in the ERP is read-only for agents; records are corrected by new entries, never deleted.
- The ERP never changes storefront code or its database; it reads storefront activity through the
  `erp-activity` feed only.
