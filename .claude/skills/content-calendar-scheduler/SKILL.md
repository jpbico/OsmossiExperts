---
name: content-calendar-scheduler
description: Place Osmossi content into the ERP social calendar at the agreed slots (Instagram Tue/Thu/Sat 10:00-13:00, daily Stories, Pinterest Mon/Wed/Fri 20:00 New York), check every link and UTM, and list what still needs a draft or Andrea's approval. Use every Monday for the week ahead, or when a post moves.
---

# content-calendar-scheduler

Owner agent: `distribution-ads`. Reference: `context/distribution.md` (cadence, UTMs, status flow).

## Inputs
- ERP `get_week_focus` and `list_posts` for the week (Mon–Sun) and the next one.
- ERP `get_month_plan` for the month's moments and offers.
- Content Studio drafts in each post's notes (`--- CONTENT STUDIO DRAFT ---` block).
- Shopify: product handles and stock (`graphql_query`), collections (`search_collections`), active discounts.

## Steps
1. **List the week.** For each day, note the Instagram post, Stories and Pinterest post. Flag gaps against the cadence: a feed post on Tue/Thu/Sat, Stories every day, Pins on Mon/Wed/Fri.
2. **Fix times.** Move `idea` posts to the default slots with `move_post`:
   - Tue 12:00, Thu 10:00, Sat 12:00
   - Pins 20:00
   - Stories 11:00
   A moment can override the slot (for example, a launch at 9:00); say why in the notes. Never move a `posted` post.
3. **Fill gaps.**
   - Add the missing Pins as `idea` posts with `create_post`: reuse the week's Instagram photos, pick the board, link the product. Give `content-studio` / `pinterest-pin-builder` a one-line brief in the notes.
   - Add a Stories `idea` post for each feed post: a support Story about 2 h later, plus a poll or question.
4. **Links.**
   - Build each post's link with the UTM convention (campaign `YYYY-MM-<slug>` from the month plan; content `<format>-<MMDD>`).
   - Check the product handle in Shopify and that the piece is in stock.
   - Write the link into the notes as `Link (bio + Story sticker): …`. Keep a short version for Story stickers.
5. **Offer check.** If a caption mentions an offer, read the Shopify discount and confirm the amount, products and dates match. A mismatch is a FIX for `content-studio`.
6. **Readiness.** For each post, mark one of:
   - draft ready for Andrea
   - waiting on `content-studio`
   - approved (`ready`)
   - posted
   Only Andrea moves posts to `ready`.
7. **Hand-off.** Write `docs/distribution/YYYY-MM-DD-week.md` and append a dated line to each changed ERP post's notes: `--- DISTRIBUTION YYYY-MM-DD --- slot, link, status`.

## Output format
```
# Week of YYYY-MM-DD: <week focus>
| Day | Time | Channel · format | Title | Status | Link |
|-----|------|------------------|-------|--------|------|
Missing drafts: …
Waiting for Andrea: …
Pins to upload (board · title · link): …
Changes made in the ERP (requested_by …): …
Questions: …
```

## Rules
- `requested_by` is the partner who asked for the run; if unclear, don't write, ask in the report.
- Posting stays manual until the publishing automation is live (`docs/distribution-setup.md`); after that, only `ready` posts publish.

## Research basis (docs/research, 2026-12-02)
- Check each week's mix: about 60–70% Reels and 20–30% carousels, and at least one authenticity post (`05`).
- Pins for gifting moments go up 4–6 weeks ahead. Stories every day with a link sticker on offer days.
