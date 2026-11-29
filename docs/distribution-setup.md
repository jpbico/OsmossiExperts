# Distribution & Ads: setup steps for the partners

Status as of 2026-11-29. Each step says who does it and where.

## 1. One UTM setup for every Meta ad (Juan Pablo or Andrea, Ads Manager)

Meta has **no account-wide UTM setting**. URL parameters are set on each ad, and a duplicated
ad keeps them. So set them once on the Black Days ad, check them, and from then on build new
ads by duplicating it.

1. Ads Manager › open the Black Days campaign › **Ads** tab › select the ad › **Edit**.
2. Scroll to **Tracking** › **URL parameters** › **Build a URL parameter**. Fill it in like this:
   - Campaign source: `{{site_source_name}}` (gives fb, ig, msg or an)
   - Campaign medium: `paid`
   - Campaign name: `{{campaign.name}}`
   - Campaign content: `{{ad.name}}`
   - Add `utm_term` = `{{adset.name}}`

   The result:
   `utm_source={{site_source_name}}&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}`
3. The **Website URL** stays clean, with no `?utm_…` in it. If it already has UTMs, remove them; otherwise you get double tags.
4. Name things the same way as the organic posts:
   - Campaign `YYYY-MM-<slug>`, e.g. `2026-12-holiday-gifts`
   - Ad set `<audience>-<placement>`
   - Ad `<format>-<product>-<variant>`, e.g. `reel-ravello-a`
5. Editing a live ad sends it back to review, so do this on the **next** ad if you'd rather not touch Black Days before it ends (Nov 30).

The `distribution-ads` agent writes these parameters into every campaign spec.

## 2. Black Days baseline: results (Juan Pablo or Andrea)

Reading Ads Manager needs Claude in Chrome on your computer. This cloud session can't reach it.
Two ways:
- **On your computer:** open the Claude desktop app (or run `claude --agent distribution-ads` in this repo) with Claude in Chrome connected, and ask: "Read the Black Days campaign results in Ads Manager and write the baseline." The agent only reads; it never edits.
- **Or paste the numbers:** spend, reach, impressions, clicks, CTR, CPC, add-to-carts, purchases, and the current URL parameters.

## 3. 10% welcome offer (approved 2026-11-29)

### 3a. Shopify segment + discount (Juan Pablo; the agent can create the discount once you confirm)
1. Shopify admin › **Customers** › **Segments** › **Create segment**. Use this query:
   `email_subscription_status = 'SUBSCRIBED' AND number_of_orders = 0`
   Name it **"Subscribers, no orders"**.
2. **Discounts** › **Create discount** › Amount off products (or Amount off order) › code **WELCOME10**:
   - Value: 10%
   - Applies to: all products
   - Eligibility: **Specific customer segments** › "Subscribers, no orders"
   - Maximum uses: **Limit to one use per customer**
   - Combinations: leave off, so it doesn't stack with Black Days or other sales
   - Start: the day the form goes live. No end date.

### 3b. Sign-up form on osmossi.com (Lovable store)
The store has no sign-up form yet. It needs one built in Lovable: a footer form plus a gentle
pop-up. It saves the email to Shopify as a customer with email marketing consent, through a
small backend function using the Shopify Admin API. The full spec is in the `lead-capture`
skill. When you say go, the agent can send this to the Osmossi Lovable project (it uses
Lovable credits).

### 3c. Shopify Email welcome flow (Andrea)
1. Install **Shopify Email** if needed (free up to 10,000 emails a month).
2. **Marketing** › **Automations** › **Create automation** › template **"Welcome new subscribers with a discount"**.
3. Set the discount to **WELCOME10**, paste the 3 emails from `docs/lead-capture/welcome-emails.md` (the agent drafts them), and turn it on.
4. Add the business mailing address in **Settings** › **Store details**. It appears in every email footer (required by law).

## 4. WhatsApp Business (+1 728-227-3544)
1. WhatsApp Business app › **Business tools**:
   - **Greeting message** and **Away message** (outside 9 am–7 pm New York)
   - **Quick replies**: /envio, /devolucion, /caja, /cuotas
   - **Catalog** of in-stock hero pieces
   - **Labels**
2. The agent drafts the texts in `docs/lead-capture/whatsapp.md`.

## 5. Automatic publishing (Instagram + Pinterest)

Today Andrea posts by hand. Pinterest is active but nothing has been posted yet. Options:

| Option | Instagram | Pinterest | Cost | Who sets it up | Notes |
|--------|-----------|-----------|------|----------------|-------|
| **A. Native schedulers** | Meta Business Suite › Planner (feed, Reels, Stories) | Pinterest › Create Pin › "Publish at a later date" (up to 30 days ahead) | Free | Andrea, each week | Fastest start. The agent prepares the week's pack (file, title, description, board, link) and Andrea schedules it once a week |
| **B. One scheduler for both** | Buffer, Later or Planoly | same tool | Free tier or about $6–25 a month | Andrea | One calendar for both. Its calendar doesn't sync with the ERP, so posts are entered twice |
| **C. ERP publisher (full automation)** | Instagram Graph API content publishing | Pinterest API v5 | Free APIs; Lovable credits to build | Juan Pablo creates the Meta and Pinterest developer apps; the agent briefs Lovable | Posts publish from the ERP at their time, **only when Andrea set them to `ready`**. Needs Instagram as a Business account linked to a Facebook Page, and Pinterest Business plus API "Standard access" (Pinterest reviews the app; trial access can't publish publicly) |

**Recommendation:** start with **A** this week, so Pinterest starts getting posts now. Build **C** in
December, when there's time for the Pinterest app review. Pick one and the agent will brief the
next step.
