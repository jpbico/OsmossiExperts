# Dev week – Tue 2026-12-08

Andrés (product-lead). Mode: weekly cycle, **specs only**; run Wed 2026-12-09; requested by Juan
Pablo. **First run: Andrés played every role** (Gabriela, Paula, Sofía, Tomás, Lucía) from their
agent files, because the team could not call its own agents in this session. Each section says whose
view it is.

**Conclusion first:** nothing was built or shipped; two storefront specs and one ERP spec are ready for
your yes. The biggest finding: **on a phone, a product page shows no price and no Add to bag until the
shopper scrolls past the chat box.** Fixing that, and removing the "eco / sustainable / fair trade"
claims the site makes on its own, are this week's picks; both are small and could be on the preview
before the Dec 17 shipping cutoff if approved by Thursday.

## Shipped to preview / live
None (specs-only week).

## In progress
| Item | Owner agent | Next step |
|---|---|---|
| Phone: price + Add to bag visible on arrival (`docs/dev/specs/2026-12-09-phone-buy-button-visible.md`) | Nicolás (storefront-developer) | Andrea approves the look → build → preview review |
| Remove unproven claims, hide raw tags (`docs/dev/specs/2026-12-09-site-claims-and-tags.md`) | Nicolás | Andrea approves the words; Juan Pablo confirms claims → build |
| ERP: read project tasks tool (`docs/dev/specs/2026-12-09-erp-project-tasks-read-tool.md`) | Carolina (erp-developer) | Juan Pablo's yes on the new connector scope; build after the current ERP sessions |
| UX audit (Gabriela): `docs/dev/ux/2026-12-09-ux-audit.md` · Site-quality baseline (Paula): `docs/dev/qa/2026-12-09-site-quality-baseline.md` | — | Done; rerun on the live site from a session that can reach it |

## Marketing feedback
- **Sofía (store-conversion):** agrees with both storefront picks; "price hidden behind a chat box
  reads as hiding the price"; "Fair Trade" and "kangaroo bag" chips make a $489 bag look careless.
  Wants the origin line next, only after Ópalo confirms facts.
- **Tomás (insights):** pick 1 is measured as added to bag ÷ product viewers on phones, 14 days before
  vs after (he'll build the phone-only baseline); pick 2 can't be measured alone at ~50 real visits a
  week, so it's tracked as done/not done.
- **Lucía (content-studio):** drafted the replacement words in English and Spanish, brand-checked
  (spec 2 table).
- Not consulted this week: Diego, Elena (no landing-page or post-purchase change).

## Results of earlier changes
Not enough data yet: no dev-team change has shipped.

## Approvals needed
### Juan Pablo (publish, credits, data and platform changes)
- [ ] Approve spec 1 (phone buy bar) and spec 2 (claims and tags) for building this week.
- [ ] Spec 2: confirm removing "fair trade" / "sustainable" from the site matches your task 14 decision,
      and whether "we work directly with artisan communities" is true for every brand.
- [ ] Spec 3 (ERP): yes/no on a new read-only connector scope (project tasks), and on a possible
      read policy change; when to build it given the ERP sessions in progress.
- [ ] Which lock file the storefront uses (npm or bun): backlog #16.
- [ ] Later: publish each item after Paula's GO.
### Andrea (customer-facing words and design)
- [ ] Spec 2: approve or edit the English and Spanish word drafts; pick the Our Story icons.
- [ ] Spec 1: approve the look at preview; choose "bolsa" or "carrito" for Spanish (today mixed).

## Backlog top 5
| Rank | Item | Score | Effort |
|---|---|---|---|
| 1 | Phone: price + Add to bag visible on arrival | 18 | S–M |
| 2 | Remove unproven claims, hide raw tags | 18 | S |
| 3 | Home first screen says what and where | 12 | M |
| 4 | Origin line under the price (waits for Ópalo's facts) | 12 | M |
| 5 | Stylist store facts: drop "eco-conscious materials" | 12 | S |
Full list: `docs/dev/backlog.md`.

## Risks and blockers
- **Live site not seen.** osmossi.com, Shopify, its image CDN and the store backend were blocked from
  this session (HTTP 403); the audit used a local render with real product text and placeholder photos.
  Rerun from a partner's computer or a session with access before release.
- **Tools:** ERP Store results and Lovable analytics worked; the 10 marketing plugin connectors
  (Ahrefs, Amplitude, Similarweb, …) failed to connect. Partner traffic is still inside every number.
- **Shipping cutoff Dec 17:** builds start only after the approvals above; a Thursday yes leaves
  Friday for preview review and Paula's check.
- **Product text** (typos, missing origin) still lives in Shopify and waits on tasks 10–14; the site
  fixes help less until those land.
