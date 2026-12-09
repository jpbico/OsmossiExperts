# Osmossi: development platforms and repos

Facts for the development team (and any agent that needs to know where something lives). Checked
2026-12-09 by Claude while building the dev team. Partners can correct any line.

## Repos
| Repo | What | Lovable project | Stack | Status |
|---|---|---|---|---|
| `jpbico/osmossi-storefront` | osmossi.com, the customer store | Osmossi `8221713c-f888-4c9a-bdf4-0c87c0cd44d2` | React + Vite, Tailwind, shadcn/ui, Supabase (Lovable Cloud) functions, Shopify Storefront API, English and Spanish | Production |
| `jpbico/osmossi-partner-portal` | Osmossi ERP, partners' back office (finance, operations, CRM › Marketing, Talk to your experts, ERP MCP tools) | Osmossi ERP `fb88b4d7-9ebd-448d-bc45-9a2e4f392f78` | TanStack Start + React 19, Supabase, Bun | Production (partners only) |
| `jpbico/OsmossiExperts` (this repo) | The agents: marketing team and development team, their skills, context and reports | — | Markdown | — |
| `jpbico/osmossi_erp` | Old ERP | — | — | **Archived 2026-11-11: never commit** |

Each code repo has its own `CLAUDE.md` and/or `AGENTS.md`: they are binding for any change there
and win over this file.

## Where the repos are checked out
- **On a partner's computer:** clone them side by side, e.g. `~/Osmossi/OsmossiExperts`,
  `~/Osmossi/osmossi-storefront`, `~/Osmossi/osmossi-partner-portal`, and start the dev team from
  this repo with access to the others:
  `claude --agent product-lead --add-dir ../osmossi-storefront --add-dir ../osmossi-partner-portal`.
- **In a Claude Code cloud session:** repos attached to the session are in `/home/user/<repo>`.
  If one is missing, the agent says so in its hand-off (it can't attach repos itself).
- Find them with `ls .. /home/user 2>/dev/null` before assuming a path.

## How changes reach customers
1. Code is written in the repo (never by asking Lovable's agent to code: it costs credits and skips tests).
2. Checks pass → push to `main` → Lovable syncs automatically (no credits) → the **preview** updates.
3. Changed Supabase functions are redeployed by one Lovable message (about 0.2 credits).
4. **Publishing** (making the preview live) is done by Juan Pablo in the Lovable editor, only when he
   says so. `deploy_project` did not update the live site in the past; don't rely on it.

## Connected platforms
| Platform | Used for | How agents reach it | Owner of access |
|---|---|---|---|
| Shopify (`osmossi.myshopify.com`, Basic) | Products, stock, prices, discounts, checkout, orders, customers, email | Shopify MCP (`graphql_query` read; writes are partner actions); storefront uses the Storefront API; build scripts use the Admin API | Juan Pablo |
| Lovable Cloud | Hosting, Supabase database, functions, secrets, publish | Lovable MCP (read files, project status, messages) | Juan Pablo |
| GitHub | Code for all repos | git and `gh` in Claude Code sessions | Juan Pablo |
| Osmossi ERP | Marketing calendar, trends, week focus, store results, finance (read-only) | Osmossi_ERP MCP | Partners |
| Meta (Facebook, Instagram) | Pixel and catalog for ads, Instagram posts and DMs | Pixel in `src/lib/marketingAnalytics.ts`; app setup in `docs/meta-app-setup.md`; no Meta MCP today | Juan Pablo (ads), Andrea (content) |
| Google | GA4 (ID constant in `marketingAnalytics.ts`), Search Console, Merchant Center | No Google MCP today. TODO(input): which Google properties exist and who owns them | Juan Pablo |
| Pinterest | Pins and product catalog | `docs/pinterest-app-setup.md` | Andrea |
| Microsoft 365 / SharePoint | Reports and documents (Leales site) | Microsoft 365 MCP | Juan Pablo |
| Anthropic (Claude API) | Storefront stylist chat (`shop-assistant`), ERP Talk to your experts | Secret `ANTHROPIC_API_KEY` in each Lovable project | Juan Pablo |
| Azure AI Speech | Stylist read-aloud (`stylist-voice`) | Secrets `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` | Juan Pablo |
| Canva | Brand kit and designs (marketing) | Canva MCP | Andrea |

Secrets are only ever added by a partner in Lovable Cloud › Secrets. Agents know secret **names**,
never values.
