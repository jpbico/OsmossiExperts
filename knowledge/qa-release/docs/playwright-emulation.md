# Playwright: Emulation

- **Source:** https://playwright.dev/docs/emulation
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Emulate devices (desktop, tablet, phone) with presets that set userAgent, screen size, viewport, hasTouch, isMobile.
- Projects in playwright.config can run the same tests on several devices.
- Viewport can be set per test or changed with page.setViewportSize().
- Locale and timezone can be emulated globally or per test.
- Permissions (e.g. notifications, geolocation) can be granted or denied; geolocation can be set.
- Color scheme and other media features can be emulated.
- Offline mode and JavaScript-disabled runs can be emulated.

## How Osmossi applies it (our rules, not the source's)
- Baseline device set: iPhone 13 (390x844), a Pixel, and desktop 1440x900.
- Run es and en locales; timezone America/New_York (store time) for sale start/end checks.
- Check prefers-color-scheme: dark does not break brand contrast.
