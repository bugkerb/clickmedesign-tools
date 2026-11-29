/**
 * High-Intent Programmatic SEO Guides, Cheat-Sheets & Comparison Pages (/guides/<slug>/)
 */

export const GUIDES = [
  {
    slug: 'og-image-size-and-meta-tags-cheatsheet',
    title: '2026 OpenGraph Image Size & Social Meta Tags Cheat Sheet',
    shortTitle: 'OG Image & Meta Cheat Sheet',
    category: 'SEO & Meta',
    seoTitle: '2026 OpenGraph Image Size & Meta Tags Cheat Sheet | ClickMeDesign Tools',
    seoDescription:
      'Exact OpenGraph, X/Twitter Card, and Google SERP tag specifications, 1200x630 image ratios, and copyable <head> HTML templates for maximum CTR.',
    summary:
      'Every platform crops and parses social share metadata differently. Use this engineering reference alongside our live previewers to prevent cut-off cards.',
    relatedToolSlugs: ['og-meta-generator', 'aspect-ratio-calculator', 'favicon-generator', 'image-compressor'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'Exact Image Dimensions & Ratios by Platform',
        points: [
          'OpenGraph Universal (Facebook, LinkedIn, Discord, Slack): 1200 × 630 px (1.91:1), under 5 MB, WebP or PNG/JPEG.',
          'X (Twitter) summary_large_image: 1200 × 628 px (minimum 300 × 157 px). Keep vital logos away from outer 8% edges.',
          'Google Search Title & Meta Description: keep <title> <= 58–60 characters (~580 px) and <meta name="description"> 120–155 characters.'
        ]
      },
      {
        heading: 'Minimum Production <head> Checklist',
        points: [
          'Declare a single self-referencing <link rel="canonical" href="https://..." /> on every indexable page.',
          'Always include explicit og:image:width and og:image:height so first-time crawlers render the card immediately without pre-fetching twice.',
          'Pair every page with a multi-size favicon.ico (48×48px frame included) for Google SERP site icon visibility.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Can I use WebP for og:image?',
        a: 'Most modern crawlers (Discord, Slack, Facebook, X) support WebP, though PNG or JPEG remains the safest fallback for legacy link unfurlers.'
      },
      {
        q: 'How can I audit live OpenGraph and JSON-LD across 100 competitor pages?',
        a: 'Paste single URLs manually into previewers, or automate bulk metadata + tech-stack inspection using CleanPage Edge API.'
      }
    ]
  },
  {
    slug: 'wcag-color-contrast-and-accessible-ui-guide',
    title: 'WCAG 2.1 Color Contrast & Accessible Design Tokens Guide',
    shortTitle: 'WCAG Contrast & UI Tokens',
    category: 'Design & CSS',
    seoTitle: 'WCAG 2.1 Color Contrast & Accessible UI Tokens Guide | ClickMeDesign Tools',
    seoDescription:
      'Master WCAG AA (4.5:1) and AAA (7.0:1) contrast thresholds, colorblindness edge cases, and Tailwind 50–950 semantic token scales.',
    summary:
      'Accessible typography improves conversion and readability on glaring mobile screens—not just compliance audits.',
    relatedToolSlugs: ['wcag-color-contrast', 'css-generator', 'px-rem-tailwind-converter'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'WCAG 2.1 Contrast Thresholds Cheat Sheet',
        points: [
          'AA Normal Text (< 18pt / < 24px regular): minimum 4.5:1 contrast ratio.',
          'AA Large Text (>= 18pt / 24px regular or >= 14pt / 18.67px bold) & UI Components/Borders: minimum 3.0:1.',
          'AAA Enhanced Contrast: 7.0:1 for body text and 4.5:1 for large display headings.'
        ]
      },
      {
        heading: 'Practical Dark & Light Mode Token Rules',
        points: [
          'Avoid pure #000000 on #FFFFFF for long-form prose; slightly softened slate-ink (#0f172a on #f8fafc) preserves >15:1 contrast with lower eye strain.',
          'Never convey error/success state via red vs green hue alone—pair color with explicit text labels or icons for Protanopia/Deuteranopia users.'
        ]
      }
    ],
    faqs: [
      {
        q: 'How do I fix a brand emerald button with white text that fails 4.5:1?',
        a: 'Either darken the button shade to step 600/700 using our WCAG Auto-Fix tool, or use deep ink text (#032217) over bright emerald (#10b981 / #34d399).'
      },
      {
        q: 'Do disabled buttons have to pass 4.5:1?',
        a: 'WCAG exempts inactive/disabled UI controls, though keeping disabled labels readable (~3:1) improves overall UX.'
      }
    ]
  },
  {
    slug: 'webp-vs-png-vs-svg-core-web-vitals',
    title: 'WebP vs PNG vs SVG: Choosing Image Formats for Core Web Vitals (LCP)',
    shortTitle: 'WebP vs PNG vs SVG Guide',
    category: 'Images & Media',
    seoTitle: 'WebP vs PNG vs SVG for Core Web Vitals & SEO Speed | ClickMeDesign Tools',
    seoDescription:
      'Compare WebP, PNG, JPEG, and optimized SVG file sizes, compression tradeoffs, and HTML attributes to achieve 100/100 Largest Contentful Paint (LCP).',
    summary:
      'Images account for over half of median webpage payload weight. Picking the right format and dimension cuts LCP by seconds.',
    relatedToolSlugs: ['image-compressor', 'svg-optimizer', 'aspect-ratio-calculator', 'favicon-generator'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'Format Decision Matrix',
        points: [
          'SVG: Logos, UI icons, geometric diagrams, and simple illustrations. Zero blur at Retina DPI; strip Figma/Inkscape metadata before shipping.',
          'WebP (Lossy 78–85%): Photos, blog hero banners, screenshots, and e-commerce product shots—typically 25–70% smaller than JPEG/PNG.',
          'PNG: Only when strict lossless pixel perfection with alpha transparency is required and WebP lossless isn’t preferred.'
        ]
      },
      {
        heading: 'LCP & CLS Engineering Rules',
        points: [
          'Resize oversized 4000px camera images down to actual layout width (e.g. 1200–1600px) before encoding.',
          'Always emit width, height, or CSS aspect-ratio on <img> tags so Layout Shift stays 0.00.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Is WebP safe to serve without JPEG fallbacks in 2026?',
        a: 'Yes. All evergreen browsers (Chrome, Safari, Firefox, Edge on desktop and mobile) support WebP natively.'
      },
      {
        q: 'Should inline SVGs be converted to Data-URIs in CSS?',
        a: 'For small repeating CSS icons/backgrounds, URL-encoded UTF-8 SVG Data-URIs avoid extra HTTP roundtrips and stay smaller than Base64.'
      }
    ]
  },
  {
    slug: 'robots-txt-ai-bots-and-schema-json-ld-guide',
    title: 'Robots.txt AI Crawler Controls (GPTBot, ClaudeBot) & Schema JSON-LD Guide',
    shortTitle: 'Robots.txt AI Bots & JSON-LD',
    category: 'SEO & Meta',
    seoTitle: 'Robots.txt AI Crawler Rules & Schema JSON-LD Guide | ClickMeDesign Tools',
    seoDescription:
      'Configure robots.txt rules for GPTBot, ClaudeBot, and Google-Extended without blocking Google Search, and deploy validated WebApplication & FAQPage JSON-LD.',
    summary:
      'Modern technical SEO requires managing both traditional search crawlers and generative AI training vs search bots cleanly.',
    relatedToolSlugs: ['robots-schema-generator', 'og-meta-generator', 'csp-header-generator', 'url-slug-parser'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'AI Training Crawlers vs Search Indexing Bots',
        points: [
          'Googlebot powers Google Search; Google-Extended governs Gemini training opt-out independently.',
          'GPTBot crawls for OpenAI model training, while OAI-SearchBot indexes pages for ChatGPT search citations.',
          'ClaudeBot (Anthropic), PerplexityBot, and CCBot (Common Crawl) can each be allowed or disallowed cleanly per path.'
        ]
      },
      {
        heading: 'High-Impact JSON-LD Structured Data',
        points: [
          'Combine WebApplication (with free Offer price: "0"), FAQPage, and BreadcrumbList on interactive tool pages.',
          'Validate that every FAQ question and answer inside JSON-LD is visibly rendered on the page HTML.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Does disallowing a URL in robots.txt remove it if already indexed?',
        a: 'No — robots.txt blocks crawling, not indexing of external links. Use <meta name="robots" content="noindex"> to drop a URL from Google Search.'
      },
      {
        q: 'Where should sitemap.xml be declared?',
        a: 'Include Sitemap: https://your-domain/sitemap.xml at the bottom of robots.txt AND submit it inside Google Search Console.'
      }
    ]
  },
  {
    slug: 'client-side-tools-vs-cleanpage-edge-api-scraping',
    title: 'Browser HTML-to-Markdown vs CleanPage Edge API & Apify Cloud Actors',
    shortTitle: 'Browser Tools vs Edge API & Apify',
    category: 'Developer & Data',
    seoTitle: 'Client-Side HTML-to-Markdown vs CleanPage Edge API & Apify | ClickMeDesign Tools',
    seoDescription:
      'Understand when free browser-only utilities beat cloud tools (privacy, zero cost) and when CORS or scale requires CleanPage Edge API or Apify Actors.',
    summary:
      'Browser sandboxes shine for zero-latency private transforms, while edge APIs and cloud actors unlock cross-origin live URLs and scheduled scraping.',
    relatedToolSlugs: ['html-to-markdown', 'json-csv-converter', 'json-typescript', 'cron-generator'],
    promoTarget: 'apify',
    sections: [
      {
        heading: 'When to Use Browser-Only Client Tools (Free)',
        points: [
          'Sensitive payloads: inspecting internal JWT bearer tokens, formatting proprietary SQL/JSON, or compressing client images.',
          'Single-snippet workflows: pasting copied HTML or Excel TSV tables to build clean GitHub-Flavored Markdown.'
        ]
      },
      {
        heading: 'When to Upgrade to CleanPage Edge API or Apify Store',
        points: [
          'Bypassing Browser CORS: browsers cannot fetch arbitrary live third-party URLs directly—CleanPage Edge API turns any URL into LLM-ready Markdown + JSON-LD + Tech Stack in milliseconds.',
          'Scheduled Lead & Intelligence Pipelines: use pre-built Apify Actors (Hacker News, Bluesky, Substack, Podcasts, Remote Jobs) to export clean JSON/CSV feeds automatically.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Does CleanPage Edge API offer a free tier?',
        a: 'Yes! You can test CleanPage Edge API free on RapidAPI with zero proxy setup.'
      },
      {
        q: 'Can I convert Apify Actor JSON outputs into Excel spreadsheets?',
        a: 'Yes — drop any exported JSON array into our JSON ↔ CSV converter for instant UTF-8 BOM Excel CSV files.'
      }
    ]
  }
];

export function getGuideBySlug(slug) {
  return GUIDES.find((g) => g.slug === slug);
}
