# MDN: Making PWAs installable

- **Source:** https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Browsers can promote a web app for installation when it meets technical requirements.
- A web app manifest is required; key members include `name`, `icons`, `start_url` and `display`.
- The app must be served over HTTPS (or from a local server during development).
- Installability support differs across browsers and platforms.
- Apps can offer their own install prompt/controls; PWAs can also be packaged for app stores (e.g. with PWABuilder).
- The manifest sets how the installed app launches (display mode).

## How Osmossi applies it (our rules, not the source's)
- The ERP's InstallApp.tsx: keep manifest name/icons/start_url/display valid; test install on Chrome Android and the iOS share-sheet path.
