# ERP Publisher (option C): Instagram + Pinterest auto-posting from the Osmossi ERP

Decision: Juan Pablo, 2026-11-29. Build it so it can start in December 2026.
Code: ERP repo `jpbico/osmossi-partner-portal` (Lovable project "Osmossi Erp"). It's built in
code and pushed to GitHub, without Lovable credits.

## The rule that matters
A post publishes **only** when all of these are true:
- `status = ready`
- approved by **Andrea** (`approved_by`, `approved_at` set)
- `publish_mode = auto`
- its date and time (New York) has arrived
- the publisher is switched on (`PUBLISHER_ENABLED=true`)

Anything else stays manual. There's a kill switch, a dry-run mode, and every attempt is logged.

## What it can and can't post
| | Instagram (Graph API) | Pinterest (API v5) |
|---|---|---|
| Single image | ✅ JPEG | ✅ Pin |
| Carousel | ✅ up to 10 items | ✅ carousel Pin (2–5 images) |
| Reel | ✅ MP4 with cover | ✅ video Pin |
| Stories | ✅ image or video, **without stickers** (no link, poll or countdown) | — |
| Music from the Instagram library | ❌ (add it in the app, or keep the post manual) | — |
| Product tags | Later (needs the Shopping catalog) | Link on each Pin |
| Limit | 50 API posts per 24 h | Plenty for 3–7 Pins a week |

So Stories with link stickers and Reels that need Instagram-library music stay **manual**
(`publish_mode = manual`). The agents set that per post.

## Partner prerequisites (Juan Pablo, about 1 hour, plus Pinterest's review wait)

### Meta / Instagram
1. Instagram is a **Professional (Business)** account, linked to the Osmossi **Facebook Page**, both inside the Osmossi **Meta Business portfolio** (business.facebook.com).
2. At developers.facebook.com, **Create app** › type **Business** › connect it to the Osmossi portfolio. Add the product **Instagram** (API with Facebook login).
3. Business settings › **System users** › add `osmossi-publisher` (Admin). Assign it the Instagram account and the Page (full control) and the app.
4. **Generate token** for the system user with these permissions:
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_show_list`
   - `pages_read_engagement`
   - `business_management`

   A system-user token does not expire. Using your own accounts through your own Business usually works without App Review. If Meta asks for it, we'll submit it.
5. Note the **Instagram business account ID** (Graph API Explorer: `me/accounts` › page › `instagram_business_account`).

### Pinterest
1. Pinterest **Business** account (it's free to convert).
2. At developers.pinterest.com › **My apps** › **Connect app**. Fill in the app details (name "Osmossi Publisher", what it does: "publishes our own scheduled Pins from our internal calendar"). Redirect URI: `https://<erp-domain>/pinterest/callback`.
3. Request **Standard access**. Trial access only posts to a sandbox, so we need Standard; Pinterest reviews it, typically in a few days to 2 weeks. Do this **first**.
4. Scopes: `boards:read`, `pins:read`, `pins:write`, `user_accounts:read`.

### Secrets to add in Lovable › Cloud › Secrets (not in code)
`META_SYSTEM_USER_TOKEN`, `IG_BUSINESS_ACCOUNT_ID`, `PINTEREST_APP_ID`, `PINTEREST_APP_SECRET`,
`PUBLISHER_ENABLED` (start with `false`), `PUBLISHER_DRY_RUN` (start with `true`).

## How it works

### Database (ERP)
New columns on the social posts table:
- `publish_mode` (`manual` | `auto`, default `manual`)
- `approved_by`, `approved_at`
- `media` (ordered list of `{url, type: image|video, alt_text}`; carousel up to 10)
- `cover_url` (Reel cover)
- `link_url` (Pinterest link, with UTMs)
- `pinterest_board_id`
- `publish_state` (`queued` | `publishing` | `published` | `failed`)
- `external_id`, `permalink`, `last_error`, `attempts`

New tables:
- `publish_log` (every attempt: post, platform, request summary, response, time)
- `pinterest_tokens` (refresh token, service-role only)

### Media hosting
Both APIs fetch the file from a public URL. Finals live in SharePoint, so an approved final is
copied to a Supabase Storage bucket `publish-media`. Files are named
`YYYY-MM-DD/<post-id>/<n>.jpg|mp4` and served by a signed URL that lasts 24 h. Instagram needs
JPEG for images; Reels need MP4 (H.264, AAC, up to 15 min, 9:16).

### Scheduler
A `pg_cron` job runs every 5 minutes and calls the edge function `publish-due-posts`:
1. Select due posts that pass the rule above. Lock each one: `publish_state = publishing`, so it is never posted twice.
2. **Instagram:**
   1. `POST /{ig-id}/media` creates the container (image_url, video_url + `media_type=REELS`, `media_type=STORIES`, or carousel children + parent).
   2. For video, poll `status_code` until `FINISHED`.
   3. `POST /{ig-id}/media_publish`.
   4. Read the `permalink`.
3. **Pinterest:** `POST /v5/pins` with board_id, title (up to 100), description (up to 500), link, alt_text, and media_source (image_url, multiple_image_urls, or video upload via `/v5/media`).
4. On success: `publish_state = published`, save `external_id` and `permalink`, set `status = posted` (logged as published automatically on Andrea's approval).
5. On failure: retry up to 3 times with backoff. Then `failed`, save `last_error`, and email Andrea and Juan Pablo. The post stays unpublished.
6. Pinterest tokens refresh automatically (access tokens last 30 days, refresh tokens a year).

### ERP screens
- The post editor gets a **Publishing** panel: mode (Manual/Auto), media upload and order, alt text, cover, Pinterest board and link, plus a preview.
- An **"Approve & schedule"** button, shown only to Andrea, sets `ready` + `approved_by`. **"Unschedule"** reverses it until the post goes out.
- A **Publish log** page with status, link to the live post, and errors.
- Settings: connect Pinterest (OAuth), test Instagram connection, Dry run on/off.

### MCP tools (so the agents can use it)
- `set_post_publishing`: mode, media, board, link. Agents may prepare.
- `get_publish_log`.
- No tool can approve. Approval is the button in the ERP, used by Andrea.

## Rollout
| Week | Step |
|------|------|
| Nov 30 – Dec 4 | Juan Pablo: Pinterest Standard access request, Meta app + system user. Build ERP changes behind `PUBLISHER_ENABLED=false` |
| Dec 7 – 11 | Dry run: the publisher logs what it *would* post. Then a real test: 1 Pin + 1 Instagram feed photo |
| Dec 14 → | Auto on for Pins and feed posts and Reels without library music. Stories with stickers stay manual |

## Risks
- Pinterest review takes time or is refused. In that case, Pins stay manual through Pinterest's built-in scheduler until access arrives.
- Instagram API posts can't use library music. Reels that need it stay manual, or use licensed audio baked into the MP4.
- Storage costs: small (a few hundred MB a month). Delete published media after 30 days.
