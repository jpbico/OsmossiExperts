# First two orders: thank-you, review timing and open decisions

Agent: `loyalty` (Elena), Tue 2026-12-15, brief from Valentina, requested by Juan Pablo.
Status: `draft · approved by ☐ (Andrea: texts; Juan Pablo: decisions in section 4) · live ☐`.
Nothing sent, no discount created. Orders are referred to by number and date only; no customer data in this file.
Sources: Shopify Admin API orders, customers (tags only) and products, read 2026-12-15;
`docs/reports/weekly/2026/2026-12-07-weekly-kpi.md`; `docs/loyalty/post-purchase-flow.md`;
`knowledge/loyalty/` (FTC reviews rule note, CAN-SPAM note, review-request example).

## 0. Conclusion first
- **Both orders already shipped, so neither has the in-box card.** Instead: a warm thank-you email (the
  card's words) sent by a partner two days after delivery. A hand-mailed card is optional (section 1.3).
- **Order 20261006 has no tracking and no delivery date in Shopify.** Someone who packed it must check
  how it went out. Until we know the delivery date, none of its dates can be set.
- **Not yet confirmed that these two are real customers** (insights could not rule out family or friends
  testing). The thank-you is harmless either way. **The review request is not**: we never ask partners,
  family or employees to review (`review-ugc-request`). A partner confirms first, or we skip it.

## 1. The two orders
| | Order 20261006 | Order 20261007 |
|---|---|---|
| Placed (New York) | Fri 2026-12-11, 6:31 pm | Sat 2026-12-12, 11:57 am |
| Product | Gold Rainbow placemat set of 6 (`gold-rainbow`, PAU023, Pausayú) | Fresh Romance bag (`pau021`, Pausayú) |
| Code | none | WELCOME10 |
| Language tag | `lang-en` | `lang-en` |
| Consent | SUBSCRIBED (signed up via footer) | SUBSCRIBED (signed up via popup) |
| Payment | Paid | Paid |
| Fulfillment | Fulfilled 2026-12-11, 6:40 pm (9 minutes after the order); **no carrier or tracking recorded** | Fulfilled 2026-12-12, 12:20 pm; UPS, status **in transit** |
| Delivery | **Unknown** | Shopify's estimate: Thu 2026-12-17 (an estimate, never promise it) |
| Card in the box? | No (shipped before any card existed) | No |

Action for order 20261006 (whoever packed it, Lucelly or Juan Pablo): add or find the tracking number and
check it arrived. Shipped in 9 minutes with no tracking suggests it was marked fulfilled by hand; if it
went without tracking, say so in the thank-you only if she writes about it.

### 1.1 What to do instead of the card
1. A partner sends the thank-you email below **2 days after delivery** (by hand, since there are only two;
   see decision 20 in section 4). It carries the card's words, the maker line, care, and WhatsApp.
2. Sign it with the name of the partner who packed the order, in the first line. Andrea sends, per the gates.
3. Optional: a handwritten card posted separately. A partner copies the address from Shopify; it never goes in
   the repo. Under $30 it needs no approval (`context/approval-gates.md`), but it is slower than the email and
   arrives after she has the piece. My suggestion: skip it for these two, and put cards in every box from now on.

### 1.2 Card text (first name left blank, handwritten). For the next orders, palm and woven Pausayú pieces
Print only after Andrea approves the words and Juan Pablo approves the printing cost. The generic card in
`post-purchase-flow.md` says "one bead at a time" and "chaquira a chaquira", which is wrong for palm pieces
like these two. Use this wording for Pausayú; a beaded Ópalo version waits for task 10.

**English**
> Dear ________,
> Thank you for bringing this piece home. It was made by hand in Colombia, and we packed it for you
> ourselves.
> **Caring for it:** keep it in a dry place, away from moisture and direct heat or sun, and wipe it gently
> with a dry or slightly damp cloth.
> **Questions?** Write to us on WhatsApp: +1 728-227-3544.
> **Love it?** Scan to leave a review. Honest words help other women find handmade pieces like this. [QR]
> With love, ________ · Osmossi family

**Español**
> Querida ________:
> Gracias por llevar esta pieza a casa. Fue hecha a mano en Colombia, y la empacamos nosotros mismos para ti.
> **Cuídala así:** guárdala en un lugar seco, lejos de la humedad, el calor directo y el sol, y límpiala con
> un paño seco o apenas húmedo.
> **¿Preguntas?** Escríbenos por WhatsApp: +1 728-227-3544.
> **¿Te encantó?** Escanea y déjanos tu reseña. Tus palabras sinceras ayudan a otras mujeres a encontrar
> piezas hechas a mano como esta. [QR]
> Con cariño, ________ · Familia Osmossi

Changes from the 2026-12-09 draft: removed bead wording; care is now the shared line from both product
pages; removed "it helps the artisans' work reach more people", an impact claim no partner has confirmed in
writing. QR target: `https://www.osmossi.com/shop?utm_source=insert-card&utm_medium=print&utm_campaign=2026-12-review-request`
(`context/distribution.md` format `YYYY-MM-slug`; the older draft used `review-request` only).

### 1.3 Thank-you email, delivered + 2 days (one per order)
Send from a partner's real name, "Osmossi" as From name, with the Shopify Email footer (postal address and
working unsubscribe, `knowledge/loyalty/docs/can-spam.md`). No offer, no referral line (not approved yet).
UTM: `?utm_source=shopify-email&utm_medium=email&utm_campaign=2026-12-post-purchase&utm_content=thank-you`.

**Order 20261007, Fresh Romance, English**
**Subject:** Your Fresh Romance bag is home 🤍 · **Preview:** Who made it, and how to keep it beautiful
> Hi ________,
> It's the Osmossi family. Your Fresh Romance bag has arrived, and we hope it already feels like yours.
> It was made by hand in Colombia by the artisans our partners at Pausayú work with. We love how the
> time, skill and human touch show in the texture and color of every piece.
> **Caring for it:** store it in a dry place, ideally in a protective bag. Keep it away from moisture, direct
> heat and rough surfaces, and keep the chain protected when you put it away.
> If anything isn't right, or you simply have a question, write to us on WhatsApp at +1 728-227-3544.
> Returns are free within 15 days.
> With love, ________ · Osmossi family

Facts used: product page (Shopify, 2026-12-15): handcrafted, "Made in Colombia" tag, care text.
**Not used because unconfirmed:** hours of work, the word "Wayuu", the community or technique for this bag
(its page doesn't say them). `TODO(confirm)`: `content-studio` asks Pausayú for the maker, technique and hours,
and I add them to later emails. Avoided on purpose: "unique" and "one of a kind" (brand rule).

**Order 20261006, Gold Rainbow placemat set, English**
**Subject:** Your Gold Rainbow placemats are home 🤍 · **Preview:** Who made them, and how to keep them beautiful
> Hi ________,
> It's the Osmossi family. Your Gold Rainbow placemat set has arrived, and we hope it makes your table feel
> a little warmer.
> Each placemat was handwoven by Indigenous Wayuu artisans in Colombia from natural mawisa palm.
> **Caring for them:** wipe with a dry or slightly damp cloth. Store them in a dry place and keep them away
> from prolonged moisture and direct sunlight.
> If anything isn't right, or you simply have a question, write to us on WhatsApp at +1 728-227-3544.
> Returns are free within 15 days.
> With love, ________ · Osmossi family

Facts used: product page (Shopify, 2026-12-15): handwoven mawisa palm by Indigenous Wayuu artisans, handmade
in Colombia, care text. Not used: any color name (the page says "Gold and blue", copied from another
product and still unconfirmed, see `docs/conversion/2026-12-08-baseline.md`), hours, or "fair trade" and
"sustainable" claims.

**Español (same two emails, for any `lang-es` buyer later)**
> Hola ________: Somos la familia Osmossi. Tu [Fresh Romance / juego de manteles Gold Rainbow] ya llegó y
> esperamos que ya se sienta tuyo. [Fresh Romance: Fue hecho a mano en Colombia por las artesanas con las que
> trabajan nuestros socios de Pausayú.] [Manteles: Cada mantel fue tejido a mano por artesanas indígenas
> Wayuu en Colombia, con palma mawisa natural.]
> **Cuidados:** [Fresh Romance: guárdalo en un lugar seco, de preferencia dentro de una bolsa protectora; lejos de
> la humedad, el calor directo y las superficies ásperas; protege la cadena al guardarlo.] [Manteles: límpialos
> con un paño seco o apenas húmedo; guárdalos en un lugar seco y evita la humedad prolongada y el sol directo.]
> Si algo no está bien, o tienes una pregunta, escríbenos por WhatsApp al +1 728-227-3544. Las devoluciones
> son gratis dentro de 15 días. Con cariño, ________ · Familia Osmossi

### 1.4 WhatsApp follow-up (step 4 of the flow)
Skip for both orders. Rule: only if she wrote to us first or opted in. I have no sign that either did
(I can't read WhatsApp). If either writes, a partner replies in her language with "Did it arrive well? Any
questions about care?" and nothing else.

## 2. Review and photo request: dates and drafts
Rule: ask once, 7–10 days after delivery, one reminder 7 days later; ask every buyer, never only happy ones;
no reward (`knowledge/loyalty/docs/ftc-reviews-rule.md`). **Gate before sending: a partner confirms the
buyer is a real customer, not a partner, family or friend.**

| | Order 20261006 | Order 20261007 |
|---|---|---|
| Delivery | Unknown. Confirm from tracking | Estimate Thu 12-17 (confirm on the UPS page) |
| Thank-you email (D+2) | D + 2 days | If delivered 12-17: **Sat 12-19** |
| Review request (D+7 to D+10) | D + 7 to D + 10 | If delivered 12-17: **12-24 to 12-27**. My pick: **Sat 12-26**, after Christmas Day, in her inbox with room to breathe |
| One reminder (+7 days, only if no review) | Request date + 7 | If sent 12-26: **Sat 01-02** |
| Review link | `https://www.osmossi.com/product/gold-rainbow?utm_source=shopify-email&utm_medium=email&utm_campaign=2026-12-review-request&utm_content=review-1` | `https://www.osmossi.com/product/pau021?utm_source=shopify-email&utm_medium=email&utm_campaign=2026-12-review-request&utm_content=review-1` |

If the real delivery date moves, move everything by the same number of days. Reminder: use `utm_content=review-2`.
The review form takes name, stars and a comment, and a partner approves it on the admin page. It has no
photo upload and no "verified buyer" mark, so photos come by email reply or an Instagram tag.

**Review request (English), same wording for both with the product swapped**
**Subject:** How's your [Fresh Romance bag / Gold Rainbow placemat set]? · **Preview:** 2 minutes, honest words
> Hi ________, it's the Osmossi family. Would you tell other women what you think of your [product]?
> Stars and a few honest words are enough, good or bad. → [Leave a review](link above)
> If you have a photo of it at home or on you, reply to this email or tag @osmossi.purpose. We'd love to
> see it. If we'd like to share it, we'll ask you first.

**Reminder (once, 7 days later, only if no review)**
> Hi ________, a gentle nudge from the Osmossi family. If you have two minutes, your honest review of your
> [product] helps other women choose. No pressure at all, and thank you either way. → [Leave a review](link)

**Español**
> Hola ________, somos la familia Osmossi. ¿Nos cuentas qué te parece tu [pieza]? Unas estrellas y unas
> palabras sinceras bastan, buenas o no tan buenas. → [Deja tu reseña](link)
> Si tienes una foto en casa o puesta, respóndenos este correo o etiqueta a @osmossi.purpose. Nos encantaría
> verla. Si queremos compartirla, primero te preguntamos.
> Recordatorio: "Un recordatorio con cariño: si tienes dos minutos, tu reseña sincera ayuda a otras mujeres a
> elegir. Sin presión, y gracias de todos modos."

**When a photo arrives:** a partner replies with the rights wording and waits for her "YES", then logs it in
`docs/loyalty/ugc-log.md` (date, product, handle or "private", what we may use) and hands it to `content-studio`
and `store-conversion`. The log file does not exist yet; create it with the first yes.
> "We'd love to share your photo on Osmossi's Instagram, Pinterest, website and emails, with credit to you.
> You keep the rights to your photo, and you can ask us to remove it anytime. Reply YES to agree."
> "Nos encantaría compartir tu foto en el Instagram, Pinterest, sitio web y correos de Osmossi, dándote el
> crédito. La foto sigue siendo tuya y puedes pedirnos retirarla cuando quieras. Responde SÍ para aceptar."

## 3. Brand review (`osmossi-brand-review`): PASS with notes
- Voice and words: no "one of a kind", "we make" or "last one"; Osmossi never claims to make the piece; no
  offer; one emoji per subject; no stereotypes. PASS.
- Claims: only facts from the live product pages. "Wayuu" appears only for the placemats, whose page says
  Wayuu-made. No hours, no "fair trade", no "sustainable", no impact claim. PASS.
- Origin: both pages carry "Made in Colombia" (tag and text). PASS.
- Fixed from the earlier draft: bead wording on a palm product; the artisans'-reach claim; UTMs now follow
  `context/distribution.md`.
- Still open, not mine to fix: the Fresh Romance page says "Each piece is unique" and "Fresco Romance"
  (task for `store-conversion`, Andrea); Gold Rainbow color is unconfirmed.
- Not checkable here: the Shopify Email footer (postal address, unsubscribe) is added when a partner builds
  the email.

## 4. Open loyalty decisions (ERP tasks 18–20): what is still needed
I could not read the ERP task list (the connector has no task tools; `docs/reports/weekly-cycle/2026/2026-12-07-weekly-cycle.md`
names tasks 18 and 20 as Andrea's text approvals and 19 as Juan Pablo's offers). Titles below follow the
brief; please check them against the ERP. Nothing in this section creates a discount or sends anything.

| Task | Still needed | Who | By |
|---|---|---|---|
| **18 Card and printing** | (a) Approve the Pausayú card wording in 1.2, EN and ES. (b) Approve the cost of printing 50 cards. (c) Confirm Ópalo pieces are made in Colombia (task 10) before a beaded or generic card is printed. (d) Who handwrites the name and signs, and who puts the card in the box. (e) Final QR target. Printing lead time is unknown. | Andrea (words); Juan Pablo (cost) | Words Wed 12-16; cost Fri 12-18 |
| **19 Repeat and referral offers** | Approve, change or drop each offer in `repeat-referral.md`: early access plus free gift wrap, `GRACIAS15` (15% off one Pausayú piece, excludes Ópalo bags, sale items and placemats), and the $25 referral credit on a Pausayú or mini-bag order of $150+. Also: gift-wrap cost per order, and who makes referral codes by hand. **New cost gap:** order 20261006 is a placemat set, and placemats still have no cost in Shopify, so no margin check or reward is possible on them. Juan Pablo or Lucelly to enter the three placemat costs. No code is created; the P.S. referral line stays out of both emails until a yes. | Juan Pablo | Fri 12-18, before the repeat email at day 30–45 |
| **20 Automatic or by hand** | I suggest **by hand for the first orders** (only two, and the delivery date is still unclear for one). Decide when to switch. To automate: build the thank-you and review emails in Shopify › Marketing › Automations and check that a "delivered" trigger exists there (I have not verified this; if only "fulfilled" exists, the email would go too early and stay manual). Add the one warm line to the order-confirmation notification. Confirm both emails carry the footer with postal address and unsubscribe. | Andrea | Texts Wed 12-16; automation after the first month |

Also needed from partners, not from me:
- Real-customer check on both buyers (Juan Pablo, Andrea or Lucelly) before any review request.
- Tracking and delivery check for order 20261006 (whoever packed it).
- Maker, technique and hours for Fresh Romance and Ópalo pieces (`content-studio` asks Pausayú and Ópalo).

## 5. Hand-off notes
- `insights`: first two orders; reviews expected from 12-24 at the earliest (order 20261007); repeat rate is
  not measurable yet. Please recheck the day-count once real delivery dates are in.
- `content-studio`: maker and hours for Fresh Romance; confirm the Gold Rainbow color.
- `store-conversion`: review form has no photo field; a photo upload would help (spec for development).
- Order 20261007 used WELCOME10 and is a full-price bag, so no extra margin action.

Elena (loyalty)
