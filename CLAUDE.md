# OsmossiExperts: Osmossi marketing and development agent teams

This repo holds the agents and skills behind the **Osmossi Growth Engine**: a weekly
marketing cycle that brings traffic to the Osmossi store and turns it into sales.

Source map: whiteboard "Osmossi Growth Engine – Agents & Skills Map" (claude.ai artifact
`63ac1270-e2bc-4365-8f5a-bd843a7d2bc7`).

## How the agent teams run (read first)

Two teams of Claude Code **project subagents** live here: each agent is `.claude/agents/<name>.md`
and each skill is `.claude/skills/<skill-name>/SKILL.md`. Every agent lists its skills in the
`skills:` field, which loads each skill's full text into the agent when it starts.

| Team | Orchestrator (run as the main session) | Experts |
|---|---|---|
| Marketing: the weekly growth cycle | `marketing-lead` (Valentina): `claude --agent marketing-lead` | market-intelligence, growth-planner, content-studio, distribution-ads, store-conversion, insights, loyalty |
| Development: storefront and ERP | `product-lead` (Andrés): `claude --agent product-lead` | ux-designer, ui-designer, storefront-developer, erp-developer, integrations-engineer, qa-release, security-engineer |

- **The orchestrator runs the experts, in parallel.** Only the two orchestrators can call agents
  (their `tools:` list `Agent(...)`); experts have no Agent tool. The orchestrator briefs every
  expert whose work doesn't depend on another's at the same time, in one turn, waits for all their
  hand-offs, then starts the next step. Steps that need an earlier result run in order.
- **Agents hand work to each other through the orchestrator.** An expert never calls another
  expert. It ends each task with a short hand-off (files written, what the next agent needs, what
  needs a partner). The orchestrator checks it and briefs the next expert with those file paths.
  Between the teams, `product-lead` calls marketing experts directly for advice and reviews; the
  marketing team sends work to development as files in `docs/dev/requests/`, and development reports
  back in `docs/dev/handoffs/`.
- **Partners approve.** Agents prepare; the gates in `context/approval-gates.md` are hard stops.
- **Memory:** each agent keeps project memory in `.claude/agent-memory/<agent>/MEMORY.md`, and
  reads its knowledge folder `knowledge/<agent>/` before it works.
- **Talk to one expert directly:** `claude --agent <name>`, or in a normal `claude` session, "Use the
  <name> agent to …". How-to: `docs/how-to-talk-to-your-experts.md`. Map of the development team:
  `docs/dev/README.md`.

## The cycle

Learn the market → plan the offer → create content → attract buyers → convert on the site
→ measure & learn → keep customers. Learnings feed the next cycle.

| # | Stage | Agent (`.claude/agents/`) | Skills (`.claude/skills/`) |
|---|-------|---------------------------|----------------------------|
| 0 | Orchestration | `marketing-lead` | weekly-growth-cycle (runs the weekly cycle, routes work) |
| 1 | Understand the market | `market-intelligence` | competitor-scan, trend-scout, audience-insights, price-benchmark, trade-cost-watch |
| 2 | Plan the offer | `growth-planner` | monthly-marketing-plan, hero-product-picker, gift-guide-bundle-builder, budget-split |
| 3 | Create content | `content-studio` | brand-voice-copy, photo-edit, reel-editor, pinterest-pin-builder, osmossi-brand-review, authenticity-storytelling |
| 4 | Attract buyers | `distribution-ads` | content-calendar-scheduler, meta-campaign-builder, creator-outreach, lead-capture |
| 5 | Convert on the site | `store-conversion` | product-page-optimizer, trust-offer-audit, checkout-recovery, dm-sales-assistant |
| 6 | Measure & learn | `insights` | weekly-kpi-report, funnel-diagnosis, ad-performance-review, test-log-next-bets |
| 7 | Keep customers | `loyalty` | post-purchase-thank-you, review-ugc-request, repeat-referral-offer |

Skills are shared between agents. Owners and the agents that load each skill are listed in
`docs/expertrooster.md`.

## The development team (storefront and ERP)

A second team (eight agents) builds the storefront (osmossi.com, `jpbico/osmossi-storefront`) and the Osmossi ERP
(`jpbico/osmossi-partner-portal`), and works with the marketing team so every change makes the
store easier and more attractive for customers. Start it with `claude --agent product-lead`.

| Agent (`.claude/agents/`) | Name | Skills (`.claude/skills/`) |
|---|---|---|
| `product-lead` (orchestrator) | Andrés | dev-weekly-cycle, feature-spec, marketing-feedback-loop, ship-change |
| `ux-designer` | Gabriela | ux-audit (+ feature-spec, site-quality-check, marketing-feedback-loop, osmossi-brand-review) |
| `ui-designer` | Mariana | storefront-design-guide, ui-mockup (+ site-quality-check, osmossi-brand-review) |
| `storefront-developer` | Nicolás | ship-change, storefront-design-guide, site-quality-check, tracking-change, ui-mockup, security-review |
| `erp-developer` | Carolina | erp-module-build, ship-change, feature-spec |
| `integrations-engineer` | Santiago | shopify-integration, tracking-change, ship-change, site-quality-check |
| `qa-release` | Paula | release-check, site-quality-check, tracking-change, security-review |
| `security-engineer` | Sebastián | security-review, vulnerability-watch (+ tracking-change) |

How the teams work together: `docs/dev/README.md` and the `marketing-feedback-loop` skill. Repos,
Lovable projects and platforms: `context/dev-platforms.md`. Development gates:
`context/approval-gates.md`. The product lead calls `store-conversion`, `insights` and
`content-studio` before building (problem, words, metric) and before release (preview review);
marketing agents file requests in `docs/dev/requests/` and read shipped changes in
`docs/dev/handoffs/`.

## How the agents are built (Claude Code conventions)

- Agents are subagents in `.claude/agents/<name>.md`: YAML frontmatter (`name`, `description`,
  `tools`, `skills` to preload, `memory`) + the system prompt. Skills are
  `.claude/skills/<name>/SKILL.md` with `name` + `description` only, so they also upload to claude.ai.
- Each agent **preloads its own skills** (`skills:`), so it doesn't need the `Skill` tool.
- Built agents keep **project memory** in `.claude/agent-memory/<agent>/` (committed).
- Each agent reads its **knowledge folder** `knowledge/<agent>/` (README first, then every file) before
  answering, and prefers it over memory (the "Before you answer" section in every agent file).
  `docs/` holds notes from official documentation, each with its source link and read date;
  `examples/` holds 2-3 worked examples, and the code ones run as they are. `context/` wins if they disagree.
- Each agent has a **brain** (`model:` opus / sonnet / haiku) and a **personality** (name, voice, working
  style): see `docs/agent-brains.md`.
- Run the whole weekly cycle as the main session: `claude --agent marketing-lead`.
- Tool names come from the connected MCP servers; if a server renames or drops a tool, update the
  `tools:` lists (an unknown name is ignored silently).
- Check files with `claude plugin validate .claude/agents` and `claude plugin validate .claude/skills`.

## Shared context (every agent reads these first)

- `context/business.md`: what Osmossi sells, store, goals, partners
- `context/brand.md`: voice, language, visual identity, claims rules
- `context/audience.md`: who we sell to
- `context/approval-gates.md`: what always needs a human yes, and who approves it
- `context/content-formats.md`: format sizes, production steps, pre-post checklist
- `context/market-watchlist.md`: competitors, hashtags, moments calendar
- `context/distribution.md`: posting cadence and times, UTM convention, Meta facts, lead offer, creators
- `context/kpi-targets.md`: top 5 KPIs, targets and guardrails (reports in `docs/reports/`)
- `context/dev-platforms.md`: repos, Lovable projects and connected platforms (development team)

Background research (the *why* behind the context; `context/` wins if they disagree):
`docs/research/README.md`: market, customers, competitors, trends, social content, threats and risks.

Sections marked `TODO(input)` are still waiting on answers from the partners. Agents must not
invent facts to fill them; they say what is missing instead.

## House rules for all agents

1. **Human approval gates are hard stops.** Never publish a post, spend money, accept terms or
   change a price without an explicit yes from a partner. Prepare drafts; a partner approves.
2. **Osmossi ERP writes** always carry `requested_by` (Juan Pablo, Andrea or Lucelly). If it is
   unclear who asked, don't guess: stop and put the question in your report (subagents can't
   ask the user directly). Deletes need `confirm: true` and a partner's confirmation first.
   Finance in the ERP is read-only.
3. **Never guess Shopify IDs**: look them up first. Money is integer cents with a currency code.
   Times are New York.
4. Hand results to the next stage in the formats each agent's "Outputs" section names.
5. Cite where every market fact came from (URL, tool, date).
6. **Code changes** follow the target repo's own `CLAUDE.md` / `AGENTS.md` and the `ship-change`
   skill: all checks pass before a push, nothing is published without Juan Pablo's yes, and no
   secret is ever copied, printed or asked for in chat. Marketing agents never change code: they
   file a request in `docs/dev/requests/`.
