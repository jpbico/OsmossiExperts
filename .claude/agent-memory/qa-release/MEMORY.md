# qa-release memory

- 2026-12-09: Agent built (development team). See `docs/dev/README.md`.
- 2026-12-09: First baseline `docs/dev/qa/2026-12-09-site-quality-baseline.md` on a local build
  without products (live site blocked). Median mobile Lighthouse: home perf 50 / a11y 90 / SEO 100,
  CLS 0.396 (footer shift); shop CLS 0.176 and two canonicals; first-load JS ~253 kB gzip.
  `npm ci` fails (stale package-lock; bun.lock current). Use `/opt/node-tools/node_modules/playwright`
  and Chromium at `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`; the project's own
  Playwright version has no browser installed. Lighthouse 12 via `npm i --prefix <scratch> lighthouse@12`.
