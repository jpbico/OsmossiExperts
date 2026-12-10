# Claude Platform Docs: Tool use with Claude

- **Source:** https://docs.claude.com/en/docs/build-with-claude/tool-use/overview (now platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- Claude can call tools you define to reach external systems and APIs.
- Client tools run in your application; server tools run on Anthropic's infrastructure.
- Claude decides when to call a tool based on the request; you define each tool's name, description and input schema.
- Tool use has its own pricing considerations; the page covers handling tool calls and required parameters.

## How Osmossi applies it (our rules, not the source's)
- shop-assistant tools are read-only over live Storefront data; no tool touches orders, customers or the cart.
- Model choice, streaming and caching: check the current Claude API docs (or the claude-api skill) before changing the function; don't change the model id from memory.
