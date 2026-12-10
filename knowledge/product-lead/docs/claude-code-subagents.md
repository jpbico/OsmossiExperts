# Claude Code Docs: Create custom subagents

- **Source:** https://code.claude.com/docs/en/sub-agents
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Each subagent runs in its own context window with its own system prompt, tool access and permissions; usage counts toward the same limits.
- Files are Markdown with YAML frontmatter; only `name` and `description` are required. Project agents live in `.claude/agents/`.
- Model order: per-call model, then the definition's `model`, then CLAUDE_CODE_SUBAGENT_MODEL, then the main conversation's model.
- Each call starts a new instance; ask to resume a subagent to keep its history.
- Background subagents run concurrently; results arrive as a completion notification. Only the summary returns to the parent.
- At least 20 subagents can run at once by default (CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS changes it).
- `claude --agent <name>` makes the main thread take that agent's prompt, tools and model.

## How Osmossi applies it (our rules, not the source's)
- Leads brief experts in parallel and merge their hand-offs; experts never call each other.
- The `Agent(...)` allow-list in a lead's tools applies only when the lead runs as the main thread (`claude --agent product-lead`).
