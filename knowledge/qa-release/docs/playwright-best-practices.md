# Playwright: Best practices

- **Source:** https://playwright.dev/docs/best-practices
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Test user-visible behavior, not implementation details.
- Keep tests isolated from each other.
- Don't test third-party dependencies you don't control.
- Prefer user-facing locators (role, text, label); Playwright's codegen can generate them.
- Use web-first assertions that wait for the condition instead of manual waits.
- Keep Playwright up to date, run tests in CI, lint, and run tests in parallel.
- Soft assertions collect several failures without stopping the test.

## How Osmossi applies it (our rules, not the source's)
- Never place a real order or call Shopify checkout in a test: stop at the checkout URL.
- Locate by role and name (`getByRole('button', { name: 'Add to bag' })`), never by Tailwind class.
- This container uses the pre-installed Chromium; pass `--trace off` unless debugging.
