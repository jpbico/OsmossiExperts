---
name: release-check
description: The GO / NO-GO checklist before an Osmossi storefront or ERP change goes to main or is published - checks pass, the shopping path works end to end on phone and desktop in English and Spanish, accessibility and speed budgets hold, tracking and consent behave, privacy and secrets are safe, the stylist chat passes its compliance tests, marketing has reviewed the preview and the partner approvals are in place. Use for every change.
---

# release-check

Owner agent: `qa-release`. Status: **built 2026-12-09**.

## Checklist (PASS / FAIL / N/A, with evidence)
**Code**
1. Tests, type check and build pass in the repo (commands in `ship-change`); output pasted.
2. No secrets, keys or `.env` content in the diff.
3. The repo's `AGENTS.md` / `CLAUDE.md` rules touched by the change are respected (name them).

**Shopping path (storefront; preview URL from Lovable)**
4. Home → shop → filter → product → add to bag → bag shows the right price, sale price and
   estimated code discount → checkout button reaches Shopify checkout (stop there).
5. Out-of-stock and error states show plain messages; nothing is tracked as added when it wasn't.
6. Same in Spanish; no untranslated strings.
7. Phone 390 × 844 and desktop 1440 × 900 screenshots of every changed screen.
8. Shopify-style links still map (`/products/<handle>`, `/collections/<handle>`, `/discount/<CODE>`).

**Quality**
9. `site-quality-check` budgets hold on the changed pages (before/after).
10. No new console errors.

**Tracking and privacy**
11. Before cookie consent: no Meta or GA requests. After consent: page view once per route; events
    only for real actions. With Global Privacy Control or opt-out: nothing sent.
12. No customer personal data in logs, events or reports.

**Stylist chat (if the assistant, its tools or `_shared` changed)**
13. `src/lib/chatCompliance.test.ts` passes; after redeploy, `scripts/chatbot-redteam.mjs` run and
    logged in `docs/ai-chatbot-governance.md`.

**ERP (if the ERP changed)**
14. Business-rule tests with hand-checked numbers pass; a partner can do the task without help;
    row-level security still limits each partner to what they may see.

**People**
15. Marketing preview review done (`marketing-feedback-loop`): Sofía and Lucía PASS or fixes made.
16. Andrea approved customer-facing words and design; Juan Pablo approved any gated item.

**Security**
17. Security-relevant change (list in `security-review`)? Sebastián's review is PASS (or FIXES done);
    link `docs/dev/security/...`. A BLOCK is a NO-GO.

## Verdict
GO only if 1–17 are PASS or N/A. Otherwise NO-GO with the failing items and steps to reproduce.
End with the publish instruction for Juan Pablo: "Publish <project> in the Lovable editor; the
preview is on commit <sha>." Then a smoke test on the live site after he publishes.
