# Local backup renderer (no Canva)

Renders Osmossi Pinterest Pins (1000×1500) from real product photos with the brand fonts,
colors and official logo, using the browser built into this environment. Use it for bulk
or repeat images nobody needs to edit; Canva stays the main tool (see CLAUDE.md).

## One-time setup
1. **Fonts** (Playfair Display, Lora; free OFL fonts, installed from npm):
   ```bash
   cd tools/pin-renderer && npm install
   ```
2. **Logo**: `assets/osmossi-logo-wordmark.png` is the official transparent wordmark from SharePoint
   Leales › 0 - Planeacion Estrategica › 1 - Identidad Empresarial › Iconos › osmossi-icons ›
   01-logo-and-app-icons. Never edit it.
3. **Network**: `cdn.shopify.com` must be on the environment's allowlist (added 2026-11-29) to
   download product photos.

## Make a Pin
1. Download the product photo from Shopify (get its URL from the product's media):
   ```bash
   curl -sS -o assets/metz_1.jpg "https://cdn.shopify.com/s/files/1/0993/0883/1018/files/Bum_Bag_Metz_square_1.jpg"
   ```
2. Write a spec file (`test-pin.json` is the example): `photo`, `overlay` (use `\n` for the line
   break), `subline`.
3. Render:
   ```bash
   node render.js pin test-pin.json out/osmossi_metz_pinterest_2x3_local_v1.jpg
   ```
4. Run `osmossi-brand-review` on the result, then upload to SharePoint `Final Posts\<YYYY>\<MM>`
   (JPGs are well under the 1 MB limit).

## Rules
- Real photos only. Never generated or redrawn imagery.
- Logo as supplied: the template only scales it.
- Fonts per brand: Playfair Display headlines, Lora body.

## Comparison (2026-11-29)
`docs/previews/pin_comparison.jpg`: Canva brand template vs. this renderer, same photo and text.
Layout, colors, logo match; the local version uses Playfair for the headline (brand rule), the
Canva template uses Lora.
