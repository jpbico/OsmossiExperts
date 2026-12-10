# Shopify: API versioning

- **Source:** https://shopify.dev/docs/api/usage/versioning
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Shopify releases API versions quarterly, giving time to adopt changes before old versions retire.
- Subscribe to release notes and keep developer contact details current.
- Versioned: GraphQL APIs and others; unversioned APIs can change at any time.
- Recommendation: move to the latest stable version every quarter.
- An app calling a retired version falls forward to the oldest supported stable version.
- Versions are stable, release candidate or unstable; deprecations come with notice and migration guidance.

## How Osmossi applies it (our rules, not the source's)
- Pin the version string in one constant per repo; review it each quarter (integrations-engineer owns this).
- Check deprecation notices in the Shopify MCP/GraphQL responses before each release-check.
