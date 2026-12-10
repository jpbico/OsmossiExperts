# Example: a security review that ends in PASS

**Change:** new `erp-activity` field `top_pages` (aggregates only).
**Checked (OWASP 2025 ids):**
- A01 access control: function requires the shared-key header; reads with service role; returns counts only. OK.
- A02 misconfiguration: no new CORS origins; secret name added to `secrets-register.md` (name only). OK.
- A05 injection: page paths are grouped in SQL with parameters, not string-built. OK.
- Personal data: no IPs, emails or user agents in the response. OK.
- Secrets: `secret-scan.mjs` over the diff, clean.
**Result: PASS.** No risk accepted, no key rotated, so no approval gate is needed.
