# Meta app setup for the Osmossi ERP publisher (for Juan Pablo or a local Claude in Chrome session)

Prepared 2026-12-03. No secrets in this file. Spec: `jpbico/osmossi-partner-portal`
`docs/modules/11-social-publisher.md` ("Meta app settings").

## Context
- **Purpose:** the Osmossi ERP (https://osmossi-erp.lovable.app) publishes Andrea-approved posts to
  Instagram **@osmossi.purpose**, reads post insights, and reads ad results (read-only).
- The ERP feature is **not built or deployed yet**. Nothing below depends on the deployed app.
- The app has no ID yet. Suggested name: **Osmossi Publisher**.

## Steps, in order
1. Instagram @osmossi.purpose is a **Professional (Business)** account, linked to the Osmossi Facebook Page.
2. business.facebook.com › Settings › Accounts: the Osmossi Page and the Instagram account are both inside the **Osmossi business portfolio**.
3. developers.facebook.com › My Apps › **Create app**: type **Business**, connected to the Osmossi portfolio.
4. **Use cases.** Select exactly these two:
   - **"Manage messaging & content on Instagram"** (under *Content management*). If asked, choose **"API setup with Facebook login"**, not Instagram login, because we use a system user.
   - **"Measure ad performance data with Marketing API"** (read-only ad results).

   Do **not** select: "Create & manage ads with Marketing API", "Create & manage ads with ads MCP server", ad leads, app ads, Threads, Instant Games, Audience Network, or Facebook Login.

   If Meta won't combine both, add the Instagram use case first and the ads one later.
5. **App settings › Basic:**
   - Privacy Policy URL `https://www.osmossi.com/policies/privacy`
   - Terms URL `https://www.osmossi.com/policies/terms`
   - App domain `osmossi-erp.lovable.app`
   - Category Business
   - Data deletion: instructions URL `https://www.osmossi.com/policies/privacy` (no callback; the app stores no Facebook-user data)
6. **No OAuth redirect URIs and no webhooks** are needed now, because publishing uses a system-user token.
7. business.facebook.com › Settings › Users › **System users › Add**: `osmossi-publisher`, role **Admin**.
   - **Assign assets**, with full control: the Osmossi Page, Instagram @osmossi.purpose, and the app Osmossi Publisher.
   - Optional: the ad account with **view/analyze access only** (never manage).
8. On the system user › **Generate new token** › the app › expiration **Never**.
   - Permissions:
     - `instagram_basic`
     - `instagram_content_publish`
     - `instagram_manage_insights`
     - `pages_show_list`
     - `pages_read_engagement`
     - `business_management`
     - `ads_read`
   - **Not** `ads_management`, `pages_manage_posts` or messaging permissions.
9. **The token is a secret.** Juan Pablo pastes it himself in Lovable (project *Osmossi Erp*) › Cloud › Secrets as `META_SYSTEM_USER_TOKEN`. Never in chat, files or commits.
10. **Instagram business account ID** (not a secret). In Graph API Explorer, run `me/accounts?fields=name,instagram_business_account`. Save the ID as the secret `IG_BUSINESS_ACCOUNT_ID`.

## App Review and Business Verification
- For the portfolio's own assets through a system user, Standard access usually works and App Review usually isn't needed.
- If Meta **requires App Review or Business Verification**, stop and report back; don't submit anything. Claude prepares the review material once the ERP feature exists.
- Business Verification shares company documents, so it needs Juan Pablo's explicit OK.

## Ask Juan Pablo before
- creating the token
- assigning the ad account
- changing anything in the business portfolio

## Report back (no secrets)
- App ID and name
- which use cases were accepted
- whether App Review or verification was requested
- the IG business account ID
