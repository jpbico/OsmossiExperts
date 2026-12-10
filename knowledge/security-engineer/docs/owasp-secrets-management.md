# OWASP Cheat Sheet: Secrets Management

- **Source:** https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Centralize and standardize where secrets (API keys, DB credentials) are stored.
- Grant access by least privilege.
- Automate rotation and provisioning to reduce human error and exposure.
- Audit access and manage the whole secret lifecycle.
- Use TLS for all transmission of secrets.
- Have an incident-response process for exposed secrets.
- The sheet also covers encryption, detection, cloud and container specifics.

## How Osmossi applies it (our rules, not the source's)
- Our one store: Lovable Cloud > Secrets, added by a partner. `docs/dev/security/secrets-register.md` lists names only.
- A leaked secret: report to Juan Pablo immediately, rotate (his gate), then remove from history.
- examples/secret-scan.mjs is the pre-commit check.
