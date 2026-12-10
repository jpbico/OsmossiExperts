# OWASP Top 10:2025

- **Source:** https://owasp.org/Top10/ (redirects to https://top10.owasp.org/2025/)
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- The OWASP Top 10 is an awareness document of the most critical web application security risks.
- 2025 list: A01 Broken Access Control; A02 Security Misconfiguration; A03 Software Supply Chain Failures; A04 Cryptographic Failures; A05 Injection; A06 Insecure Design; A07 Authentication Failures; A08 Software or Data Integrity Failures; A09 Security Logging and Alerting Failures; A10 Mishandling of Exceptional Conditions.

## How Osmossi applies it (our rules, not the source's)
- A01 -> Supabase RLS on every exposed table (see supabase-rls.md); ERP finance stays read-only through MCP.
- A02 -> CORS/origin allowlists on functions; no Admin credentials on any public route except newsletter-signup.
- A03 -> review new npm packages and lockfile changes; run vulnerability-watch.
- A05 -> no raw HTML from Shopify or chat into the DOM without sanitizing.
- A09 -> security-relevant function errors must be logged without personal data.
- Use these A-numbers in security-review findings.
