# ClickMeDesign SEO Tools (`tools.clickmedesign.com`)

Fast, 100% client-side web, design, and technical SEO utilities deployed on Cloudflare Pages Free Tier.

## Included Tools (12 Browser-Native Utilities)

1. **OG Meta Tag & Social Card Preview** (`/tools/og-meta-generator/`) — Google SERP, X/Twitter, Facebook/LinkedIn & Discord live previews + `<head>` HTML export.
2. **Favicon & App Icon Generator** (`/tools/favicon-generator/`) — Upload logos or build gradient monograms, export multi-resolution binary `.ico` (16/32/48px), Apple Touch 180px, PWA PNGs & `site.webmanifest`.
3. **WCAG Color Contrast & Palette Generator** (`/tools/wcag-color-contrast/`) — WCAG 2.1 AA/AAA checks, one-click Auto-Fix, colorblindness simulation & 50–950 Tailwind/CSS shade generator.
4. **CSS Gradient, Box-Shadow & Glassmorphism Studio** (`/tools/css-generator/`) — Multi-stop linear/radial/conic gradients, layered box shadows & `backdrop-filter` glassmorphism.
5. **SVG Optimizer & Data-URI / Base64 Encoder** (`/tools/svg-optimizer/`) — Safe client-side minification, byte savings readout, CSS UTF-8 Data-URI, Base64 & React JSX export.
6. **Client-Side Image Compressor & WebP Converter** (`/tools/image-compressor/`) — Batch HTML5 Canvas compression to WebP/JPEG/PNG with resizing & zero-dependency `.zip` download.
7. **JSON Formatter, Validator & TypeScript Generator** (`/tools/json-typescript/`) — Line/column error pinpointing, formatting, key sorting, recursive TypeScript interfaces & Zod schemas.
8. **Clean Markdown Table & HTML-to-Markdown Converter** (`/tools/html-to-markdown/`) — DOMParser HTML-to-Markdown converter + interactive CSV/TSV Markdown table studio.
9. **QR Code & UTM Campaign Link Builder** (`/tools/qr-utm-builder/`) — GA4 UTM link builder + pure-JS ISO/IEC 18004 QR encoder with SVG & PNG export.
10. **Robots.txt & Schema.org JSON-LD Generator** (`/tools/robots-schema-generator/`) — AI crawler controls (`GPTBot`, `ClaudeBot`, `Google-Extended`) & rich-snippet JSON-LD schemas.
11. **JWT Decoder, Inspector & Base64url Codec** (`/tools/jwt-decoder/`) — Air-gapped client-side JWT claim inspection, expiration check & UTF-8 safe Base64url codec.
12. **Regex Tester, Replacer & Pattern Library** (`/tools/regex-tester/`) — Live match highlighting, capture group inspector, replace preview & curated regex presets.

## Portfolio Synergy & Monetization Config

- Contextual API / cloud automation links to **CleanPage Edge API** (`rapidapi.com/jiratthapol/api/cleanpage-web-to-markdown-metadata-tech-stack`) and **Apify Store** (`apify.com/bugkerb`) live in `src/config/site.mjs`.
- EthicalAds / Carbon / Google AdSense slot IDs and affiliate partner links are centralized in `src/config/monetization.mjs`.

## Local Development, Testing & Deployment

```bash
npm install
npm run build      # Generates static site into dist/
npm test           # Runs build + core unit tests + SEO validation + headless Chrome E2E
npm run deploy     # Deploys dist/ to Cloudflare Pages (clickmedesign-tools)
```
