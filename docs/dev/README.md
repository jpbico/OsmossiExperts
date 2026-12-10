# Osmossi development team

Eight agents that build the storefront (osmossi.com) and the Osmossi ERP, working with the marketing
team so every change makes the store easier and more attractive for customers.

| Agent | Name | Brain | Does |
|---|---|---|---|
| `product-lead` | Andrés | opus | Orchestrates: backlog, specs, briefs, marketing reviews, reports |
| `ux-designer` | Gabriela | sonnet | UX: shopper journeys, navigation, information order, flows |
| `ui-designer` | Mariana | sonnet | UI: the look of screens and components, tokens, states, mock-ups |
| `storefront-developer` | Nicolás | sonnet | Code in `jpbico/osmossi-storefront` |
| `erp-developer` | Carolina | opus | Code in `jpbico/osmossi-partner-portal` (the numbers must be right) |
| `integrations-engineer` | Santiago | sonnet | Shopify, Meta/Instagram, Google, Pinterest, SharePoint, Lovable, GitHub, tracking |
| `qa-release` | Paula | sonnet | Tests, accessibility, speed, SEO, privacy; GO / NO-GO |
| `security-engineer` | Sebastián | opus | Threat models, security reviews, monthly vulnerability watch, incidents |

Platforms and repos: `context/dev-platforms.md`. Gates: `context/approval-gates.md`.

## How the two teams work together
```
marketing (Mon)                         development (Tue–Fri)
insights ─ funnel, drops ─────────────▶ product-lead: intake, rank backlog
store-conversion ─ audits, requests ──▶   │  consult Sofía + Tomás (problem, words, metric)
content-studio ─ words, brand ────────▶ ux-designer + product-lead: spec ─▶ Andrea approves
distribution-ads ─ landing pages ─────▶ developers build ─▶ preview
                ◀── preview review ──── Sofía (buyer's eye) + Lucía (brand)
                                        qa-release: GO / NO-GO ─▶ Juan Pablo publishes
insights ◀── hand-off: what to measure ─ product-lead
```
Details: `.claude/skills/marketing-feedback-loop/SKILL.md` and `dev-weekly-cycle`.

## Folders
| Folder | What | Written by |
|---|---|---|
| `backlog.md` | The ranked list of work | `product-lead` |
| `requests/` | Requests from partners and marketing agents | anyone (template in its README) |
| `specs/` | One spec per change | `product-lead`, `ux-designer` |
| `ux/` | UX audits, screenshots, mock-ups | `ux-designer` |
| `qa/` | Release checks, GO / NO-GO | `qa-release` |
| `integrations/` | One note per connected platform | `integrations-engineer` |
| `security/` | Security reviews, monthly watch, incidents, secrets register (names and dates only) | `security-engineer` |
| `handoffs/` | What shipped, for marketing to review and measure | developers, `product-lead` |
| `../reports/dev-weekly/` | Weekly dev report with approvals | `product-lead` |
