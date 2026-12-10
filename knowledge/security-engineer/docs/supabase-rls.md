# Supabase Docs: Row Level Security

- **Source:** https://supabase.com/docs/guides/database/postgres/row-level-security
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- RLS defines rules for which rows each role can access.
- Enable RLS on every table in an exposed schema; keep only the grants that are needed.
- Policies act like SQL WHERE clauses, tied to one table, per operation (SELECT, INSERT, UPDATE, DELETE).
- Supabase maps requests to Postgres roles `anon` and `authenticated`; scope policies to a role.
- Test policies (the page suggests policy tests run with `supabase test`).
- Index the columns policies filter on.
- Avoid policies that recurse into the same table; expose views so they respect RLS; use helper functions carefully.

## How Osmossi applies it (our rules, not the source's)
- site_events: anon insert with validated policy, admin-only read (AGENTS.md).
- ERP: partners see only what their role allows; finance is read-only to tools.
- examples/rls-partner-notes.sql shows and proves the pattern.
