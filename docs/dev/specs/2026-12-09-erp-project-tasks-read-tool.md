# Let the agents read the ERP project tasks (so approvals stop living only in reports)
Status: draft · approved by ☐ (Juan Pablo: new connector data scope) · built ☐ · live ☐
Requested by: marketing-lead (Valentina), weekly-cycle report 2026-12-07 "Tooling" risk; picked by
Andrés (product-lead) for Juan Pablo · Repo: ERP · Owner agent: erp-developer (Carolina)
**Build timing:** not this week unless Juan Pablo says so: the ERP has its own active sessions
(latest commit `156ae28`, phone layout work). This spec is ready for when that work is done.

## Problem (partner's view)
The partners keep their marketing approvals as tasks in the ERP project "Marketing Expert Agents"
(20 open tasks on 2026-12-09, oldest 1 day, task 1 overdue; `docs/reports/weekly-cycle/2026/2026-12-07-weekly-cycle.md`).
The Osmossi ERP connector has 25 tools for CRM › Marketing and Finance but **none for Operations ›
Projects**, so every agent (marketing-lead, product-lead, insights) re-types the approvals list in
its own report and can't see which tasks are already done. The first weekly cycle read the tasks
only "while setting up"; "the agent can't on its own" (same report).

**Tomás (insights):** "I can't report 'open decisions carried over' or 'overdue approvals' from a
source; today I'd be guessing from last week's file."
**Sofía (store-conversion):** "My page fixes wait on tasks 10–14. If I can read their status, I stop
proposing work that's already done or already declined."

## Proposed experience (for the partners and agents)
One new **read-only** connector tool, `list_project_tasks`:
- Inputs: `project` (name or id, optional), `status` (open / done / all; default open),
  `due_before` (date, optional).
- Returns per task: task number, project, description, department, assignees (display names),
  status, due date, completed date, last update date. No finance data, no other modules.
- Agents use it in the Monday and Tuesday reports: "Approvals needed" lists the real open task
  numbers and marks overdue ones.

Not in this spec (needs its own yes): `create_project_task` / `update_project_task` (writes).
They'd go through the audited `mcp_marketing_write` path, which today only allows marketing
tables, so they need a database function change (Juan Pablo gate). Phase 2.

No screens and no customer-facing words change.

## Acceptance criteria
- [ ] `list_project_tasks` appears in the connector's tool list with a READ description, and the
      connector parity test (`src/lib/mcp/connector-parity.test.ts`) is updated.
- [ ] With the `assistant` role it returns the open tasks of "Marketing Expert Agents" with the
      fields above, sorted by due date, overdue first; partners' names only as display names.
- [ ] It cannot return rows from Finance tables or change any data (test).
- [ ] Unknown project → clear "no project named …" message, not an error dump.
- [ ] `bunx vitest run`, `bunx tsc --noEmit`, `bun run build` pass (ERP `CLAUDE.md` workflow).
- [ ] Juan Pablo has confirmed the new scope before the push; tool shows up in a Claude session
      after publish.

## Measurement
Done/not done. Success after 2 weeks: the Monday weekly-cycle and the dev report list approvals
straight from the tool (task numbers match the ERP), and no report says "couldn't read tasks".
Owner: marketing-lead and product-lead reports; Tomás checks.

## Build notes
- ERP repo `jpbico/osmossi-partner-portal`: tools in `src/lib/mcp/` (`index.ts` registry,
  `common.ts`, a new `projects-data.ts` mirroring `marketing-data.ts`); project data today is read
  in `src/lib/projects/data.ts` from `project_tasks`, `projects`, `project_departments`,
  `partners`, `project_task_updates`.
- TODO(confirm: Carolina) whether the connector's `assistant` role can already read
  `project_tasks` under row-level security. If not, a read policy is a **database change**: Claude
  writes the SQL, Juan Pablo approves, Lovable applies it in one message (ERP `CLAUDE.md` §7).
- ERP rules: change in the repo, not in Lovable; publish only when the owners ask.

## Risks and approvals
- New data scope for the Claude connector: **Juan Pablo** approves (`context/approval-gates.md`).
- Possible RLS change: **Juan Pablo**; Lovable credits for that one message: **Juan Pablo**.
- Privacy: tasks may name partners; never customers. Rollback: remove the tool and redeploy.
- Coordination: don't start while another ERP session is mid-change; Carolina pulls `main` first.
