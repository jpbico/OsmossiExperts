# Show the Christmas order-by date on the site (announcement bar, product page, stylist answer)
From: Sofía (store-conversion) · Date: 2026-12-15
Where: storefront · Pages or screens: announcement bar on every page (`src/components/AnnouncementBar.tsx`, home draws its own), product page near the delivery estimate (`DeliveryEstimate.tsx`), stylist store facts (`supabase/functions/_shared/store-knowledge.ts`), translations (`src/i18n/translations.ts`)
Status: draft · dates approved by Juan Pablo ☐ · words approved by Andrea ☐ · built ☐ · live ☐

## The shopper's problem
A gift buyer a week before Christmas asks one question: "Will it arrive in time?" The site doesn't answer it.
- The announcement bar rotates 4 lines (free U.S. shipping, free 15-day returns, pay in 4 with Shop Pay, cards accepted) and has no date.
- The product page shows only a ZIP delivery range from Shopify's rates (`DeliveryEstimate.tsx`). It isn't a Christmas promise, and it doesn't say what a date after Dec 25 means.
- The stylist's store facts (`STORE_PROMISES`) have no cutoff, so the chat can't answer either.
- Posts, Stories and the gift-guide Reel will carry the dates (week plan `docs/plans/2026-12-14-week-plan.md`, section 1). Someone who taps through finds a site that says nothing, which looks like we don't know.
Source: code read 2026-12-15; backlog #14 ("Gift path on the site") waits on this decision; UX audit U16.

## What we'd like
1. **One added line in the announcement bar**, a date-driven message (New York time), shown with the existing four. The bar's style stays (uppercase, small). Three stages:

| Stage | From to (New York) | EN | ES |
|---|---|---|---|
| A | now to Wed Dec 16, 11:59 pm | ORDER BY DEC 16 · ARRIVES BY CHRISTMAS | PIDE HASTA EL 16 DIC. · LLEGA ANTES DE NAVIDAD |
| A2 | Wed Dec 16, 11:59 pm to Thu Dec 17, 12:00 pm | EXPRESS UNTIL DEC 17, 12 PM ET · ARRIVES BY CHRISTMAS | EXPRESS HASTA EL 17 DIC., 12 M. (NUEVA YORK) · LLEGA ANTES DE NAVIDAD |
| B | Thu Dec 17, 12:00 pm to Mon Dec 28 | MISSED CHRISTMAS? ORDER BY DEC 27 FOR DÍA DE REYES | ¿SE TE PASÓ NAVIDAD? PIDE HASTA EL 27 DIC. PARA EL DÍA DE REYES |

   After Dec 28 the line disappears by itself. The times and the dates live in one constant, so a partner's date change is one edit. If Juan Pablo chooses the softer promise, stage A reads "ORDER BY DEC 16 · SHIPS IN TIME FOR CHRISTMAS" / "PIDE HASTA EL 16 DIC. · ENVÍO A TIEMPO PARA NAVIDAD". **Don't build until Juan Pablo has confirmed the dates and the carrier service** (week plan decisions 1–2). The dates above are the week plan's recommendation, not approved.
2. **Full sentence on the product page**, under the delivery estimate, same stage rules:
   - EN: "Order by Wednesday, Dec 16 for free shipping, or by Thursday, Dec 17 at 12 pm ET with Express ($15), and it arrives by Christmas (contiguous U.S.)."
   - ES: "Pide hasta el miércoles 16 de diciembre con envío gratis, o hasta el jueves 17 a las 12 m. (hora de Nueva York) con envío Express ($15), y llega antes de Navidad (EE. UU. continental)."
   - Stage B: EN "Missed the Christmas cutoff? It's not too late for Día de Reyes. Order by Sunday, Dec 27 and it arrives by January 6." ES "¿Se te pasó la fecha de Navidad? Todavía llegas al Día de Reyes. Pide hasta el domingo 27 de diciembre y llega antes del 6 de enero."
   - Reyes dates are the week plan's estimate, not a carrier date: Juan Pablo to confirm before stage B shows.
3. **Stylist chat**: add the same sentence to the store facts, then follow the storefront `AGENTS.md` steps (`chatCompliance.test.ts`, redeploy `shop-assistant`, `chatbot-redteam.mjs`, log in `docs/ai-chatbot-governance.md`). Bundle it with backlog #5. The assistant must not promise a date outside these stages.
4. Never show it as a promise outside the contiguous U.S.: the sentence says so. Puerto Rico, Alaska, Hawaii and international orders get no Christmas promise.

## How we'll know it worked
Hard to read at about 55 real visits a week. Track as done/not done, plus: product view → add to bag on gift pages (hero bags and placemats) from Dec 16 to Dec 24, and WhatsApp questions about delivery (should fall). Don't read a conversion change from it alone.

## Deadline or campaign it supports
Live by **Wed Dec 16, morning** (Standard cutoff that night, Novena night 1; gift-guide Reel and Stories carry the same dates). If it can't ship by then, skip stage A and ship A2 and B, or only B. Publishing is Juan Pablo's gate.
