export const TOOL_CATEGORIES = [
  { id: 'all', label: 'All Tools' },
  { id: 'SEO & Meta', label: 'SEO & Meta' },
  { id: 'Design & CSS', label: 'Design & CSS' },
  { id: 'Images & Media', label: 'Images & Media' },
  { id: 'Developer & Data', label: 'Developer & Data' }
];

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
      'Real-time character and pixel-width guardrails for titles (<=60 chars) and descriptions (<=155 chars)',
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
    relatedSlugs: ['image-compressor', 'svg-optimizer', 'og-meta-generator', 'wcag-color-contrast'],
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
    relatedSlugs: ['css-generator', 'svg-optimizer', 'favicon-generator', 'og-meta-generator'],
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
    relatedSlugs: ['wcag-color-contrast', 'svg-optimizer', 'favicon-generator', 'image-compressor'],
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
    relatedSlugs: ['favicon-generator', 'svg-optimizer', 'og-meta-generator', 'css-generator'],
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
    relatedSlugs: ['jwt-decoder', 'regex-tester', 'robots-schema-generator', 'html-to-markdown'],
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
    relatedSlugs: ['json-typescript', 'robots-schema-generator', 'og-meta-generator', 'regex-tester'],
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
    relatedSlugs: ['og-meta-generator', 'robots-schema-generator', 'image-compressor', 'json-typescript'],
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
    relatedSlugs: ['og-meta-generator', 'html-to-markdown', 'json-typescript', 'qr-utm-builder'],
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
    promoTarget: 'apify',
    relatedSlugs: ['json-typescript', 'regex-tester', 'html-to-markdown', 'robots-schema-generator'],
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
    promoTarget: 'apify',
    relatedSlugs: ['json-typescript', 'jwt-decoder', 'html-to-markdown', 'robots-schema-generator'],
    features: [
      'Real-time inline match highlighting with alternating capture-group visibility and match index spans',
      'Live Substitution/Replace preview supporting $1, $2 capture backreferences',
      'One-click curated pattern presets (Email, URL, IPv4, Hex Color, Slug, SemVer, ISO Date, Thai Phone)'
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
  }
];

export function getToolBySlug(slug) {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(tool) {
  return tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter(Boolean);
}
