# Welcome series (Shopify Email automation "Welcome new subscribers with a discount")

Status: draft · approved by Andrea ☐ · live ☐
Trigger: customer subscribes to email marketing. The newsletter form on osmossi.com tags each
subscriber: `newsletter-welcome` if she has **no orders**, `newsletter-returning` if she has
ordered before.

**Automation setup (Andrea):** right after the trigger, add a **condition**:
"Customer › Number of orders **is equal to 0**" (or "Customer tags **contains**
`newsletter-welcome`").
- **Yes** → the 3 WELCOME10 emails below.
- **No** → the "Welcome back" email at the end of this file (no code).

If the editor doesn't offer conditions, build two automations. In the first, the WELCOME10
emails go only to customers tagged `newsletter-welcome`. In the second, the welcome-back email
goes to customers tagged `newsletter-returning`.
Discount: **WELCOME10**: 10% off, one use per customer, segment "Customers who haven't
purchased". It combines with sales on *other* pieces, but never with another discount on the
same piece (Shopify applies one discount per piece).
Footer: `docs/lead-capture/email-footer.md` on every email.
Links: `https://www.osmossi.com/...?discount=WELCOME10&utm_source=shopify-email&utm_medium=email&utm_campaign=welcome&utm_content=email-N`.
`discount=WELCOME10` makes the store apply the code at checkout automatically (kept 14 days in
that browser). Customers can still type it at checkout if they come back on another device.

Before turning it on, check that the 3 hero pieces are in stock and swap any that sold out.

---

## Email 1: right away

- **Subject:** Bienvenida to Osmossi 🤍 Here's your 10%
- **Preview text:** Handmade by artisans in Latin-American, curated for you.
- **Image:** Ravello worn (lifestyle), full width.

Hola{{ customer.first_name | prepend: " " }},

Welcome to Osmossi. We find the most beautiful work of Colombian artisans, pieces beaded,
woven and stitched by hand in small batches, and bring it closer to you.

To say gracias for joining us, here is **10% off your first order**:

**WELCOME10**

[Shop the collection →](https://www.osmossi.com/shop?discount=WELCOME10&utm_source=shopify-email&utm_medium=email&utm_campaign=welcome&utm_content=email-1)

Three pieces our community loves (replace any that sold out):
- **Bum Bag – Ravello**: hand-beaded, bead by bead.
- **Half Moon – Silver Key**: natural palm, from dinner plans to holiday nights.
- **Macuira Bag – Black**: about 37 hours of Wayuu weaving.

Free U.S. shipping on orders from $70 · Free 15-day returns · Pay in 4 with Shop Pay

<small>WELCOME10 is valid on your first order, once per customer, on full-price pieces. It doesn't
apply to pieces already marked down or on sale; they keep their reduced price.</small>

Con cariño,
Osmossi

---

## Email 2: day 3

- **Subject:** The hands behind every piece
- **Preview text:** Hours of work, technique and tradition, in every row.
- **Image:** artisan hands beading or weaving (SharePoint content library, real photo only).

Every Osmossi piece starts with an artisan in Colombia. A Macuira bag takes about 37 hours of
weaving. A Bum Bag is beaded by hand, one bead at a time. No two come out exactly alike.

Our part is simple: find work like this, honor it and bring it to you, packed by our family
in our signature hummingbird gift box, ready to open or ready to give.

[Meet the pieces →](https://www.osmossi.com/shop?discount=WELCOME10&utm_source=shopify-email&utm_medium=email&utm_campaign=welcome&utm_content=email-2)

Your welcome code **WELCOME10** is still waiting for you. 🤍

---

## Email 3: day 7 (only if no order yet)

- **Subject:** Still thinking about it?
- **Preview text:** Your 10% welcome code is here when you're ready.
- **Image:** gift box with a Bum Bag.

Take your time. Handmade is worth choosing slowly.

When you're ready, **WELCOME10** gives you 10% off your first order.

- Free U.S. shipping from $70
- Free 15-day returns
- Pay in 4 with Shop Pay

Questions about a piece, its size or the gift box? Write us on WhatsApp, we answer in English
or Spanish: [Chat with us](https://wa.me/17282273544?text=Hola%20Osmossi)

[Find your piece →](https://www.osmossi.com/shop?discount=WELCOME10&utm_source=shopify-email&utm_medium=email&utm_campaign=welcome&utm_content=email-3)

---

## Welcome back (returning customers, no code)

Status: draft · approved by Andrea ☐ · live ☐
Sent to subscribers who have ordered before (tag `newsletter-returning`). It has no discount,
because WELCOME10 is for first orders only.

- **Subject:** Welcome back to Osmossi 🤍
- **Preview text:** Thank you for being part of our story.
- **Image:** a worn lifestyle photo of a current hero piece (real photo, in stock).

Hola{{ customer.first_name | prepend: " " }},

Thank you for joining our list, and for having already chosen a piece made by hand in Colombia.
It means a lot to us and to the artisans behind every row.

From now on you'll be the first to hear about new pieces, the stories of the hands that make
them, and our seasonal moments.

[See what's new →](https://www.osmossi.com/shop?utm_source=shopify-email&utm_medium=email&utm_campaign=welcome&utm_content=welcome-back)

Loving your piece? We'd love to see it. Tag us **@osmossi.purpose**, or reply to this email with a photo. 🤍

Free U.S. shipping on orders from $70 · Free 15-day returns · Pay in 4 with Shop Pay

Con cariño,
Osmossi

