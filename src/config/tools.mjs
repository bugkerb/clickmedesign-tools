export const TOOL_CATEGORIES = [
  {
    id: 'all',
    slug: 'all',
    label: 'All Tools',
    seoTitle: 'All Free Tools',
    seoDescription: 'Complete suite of browser-native web, design, and SEO utilities.'
  },
  {
    id: 'SEO & Meta',
    slug: 'seo-meta',
    label: 'SEO & Meta',
    seoTitle: 'Free Technical SEO & Meta Tag Tools | ClickMeDesign Tools',
    seoDescription:
      'Free browser-based SEO utilities: OpenGraph preview, Robots.txt & Schema JSON-LD generator, QR/UTM builder, URL slugify, and keyword density analyzer.'
  },
  {
    id: 'Design & CSS',
    slug: 'design-css',
    label: 'Design & CSS',
    seoTitle: 'Free UI Design, WCAG Color & CSS Generators | ClickMeDesign Tools',
    seoDescription:
      'Accessible WCAG contrast checker, CSS gradient/shadow/glassmorphism studio, PX/REM/Tailwind fluid clamp calculator, and responsive aspect ratio tools.'
  },
  {
    id: 'Images & Media',
    slug: 'images-media',
    label: 'Images & Media',
    seoTitle: 'Free Image Compression, Favicon & SVG Tools | ClickMeDesign Tools',
    seoDescription:
      'Compress PNG/JPEG to WebP locally with ZIP download, generate real binary multi-size .ico favicons, and optimize SVG markup into CSS Data-URIs or JSX.'
  },
  {
    id: 'Developer & Data',
    slug: 'developer-data',
    label: 'Developer & Data',
    seoTitle: 'Free Developer, JSON, SQL, Cron & Security Tools | ClickMeDesign Tools',
    seoDescription:
      'JSON to TypeScript/Zod, HTML-to-Markdown & GFM tables, SQL formatter, Cron explainer, UUID v7/password generator, CSP headers, JWT decoder & diff checker.'
  }
];

export function getCategoryMeta(categoryName) {
  return TOOL_CATEGORIES.find((c) => c.id === categoryName) || TOOL_CATEGORIES[0];
}

export const TOOLS = [
  {
    slug: 'og-meta-generator',
    name: 'OG Meta Tag & Social Card Preview',
    shortName: 'OG Meta & Social Preview',
    category: 'SEO & Meta',
    applicationCategory: 'DeveloperApplication',
    badge: 'Live SERP + Social',
    tagline: 'Preview how links look on Google, X/Twitter, Facebook, LinkedIn & Discord and export clean HTML meta tags.',
    seoTitle: 'OG Meta Tag Generator & Social Card Preview | ClickMeDesign Tools',
    seoDescription:
      'Generate OpenGraph, Twitter Card, and Google SERP meta tags with live interactive previews. Check title and description lengths instantly in your browser.',
    keywords: 'open graph generator, og meta tag generator, twitter card preview, social share preview, serp preview',
    promoTarget: 'cleanpage',
    relatedSlugs: ['robots-schema-generator', 'qr-utm-builder', 'favicon-generator', 'html-to-markdown'],
    features: [
      'Live multi-platform previews for Google Search, X/Twitter, Facebook/LinkedIn, and Discord embeds',
      'Real-time character guardrails for titles (<=60 chars) and descriptions (<=155 chars)',
      'Instant copy-ready HTML including canonical URL, OpenGraph, and Twitter Card tags'
    ],
    howTo: [
      'Enter your page title, meta description, canonical URL, and social share image URL (1200x630 recommended).',
      'Inspect the live Google SERP, X/Twitter, Facebook, and Discord card previews for truncation issues.',
      'Copy or download the generated HTML snippet and paste it inside your document <head>.'
    ],
    faqs: [
      {
        q: 'What is the ideal OpenGraph image size for social sharing?',
        a: '1200 x 630 pixels (1.91:1 aspect ratio) is the universal standard across Facebook, LinkedIn, X/Twitter summary_large_image, and Discord.'
      },
      {
        q: 'How long should a title tag and meta description be for SEO?',
        a: 'Keep titles under 60 characters (~580px) and meta descriptions between 120 and 155 characters so Google does not truncate key messaging.'
      },
      {
        q: 'Do Twitter cards fall back to OpenGraph tags?',
        a: 'Yes, X/Twitter reads og:title, og:description, and og:image as fallbacks, though declaring twitter:card explicitly ensures large image rendering.'
      },
      {
        q: 'Is my URL or metadata sent to any server?',
        a: 'No. Everything renders 100% locally in your browser with zero external tracking or server storage.'
      }
    ]
  },
  {
    slug: 'favicon-generator',
    name: 'Favicon & App Icon Generator',
    shortName: 'Favicon & ICO Maker',
    category: 'Images & Media',
    applicationCategory: 'DesignApplication',
    badge: 'PNG + Real .ICO',
    tagline: 'Upload an image or design a monogram icon and export a real multi-size .ico, Apple Touch icon, PWA PNGs & HTML.',
    seoTitle: 'Favicon & Multi-Size ICO Generator (100% Client-Side) | ClickMeDesign Tools',
    seoDescription:
      'Create crisp favicons from SVG, PNG, or custom text monograms in your browser. Export multi-resolution favicon.ico, Apple Touch 180px, PWA 512px PNGs, and HTML tags.',
    keywords: 'favicon generator, ico converter, apple touch icon generator, pwa icon generator, svg to ico',
    promoTarget: 'cleanpage',
    relatedSlugs: ['image-compressor', 'svg-optimizer', 'og-meta-generator', 'aspect-ratio-calculator'],
    features: [
      'Generates a real binary multi-resolution favicon.ico (16x16, 32x32, 48x48) directly in JavaScript',
      'Supports image upload (SVG/PNG/JPG) plus a built-in gradient monogram & emoji studio',
      'Exports 180x180 Apple Touch Icon, 192x192 & 512x512 Android/PWA icons, and site.webmanifest JSON'
    ],
    howTo: [
      'Upload a square logo (PNG/SVG) or customize a crisp text/emoji monogram with background gradient and corner radius.',
      'Preview the live browser tab mockup and all generated icon sizes from 16px to 512px.',
      'Download favicon.ico, individual PNG sizes, site.webmanifest, and paste the HTML <link> snippet into <head>.'
    ],
    faqs: [
      {
        q: 'Does this generate a genuine multi-resolution .ico file?',
        a: 'Yes. The browser encodes a binary ICONDIR header embedding crisp 16x16, 32x32, and 48x48 PNG frames inside a valid .ico container.'
      },
      {
        q: 'Which favicon sizes do modern browsers and Google Search require?',
        a: 'Use a 48x48 (or multi-size) favicon.ico for legacy/search crawlers, a scalable SVG or 32x32 PNG, 180x180 for iOS Safari, and 192/512px for PWA manifests.'
      },
      {
        q: 'Why is a dark-background or padded icon preview useful?',
        a: 'Browser tabs switch between light and dark themes; previewing padding and rounded corners prevents clipped edges.'
      },
      {
        q: 'Are uploaded logos uploaded to a remote server?',
        a: 'Never. All Canvas resizing and binary ICO packing execute entirely inside your browser tab.'
      }
    ]
  },
  {
    slug: 'wcag-color-contrast',
    name: 'WCAG Color Contrast & Palette Generator',
    shortName: 'WCAG Contrast & Shades',
    category: 'Design & CSS',
    applicationCategory: 'DesignApplication',
    badge: 'AA / AAA + Shades',
    tagline: 'Check WCAG 2.1 contrast ratios, simulate colorblindness, auto-fix failing colors, and generate 50–950 Tailwind palettes.',
    seoTitle: 'WCAG Color Contrast Checker & Tailwind Palette Generator | ClickMeDesign Tools',
    seoDescription:
      'Test foreground and background WCAG 2.1 AA/AAA contrast ratios, one-click auto-fix inaccessible shades, preview colorblindness, and export 50-950 CSS/Tailwind scales.',
    keywords: 'wcag contrast checker, color contrast analyzer, accessible palette generator, tailwind shade generator, colorblind simulator',
    promoTarget: 'cleanpage',
    relatedSlugs: ['css-generator', 'px-rem-tailwind-converter', 'svg-optimizer', 'favicon-generator'],
    features: [
      'Exact WCAG 2.1 relative luminance calculation with AA/AAA pass badges for normal and large text',
      'One-click Auto-Fix to AA (4.5:1) or AAA (7.0:1) by tuning lightness while preserving brand hue',
      'Generates an 11-step 50–950 color ramp with CSS variables and Tailwind config export'
    ],
    howTo: [
      'Pick or paste HEX colors for foreground text and background surface (or click Swap to reverse).',
      'Inspect AA/AAA badges and simulate Protanopia, Deuteranopia, or Tritanopia vision.',
      'Use Auto-Fix if contrast fails, or copy the generated 50–950 shade scale into CSS or Tailwind.'
    ],
    faqs: [
      {
        q: 'What contrast ratio is required for WCAG 2.1 AA and AAA compliance?',
        a: 'WCAG AA requires 4.5:1 for normal text and 3.0:1 for large text (18pt+ or 14pt+ bold). AAA raises these thresholds to 7.0:1 and 4.5:1.'
      },
      {
        q: 'How does the One-Click Auto-Fix algorithm work?',
        a: 'It searches HSL lightness levels along your chosen hue until the exact WCAG target ratio (4.5:1 or 7.0:1) is met with minimal visual shift.'
      },
      {
        q: 'Why check colorblindness simulation alongside contrast?',
        a: 'About 8% of men experience red-green color vision deficiency; checking luminance contrast ensures UI states stay legible without relying on hue alone.'
      },
      {
        q: 'Can I export the generated palette directly to Tailwind or CSS?',
        a: 'Yes, click Copy CSS Variables or Copy Tailwind Scale to export all 11 shades (50 through 950) immediately.'
      }
    ]
  },
  {
    slug: 'css-generator',
    name: 'CSS Gradient, Box-Shadow & Glassmorphism Studio',
    shortName: 'CSS Gradient & Glass',
    category: 'Design & CSS',
    applicationCategory: 'DesignApplication',
    badge: '3-in-1 Visual Studio',
    tagline: 'Design multi-stop CSS gradients, layered soft box-shadows, and frosted glassmorphism cards with live copy-ready CSS.',
    seoTitle: 'CSS Gradient, Box-Shadow & Glassmorphism Generator | ClickMeDesign Tools',
    seoDescription:
      'Build linear/radial/conic CSS gradients, multi-layer box shadows, and frosted backdrop-filter glassmorphism effects visually with clean production CSS output.',
    keywords: 'css gradient generator, css box shadow generator, glassmorphism generator, backdrop filter css, layered shadow builder',
    promoTarget: 'cleanpage',
    relatedSlugs: ['wcag-color-contrast', 'px-rem-tailwind-converter', 'svg-optimizer', 'aspect-ratio-calculator'],
    features: [
      'Linear, radial, and conic gradient builder with dynamic color stops, angle slider, and curated presets',
      'Multi-layer Box-Shadow stacker with per-layer offset, blur, spread, opacity, and inset toggles',
      'Glassmorphism studio with live backdrop-filter blur, opacity, saturation, and subtle specular border'
    ],
    howTo: [
      'Choose Gradient, Box-Shadow, or Glassmorphism mode at the top of the workspace.',
      'Adjust sliders, add/remove color stops or shadow layers, or load a curated preset.',
      'Copy the clean vendor-ready CSS snippet directly into your stylesheet or component.'
    ],
    faqs: [
      {
        q: 'Why use multi-layered box shadows instead of a single shadow?',
        a: 'Layering 2 to 4 subtle shadows with increasing blur and decreasing opacity mimics natural ambient + directional lighting.'
      },
      {
        q: 'Does glassmorphism work across modern browsers?',
        a: 'Yes, backdrop-filter is supported across Chrome, Edge, Safari, and Firefox; our snippet also outputs -webkit-backdrop-filter for older Safari.'
      },
      {
        q: 'Can I create conic or radial mesh-like gradients?',
        a: 'Yes, switch between linear, radial, and conic modes and customize up to multiple stops with exact percentage positions.'
      },
      {
        q: 'Are there performance considerations for backdrop-filter blur?',
        a: 'Keep blur between 8px and 20px on moderate surfaces and avoid animating blur values continuously on low-power mobile GPUs.'
      }
    ]
  },
  {
    slug: 'svg-optimizer',
    name: 'SVG Optimizer & Data-URI / Base64 Encoder',
    shortName: 'SVG Optimizer & URI',
    category: 'Images & Media',
    applicationCategory: 'DeveloperApplication',
    badge: 'Minify + JSX + URI',
    tagline: 'Clean bloated Figma/Illustrator SVGs, measure byte savings, and convert to CSS Data-URI, Base64, or React JSX.',
    seoTitle: 'SVG Optimizer, CSS Data-URI & React JSX Converter | ClickMeDesign Tools',
    seoDescription:
      'Optimize and minify SVG files in your browser. Remove editor metadata, round path precision, see byte savings, and copy CSS UTF-8 Data-URIs, Base64, or React JSX.',
    keywords: 'svg optimizer, svg minifier, svg to data uri, svg to base64, svg to react jsx',
    promoTarget: 'cleanpage',
    relatedSlugs: ['image-compressor', 'favicon-generator', 'css-generator', 'wcag-color-contrast'],
    features: [
      'Strips comments, XML headers, editor namespaces (Figma/Inkscape/Sketch), and redundant whitespace',
      'Configurable numeric decimal rounding to trim path bytes without distorting crisp vector curves',
      'One-click conversion to UTF-8 CSS background-image Data-URI, Base64, and React JSX props'
    ],
    howTo: [
      'Paste raw SVG markup or drag-and-drop an .svg file from Figma, Illustrator, or Sketch.',
      'Toggle precision rounding, metadata removal, and viewBox preservation options.',
      'Inspect the live preview on light/dark/checkerboard backgrounds and copy Optimized SVG, Data-URI, or JSX.'
    ],
    faqs: [
      {
        q: 'Why is UTF-8 SVG Data-URI better than Base64 for CSS?',
        a: 'URL-encoded UTF-8 SVG Data-URIs are typically 20–30% smaller than Base64 and compress even better under Gzip/Brotli.'
      },
      {
        q: 'Does SVG optimization break viewBox scaling?',
        a: 'No. By default our optimizer preserves viewBox and only cleans editor metadata, comments, and unnecessary decimals.'
      },
      {
        q: 'How does the React JSX conversion help?',
        a: 'It automatically converts kebab-case SVG attributes like stroke-width, fill-rule, and class into React-compatible strokeWidth, fillRule, and className.'
      },
      {
        q: 'Is pasted SVG code uploaded anywhere?',
        a: 'No, optimization happens purely in memory inside your browser.'
      }
    ]
  },
  {
    slug: 'image-compressor',
    name: 'Client-Side Image Compressor & WebP Converter',
    shortName: 'Image Compressor & WebP',
    category: 'Images & Media',
    applicationCategory: 'MultimediaApplication',
    badge: 'Batch + ZIP Export',
    tagline: 'Compress PNG, JPEG & WebP images locally in your browser with resize presets, size comparison & batch ZIP download.',
    seoTitle: 'Free Image Compressor & WebP Converter (Zero Uploads) | ClickMeDesign Tools',
    seoDescription:
      'Compress and convert PNG, JPEG, and WebP images 100% locally using HTML5 Canvas. Batch resize, inspect visual quality and byte savings, and export as a single ZIP.',
    keywords: 'image compressor, webp converter, compress png online, client side image compression, batch image optimizer',
    promoTarget: 'cleanpage',
    relatedSlugs: ['favicon-generator', 'svg-optimizer', 'aspect-ratio-calculator', 'og-meta-generator'],
    features: [
      '100% private in-browser Canvas encoding — sensitive screenshots and client photos never leave your device',
      'Supports batch drag-and-drop conversion to WebP, JPEG, or PNG with max-width resizing',
      'Live per-file compression ratio readout and 1-click zero-dependency ZIP archive download'
    ],
    howTo: [
      'Drop one or multiple PNG, JPEG, WebP, or GIF images into the compression zone.',
      'Select target output format (WebP recommended for web Core Web Vitals), quality %, and optional max width.',
      'Compare original vs compressed size and download individual files or Download All (.zip).'
    ],
    faqs: [
      {
        q: 'Should I convert PNG and JPEG images to WebP for SEO?',
        a: 'Yes. WebP delivers 25–35% smaller files than JPEG and up to 70% smaller files than PNG at comparable quality, directly boosting LCP.'
      },
      {
        q: 'Does compressing PNG to PNG reduce file size here?',
        a: 'Resizing oversized pixel dimensions to your actual layout width (e.g. 1200px or 1600px) dramatically cuts PNG weight while WebP/JPEG adds lossy savings.'
      },
      {
        q: 'Is there a file limit or watermark?',
        a: 'No watermarks and no server queue limits — processing speed depends only on your browser device.'
      },
      {
        q: 'Are EXIF metadata and GPS tags stripped?',
        a: 'Yes. Re-encoding through HTML5 Canvas automatically strips camera EXIF and GPS tags for extra privacy and smaller bytes.'
      }
    ]
  },
  {
    slug: 'json-typescript',
    name: 'JSON Formatter, Validator & TypeScript Generator',
    shortName: 'JSON & TypeScript Gen',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Line/Col + Zod',
    tagline: 'Format, minify, and debug broken JSON with exact line/column pointers, then generate TypeScript interfaces & Zod schemas.',
    seoTitle: 'JSON Formatter, Validator & TypeScript Interface Generator | ClickMeDesign Tools',
    seoDescription:
      'Beautify, minify, sort keys, and pinpoint JSON syntax errors by line and column. Instantly generate clean TypeScript interfaces and Zod validation schemas.',
    keywords: 'json formatter, json validator, json to typescript, json to zod, typescript interface generator',
    promoTarget: 'apify',
    relatedSlugs: ['json-csv-converter', 'jwt-decoder', 'text-diff-checker', 'sql-formatter'],
    features: [
      'Pretty-print (2/4 spaces or tab), minify, alphabetical key sorting, and byte/depth statistics',
      'Exact line and column error pinpointing when parsing malformed JSON payloads',
      'Recursive JSON-to-TypeScript interface builder and Zod schema codegen for API responses'
    ],
    howTo: [
      'Paste any API JSON payload or click Load Sample to inspect nested objects and arrays.',
      'Choose Format, Minify, Sort Keys, or switch tabs to view TypeScript Interfaces or Zod Schema output.',
      'Customize the root interface name and copy production-ready types directly into your codebase.'
    ],
    faqs: [
      {
        q: 'How are arrays with mixed or nullable elements typed in TypeScript?',
        a: 'Our recursive analyzer inspects every element in arrays, builds union types (e.g. string | null) when needed, and merges object properties safely.'
      },
      {
        q: 'Can I generate Zod schemas alongside TypeScript interfaces?',
        a: 'Yes! Switch to the Zod Schema tab to get ready-to-use z.object({...}) definitions for runtime API validation.'
      },
      {
        q: 'How does exact JSON error pinpointing help?',
        a: 'Unlike basic editors that fail silently, we compute the character offset from V8 parse errors into exact line and column coordinates.'
      },
      {
        q: 'Is large JSON safe to paste here?',
        a: 'Yes — all parsing and code generation stay inside your browser tab without touching external servers.'
      }
    ]
  },
  {
    slug: 'html-to-markdown',
    name: 'Clean Markdown Table & HTML-to-Markdown Converter',
    shortName: 'HTML & Table to Markdown',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'GFM + CSV + DOM',
    tagline: 'Convert messy HTML into LLM-ready Markdown or turn CSV/TSV & spreadsheet grids into aligned GitHub-Flavored Markdown tables.',
    seoTitle: 'HTML to Markdown Converter & Markdown Table Generator | ClickMeDesign Tools',
    seoDescription:
      'Convert raw HTML snippets into clean Markdown, or build aligned GitHub-Flavored Markdown tables from CSV, TSV, or spreadsheet pastes directly in your browser.',
    keywords: 'html to markdown, markdown table generator, csv to markdown table, llm markdown converter, gfm table builder',
    promoTarget: 'cleanpage',
    relatedSlugs: ['json-typescript', 'html-entity-encoder', 'word-keyword-counter', 'robots-schema-generator'],
    features: [
      'DOMParser-powered HTML-to-Markdown converter that strips scripts, styles, nav chrome & noisy attributes',
      'Preserves headings, nested lists, fenced code blocks with language hints, blockquotes, links & tables',
      'Interactive Visual Markdown Table Editor + instant CSV/TSV spreadsheet paste with column alignment'
    ],
    howTo: [
      'Select HTML to Markdown to paste raw HTML markup, or Markdown Table Studio to build/import tables.',
      'Toggle options like stripping nav/footer elements or choosing left/center/right column alignment.',
      'Copy clean GitHub-Flavored Markdown or download it as a .md file for docs, GitHub, or LLM prompts.'
    ],
    faqs: [
      {
        q: 'How do I convert an entire live webpage URL instead of pasting HTML?',
        a: 'Browser security (CORS) blocks fetching arbitrary third-party websites directly from client JavaScript; use CleanPage Edge API to turn any live URL into clean Markdown via a single API call.'
      },
      {
        q: 'Can I paste directly from Google Sheets or Excel into the Markdown Table Studio?',
        a: 'Yes! Paste tab-separated (TSV) or comma-separated (CSV) rows into Import CSV/TSV and the builder generates an aligned GFM table automatically.'
      },
      {
        q: 'Does the HTML converter remove script and style tags?',
        a: 'Yes. It parses HTML cleanly with browser DOMParser and discards <script>, <style>, <noscript>, and SVG noise before emitting Markdown.'
      },
      {
        q: 'Are code block languages preserved?',
        a: 'When <pre><code class="language-js"> (or lang-*) is present, the converter automatically emits ```js fenced code blocks.'
      }
    ]
  },
  {
    slug: 'qr-utm-builder',
    name: 'QR Code & UTM Campaign Link Builder',
    shortName: 'QR & UTM Builder',
    category: 'SEO & Meta',
    applicationCategory: 'BusinessApplication',
    badge: 'Vector SVG + PNG',
    tagline: 'Build clean UTM tracking URLs with channel presets and generate crisp, scannable SVG/PNG QR codes offline.',
    seoTitle: 'QR Code Generator & UTM Campaign URL Builder | ClickMeDesign Tools',
    seoDescription:
      'Create Google Analytics UTM campaign URLs with presets and generate high-resolution scannable SVG and PNG QR codes 100% locally without external tracking redirects.',
    keywords: 'utm builder, qr code generator, campaign url builder, svg qr code, offline qr generator',
    promoTarget: 'apify',
    relatedSlugs: ['url-slug-parser', 'og-meta-generator', 'robots-schema-generator', 'aspect-ratio-calculator'],
    features: [
      'Complete GA4 UTM parameter builder (source, medium, campaign, term, content) with 1-click channel presets',
      'Pure-JavaScript ISO/IEC 18004 QR encoder with L/M/Q/H error correction — zero tracking shortlink middlemen',
      'Customizable foreground/background colors with high-DPI PNG and crisp scalable SVG download'
    ],
    howTo: [
      'Paste your destination landing page URL and pick a quick preset (e.g., Facebook, Newsletter, Print Flyer) or enter UTM parameters.',
      'Customize QR error correction level and brand colors (keep high contrast so cameras scan reliably).',
      'Copy the tracked URL or download the crisp SVG/PNG QR code for print, packaging, or slides.'
    ],
    faqs: [
      {
        q: 'Do these QR codes ever expire or route through a third-party tracker?',
        a: 'No! The QR code encodes your exact destination + UTM URL directly, so it never expires and needs zero intermediary redirect server.'
      },
      {
        q: 'Which QR error correction level should I choose?',
        a: 'Level M (15%) works well for digital screens; choose Q (25%) or H (30%) for printed flyers or outdoor stickers.'
      },
      {
        q: 'Should UTM parameters be lowercase?',
        a: 'Yes. Analytics tools like GA4 are case-sensitive, so our builder automatically normalizes spaces and casing suggestions cleanly.'
      },
      {
        q: 'Can I download the QR code as vector SVG for print designers?',
        a: 'Yes, both crisp scalable SVG and high-resolution PNG exports are generated client-side in one click.'
      }
    ]
  },
  {
    slug: 'robots-schema-generator',
    name: 'Robots.txt & Schema.org JSON-LD Generator',
    shortName: 'Robots & JSON-LD',
    category: 'SEO & Meta',
    applicationCategory: 'DeveloperApplication',
    badge: 'AI Bots + Rich Snippets',
    tagline: 'Generate compliant robots.txt rules (including AI crawler controls) and validated Schema.org JSON-LD snippets.',
    seoTitle: 'Robots.txt & Schema.org JSON-LD Generator | ClickMeDesign Tools',
    seoDescription:
      'Build clean robots.txt files with AI crawler presets (GPTBot, ClaudeBot, Google-Extended) and generate Schema.org JSON-LD for FAQPage, WebApplication, Article, and Product.',
    keywords: 'robots.txt generator, schema markup generator, json-ld generator, gptbot robots.txt, faq schema generator',
    promoTarget: 'cleanpage',
    relatedSlugs: ['og-meta-generator', 'csp-header-generator', 'url-slug-parser', 'word-keyword-counter'],
    features: [
      'Robots.txt builder with presets for Next.js, WordPress, Static Sites, and AI crawler policies (GPTBot, ClaudeBot, PerplexityBot)',
      'Interactive Schema.org JSON-LD builder for WebApplication, FAQPage, Article, Product, and Organization',
      'Instant syntax validation and ready-to-paste <script type="application/ld+json"> output'
    ],
    howTo: [
      'Use the Robots.txt tab to configure default crawler permissions, disallow paths, sitemap URL, and AI bot rules.',
      'Switch to Schema.org JSON-LD to pick a schema type and fill structured fields or dynamic FAQ Q&A rows.',
      'Copy or download robots.txt for your site root and paste JSON-LD markup into your page <head>.'
    ],
    faqs: [
      {
        q: 'Where should I place the robots.txt file on my website?',
        a: 'Upload robots.txt directly to the root directory of your domain or subdomain (for example, https://tools.clickmedesign.com/robots.txt).'
      },
      {
        q: 'Does blocking GPTBot or ClaudeBot affect Google Search indexing?',
        a: 'No. Googlebot controls Google Search indexing separately from AI training crawlers like GPTBot, ClaudeBot, and Google-Extended.'
      },
      {
        q: 'Which Schema.org JSON-LD types drive the best rich results?',
        a: 'FAQPage, Product, Article, Organization, BreadcrumbList, and SoftwareApplication/WebApplication are among the highest-impact structured data formats.'
      },
      {
        q: 'Should JSON-LD go in <head> or <body>?',
        a: 'Google supports both, though placing <script type="application/ld+json"> in <head> makes parsing predictable for all crawlers and preview tools.'
      }
    ]
  },
  {
    slug: 'jwt-decoder',
    name: 'JWT Decoder, Inspector & Base64url Codec',
    shortName: 'JWT & Base64url',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Offline Security Check',
    tagline: 'Inspect JWT headers, payloads, expiration countdowns & security flags offline, plus encode/decode UTF-8 Base64url.',
    seoTitle: 'Offline JWT Decoder & UTF-8 Base64url Encoder | ClickMeDesign Tools',
    seoDescription:
      'Safely decode JSON Web Tokens (JWT) offline in your browser. Inspect header algorithms, claims, exp/iat timestamps, and convert UTF-8 text to Base64 or Base64url.',
    keywords: 'jwt decoder, jwt inspector offline, base64url encoder, decode jwt token, jwt expiration checker',
    promoTarget: 'mailcheck',
    relatedSlugs: ['uuid-password-generator', 'csp-header-generator', 'json-typescript', 'timestamp-converter'],
    features: [
      '100% air-gapped client-side JWT inspection — never paste bearer tokens into server-logged tools',
      'Automatic human-readable timestamp decoding for exp, iat, and nbf with live expired/active badge',
      'Built-in UTF-8 safe Base64 and URL-safe Base64url encoder/decoder panel'
    ],
    howTo: [
      'Paste any 3-part JWT token (header.payload.signature) or load a sample token.',
      'Review decoded Header JSON, Payload claims, expiration status, and security warnings (e.g. alg: none).',
      'Switch to Base64 / Base64url Codec below to encode or decode payloads safely with full Unicode/Thai support.'
    ],
    faqs: [
      {
        q: 'Why is an offline browser-only JWT decoder critical for security?',
        a: 'JWT tokens often carry active user sessions or internal claims. Decoding strictly in local browser memory prevents leaking credentials to remote logs.'
      },
      {
        q: 'Does decoding a JWT verify its cryptographic signature?',
        a: 'Decoding inspects the Base64url-encoded header and payload. Signature verification requires your public key or HMAC secret on the backend.'
      },
      {
        q: 'What is the difference between Base64 and Base64url?',
        a: 'Base64url replaces + with -, / with _, and omits trailing = padding so tokens are safe inside URLs and HTTP headers.'
      },
      {
        q: 'Does the Base64 encoder handle non-ASCII characters like Thai or emoji?',
        a: 'Yes! It uses TextEncoder/TextDecoder UTF-8 byte encoding instead of naive btoa(), preventing InvalidCharacterError on Unicode text.'
      }
    ]
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester, Replacer & Pattern Library',
    shortName: 'Regex Tester & Library',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Groups + Cheat Sheet',
    tagline: 'Test JavaScript regular expressions with live match highlights, capture groups, string replacement & curated patterns.',
    seoTitle: 'JavaScript Regex Tester, Debugger & Pattern Library | ClickMeDesign Tools',
    seoDescription:
      'Test and debug JavaScript regular expressions online with live match highlighting, capture group breakdown, replace preview, and ready-to-use email/URL/date patterns.',
    keywords: 'regex tester, javascript regex debugger, regular expression tester, regex pattern library, regex replace preview',
    promoTarget: 'mailcheck',
    relatedSlugs: ['json-typescript', 'text-diff-checker', 'url-slug-parser', 'jwt-decoder'],
    features: [
      'Real-time inline match highlighting with alternating capture-group visibility and match index spans',
      'Live Substitution/Replace preview supporting $1, $2 capture backreferences',
      'One-click curated pattern presets (Email, URL, Hex Color, Slug, SemVer, Thai Phone)'
    ],
    howTo: [
      'Enter your regex pattern and toggle flags (g, i, m, s, u) or pick a preset from the pattern library.',
      'Paste sample text into the Test String area to see highlighted matches and extracted capture groups.',
      'Optional: enable Replace Mode to preview string transformations before copying code.'
    ],
    faqs: [
      {
        q: 'Which regex engine does this tester use?',
        a: 'It executes natively against your browser V8/JavaScript RegExp engine, guaranteeing exact parity with Node.js and frontend JS.'
      },
      {
        q: 'What happens if my regex could cause catastrophic backtracking or zero-length infinite loops?',
        a: 'Our runner detects zero-width matches cleanly and advances lastIndex safely so your browser tab never freezes.'
      },
      {
        q: 'Can I test capture groups and backreferences?',
        a: 'Yes, every match lists indexed ($1, $2) and named capture groups in an inspection table and supports replacement templates.'
      },
      {
        q: 'How do I export a regex for JavaScript code?',
        a: 'Click Copy JS Literal to copy the exact /pattern/flags literal or new RegExp(...) string.'
      }
    ]
  },
  // --- LOT 2 HIGH-INTENT SEO TOOLS (13 - 24) ---
  {
    slug: 'cron-generator',
    name: 'Cron Expression Generator & Next Runs Explainer',
    shortName: 'Cron Schedule Builder',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Next 5 UTC Runs',
    tagline: 'Build 5-field cron expressions visually, translate them to plain English, and verify the next 5 UTC execution timestamps.',
    seoTitle: 'Cron Expression Generator & Human Explainer | ClickMeDesign Tools',
    seoDescription:
      'Build and validate 5-field Linux/Cloudflare cron expressions online. Translate schedules into plain English and preview the next 5 UTC execution timestamps instantly.',
    keywords: 'cron generator, crontab guru alternative, cron expression explainer, cloudflare cron schedule, cron next runs',
    promoTarget: 'netintel',
    relatedSlugs: ['timestamp-converter', 'json-typescript', 'regex-tester', 'robots-schema-generator'],
    features: [
      'Interactive 5-field editor (minute, hour, day-of-month, month, weekday) with instant validation',
      'Plain-English schedule translation and next 5 exact UTC ISO-8601 run timestamps',
      'One-click presets for every 5 min, hourly, daily midnight, weekday business hours, and monthly'
    ],
    howTo: [
      'Pick a quick preset or edit the 5-field cron string directly.',
      'Check the plain-English summary and next 5 UTC run timestamps to verify timing.',
      'Copy the validated cron string into GitHub Actions, Cloudflare Workers, or Linux crontab.'
    ],
    faqs: [
      {
        q: 'What timezone do Cloudflare Workers, GitHub Actions, and Linux cron use?',
        a: 'Cloudflare Workers and GitHub Actions run cron triggers strictly in UTC; local servers depend on system timezone unless TZ=UTC is set.'
      },
      {
        q: 'How do step values like */15 work in cron?',
        a: '*/15 in the minute field triggers at minutes 0, 15, 30, and 45 of every matching hour.'
      },
      {
        q: 'What is the difference between 0 and 7 for Sunday?',
        a: 'Both 0 and 7 represent Sunday in standard 5-field Vixie cron; our parser normalizes both identically.'
      },
      {
        q: 'How do Day-of-Month and Day-of-Week interact if both are specified?',
        a: 'In standard cron, if both day-of-month and day-of-week are non-wildcard, execution happens when EITHER condition matches.'
      }
    ]
  },
  {
    slug: 'url-slug-parser',
    name: 'URL Parser, Tracking Stripper & Batch SEO Slug Generator',
    shortName: 'URL Cleaner & SEO Slug',
    category: 'SEO & Meta',
    applicationCategory: 'DeveloperApplication',
    badge: 'UTM Stripper + Slugs',
    tagline: 'Inspect URL parts, strip fbclid/gclid/utm tracking parameters, and batch-convert article titles into clean SEO slugs.',
    seoTitle: 'URL Parser, Tracking Stripper & SEO Slug Generator | ClickMeDesign Tools',
    seoDescription:
      'Break down URLs into protocol, host, path, and query parameters, strip tracking tags (utm, fbclid, gclid), and batch-generate clean SEO URL slugs in your browser.',
    keywords: 'url parser, remove utm parameters, seo slug generator, url cleaner, query string parser',
    promoTarget: 'netintel',
    relatedSlugs: ['qr-utm-builder', 'og-meta-generator', 'robots-schema-generator', 'word-keyword-counter'],
    features: [
      'Highlights tracking query parameters (utm_*, fbclid, gclid, mc_cid) and removes them in 1 click',
      'Clean protocol, hostname, path, hash, and key/value parameter inspector',
      'Batch multi-line headline-to-SEO-slug generator with optional English stop-word removal'
    ],
    howTo: [
      'Paste any messy marketing URL to inspect query parameters and copy a stripped canonical link.',
      'Or switch to Batch SEO Slug Generator and paste multiple blog/product titles.',
      'Toggle stop-word removal and copy clean hyphenated slugs immediately.'
    ],
    faqs: [
      {
        q: 'Why strip utm_*, fbclid, and gclid parameters before sharing or indexing?',
        a: 'Tracking parameters create duplicate URL variations; keeping canonical URLs clean prevents crawl-budget waste and makes shared links trustworthy.'
      },
      {
        q: 'Should SEO URL slugs remove stop words like "the", "a", and "of"?',
        a: 'Removing filler stop words shortens URLs and keeps primary keywords prominent, though readability should always come first.'
      },
      {
        q: 'How are accented characters handled in slugs?',
        a: 'Unicode NFKD normalization strips diacritics cleanly into ASCII characters before hyphenation.'
      },
      {
        q: 'Are inspected URLs logged anywhere?',
        a: 'No — parsing uses native browser URL() constructors entirely offline.'
      }
    ]
  },
  {
    slug: 'csp-header-generator',
    name: 'HTTP Security Headers & CSP Generator',
    shortName: 'CSP & Security Headers',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'CF _headers + Nginx',
    tagline: 'Build Content-Security-Policy (CSP), HSTS & X-Frame-Options headers and export for Cloudflare Pages, Nginx, or Vercel.',
    seoTitle: 'HTTP Security Headers & CSP Policy Generator | ClickMeDesign Tools',
    seoDescription:
      'Generate hardened Content-Security-Policy (CSP), HSTS, Referrer-Policy, and X-Frame-Options configs ready for Cloudflare Pages _headers, Nginx, and vercel.json.',
    keywords: 'csp generator, content security policy generator, cloudflare _headers security, http security headers, nginx security headers',
    promoTarget: 'netintel',
    relatedSlugs: ['robots-schema-generator', 'jwt-decoder', 'text-diff-checker', 'uuid-password-generator'],
    features: [
      'Builds complete Content-Security-Policy directives (default-src, script-src, style-src, img-src, frame-ancestors)',
      'One-click format switching for Cloudflare Pages _headers, Nginx add_header, and vercel.json',
      'Includes HSTS preload, X-Content-Type-Options: nosniff, and strict Referrer-Policy'
    ],
    howTo: [
      'Customize allowed origins for scripts, styles, images, and API connect-src domains.',
      'Choose target format: Cloudflare Pages _headers, Nginx, or Vercel JSON.',
      'Copy or download the file into your deployment root and test headers after deploy.'
    ],
    faqs: [
      {
        q: 'Where do I put the _headers file in Cloudflare Pages?',
        a: 'Place _headers at the root of your published static build output directory (e.g. dist/_headers) — Cloudflare Pages applies it automatically.'
      },
      {
        q: 'Why set frame-ancestors alongside X-Frame-Options?',
        a: 'frame-ancestors in CSP supersedes X-Frame-Options in modern browsers while X-Frame-Options covers legacy clients against clickjacking.'
      },
      {
        q: 'When should I avoid unsafe-inline in script-src?',
        a: 'Avoid unsafe-inline in script-src whenever possible; prefer external module scripts or cryptographic nonces to stop XSS.'
      },
      {
        q: 'Does HSTS preload require subdomains to support HTTPS?',
        a: 'Yes — only enable includeSubDomains and preload once every subdomain serves valid HTTPS.'
      }
    ]
  },
  {
    slug: 'uuid-password-generator',
    name: 'UUID v4/v7, API Key & Secure Password Generator',
    shortName: 'UUID v7 & CSPRNG Keys',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Web Crypto CSPRNG',
    tagline: 'Batch-generate RFC UUID v4, time-ordered UUID v7, prefixed API keys, and high-entropy passwords via Web Crypto CSPRNG.',
    seoTitle: 'UUID v4/v7, API Key & Secure Password Generator | ClickMeDesign Tools',
    seoDescription:
      'Generate cryptographically random UUID v4, sortable UUID v7 database IDs, prefixed API keys, and high-entropy passwords locally using window.crypto.getRandomValues().',
    keywords: 'uuid v7 generator, uuid v4 generator, api key generator, secure password generator, web crypto csprng',
    promoTarget: 'mailcheck',
    relatedSlugs: ['jwt-decoder', 'csp-header-generator', 'timestamp-converter', 'json-typescript'],
    features: [
      'True Web Crypto CSPRNG (window.crypto.getRandomValues) — never uses weak Math.random()',
      'Supports RFC 9562 time-ordered UUID v7 for high-throughput SQL/Postgres B-tree primary keys',
      'Generates batch API keys with custom prefixes and passwords with live entropy bit ratings'
    ],
    howTo: [
      'Select UUID v4, UUID v7, API Key, or Password mode and set batch count (1–50).',
      'Adjust length, character sets, or custom API key prefix (e.g. cmd_live_).',
      'Copy all generated IDs or click Regenerate Batch anytime.'
    ],
    faqs: [
      {
        q: 'Why choose UUID v7 over UUID v4 for database primary keys?',
        a: 'UUID v7 embeds a 48-bit Unix millisecond timestamp prefix so inserts remain roughly sequential, preventing Postgres/MySQL B-tree index fragmentation.'
      },
      {
        q: 'Is this generator cryptographically secure?',
        a: 'Yes. It reads directly from your browser CSPRNG via window.crypto.getRandomValues() with zero network transmission.'
      },
      {
        q: 'How many bits of entropy is considered safe for passwords and API keys?',
        a: 'Aim for at least 80–96 bits for user passwords and 128+ bits for service API secrets.'
      },
      {
        q: 'Are generated secrets ever stored or logged?',
        a: 'No. Everything stays purely in ephemeral browser tab memory.'
      }
    ]
  },
  {
    slug: 'px-rem-tailwind-converter',
    name: 'CSS PX/REM Converter, Tailwind Scale & Fluid clamp()',
    shortName: 'PX/REM & Fluid clamp()',
    category: 'Design & CSS',
    applicationCategory: 'DesignApplication',
    badge: 'Fluid Typography',
    tagline: 'Convert PX, REM, PT, and nearest Tailwind spacing classes instantly, plus generate responsive CSS clamp() typography.',
    seoTitle: 'CSS PX to REM Converter, Tailwind Scale & Fluid clamp() | ClickMeDesign Tools',
    seoDescription:
      'Convert pixels to REM/PT and Tailwind CSS spacing tokens, and calculate responsive CSS clamp() fluid typography between mobile and desktop viewports.',
    keywords: 'px to rem converter, tailwind spacing scale, css clamp generator, fluid typography calculator, rem calculator',
    promoTarget: 'cleanpage',
    relatedSlugs: ['css-generator', 'wcag-color-contrast', 'aspect-ratio-calculator', 'svg-optimizer'],
    features: [
      'Bidirectional PX ↔ REM ↔ PT conversion with customizable root font-size (default 16px)',
      'Interactive Tailwind spacing & font-size token cheat sheet (0.5 through 24)',
      'Zero-media-query CSS clamp(min, vw, max) fluid typography generator'
    ],
    howTo: [
      'Enter any pixel or REM value (or click a Tailwind scale token tile on the right).',
      'Use the Fluid clamp() section to set mobile min font size, desktop max font size, and viewport bounds.',
      'Copy the generated font-size: clamp(...) rule directly into your CSS.'
    ],
    faqs: [
      {
        q: 'Why prefer REM over PX for web typography and spacing?',
        a: 'REM scales proportionally when users adjust their browser default font size, improving WCAG accessibility across devices.'
      },
      {
        q: 'How does CSS clamp() eliminate multiple breakpoint media queries?',
        a: 'clamp(min, preferred_vw, max) interpolates smoothly with viewport width while capping sizes at exact minimum and maximum thresholds.'
      },
      {
        q: 'Can browser zoom still scale clamp() text safely?',
        a: 'Because our preferred formula anchors a rem offset alongside vw (e.g. 0.75rem + 2.5vw), browser zoom continues to scale text cleanly.'
      },
      {
        q: 'What is 1 Tailwind spacing unit in pixels?',
        a: 'By default in Tailwind CSS, 1 unit equals 0.25rem = 4px (so p-4 = 16px, p-6 = 24px, p-8 = 32px).'
      }
    ]
  },
  {
    slug: 'sql-formatter',
    name: 'SQL Formatter, Beautifier & Minifier',
    shortName: 'SQL Beautifier & Minify',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'String-Safe Parser',
    tagline: 'Format messy single-line SQL queries into readable clauses with keyword casing, or minify queries safely.',
    seoTitle: 'SQL Formatter, Query Beautifier & Minifier | ClickMeDesign Tools',
    seoDescription:
      'Format, indent, and beautify SQL SELECT/JOIN/WHERE/GROUP BY queries in your browser without altering quoted string literals, or minify SQL to one line.',
    keywords: 'sql formatter, sql beautifier, format sql online, sql minifier, pretty print sql',
    promoTarget: 'apify',
    relatedSlugs: ['json-typescript', 'json-csv-converter', 'text-diff-checker', 'regex-tester'],
    features: [
      'Breaks SELECT, FROM, JOIN, WHERE, GROUP BY, ORDER BY, and CTE WITH clauses onto clean indented lines',
      'String-literal masking guarantees quoted values and identifiers stay untouched',
      'Toggle UPPERCASE / lowercase SQL keywords and switch between Beautify or Minify'
    ],
    howTo: [
      'Paste any long or minified SQL query into the input editor.',
      'Toggle UPPERCASE keywords if preferred, or click Minify for compact log/API usage.',
      'Copy the formatted SQL directly into Postgres, MySQL, SQLite, or BigQuery.'
    ],
    faqs: [
      {
        q: 'Does formatting change keywords inside quoted string values?',
        a: 'No. Our formatter masks single- and double-quoted SQL strings before formatting keywords and restores them verbatim.'
      },
      {
        q: 'Which SQL dialects are supported?',
        a: 'Standard ANSI SQL, PostgreSQL, MySQL, SQLite, SQL Server, and Snowflake queries format cleanly.'
      },
      {
        q: 'Does Minify remove SQL comments safely?',
        a: 'Yes, Minify strips -- line comments and /* */ block comments while preserving quoted string literals.'
      },
      {
        q: 'Are production SQL queries sent to any backend?',
        a: 'Never — formatting runs 100% inside your browser tab.'
      }
    ]
  },
  {
    slug: 'json-csv-converter',
    name: 'JSON to CSV / YAML & CSV to JSON Converter',
    shortName: 'JSON ↔ CSV & YAML',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Excel BOM + YAML',
    tagline: 'Convert JSON arrays to RFC-4180 CSV (with Excel UTF-8 BOM download) or clean YAML, and parse CSV back to typed JSON.',
    seoTitle: 'JSON to CSV, CSV to JSON & JSON to YAML Converter | ClickMeDesign Tools',
    seoDescription:
      'Convert JSON arrays to RFC-4180 CSV or YAML and convert CSV spreadsheets back to typed JSON arrays 100% locally. Includes UTF-8 BOM CSV export for Excel.',
    keywords: 'json to csv, csv to json, json to yaml, convert api json to excel csv, rfc4180 csv converter',
    promoTarget: 'apify',
    relatedSlugs: ['json-typescript', 'html-to-markdown', 'sql-formatter', 'text-diff-checker'],
    features: [
      'Auto-discovers union headers across heterogeneous JSON object arrays',
      'RFC-4180 quoting plus UTF-8 BOM download so Thai and Unicode characters open cleanly in Microsoft Excel',
      'Includes clean JSON → YAML and typed CSV → JSON modes'
    ],
    howTo: [
      'Paste a JSON array of objects (or raw CSV data when using CSV → JSON).',
      'Select JSON → CSV, JSON → YAML, or CSV → JSON output tab.',
      'Copy output or download the .csv / .yaml / .json file immediately.'
    ],
    faqs: [
      {
        q: 'Why does Excel sometimes scramble UTF-8/Thai text in downloaded CSVs?',
        a: 'Excel expects a UTF-8 Byte Order Mark (BOM) at the start of CSV files; our Download File button prepends \\uFEFF automatically for CSV exports.'
      },
      {
        q: 'What if objects inside a JSON array have different optional keys?',
        a: 'The converter scans all objects first to build a complete union of header columns before filling rows.'
      },
      {
        q: 'Does CSV → JSON infer numbers and booleans?',
        a: 'Yes, numeric strings, true/false, and null values are converted into native JSON types automatically.'
      },
      {
        q: 'Can I convert Apify scraper JSON exports to Excel CSV here?',
        a: 'Yes! Paste JSON datasets exported from Apify Actors or APIs directly into the tool with zero upload limits.'
      }
    ]
  },
  {
    slug: 'text-diff-checker',
    name: 'Text & Code Diff Checker (Unified .patch Export)',
    shortName: 'Text & Code Diff',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'LCS + .patch',
    tagline: 'Compare two blocks of text, JSON, or config files line-by-line with additions, deletions, stats, and unified patch export.',
    seoTitle: 'Online Text & Code Diff Checker (100% Private) | ClickMeDesign Tools',
    seoDescription:
      'Compare code, JSON configs, or text blocks line-by-line in your browser using an LCS diff engine. Highlight additions/removals and export unified .patch files.',
    keywords: 'diff checker, compare text online, code diff tool, unified patch generator, json diff checker',
    promoTarget: 'apify',
    relatedSlugs: ['json-typescript', 'sql-formatter', 'regex-tester', 'csp-header-generator'],
    features: [
      'True Longest Common Subsequence (LCS) line diffing with dual-gutter line numbers',
      'Optional Ignore Whitespace toggle for comparing reformatted configs',
      'Generates standard unified diff (.patch) format ready for git apply'
    ],
    howTo: [
      'Paste original text/code on the left and modified text/code on the right.',
      'Inspect green additions (+) and red deletions (-) alongside line numbers.',
      'Click Copy .patch if you need a portable unified diff snippet.'
    ],
    faqs: [
      {
        q: 'How does LCS diff differ from naive line-by-line index comparison?',
        a: 'If you insert 1 line near the top of a file, naive comparison marks every subsequent line changed; LCS realigns matching lines cleanly.'
      },
      {
        q: 'Can I compare sensitive .env or config files safely?',
        a: 'Yes — zero bytes leave your browser tab.'
      },
      {
        q: 'What does Ignore Whitespace do?',
        a: 'It normalizes leading/trailing spaces and repeated whitespace so indentation shifts do not clutter real content changes.'
      },
      {
        q: 'Is the exported .patch compatible with git?',
        a: 'Yes, it emits standard unified diff headers (--- / +++ / @@).'
      }
    ]
  },
  {
    slug: 'word-keyword-counter',
    name: 'Word, Reading Time & SEO Keyword Density Analyzer',
    shortName: 'Word & Keyword Density',
    category: 'SEO & Meta',
    applicationCategory: 'BusinessApplication',
    badge: 'SEO Copy Analyzer',
    tagline: 'Count words, characters, sentences, reading/speaking time, and inspect top keyword density (%) for SEO copywriting.',
    seoTitle: 'Word Counter, Reading Time & SEO Keyword Density Tool | ClickMeDesign Tools',
    seoDescription:
      'Analyze article word count, character limits, reading and speaking times, and top keyword density percentages directly in your browser for cleaner SEO writing.',
    keywords: 'word counter, keyword density checker, reading time calculator, seo content analyzer, character counter',
    promoTarget: 'cleanpage',
    relatedSlugs: ['og-meta-generator', 'url-slug-parser', 'html-to-markdown', 'robots-schema-generator'],
    features: [
      'Real-time counts for words, characters (with/without spaces), sentences, and paragraphs',
      'Reading time (~225 WPM) and presentation speaking time (~135 WPM) estimates',
      'Top 12 terms ranked by occurrence and density % with stop-word filtering'
    ],
    howTo: [
      'Paste blog copy, landing page copy, or ad drafts into the text area.',
      'Check word count, reading time, and character stats immediately.',
      'Review Top Terms & Density (%) to spot accidental keyword stuffing or missing focus topics.'
    ],
    faqs: [
      {
        q: 'What is a natural SEO keyword density percentage?',
        a: 'Most modern SEO guides stay around 0.8%–2.0% for primary topics while covering semantic variations naturally rather than repeating exact phrases.'
      },
      {
        q: 'How is reading time calculated?',
        a: 'We use standard adult silent reading speed (~225 words per minute) and presentation speaking pace (~135 words per minute).'
      },
      {
        q: 'Why filter English stop words in the keyword table?',
        a: 'Filtering words like "the", "and", and "of" surfaces actual topical keywords immediately; you can uncheck Ignore Stop Words anytime.'
      },
      {
        q: 'Is draft article copy stored on any server?',
        a: 'No — text analysis happens purely in local browser memory.'
      }
    ]
  },
  {
    slug: 'html-entity-encoder',
    name: 'HTML Entity Encoder & Decoder',
    shortName: 'HTML Entity Codec',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Named + Hex Entities',
    tagline: 'Safely escape HTML markup (<, >, &, quotes) into entities or decode messy &amp; / &#x...; scraped strings back to clean UTF-8.',
    seoTitle: 'HTML Entity Encoder & Decoder (Named + Numeric) | ClickMeDesign Tools',
    seoDescription:
      'Convert raw HTML snippets into safe escaped entities or decode named and numeric HTML character references (&amp;, &mdash;, &#x...) back to clean Unicode text.',
    keywords: 'html entity encoder, html entity decoder, escape html online, html special characters, decode html entities',
    promoTarget: 'cleanpage',
    relatedSlugs: ['html-to-markdown', 'jwt-decoder', 'og-meta-generator', 'regex-tester'],
    features: [
      'Live bidirectional editing — edit either raw text or encoded HTML entities',
      'Supports named entities (&amp;, &lt;, &mdash;, &copy;) plus decimal and hexadecimal numeric references',
      'Optional Encode Non-ASCII mode to escape Unicode characters into &#xHEX; format'
    ],
    howTo: [
      'Paste raw HTML code on the left to escape tags safely for documentation or blog posts.',
      'Or paste HTML-entity-encoded strings on the right to decode them back to readable UTF-8.',
      'Copy the encoded or decoded result in one click.'
    ],
    faqs: [
      {
        q: 'When should I encode HTML entities?',
        a: 'Escape <, >, &, and quotes whenever rendering user input or HTML code snippets inside HTML attributes or <pre> blocks.'
      },
      {
        q: 'What is the difference between &#39; and &apos;?',
        a: '&#39; is universally supported across HTML4, HTML5, and older email clients, whereas &apos; originated in XML.'
      },
      {
        q: 'Can this decode numeric hex entities like &#x1F680;?',
        a: 'Yes — both decimal (&#128640;) and hex (&#x1F680;) Unicode code points decode cleanly.'
      },
      {
        q: 'Need to convert entire scraped HTML pages instead of single strings?',
        a: 'Use our HTML-to-Markdown converter or CleanPage Edge API for full-page clean extraction.'
      }
    ]
  },
  {
    slug: 'timestamp-converter',
    name: 'Unix Epoch Timestamp & Timezone Converter',
    shortName: 'Unix Timestamp Tool',
    category: 'Developer & Data',
    applicationCategory: 'DeveloperApplication',
    badge: 'Live Clock + Timezones',
    tagline: 'Convert Unix seconds/milliseconds or ISO-8601 dates across UTC, Bangkok, New York, London & Tokyo with JS/Python/SQL snippets.',
    seoTitle: 'Unix Epoch Timestamp & Multi-Timezone Converter | ClickMeDesign Tools',
    seoDescription:
      'Convert Unix epoch timestamps (seconds and milliseconds) to ISO-8601 dates and view instant UTC, Bangkok, New York, London, and Tokyo times plus code snippets.',
    keywords: 'unix timestamp converter, epoch converter, iso 8601 converter, milliseconds to date, epoch time now',
    promoTarget: 'apify',
    relatedSlugs: ['cron-generator', 'jwt-decoder', 'uuid-password-generator', 'sql-formatter'],
    features: [
      'Auto-detects seconds (10-digit), milliseconds (13-digit), or ISO-8601 date strings',
      'Live ticking current Unix Epoch clock + relative time calculation ("2h ago", "in 5d")',
      'Simultaneous display in UTC, Bangkok (ICT), New York (ET), London, and Tokyo plus copyable JS/Python/SQL expressions'
    ],
    howTo: [
      'Paste a Unix epoch number (seconds or milliseconds) or an ISO date string like 2026-11-29T12:00:00Z.',
      'Or click Use Current Time to inspect the current epoch timestamp.',
      'Copy the ISO-8601 string or multi-language code snippet below.'
    ],
    faqs: [
      {
        q: 'How does the converter tell Unix seconds apart from milliseconds?',
        a: 'Values with absolute magnitude >= 1,000,000,000,000 (13 digits, dates after 2001 in ms) are parsed as milliseconds; smaller integers are parsed as seconds.'
      },
      {
        q: 'What is Unix Epoch time?',
        a: 'Unix Epoch time measures elapsed seconds (excluding leap seconds) since 1970-01-01T00:00:00Z UTC.'
      },
      {
        q: 'Why store timestamps in UTC / ISO-8601 in APIs?',
        a: 'UTC avoids daylight-saving jumps and timezone ambiguity, letting client apps format dates in each user’s local timezone.'
      },
      {
        q: 'Does this work with JWT exp and iat claims?',
        a: 'Yes — JWT exp/iat fields are standard Unix seconds and convert directly here.'
      }
    ]
  },
  {
    slug: 'aspect-ratio-calculator',
    name: 'Aspect Ratio & Social Image Size Calculator',
    shortName: 'Aspect Ratio & Resize',
    category: 'Design & CSS',
    applicationCategory: 'DesignApplication',
    badge: 'OG + Reels + CSS',
    tagline: 'Find exact aspect ratios (16:9, 9:16, 1.91:1), solve proportional resize dimensions, and copy CSS aspect-ratio rules.',
    seoTitle: 'Aspect Ratio Calculator & Social Image Size Solver | ClickMeDesign Tools',
    seoDescription:
      'Calculate simplified aspect ratios (16:9, 9:16, 4:5, 1.91:1), solve proportional image resize dimensions, and generate CSS aspect-ratio rules with social media presets.',
    keywords: 'aspect ratio calculator, image resize ratio, 16:9 calculator, css aspect ratio, og image ratio',
    promoTarget: 'cleanpage',
    relatedSlugs: ['image-compressor', 'og-meta-generator', 'px-rem-tailwind-converter', 'css-generator'],
    features: [
      'One-click presets for YouTube (16:9), Reels/TikTok (9:16), OpenGraph (1200x630), Instagram (4:5), and Square (1:1)',
      'Proportional resize solver: enter any new width or height to compute the exact matching dimension',
      'Live visual proportion preview and ready-to-paste CSS aspect-ratio declaration'
    ],
    howTo: [
      'Click a social/video preset or type your base pixel width and height.',
      'Use the Proportional Resize Solver to calculate crisp scaled dimensions without stretching.',
      'Copy the generated CSS aspect-ratio property for responsive containers.'
    ],
    faqs: [
      {
        q: 'What aspect ratio is 1200 x 630 for OpenGraph images?',
        a: '1200 x 630 simplifies to 40:21 (approx. 1.905:1), the standard social card ratio across LinkedIn, X/Twitter, and Facebook.'
      },
      {
        q: 'Does CSS aspect-ratio prevent Cumulative Layout Shift (CLS)?',
        a: 'Yes! Setting width/height HTML attributes or CSS aspect-ratio reserves exact box space before images finish loading, eliminating CLS.'
      },
      {
        q: 'What dimensions are best for vertical Reels, TikTok, and YouTube Shorts?',
        a: '1080 x 1920 pixels (9:16 portrait) is the universal crisp standard for vertical video platforms.'
      },
      {
        q: 'How is the simplified ratio calculated?',
        a: 'We compute the Greatest Common Divisor (GCD) of width and height using Euclid’s algorithm.'
      }
    ]
  }
];

export function getToolBySlug(slug) {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(tool) {
  return tool.relatedSlugs.map((slug) => getToolBySlug(slug)).filter(Boolean);
}

export function getToolsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return TOOLS;
  return TOOLS.filter((t) => t.category === categoryId);
}
