# Osmossi Canva brand templates

Drafts built 2026-11-26 from brand kit "Osmossi" (`kAHOo0oQgAk`), filed in Canva
`Productos Pagina Web › Templates`. Status (2026-11-29): Feed, Carousel and Pin **published and tagged**. Story and Reel v1 rejected (AI-altered product and box); **v2 rebuilt from the approved carousel with real photos only, awaiting approval**.

## Drafts
| Template | Canva design | Review notes (brand check) |
|----------|--------------|----------------------------|
| Feed post | [DAHb_JjWW5U](https://www.canva.com/d/ZbVptDFyb0BYVQm) | **Published** as brand template `EAHcVbd18nY` |
| Carousel (5 pages) | [DAHb_Nzf7xM](https://www.canva.com/d/fa74zQFq5HApQF5) | **Published** as `EAHcVc1IJsY` (approved as is). Notes kept for later: page 5 navy logo is low-contrast on Green. Earlier: page 1 cream text is low-contrast on the light door (add a soft shade or darker text). Check pages 2–5. Page 4 added two lines of its own ("Every stitch carries a story. Rooted in Colombia, made to travel.") |
| Story (3 pages) | [DAHb_EhJqKA](https://www.canva.com/d/IJegKs6JTPX8MS1) | **Rejected** 2026-11-29. Earlier notes: page 1 logo sits in the top 250 px (covered by Instagram's bar): move it down or remove it (logo belongs on page 3). Check page 3 logo renders as the supplied wordmark |
| Reel storyboard (4 pages) | [DAHb_NfiUqQ](https://www.canva.com/d/xx6_MApfFX4X8u1) | **Rejected** 2026-11-29. Earlier notes: cover hook text overlaps the bag: move it above or below the product. Check pages 2–4 |
| Pinterest Pin | [DAHb_Atrs-o](https://www.canva.com/d/M7lUgwWOhJGu3fA) | **Published** as `EAHcVbp3niQ`. Sample overlay says "Handwoven" on a beaded bag (it's a field, filled per product) |

## v2 drafts (real photos only)
| Template | Canva design | Frames | Fields |
|----------|--------------|--------|--------|
| Story v2 | [DAHcVfyVojA](https://www.canva.com/d/kWJihzb6B4wz7PQ) | hook · beadwork detail · signature box + Shop CTA | `hook_photo`, `hook`, `detail_photo`, `detail_caption`, `moment_photo` |
| Reel storyboard v2 | [DAHcVceNVd4](https://www.canva.com/d/L6XQ8A6bvmu9t-1) | cover/hook · detail · worn · signature box end card | `hook_photo`, `hook`, `detail_photo`, `detail_caption`, `worn_photo`, `worn_caption`, `end_photo` |

2026-11-29 cleanup: every photo in all five templates swapped for the original Shopify photo
(Canva's generator had re-rendered them, leaving ghost shapes such as the fringe shadow). The
detail frame is now the real Ravello cut out with `remove-background` (asset `MAHcVru7-6U`) on
Beige Sand. Feed, Carousel and Pin republished. v1 Story/Reel drafts and two working copies
moved to Canva folder "Para eliminar" (the connector has no delete tool).
Known, not fixed: the navy logo is low-contrast on Green.

## Steps to go live
1. Review each draft in Canva (layout, logo, fonts, colors); edit by hand if needed.
2. Approve → the agent publishes each as a brand template (`publish-brand-template`).
3. The agent tags the elements below with autofill field labels and republishes.
4. The Content Studio agent then fills them with `autofill-design` instead of generating
   layouts from scratch.

## Templates and autofill fields
| Template | Size | Pages | Autofill fields (label → type) |
|----------|------|-------|--------------------------------|
| Feed post | 1080×1350 | 1 | `photo` image · `headline` text · `subline` text |
| Carousel | 1080×1350 | 5 | `hook_photo` image · `hook` text · `detail_photo` image · `detail_caption` text · `worn_photo` image · `worn_caption` text · `origin_photo` image · `origin_title` text · `origin_lines` text (page 5 CTA is fixed) |
| Story sequence | 1080×1920 | 3 | `hook_photo` image · `hook` text · `product_photo` image · `product_name` text · `product_line` text · `moment_photo` image · `moment_title` text · `moment_line` text |
| Reel storyboard | 1080×1920 | 4 | `cover_photo` image · `hook` text · `scene2_photo` image · `scene2_caption` text · `scene3_photo` image · `scene3_caption` text · `end_title` text · `end_line` text |
| Pinterest Pin | 1000×1500 | 1 | `photo` image · `overlay` text · `subline` text |

The logo, fonts, colors and layout stay locked (not fields).
Reel clips are added by Andrea after autofill (Canva can't place video from the agent's sources).
