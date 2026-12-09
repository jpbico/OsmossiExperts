---
name: marketing-feedback-loop
description: How Osmossi's development agents work with the marketing agents - consult them before building (what problem, which words, how to measure), get their buyer's-eye and brand review of the Lovable preview before release, and hand shipped changes back so insights measures them - plus how marketing files requests for the dev team. Use at every spec, every preview review and every release.
---

# marketing-feedback-loop

Owner agent: `product-lead`. Shared with `ux-designer`. Status: **built 2026-12-09**.

## Who to ask about what
| Question | Marketing agent | What they give back |
|---|---|---|
| Will this help a shopper buy? What would make her hesitate? | `store-conversion` (Sofía) | Buyer's-eye review, ranked doubts, exact copy for product pages, trust and offer facts |
| What do the numbers say, and how will we know it worked? | `insights` (Tomás) | Baseline with source and date, metric to watch, later the before/after |
| Does it look and sound like Osmossi? | `content-studio` (Lucía) | Brand and claims review (`osmossi-brand-review`), copy in English and Spanish, images |
| Where will traffic land, with which links? | `distribution-ads` (Diego) | Landing pages for this week's posts and ads, UTM needs, ad specs that depend on the page |
| After the order: emails, thank-you, reviews | `loyalty` (Elena) | Post-purchase and review-request needs |
| What is the week's focus? | `marketing-lead` (Valentina, status only) | Week focus, hero products, open approvals |

## Three moments
1. **Before building (consult).** Brief the relevant agents with the problem and the evidence; ask
   for: the shopper's doubt in her words, the copy, the metric. Put their answers in the spec under
   "Problem" and "Measurement", signed with their name.
2. **Before release (preview review).** Send `store-conversion` and `content-studio` the preview
   screenshots (phone and desktop, English and Spanish) from `qa-release` or the developer, plus the
   spec. Ask each for: PASS, or the top 3 fixes ranked. One round of fixes, then a second look.
   Unresolved disagreements go to the partners in the dev report, with both views.
3. **After release (measure).** Write the hand-off in `docs/dev/handoffs/` and tell `insights`
   what to measure and from which date. The next Monday report carries the result.

## Requests from marketing to the dev team
Marketing agents (or partners) file a request in `docs/dev/requests/YYYY-MM-DD-<topic>.md` using
`docs/dev/requests/README.md`. `store-conversion` files one whenever a proposal's "Where" is
storefront code (layout, badges, FAQs, site text) rather than a Shopify field. `product-lead`
answers each request in the backlog within a week: accepted (rank), merged with another item, or
declined with the reason.

## Rules
- Marketing reviews are advice; approvals still come from partners (`context/approval-gates.md`).
- Briefs are self-contained and short; point to files.
- Record feedback that was accepted or rejected in the product-lead memory, so the same debate
  isn't repeated.
