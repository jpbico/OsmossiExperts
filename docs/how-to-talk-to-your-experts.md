# How to talk to your experts

Osmossi's marketing team is 8 agents: 7 stage experts and the **Marketing Lead**, which coordinates
them. This page shows three ways to talk to them, with prompts you can copy.

## Before you start
1. Open a terminal in the `OsmossiExperts` folder (this repo).
2. Start Claude Code in one of three ways, depending on who you want to talk to:

| You want | Start with | Then ask |
|---|---|---|
| **The whole team** (one coordinated answer) | `claude --agent marketing-lead` | Your question; the Lead decides which experts to involve |
| **One expert, directly** | `claude --agent <name>` (e.g. `claude --agent insights`) | Your question; only that expert answers |
| **One expert, from a normal session** | `claude` | "Use the **store-conversion** agent to …" |

Agent names (and who they are): `marketing-lead` (Valentina), `market-intelligence` (Mateo),
`growth-planner` (Isabel), `content-studio` (Lucía), `distribution-ads` (Diego), `store-conversion`
(Sofía), `insights` (Tomás), `loyalty` (Elena). Their brains and personalities: `docs/agent-brains.md`.
You can call them by name: "Use the **store-conversion** agent (Sofía) to …".

**Three habits that get better answers**
- **In Claude Code, say who you are** ("I'm Juan Pablo" / "Soy Andrea"). Agents need it to write
  anything into the ERP (`requested_by`), and they stop and ask if it's missing. **In the ERP chat**
  (CRM › Marketing › Talk to your experts) you don't need to: the experts know who you are from your
  sign-in.
- **Say what you want back and by when** ("one page", "a list of approvals", "before Friday").
- **Say how far they may go.** By default they only draft: nothing is published, spent, priced or
  sent without a partner's yes. If you want ERP changes (calendar posts, trends, week focus), say so.

---

## 1. Ask the whole team (through the Marketing Lead)
Start with `claude --agent marketing-lead`. The Lead briefs each expert, checks their work against the
approval gates and the research, and gives you **one** answer with an approvals list.

**The weekly run (every Monday)**
> I'm Juan Pablo. Run this week's full growth cycle for the week of Dec 14–20. Put the report in the
> repo and SharePoint, and give me the approvals list grouped by Andrea and me.

**Just the status, no work done**
> I'm Andrea. Status only: where are we this week against the targets, what's waiting on me, and what's
> blocked? Don't call any agents.

**A question for the whole team**
> I'm Juan Pablo. Ask the team: what is the single most important thing we should do in the next 7
> days to get our first sale? I want one recommendation with the reasons from each expert, not seven
> separate answers.

---

## 2. Example prompts that make several experts work together
Each of these goes to the Marketing Lead (`claude --agent marketing-lead`). The comments in *italics*
show which experts it will involve; you don't need to name them.

**A. Plan a campaign end to end: the next gifting moment**
> I'm Juan Pablo. Plan our Valentine's Day campaign (February 14) for gifting her and for herself: what the market is doing, which pieces to feature that are in stock and keep a 30% margin,
> the posts and Pins with dates, a $5/day ad plan, and what the product pages and the post-purchase
> emails need. Drafts only; give me one plan and the approvals list.

*Market Intelligence (trends, competitors' offers) → Growth Planner (heroes, offer, margin check) →
Content Studio (post drafts) → Distribution & Ads (calendar, Pins, ad spec) → Store Conversion (pages)
→ Loyalty (follow-up emails).*

**B. Diagnose why we're not selling and fix the biggest leak**
> I'm Andrea. We had visitors and adds to bag but no orders. Find where buyers drop, tell me why with
> evidence, and draft the fixes for the top 3 pages and the abandoned-checkout email. Then tell me
> which Instagram posts should link to those pages this week.

*Insights (funnel by source and product) → Store Conversion (page fixes, recovery email) →
Distribution & Ads (which posts link where, with UTMs) → Content Studio (copy for those posts).*

**C. Decide on a new offer before we launch it**
> I'm Juan Pablo. I'm thinking of a "buy 2 placemat sets, get free gift wrap" offer for the holidays.
> Is it a good idea? Check the margin and tariffs, what competitors are offering, whether it fits
> the brand (premium, no blanket discounts), and if yes, draft the post, the product page line and
> the email. If no, give me a better alternative.

*Market Intelligence (trade-cost-watch, competitors) → Growth Planner (offer and bundle) → Content
Studio (brand and claims review, copy) → Store Conversion (page) → Loyalty (email).*

**D. Turn our first customer into a story and a second sale**
> I'm Andrea. We just got our first real order (I'll paste the order number). Prepare everything for
> her: the in-box card in her language, the thank-you and review emails, and, if she agrees to share a
> photo, a post plan to feature it with credit. Also tell me what we learned from how she found us.

*Loyalty (card, emails, UGC rights) → Content Studio (post with her photo) → Distribution & Ads
(when to post it) → Insights (source of the sale, test log).*

---

## 3. Ask one expert directly
Use these when you need one answer from one specialist, faster and cheaper than the full team.

| Expert | Start | Example question |
|---|---|---|
| Market Intelligence | `claude --agent market-intelligence` | "What did Lombia and Coper Shop change in their offers this week? Cite the pages." |
| Growth Planner | `claude --agent growth-planner` | "Write the January 2027 marketing plan in the November format and save it to the ERP. I'm Juan Pablo." |
| Content Studio | `claude --agent content-studio` | "Draft 3 caption options for the artisan hands Reel, English with a Spanish touch, and run the brand review." |
| Distribution & Ads | `claude --agent distribution-ads` | "Is next week's calendar complete? List missing drafts, missing Pins and any link without UTMs." |
| Store Conversion | `claude --agent store-conversion` | "Rewrite the Bum Bag Ravello page: fix errors, add the proof of craft, give me before/after." |
| Insights | `claude --agent insights` | "How did last week go against the targets? One page, repo and SharePoint." |
| Loyalty | `claude --agent loyalty` | "Which reward could we offer a repeat customer on an Ópalo bum bag without going under 30% margin?" |

From a normal `claude` session you can do the same by naming the agent:
> Use the **insights** agent to tell me which traffic source sent the most product views in the last 30 days.

---

## What the agents will never do on their own
- Publish a post, Pin, email or ad (Andrea approves).
- Spend money, change a price, create a discount or accept terms (Juan Pablo approves; small spends under
  $30, at most $100 a week, are listed in the weekly report).
- Send a DM, WhatsApp or email to a customer.
- Invent a fact they don't have: they write `TODO` or "not provided" and say who can answer.

Where the answers land: reports in `docs/reports/` and SharePoint (4 - Marketing › Marketing Insights
Reports), drafts in `docs/` by stage, posts in the ERP calendar, open questions as tasks in the ERP
project "Marketing Expert Agents".

---

## The development team (storefront and ERP)
Eight more agents build osmossi.com and the ERP, and ask the marketing experts for feedback before
and after each change. Start them from this folder with the code repos beside it:
`claude --agent product-lead --add-dir ../osmossi-storefront --add-dir ../osmossi-partner-portal`.
Names: `product-lead` (Andrés), `ux-designer` (Gabriela), `ui-designer` (Mariana),
`storefront-developer` (Nicolás), `erp-developer` (Carolina), `integrations-engineer` (Santiago),
`qa-release` (Paula), `security-engineer` (Sebastián). How they work:
`docs/dev/README.md`.

**This week's dev plan**
> I'm Juan Pablo. Run this week's dev cycle: read Monday's marketing report and Sofía's audits, rank
> the backlog, and give me the two storefront changes you'd build this week, with what Sofía and Tomás
> say about each. Specs only; don't build yet.

**A UX audit with marketing's eye**
> I'm Andrea. Have Gabriela audit how a shopper coming from Instagram on her phone finds and buys a
> bum bag, in English and Spanish. Ask Sofía to check the top 5 findings. One ranked list.

**Build one approved change**
> I'm Juan Pablo. The spec docs/dev/specs/<file>.md is approved. Build it, get Sofía and Lucía to
> review the preview, run Paula's release check and tell me when it's ready to publish.

**Marketing asking for a change** (from any session)
> Use the store-conversion agent to file a dev request for the size guide on product pages.

