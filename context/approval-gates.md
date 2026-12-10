# Human approval gates

Agents prepare; a partner approves.

| Gate | Who approves |
|------|--------------|
| Publishing any post, pin, reel, email or ad | **Andrea** |
| Content approval (copy, design) | **Andrea** |
| Spending money (ads, creators, paid tools, margin-costing discounts) | **Juan Pablo**. A purchase **under $30** may go ahead without approval, up to **$100 per week** in total. |
| Accepting terms (data providers, creator agreements, platform policies) | **Juan Pablo** |
| Price changes | **Juan Pablo** |
| Anything else that is unclear | **Juan Pablo** (decision maker) |

Small spends: under $30 per purchase, and no more than $100 per week (Monday–Sunday) of such
spends without approval. Track them in the weekly hand-off.

**Paid boost budget:** $5/day is the agreed starting budget for paid boosts. A boost still needs
Juan Pablo's yes per campaign (it is a recurring spend, not a single purchase under $30).

Writing research into the ERP (for example, trend notes) is not publishing and needs no approval.

## Development gates (storefront and ERP)

| Gate | Who approves |
|------|--------------|
| **Publishing** the storefront or the ERP (making the Lovable preview live) | **Juan Pablo** (he publishes in the Lovable editor) |
| Customer-facing words and design on the storefront (copy, layout, images, emails) | **Andrea** |
| A spec, before it is built | The partner who asked; **Andrea** too if customers see it |
| Pushing to `main` | No extra yes: allowed once the spec is approved and all checks pass (`main` only updates the preview) |
| Lovable credits | **Juan Pablo**, except the single redeploy-only message after a function change (about 0.2 credits), which is pre-approved |
| Database changes (tables, row-level security, cron jobs) | **Juan Pablo** |
| New secrets, paid accounts, platform terms, new data scopes, new trackers or data sent to ad platforms | **Juan Pablo** |
| Prices, discounts, Shopify products and policies | Not dev work: partner actions (prices and discounts: **Juan Pablo**) |
| Accepting a security risk (shipping with a high or critical finding open), rotating keys, changing who has access | **Juan Pablo** |
| A suspected security incident | **Juan Pablo**, told immediately; customer notification decided with an attorney |
