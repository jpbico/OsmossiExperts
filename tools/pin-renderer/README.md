# Local backup renderer (no Canva)

Renders every Osmossi post format from real product photos with the brand fonts,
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

## Formats
| Template | Size | Output | Spec fields |
|----------|------|--------|-------------|
| `pin` | 1000×1500 | 1 image | `photo`, `overlay`, `subline` |
| `feed` | 1080×1350 | 1 image | `photo`, `headline`, `subline` |
| `carousel` | 1080×1350 | 5 slides (`_p1`…`_p5`) | `hook`, `hook_photo`, `detail_photo`, `detail_caption`, `worn_photo`, `worn_caption`, `origin_title`, `origin_lines`, `origin_photo`, `cta` |
| `story` | 1080×1920 | 3 frames | `hook`, `hook_photo`, `detail_photo`, `detail_caption`, `moment_photo`, `cta` |
| `reel` | 1080×1920 | 4 frames + MP4 | `hook`, `hook_photo`, `detail_photo`, `detail_caption`, `worn_photo`, `worn_caption`, `end_photo`, `end_cta` |

Examples for each are in `specs/`. Use `\n` in text for a line break. Green end cards use the
official cream wordmark (`assets/osmossi-logo-wordmark-cream.png`), which fixes the low-contrast
navy logo on Green. Story/Reel text stays between y=250 and y=1570 (Instagram safe zone).

## Make a post
1. Download the product photo from Shopify (get its URL from the product's media):
   ```bash
   curl -sS -o assets/metz_1.jpg "https://cdn.shopify.com/s/files/1/0993/0883/1018/files/Bum_Bag_Metz_square_1.jpg"
   ```
2. Copy a spec from `specs/` and change the photos and text.
3. Render (any template):
   ```bash
   node render.js carousel specs/carousel-ravello.json out/osmossi_ravello_ig-carousel_4x5_local_v1.jpg
   ```
   Photo-only Reel (each frame ~3.5 s with a slow zoom and crossfades, 1080×1920, 30 fps):
   ```bash
   node reel.js specs/reel-ravello.json out/osmossi_ravello_ig-reel_9x16_local_v1.mp4
   ```
   Pick music in Instagram's library when posting; the MP4 has no audio.
4. Run `osmossi-brand-review` on the result, then upload to SharePoint `Final Posts\<YYYY>\<MM>`
   (JPGs are well under the 1 MB limit; MP4 Reels, ~3 MB, are saved by hand).

## Rules
- Real photos only. Never generated or redrawn imagery.
- Logo as supplied: the template only scales it.
- Fonts per brand: Playfair Display headlines, Lora body.

## Comparison (2026-11-29)
`docs/previews/pin_comparison.jpg`: Canva brand template vs. this renderer, same photo and text.
Layout, colors, logo match; the local version uses Playfair for the headline (brand rule), the
Canva template uses Lora.

`docs/previews/local_renderer_all_formats.jpg` and `docs/previews/osmossi_ravello_ig-reel_9x16_local_v1.mp4`
show all five formats rendered from the same real photos.

## Assets
`assets/gift_box.jpg` is the signature box photo cropped from the Black Days ad (no text); replace
it with a clean photo when one exists. The detail frames show the product photo as a framed card
(its own backdrop doesn't match Sand). Product photos (`*.jpg` from Shopify) are not committed;
download them per post.
