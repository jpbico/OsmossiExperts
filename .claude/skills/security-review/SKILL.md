---
name: security-review
description: Review an Osmossi storefront or ERP spec or code change for security and privacy risk - secrets, authentication and roles, Supabase row-level security and SQL, edge functions (origin checks, CORS, rate limits, input validation, error leaks), XSS and HTML injection, Shopify Admin vs Storefront credentials, checkout and discount-link handling, AI chat prompt injection and data redaction, tracking and consent, dependencies added - and return PASS, FIXES or BLOCK with evidence. Use at the spec stage and before every push of a security-relevant change.
---

# security-review

Owner agent: `security-engineer`. Shared with `qa-release`, `storefront-developer`,
`erp-developer`, `integrations-engineer` (as a self-check before asking Sebastián). Status:
**built 2026-12-10**.

## Is the change security-relevant? (if any is yes, Sebastián must review)
Touches `supabase/` (functions, migrations, policies) · auth, roles or partner access · a new
endpoint, webhook, cron job or MCP tool · secrets or platform credentials · forms or anything that
stores visitor input · the AI chats or their tools · tracking, consent or data sent to third parties
· a new dependency · payment, checkout or discount handling.

## Checklist (PASS / FIX / N/A, with file and line)
**Secrets and credentials**
1. No secret values in code, tests, logs, screenshots or docs; only `Deno.env` / server env by name.
2. Admin API credentials only at build time or in the documented newsletter function.

**Access**
3. Every new table has row-level security on, with policies for the least access needed; anonymous
   inserts are validated; admin-only reads stay admin-only. Test the policy with SQL as each role
   (rolled back).
4. ERP: a partner sees only what their role allows; finance stays read-only for agents.
5. New MCP tools and functions check who is calling (signed-in partner, shared key header, origin).

**Input and output**
6. All visitor input validated on the server (type, length, format); honeypot and per-IP rate limit
   on public forms and functions.
7. No `dangerouslySetInnerHTML` with untrusted data; Shopify HTML sanitised before render.
8. Error messages don't leak stack traces, SQL or internal IDs; same answer for known and unknown
   emails where enumeration matters.
9. Redirects only to allowed hosts (e.g. the unsubscribe forward to osmossi.myshopify.com).

**AI chats (stylist, Talk to your experts)**
10. Origin allowlist and rate limit kept; personal data redacted before it reaches the model; tools
    stay read-only; SAFETY_RULES and `chatCompliance.test.ts` pass; red-team run logged after
    redeploy.

**Privacy and tracking**
11. Nothing sent to Meta/GA before consent or with GPC; opt-out still works; no personal data in
    events.

**Dependencies**
12. New packages are needed, maintained and pinned; `npm audit` / `bun audit` shows no new high or
    critical advisory.

## Verdict
- **PASS**: nothing above medium.
- **FIXES**: medium or low findings; can ship once fixed, or with a dated follow-up item in the
  backlog.
- **BLOCK**: any critical or high finding; release stops until fixed or Juan Pablo accepts the risk
  in writing.
Save to `docs/dev/security/YYYY-MM-DD-<topic>.md` and link it from the QA file.
