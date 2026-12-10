# web.dev: Installation prompt

- **Source:** https://web.dev/learn/pwa/installation-prompt
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Sites that pass the install criteria get a `beforeinstallprompt` event in supporting browsers.
- Save the event and show your own install UI when the user is engaged, then call its prompt.
- Manifest properties can enrich the browser's default install UI.
- Measure prompting strategies with analytics.
- When the event doesn't fire (notably on iOS), show manual instructions instead.

## How Osmossi applies it (our rules, not the source's)
- iOS Safari has no beforeinstallprompt: show 'Share > Add to Home Screen' instructions there.
- Offer install after a partner has used the ERP, not on first load.
