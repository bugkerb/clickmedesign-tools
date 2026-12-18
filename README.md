# ClickMeDesign SEO Tools (`tools.clickmedesign.com`)

Fast, 100% client-side web, design, and technical SEO utilities deployed on Cloudflare Pages Free Tier.

## Included Footprint (55 Indexable Pages)

- **24 Interactive Browser-Native Tools** (`/tools/<slug>/`)
- **4 Category Hub Pages** (`/category/seo-meta/`, `/category/design-css/`, `/category/images-media/`, `/category/developer-data/`)
- **22 Programmatic SEO Guides & Cheat Sheets** (English + Thai SEO & API Guides under `/guides/<slug>/`)
- **5 Core Hub & Trust Pages** (`/`, `/tools/`, `/guides/`, `/about/`, `/privacy/`) + `/feed.xml` & IndexNow verification

### SEO & Meta Tools
1. **OG Meta Tag & Social Card Preview** (`/tools/og-meta-generator/`)
2. **QR Code & UTM Campaign Link Builder** (`/tools/qr-utm-builder/`)
3. **Robots.txt & Schema.org JSON-LD Generator** (`/tools/robots-schema-generator/`)
4. **URL Parser, Tracking Stripper & Batch SEO Slug Generator** (`/tools/url-slug-parser/`)
5. **Word, Reading Time & SEO Keyword Density Analyzer** (`/tools/word-keyword-counter/`)

### Design & CSS Tools
6. **WCAG Color Contrast & Palette Generator** (`/tools/wcag-color-contrast/`)
7. **CSS Gradient, Box-Shadow & Glassmorphism Studio** (`/tools/css-generator/`)
8. **CSS PX/REM Converter, Tailwind Scale & Fluid clamp()** (`/tools/px-rem-tailwind-converter/`)
9. **Aspect Ratio & Social Image Size Calculator** (`/tools/aspect-ratio-calculator/`)

### Images & Media Tools
10. **Favicon & App Icon Generator** (`/tools/favicon-generator/`)
11. **SVG Optimizer & Data-URI / Base64 Encoder** (`/tools/svg-optimizer/`)
12. **Client-Side Image Compressor & WebP Converter** (`/tools/image-compressor/`)

### Developer & Data Tools
13. **JSON Formatter, Validator & TypeScript Generator** (`/tools/json-typescript/`)
14. **Clean Markdown Table & HTML-to-Markdown Converter** (`/tools/html-to-markdown/`)
15. **JWT Decoder, Inspector & Base64url Codec** (`/tools/jwt-decoder/`)
16. **Regex Tester, Replacer & Pattern Library** (`/tools/regex-tester/`)
17. **Cron Expression Generator & Next Runs Explainer** (`/tools/cron-generator/`)
18. **HTTP Security Headers & CSP Generator** (`/tools/csp-header-generator/`)
19. **UUID v4/v7, API Key & Secure Password Generator** (`/tools/uuid-password-generator/`)
20. **SQL Formatter, Beautifier & Minifier** (`/tools/sql-formatter/`)
21. **JSON to CSV / YAML & CSV to JSON Converter** (`/tools/json-csv-converter/`)
22. **Text & Code Diff Checker (Unified .patch Export)** (`/tools/text-diff-checker/`)
23. **HTML Entity Encoder & Decoder** (`/tools/html-entity-encoder/`)
24. **Unix Epoch Timestamp & Timezone Converter** (`/tools/timestamp-converter/`)

## Portfolio Synergy & Monetization Config

- Contextual API / cloud automation links to **CleanPage Edge API** (`rapidapi.com/jiratthapol/api/cleanpage-web-to-markdown-metadata-tech-stack`), **MailCheck Edge API** (`rapidapi.com/jiratthapol/api/mailcheck-email-disposable-mx-spf-dmarc-validator`), **NetIntel Edge API** (`rapidapi.com/jiratthapol/api/netintel-whois-rdap-ip-geolocation-dns-lookup`), and **7 Apify Cloud Actors** (`apify.com/bugkerb`) live in `src/config/site.mjs`.
- EthicalAds / Carbon / Google AdSense slot IDs and affiliate partner links are centralized in `src/config/monetization.mjs`.
- Launch copy and backlink playbook live in `marketing/DISTRIBUTION_PACK.md`.

## Local Development, Testing & Deployment

```bash
npm install
npm run build      # Generates 55 indexable static pages + feed.xml + IndexNow key into dist/
npm test           # Runs build + 24 core unit tests + SEO validation + headless Chrome E2E
npm run deploy     # Deploys dist/ to Cloudflare Pages (clickmedesign-tools)
npm run seo:ping   # Submits all sitemap.xml URLs to IndexNow (Bing/Yandex/DuckDuckGo)
```
