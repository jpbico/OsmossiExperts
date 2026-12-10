---
name: ship-change
description: The one safe way Osmossi developer agents change code - find the right repo, follow its own CLAUDE.md / AGENTS.md, make the change with tests, pass all checks, push to main only for approved specs, confirm Lovable synced, redeploy changed Supabase functions with a single cheap Lovable message, and never publish. Use for every code change in the storefront or the ERP.
---

# ship-change

Owner agent: `product-lead` (process); used by `storefront-developer`, `erp-developer`,
`integrations-engineer`. Status: **built 2026-12-09**.

## Repos (see `context/dev-platforms.md` for where they are checked out)
| Repo | Lovable project | Checks |
|---|---|---|
| `jpbico/osmossi-storefront` | Osmossi `8221713c-f888-4c9a-bdf4-0c87c0cd44d2` | `npx vitest run` · `npx tsc --noEmit -p tsconfig.app.json` · `npm run build` |
| `jpbico/osmossi-partner-portal` (ERP) | Osmossi ERP `fb88b4d7-9ebd-448d-bc45-9a2e4f392f78` | `bunx vitest run` · `bunx tsc --noEmit` · `bun run build` |
`jpbico/osmossi_erp` is archived: never commit there.

## Steps
1. **Read the repo's rules**: `CLAUDE.md` and `AGENTS.md` at its root. They win over this skill.
2. **Start from the latest `main`**: `git pull origin main` (or fetch and check out `main`).
3. **Make the smallest change that meets the spec**, with tests beside the code. Every new site
   string in English and Spanish.
4. **Run all checks** (table above). All must pass; never push red. Fix, don't skip or disable tests.
5. **Screenshots** for review: phone 390 × 844 and desktop 1440 × 900, English and Spanish
   (`npm run dev` or `npm run preview` + Playwright).
6. **Commit** with a plain-English message saying what the customer or partner will notice.
7. **Push to `main`** only if the spec is marked approved (and `qa-release` said GO when the change
   is customer-facing, with `security-engineer`'s PASS when it is security-relevant). `main` syncs to the Lovable preview, not to the live site.
8. **Confirm the sync**: `mcp__Lovable__get_project` → its latest commit equals your commit.
9. **Supabase functions changed?** Send one Lovable message (about 0.2 credits, pre-approved):
   "Please redeploy the edge function <name> from the current code (commit <sha>). Do not change
   any code and do not publish the site. No need to test." Then check the message finished
   (`get_message`). Log the credits in the hand-off.
10. **Database changes** (tables, policies, cron): SQL file in the repo, then one bundled Lovable
    message "apply exactly as written", only after Juan Pablo approves it and the estimated credits.
11. **Never publish.** Tell `product-lead` it is ready; Juan Pablo publishes in the Lovable editor.

## Rules
- Never commit or print secrets (`.env`, keys, tokens). Secrets are added by a partner in Lovable
  Cloud › Secrets.
- Never ask Lovable's agent to write code (it costs credits and bypasses tests); code is written in
  the repo.
- If a push is rejected because `main` moved, pull, re-run the checks, push again. Never force-push.
