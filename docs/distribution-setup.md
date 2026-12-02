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

### 3a. Sign-up form: built, waiting for your merge + Publish
- Repo `jpbico/osmossi-storefront`, branch **`claude/newsletter-signup`** (not merged).
- What it adds:
  - A footer form ("Join the Osmossi list").
  - A gentle pop-up: after 20 s or half a page of scrolling, only after the cookie banner is answered, never on account, sign-in or policy pages, and hidden 14 days after closing.
  - English and Spanish text.
  - A Meta `Lead` / GA4 `generate_lead` event on sign-up.
- The new backend function `newsletter-signup` saves the email in Shopify as a customer with email marketing consent, tagged `newsletter-welcome`.
- Tests, type-check and production build pass.

**To go live:**
1. **Shopify app scopes.** The function reuses the existing `SHOPIFY_ADMIN_CLIENT_ID` / `SHOPIFY_ADMIN_CLIENT_SECRET` app (the one the build uses for discounts). In the Shopify Dev Dashboard, that app needs the scopes **`read_customers`** and **`write_customers`**. Add them if missing, and release a new version.
2. **Secrets.** In Lovable › Cloud › Secrets, check that `SHOPIFY_ADMIN_CLIENT_ID` and `SHOPIFY_ADMIN_CLIENT_SECRET` exist for edge functions too (same values).
3. **Merge.** Merge `claude/newsletter-signup` into `main` on GitHub. Lovable syncs `main`, which costs no credits.
4. **Test and publish.** Test in the Lovable preview with your own email: the customer should show in Shopify as "Subscribed" with tag `newsletter-welcome`. Then click **Publish**.
5. **Tell the agent the form is live.** It then creates WELCOME10 (3b) starting that day.

### 3b. Discount WELCOME10 (agent creates it on go-live day)
- Code `WELCOME10`, 10% off all products.
- Customer segment **"Customers who haven't purchased"** (already exists in Shopify).
- One use per customer; doesn't combine with other discounts; no end date.
- Start: the day the form is published, as you decided. It isn't created yet, because the start date has to be the real go-live date.

### 3c. Shopify Email welcome flow (Andrea)
1. Install **Shopify Email** if needed (free up to 10,000 emails a month).
2. **Marketing** › **Automations** › **Create automation** › template **"Welcome new subscribers with a discount"**.
3. Set the discount to **WELCOME10** and paste the 3 emails from `docs/lead-capture/welcome-emails.md`. Add the footer from `docs/lead-capture/email-footer.md` (store address + disclaimers) to each one, then turn it on.
4. The store address in Shopify (Settings › Store details) is 5521 N Military Trl, AP1108, Boca Raton, FL 33496. Shopify Email shows it in every footer.

## 4. WhatsApp Business (+1 728-227-3544)
1. WhatsApp Business app › **Business tools**:
   - **Greeting message** and **Away message** (outside 9 am–7 pm New York)
   - **Quick replies**: /envio, /devolucion, /caja, /cuotas
   - **Catalog** of in-stock hero pieces
   - **Labels**
2. The agent drafts the texts in `docs/lead-capture/whatsapp.md`.

## 5. Automatic publishing: option C, the ERP publisher (decided 2026-11-29)

Instagram and Pinterest posts will publish from the ERP through the official APIs, only after
Andrea approves. Full design, limits and rollout: `docs/erp-publisher-design.md`.

**Start now (Juan Pablo):**
1. Request **Pinterest Standard API access**. Pinterest reviews it, so it takes the longest.
2. Create the **Meta Business app** and the **system user** token.

Steps for both are in the design doc.
Until it's live, Andrea keeps posting by hand. Pins can go out through Pinterest's built-in
scheduler in the meantime.
