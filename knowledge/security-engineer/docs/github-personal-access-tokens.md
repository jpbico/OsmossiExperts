# GitHub Docs: Managing personal access tokens

- **Source:** https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
- **Read:** 2026-12-10
- **How it was read:** Read through the Firecrawl connector as a page summary (this container's network cannot reach the site directly). Only points the page states are listed under *What the page says*; open the source before relying on a detail that is not written here.

## What the page says
- A personal access token (PAT) replaces a password for the command line or API.
- Two kinds: fine-grained PATs (limited to chosen repositories with specific permissions; more secure, some limitations) and classic PATs (broader, less secure).
- Treat tokens like passwords.
- Limit scope and set an expiration date.
- Prefer alternatives such as GitHub CLI when possible.

## How Osmossi applies it (our rules, not the source's)
- Any token for Osmossi repos: fine-grained, only the repo(s) needed, only the permissions needed (e.g. Contents read/write), with an expiry.
- Creating or rotating a token is Juan Pablo's gate (context/approval-gates.md).
