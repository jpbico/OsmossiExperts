# Content Studio memory

- 2026-11-25 trial (Black Days teaser Reel): Canva `create-design` builds a 9:16 multi-page
  storyboard from real photos; it can't build videos. Never use `create-video` (AI footage).
- Shopify product photos import to Canva via their public cdn.shopify.com URLs.
- 2026-11-26: SharePoint photo → Canva upload works via `create-upload-url` + curl (URL last,
  unquoted). Canva JPG exports download fine (~230 KB) and fit SharePoint's 1 MB upload limit.
- SharePoint videos can't be read; Andrea uploads clips to Canva from her phone.
- Drafts are filed by brand of the hero product: Productos Pagina Web › Opalo|Pausayu › Borradores › YYYY › MM Mes.
- Black Days slide and Shopify collection image say "One of a kind" (banned) — flagged to partners 2026-11-25.
- Images uploaded through create-upload-url can't be moved into folders (Canva: 'Not allowed to access this folder'); they stay in Uploads. Designs can be moved.
- 2026-11-29: Canva create-design deformed the Ravello, invented a non-Osmossi gift box and a fake 'smossi' logo in the Story/Reel drafts. Never use it for product images. Signature box photo = asset MAHb_Cr4C68 cropped to its right half (imageBox top -35.6, left -364.5, 960x960 in a 560x889 frame) — it's the Black Days ad, so crop out the text. Ask partners for a clean JPG of the box.
- Publishing a design as a brand template consumes the design ID; use create-design-from-brand-template (page_numbers) to get a copy.
- 2026-11-29: create-design also silently re-renders photos it 'places' (ghost shapes, split cutouts on fake backgrounds). Check each image's mediaId against the imported originals. Real Ravello cutout (no background) = asset MAHcVru7-6U; originals: Ravello worn MAHb9ZCjanY, Ravello product MAHb9YXrIpU, Metz worn MAHb9RMo-bk, Tanta MAHb9bO8t98. Canva remove-background is safe (cuts out, invents nothing).
- The Canva connector cannot delete designs; move rejects to folder 'Para eliminar' (FAHcVlsRvx0) for a partner to delete.
- 2026-12-15: ERP post notes max 5000 chars: keep the full copy in docs/briefs/content-<date>.md and put a condensed block in the notes. update_post replaces notes whole: resend the original text unchanged at the top. Shopify (myshopify.com) was blocked by the proxy this run; stock/prices came from the growth-planner plan. Date-bearing lines: always write Version A (confirmed) / Version B (Reyes fallback). Brand review needs written partner confirmation for "37 hours".
