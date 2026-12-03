# Pinterest app setup for the Osmossi ERP publisher (for Juan Pablo or a local Claude in Chrome session)

Prepared 2026-12-03 from Pinterest's developer docs (sources at the end). No secrets in this
file. ERP spec: `jpbico/osmossi-partner-portal` › `docs/modules/11-social-publisher.md`.

## How it fits together
- The ERP (https://osmossi-erp.lovable.app) is already built and published with Pinterest support:
  - **Settings › Publishing connections › Connect Pinterest** (OAuth)
  - the return page `/pinterest/callback`
  - automatic token refresh
  - Pin publishing for approved posts
- Pinterest gives a new app **Trial access** first. Trial apps can create Pins only in the
  **sandbox**: they're visible only to the account owner, and video Pins aren't possible there.
- **Standard access** (public Pins) needs a **screen-recording video** of the ERP's Connect
  flow and of a Pin being created through the API. Pinterest requires it even when we're the only
  user. Review takes a few days.

## Status (2026-12-03)
- **App "Osmossi_ERP", App ID 1649002: Trial access pending.** Use this app.
- The old app "Osmossi Publisher" (1648499) was denied with no reason given. Don't use it.
- Pinterest's form now also asks for these (as answered):
  - developer purpose: Personal API access
  - use case: Pin creation & scheduling
  - audience: Businesses
  - reads Pins/Boards: Yes, mine
  - a required app icon: the osmossi.com logo
  - a reCAPTCHA that Juan Pablo ticks
- While pending, the redirect URI field and the app secret are locked. Continue at step 5 once Pinterest emails the approval. `PINTEREST_APP_ID` will be `1649002`.

## Steps, in order

### A. Account (Juan Pablo)
1. Log into Pinterest with the **Osmossi business account**, the one whose boards we'll post to.
   It must be a **Business** account (converting is free). Verify its email address.
2. Go to https://developers.pinterest.com/apps/ and accept the **Developer Terms of Service**.
   Ask Juan Pablo before accepting: it's terms acceptance.

### B. Request Trial access ("Connect app")
3. **My apps › Connect app**. Fill in the form:
   - **App name:** `Osmossi Publisher`. It needs at least 3 Latin letters and must not contain the word "Pinterest".
   - **Company / website:** Osmossi, https://www.osmossi.com
   - **Privacy policy URL:** https://www.osmossi.com/policies/privacy. It must load publicly; Pinterest denies apps with an inaccessible privacy policy.
   - **Use case / description (suggested):**
     > Osmossi is a small family-owned online store of handcrafted goods from Colombian artisans. This app is used only by our own team, inside our private back-office system, to publish Pins we have planned and approved in our content calendar to our own Pinterest business account (osmossi.com). It reads our boards to choose where a Pin goes and creates Pins (images, multi-image and video) with a title, description, alt text and a link to our product pages. It does not access other users' data, run ads or collect personal information.
   - If asked for categories, choose organic content / content publishing. Not ads, not shopping.
4. Submit. Pinterest emails when Trial access is approved.

### C. After Trial is approved
5. **My apps › Manage** (the app) › **Configure** tab › **Redirect URIs** › add exactly:
   `https://osmossi-erp.lovable.app/pinterest/callback`, then **Add**/save.
   It must match exactly: https, no trailing slash.
6. On the same page, copy the **App ID** and reveal the **App secret key**. **Don't type or read the
   secret into any chat.** Juan Pablo pastes them himself in Lovable (project *Osmossi Erp*) ›
   Cloud › Secrets:
   - `PINTEREST_APP_ID` = App ID (not secret, but it lives there too)
   - `PINTEREST_APP_SECRET` = App secret key
   - `PINTEREST_SANDBOX` = `true` (while the app has Trial access)
7. Don't use the "Generate access token" button on the Configure tab. The ERP gets its own token
   through Connect Pinterest.

### D. Connect and test in the sandbox (Juan Pablo or Andrea, signed into the ERP)
8. Start a screen recording; it becomes the Standard-access demo.
9. ERP › **Settings › Publishing connections › Connect Pinterest** › Pinterest asks to approve
   the scopes `boards:read, boards:write, pins:read, pins:write, user_accounts:read` › **Give access**.
   You land back on Settings with "Pinterest is connected".
10. Sandbox boards are separate from the real ones, so the board list starts empty. In Settings,
    click **Create test board (sandbox)**. It creates "Osmossi test board", which then appears in
    the post's **Pinterest board** list.
11. To create a test Pin on camera:
    - Make a Pinterest post (format *Pin*) in the Social calendar, set to **Automatic**, with a JPG, a board and a link.
    - Approve it with a time 5 minutes ahead.
    - Lovable secrets must be `PUBLISHER_ENABLED=true` and `PUBLISHER_DRY_RUN=false`. **Before doing this, make sure no Instagram post is approved and scheduled**, or it will publish for real too.
    - After the run, the post's log shows the Pin ID and a link. Open it: it's visible only to you (sandbox).
    - Then set `PUBLISHER_DRY_RUN=true` again.
12. Stop the recording. It should show: the ERP, the Connect button, Pinterest's consent screen,
    the return to the ERP, the Pin being scheduled, and the created Pin.

### E. Request Standard access
13. **My apps** › **Upgrade** on the app card › check the details and privacy policy link › upload the
    video › submit. Ask Juan Pablo before submitting. Pinterest emails the decision, usually in a few days.

### F. After Standard access
14. In Lovable secrets set `PINTEREST_SANDBOX=false`, then ERP › Settings › **Reconnect** Pinterest.
    Sandbox and production tokens are separate.
15. Create the real boards if needed: Bum Bags, Mini Handwoven Bags, Handmade Gifts for Her,
    Holiday Table Ideas. Then the publisher posts approved Pins for real.

## Report back (no secrets)
- whether Trial access was requested or approved
- App ID
- that the redirect URI was saved
- that the 3 secrets were added (yes/no only)
- the result of Connect Pinterest
- any error text

## Sources (checked 2026-12-03)
- https://developers.pinterest.com/docs/overview/welcome/
- https://developers.pinterest.com/docs/getting-started/connect-app/
- https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/
- https://developers.pinterest.com/docs/key-concepts/access-tiers/
- https://developers.pinterest.com/docs/developer-tools/sandbox/
- Pinterest OpenAPI v5.32.0: https://github.com/pinterest/api-description. Create Pin requires
  `boards:read, boards:write, pins:read, pins:write`; title ≤100, description ≤800, alt text ≤500;
  multi-image Pins take 2–5 images.
