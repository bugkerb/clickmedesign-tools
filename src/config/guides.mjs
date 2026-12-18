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
  },
  {
    slug: 'thai-seo-meta-og-checklist',
    title: 'คู่มือตั้งค่า OpenGraph Meta Tags และ Google SERP สำหรับเว็บไทย (2026)',
    shortTitle: 'คู่มือ OG Meta & SEO ไทย',
    category: 'SEO & Meta',
    seoTitle: 'คู่มือตั้งค่า OpenGraph, Title, Meta Description ให้ติด Google & แชร์ Facebook สวย | ClickMeDesign Tools',
    seoDescription:
      'สรุปขนาดรูป OG 1200x630, ความยาว Title/Description ที่ไม่โดนตัดบน Google และวิธีเช็ก Structured Data Schema.org ฟรี 100% บนเบราว์เซอร์',
    summary:
      'เช็กลิสต์ทำ Technical SEO สำหรับเว็บไทย: ตั้งค่า Title, Meta Description, รูปแชร์ LINE/Facebook และ JSON-LD ให้ครบใน 3 นาที',
    relatedToolSlugs: ['og-meta-generator', 'robots-schema-generator', 'word-keyword-counter', 'url-slug-parser'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'ขนาดมาตรฐานที่ทำให้ลิงก์แชร์บน Facebook / LINE / X ไม่โดนตัด',
        points: [
          'รูปปก OpenGraph (og:image): ใช้ 1200 × 630 px (สัดส่วน 1.91:1) เว้นขอบปลอดภัย 8% รอบภาพเพื่อไม่ให้ข้อความขาดเวลาแชร์ใน LINE หรือ Facebook',
          'ความยาว <title>: ไม่เกิน 55–60 ตัวอักษรภาษาอังกฤษ หรือประมาณ 40–50 ตัวอักษรภาษาไทยที่มีสระบน/ล่าง',
          'Meta Description: 120–155 ตัวอักษร ใส่คีย์เวิร์ดหลักช่วงต้นประโยคและ Call-to-Action ชัดเจน'
        ]
      },
      {
        heading: 'เช็กลิสต์ Technical SEO ก่อน Submit Google Search Console',
        points: [
          'ตรวจสอบ <link rel="canonical"> ทุกหน้าให้ชี้ HTTPS ของหน้าตัวเองเสมอ',
          'เพิ่ม Schema.org JSON-LD แบบ WebApplication / Article / FAQPage เพื่อเพิ่มโอกาสติด Rich Results',
          'ตรวจสอบ robots.txt ให้เปิด Allow: / สำหรับ Googlebot และระบุ Sitemap XML ด้านล่างสุด'
        ]
      }
    ],
    faqs: [
      {
        q: 'ทำไมแชร์ลิงก์ลง LINE หรือ Facebook แล้วรูป OG เก่ายังค้างอยู่?',
        a: 'โซเชียลแพลตฟอร์มจะ Cache ข้อมูล OG ไว้ชั่วคราว แนะนำให้ทดสอบความถูกต้องด้วยเครื่องมือ OG Meta Preview ก่อน แล้วจึงกด Scrape Again ใน Facebook Sharing Debugger'
      },
      {
        q: 'เครื่องมือบน tools.clickmedesign.com รองรับภาษาไทยหรือไม่?',
        a: 'รองรับภาษาไทย UTF-8 เต็มรูปแบบทั้งการสร้าง QR Code, Base64url, JSON-to-CSV (พร้อม BOM สำหรับ Excel ไทย) และการนับคำ SEO'
      }
    ]
  },
  {
    slug: 'thai-webp-favicon-speed-guide',
    title: 'วิธีย่อรูป WebP และทำ Favicon .ICO ให้เว็บโหลดเร็ว 100/100 Core Web Vitals',
    shortTitle: 'คู่มือย่อรูป WebP & Favicon ไทย',
    category: 'Images & Media',
    seoTitle: 'วิธีแปลงรูปเป็น WebP และสร้าง Favicon.ico หลายขนาด ลดขนาดไฟล์เว็บ 70% | ClickMeDesign Tools',
    seoDescription:
      'เทคนิคลดขนาดรูป PNG/JPEG เป็น WebP บนเบราว์เซอร์โดยไม่อัปโหลดไฟล์ พร้อมสร้าง Favicon.ico หลายขนาด (16/32/48px) และ SVG Data-URI สำหรับเว็บเร็วระดับ Edge',
    summary:
      'ลดน้ำหนักหน้าเว็บและทำคะแนน LCP สีเขียวบน PageSpeed Insights ด้วยการแปลงรูป WebP, บีบอัด SVG และสร้าง Multi-size Favicon.ico',
    relatedToolSlugs: ['image-compressor', 'favicon-generator', 'svg-optimizer', 'aspect-ratio-calculator'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'ทำไมต้องเปลี่ยนรูปจาก PNG/JPEG เป็น WebP',
        points: [
          'ไฟล์ WebP ที่ Quality 80–85% มีขนาดเล็กกว่า JPEG 25–35% และเล็กกว่า PNG ได้ถึง 70% โดยความคมชัดแทบไม่ต่างกัน',
          'การประมวลผลผ่านเครื่องมือ Client-Side บนเบราว์เซอร์ช่วยล้างข้อมูล EXIF/GPS ส่วนเกินและปลอดภัยต่อรูปงานลูกค้า 100%',
          'หากต้องส่งไฟล์หลายรูปให้ทีมหรืออัปโหลดเข้า WordPress สามารถกด Export รวมเป็น .zip ได้ในคลิกเดียว'
        ]
      },
      {
        heading: 'ขนาด Favicon ที่ Google Search และ iOS/Android ต้องการ',
        points: [
          'favicon.ico แบบ Multi-resolution (16×16, 32×32, 48×48 px) เพื่อแสดงโลโก้บนแถบเบราว์เซอร์และผลค้นหา Google',
          'apple-touch-icon.png (180×180 px) สำหรับการปักหมุดบนหน้าจอ iPhone/iPad และขนาด 192/512 px สำหรับ Android/PWA'
        ]
      }
    ],
    faqs: [
      {
        q: 'การย่อรูปบนเบราว์เซอร์ปลอดภัยแค่ไหน?',
        a: 'ปลอดภัย 100% เพราะไฟล์รูปถูกประมวลผลด้วย HTML5 Canvas ในหน่วยความจำเครื่องของคุณเอง ไม่มีการส่งออกไปยังเซิร์ฟเวอร์ภายนอก'
      },
      {
        q: 'ควรตั้ง Max Width เท่าไรสำหรับรูปบทความและแบนเนอร์?',
        a: 'รูปบทความทั่วไปแนะนำกว้างไม่เกิน 1200 px และภาพแบนเนอร์ Hero ไม่เกิน 1600 px เพื่อลดเวลาดาวน์โหลดบนมือถือ 4G/5G'
      }
    ]
  },
  {
    slug: 'thai-utm-qr-tracking-guide',
    title: 'วิธีสร้างลิงก์ UTM วัดยอดขายคู่ QR Code สำหรับยิงแอดและสื่อสิ่งพิมพ์ (GA4)',
    shortTitle: 'คู่มือทำ UTM & QR Code ไทย',
    category: 'SEO & Meta',
    seoTitle: 'วิธีตั้งค่า UTM Parameter และสร้าง QR Code แบบไม่หมดอายุสำหรับ GA4 | ClickMeDesign Tools',
    seoDescription:
      'แนวทางตั้งชื่อ utm_source, utm_medium, utm_campaign ให้ตรงมาตรฐาน Google Analytics 4 พร้อมสร้าง QR Code SVG/PNG แบบตรงไม่ผ่านลิงก์ย่อที่อาจหมดอายุ',
    summary:
      'วัดผลทราฟฟิกจาก Facebook Ads, LINE OA, YouTube และใบปลิวหน้าร้านได้แม่นยำใน GA4 ด้วย QR Code ที่ไม่มีวันหมดอายุ',
    relatedToolSlugs: ['qr-utm-builder', 'url-slug-parser', 'og-meta-generator', 'json-csv-converter'],
    promoTarget: 'apify',
    sections: [
      {
        heading: 'โครงสร้าง UTM มาตรฐานสำหรับ GA4',
        points: [
          'utm_source: แหล่งที่มา เช่น facebook, line_oa, youtube, qr_flyer (ใช้ตัวพิมพ์เล็กทั้งหมดเสมอ)',
          'utm_medium: ช่องทางสื่อ เช่น cpc, social, email, offline',
          'utm_campaign: ชื่อแคมเปญ เช่น payday_nov2026, flash_sale',
          'utm_content: แยกเวอร์ชันปุ่ม/ภาพโฆษณา เช่น carousel_v1, rich_menu'
        ]
      },
      {
        heading: 'ข้อดีของการสร้าง QR Code แบบ Direct Encode ไม่ผ่านเว็บย่อลิงก์',
        points: [
          'ไม่มีวันหมดอายุหรือโดนระงับลิงก์กลางคันเมื่อหมดแพ็กเกจฟรีของเว็บย่อลิงก์',
          'ดาวน์โหลดเป็นไฟล์ Vector SVG คมชัดไม่มีแตกสำหรับโรงพิมพ์ หรือ PNG ความละเอียดสูงพร้อมใช้ทันที'
        ]
      }
    ],
    faqs: [
      {
        q: 'ควรเลือก Error Correction ระดับไหนสำหรับ QR Code งานพิมพ์?',
        a: 'สำหรับสื่อสิ่งพิมพ์ สติกเกอร์ หรือป้ายตั้งโต๊ะ แนะนำระดับ Q (25%) หรือ H (30%) เพื่อให้สแกนติดง่ายแม้มีรอยขีดข่วน'
      },
      {
        q: 'ทำไม GA4 ถึงแยกยอด traffic ถ้าพิมพ์ตัวพิมพ์ใหญ่และเล็กผสมกัน?',
        a: 'GA4 แยก Case-sensitive ดังนั้น Facebook กับ facebook จะถูกนับแยกคนละบรรทัด เครื่องมือของเราช่วยแปลงเป็นตัวพิมพ์เล็กให้อัตโนมัติ'
      }
    ]
  },
  {
    slug: 'email-validation-disposable-blocking-spf-dmarc-guide',
    title: 'Email Validation, Disposable Email Blocking & MX/SPF/DMARC Checklist (2026)',
    shortTitle: 'Email Validation & SPF/DMARC',
    category: 'Developer & Data',
    seoTitle: 'Email Validation Regex vs Edge API, Disposable Blocker & SPF/DMARC Guide | ClickMeDesign Tools',
    seoDescription:
      'Why regex alone fails email validation: block 200+ disposable burner domains, catch common domain typos, and audit MX, SPF, DMARC & MTA-STS deliverability.',
    summary:
      'Stop fake SaaS signups and bounce-rate penalties by pairing client-side syntax checks with real-time MX, SPF, DMARC, and disposable domain verification.',
    relatedToolSlugs: ['regex-tester', 'uuid-password-generator', 'jwt-decoder', 'csp-header-generator'],
    promoTarget: 'mailcheck',
    sections: [
      {
        heading: 'Why Regex Alone Cannot Stop Fake Signups or Bounces',
        points: [
          'A JavaScript regex only checks syntax (local@domain.tld) — it accepts dead domains, typos like @gmial.com, and temporary burner inboxes like @mailinator.com.',
          'High bounce rates (>2%) from unverified signups quickly damage your transactional sender reputation across Resend, Postmark, SES, and Gmail/Yahoo bulk rules.',
          'Production auth flows combine instant client-side format validation with server/edge checks for MX records, disposable domain lists, and role-account detection.'
        ]
      },
      {
        heading: 'MX, SPF, DMARC & BIMI Security Audit Checklist',
        points: [
          'MX Records: confirm the recipient domain publishes valid mail exchange servers before sending onboarding or password-reset emails.',
          'SPF (TXT v=spf1): authorize exact sending IP ranges/providers and end with ~all or -all to prevent spoofing.',
          'DMARC (TXT _dmarc): enforce p=quarantine or p=reject with rua= aggregate reporting; automate grading (A+ to F) and batch checks up to 25 emails/call with MailCheck Edge API.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Can I check MX, SPF, and DMARC records directly from browser JavaScript?',
        a: 'Browsers cannot run raw DNS queries due to sandbox and CORS restrictions. Use a fast edge API like MailCheck Edge API (free tier on RapidAPI) to validate syntax, typos, disposable domains, and live MX/SPF/DMARC in sub-50ms.'
      },
      {
        q: 'Should I block free providers like Gmail or only disposable domains?',
        a: 'For B2C apps, allow Gmail/Outlook and only block disposable burner domains. For B2B SaaS trials, flag free/role addresses (info@, admin@) for manual review or work-email prompts.'
      }
    ]
  },
  {
    slug: 'rdap-whois-vs-legacy-whois-dns-audit-guide',
    title: 'RDAP WHOIS vs Legacy WHOIS & Full DNS Record Audit Guide (2026)',
    shortTitle: 'RDAP WHOIS & DNS Audit Guide',
    category: 'Developer & Data',
    seoTitle: 'RDAP WHOIS vs Legacy WHOIS & Full Parallel DNS Lookup Guide | ClickMeDesign Tools',
    seoDescription:
      'Migrate from brittle port-43 WHOIS scraping to official IANA RDAP JSON, inspect domain age & expiry, and audit A, AAAA, CNAME, MX, NS, TXT, CAA & DNSSEC records.',
    summary:
      'Legacy port-43 WHOIS is deprecated in favor of structured JSON RDAP. Learn how to audit domain age, registrar status, DNSSEC, and full DNS records cleanly.',
    relatedToolSlugs: ['csp-header-generator', 'url-slug-parser', 'robots-schema-generator', 'cron-generator'],
    promoTarget: 'netintel',
    sections: [
      {
        heading: 'Why IANA RDAP Replaced Legacy Port-43 WHOIS',
        points: [
          'Legacy WHOIS returns inconsistent plain-text templates per TLD registrar, breaking regex parsers whenever a registry updates formatting.',
          'Official IANA RDAP (Registration Data Access Protocol) serves standardized HTTPS JSON with registrar names, creation/expiry dates, nameservers, DNSSEC status, and abuse contacts.',
          'Domain age (domainAgeDays) and daysUntilExpiry are high-signal features for fraud detection, B2B lead enrichment, and SSL/domain renewal monitoring.'
        ]
      },
      {
        heading: 'Full DNS Infrastructure Audit Checklist',
        points: [
          'Core routing: verify A (IPv4), AAAA (IPv6), and CNAME flattening on edge providers like Cloudflare without breaking root apex MX records.',
          'Security & certificates: inspect CAA records (which restrict which CAs may issue SSL certs for your domain) alongside TXT records (SPF, DKIM, site verifications).',
          'Query RDAP WHOIS + parallel A/AAAA/CNAME/MX/NS/TXT/CAA/SOA + IP geolocation in one round-trip using NetIntel Edge API.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Does RDAP work for both domains and IP addresses?',
        a: 'Yes. Official IANA bootstrap registries route both domain names (registrar/expiry/DNSSEC) and IPv4/IPv6 addresses (CIDR block, ASN, organization, abuse contact) over standardized JSON.'
      },
      {
        q: 'How can I automate domain WHOIS and DNS enrichment in n8n, Claude, or Cursor?',
        a: 'Call NetIntel Edge API on RapidAPI (free tier available) directly via HTTP Request nodes, or connect all three Edge APIs (CleanPage, MailCheck, NetIntel) through our zero-dependency MCP server.'
      }
    ]
  },
  {
    slug: 'b2b-lead-enrichment-and-cloud-scraping-guide',
    title: 'B2B Lead Enrichment & Scheduled Cloud Scraping Guide (JSON to Excel CSV)',
    shortTitle: 'B2B Scraping & Lead Enrichment',
    category: 'Developer & Data',
    seoTitle: 'B2B Lead Enrichment, Shopify Monitoring & Cloud Scraping Guide | ClickMeDesign Tools',
    seoDescription:
      'Build zero-maintenance data pipelines for Shopify price tracking, domain contact & tech-stack enrichment, Hacker News, Bluesky, Substack, Podcasts, and Remote Jobs.',
    summary:
      'Replace brittle local Puppeteer scripts with scheduled Apify Cloud Actors, then clean, type-check, and convert JSON datasets to UTF-8 Excel CSVs in your browser.',
    relatedToolSlugs: ['json-csv-converter', 'json-typescript', 'url-slug-parser', 'text-diff-checker'],
    promoTarget: 'apify',
    sections: [
      {
        heading: '7 Ready-to-Run Cloud Pipelines Without Managing Proxies',
        points: [
          'E-Commerce & B2B Intelligence: monitor Shopify product catalogs & price changes or enrich prospect domains with public contact emails, social links, and tech-stack signals.',
          'Creator & Startup Signals: extract structured feeds from Hacker News Show/Ask/Launch posts, Bluesky social threads, Substack newsletters, Podcast host leads, and Remote Job boards.',
          'Pay-per-use cloud execution eliminates server upkeep, IP bans, and cron infrastructure while outputting clean JSON, CSV, or webhook payloads to n8n, Make, or Google Sheets.'
        ]
      },
      {
        heading: 'Post-Processing Scraped Datasets Locally (Zero Uploads)',
        points: [
          'Drop exported JSON arrays into our JSON ↔ CSV Converter to generate Excel-ready UTF-8 BOM spreadsheets without sending private lead lists to third-party servers.',
          'Generate strict TypeScript interfaces and Zod validation schemas from sample API/Actor payloads in one click before wiring them into production code.'
        ]
      }
    ],
    faqs: [
      {
        q: 'How do I connect Apify Cloud Actors to n8n or Google Sheets?',
        a: 'Trigger any of our 7 ready-to-run Apify Actors via webhook or the official Apify n8n node, then pass the structured JSON dataset directly into Google Sheets, Airtable, or your CRM.'
      },
      {
        q: 'Why do Thai or accented characters break when opening scraped CSVs in Excel?',
        a: 'Excel requires a UTF-8 Byte Order Mark (BOM) header to auto-detect Unicode. Our browser-based JSON ↔ CSV tool prepends the UTF-8 BOM automatically.'
      }
    ]
  },
  {
    slug: 'mcp-edge-apis-for-claude-cursor-ai-agents',
    title: 'Connect Web-to-Markdown, Email Security & RDAP WHOIS APIs to Claude & Cursor (MCP)',
    shortTitle: 'MCP Edge APIs for AI Agents',
    category: 'SEO & Meta',
    seoTitle: 'MCP Server for Claude & Cursor: Web-to-Markdown, Email & WHOIS Edge APIs | ClickMeDesign Tools',
    seoDescription:
      'Give Claude Desktop, Cursor, and AI agents instant sub-50ms tools for LLM-ready Markdown extraction, disposable email & SPF/DMARC audits, and IANA RDAP WHOIS/DNS lookups.',
    summary:
      'Wire CleanPage, MailCheck, and NetIntel Edge APIs into Claude, Cursor, or n8n AI workflows in 10 seconds with zero-proxy edge latency and free RapidAPI tiers.',
    relatedToolSlugs: ['html-to-markdown', 'robots-schema-generator', 'json-typescript', 'jwt-decoder'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: '3 High-Utility Edge APIs Built for LLM & Agent Tool-Calling',
        points: [
          'CleanPage Edge API: fetch any public URL and return noise-free LLM Markdown, heading hierarchy, OpenGraph/JSON-LD metadata, and tech-stack fingerprints without blowing your context window.',
          'MailCheck Edge API: verify email syntax, catch typos (didYouMean), block 200+ disposable burner domains, and grade MX/SPF/DMARC/BIMI security from A+ to F.',
          'NetIntel Edge API: query official IANA RDAP domain WHOIS (registrar, domainAgeDays, expiry, DNSSEC), full parallel DNS records, and IP ASN geolocation in one call.'
        ]
      },
      {
        heading: 'Local Browser Utilities + Edge APIs = Zero Friction',
        points: [
          'Use free client-side tools on tools.clickmedesign.com for quick one-off HTML-to-Markdown cleanup, JSON-LD generation, or offline JWT inspection.',
          'Switch to the Edge APIs on RapidAPI ($0 Free Tier) whenever your AI agent, backend, or n8n workflow needs automated live-URL fetching or DNS/RDAP lookups at scale.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Do I need a credit card to start testing CleanPage, MailCheck, or NetIntel?',
        a: 'All three Edge APIs offer a $0 Basic Free Tier on RapidAPI so you can test endpoints in curl, n8n, Claude, or Cursor before upgrading to Pro ($9) or Ultra ($29).'
      },
      {
        q: 'Why convert web pages to Markdown before sending them to an LLM?',
        a: 'Raw HTML contains navigation menus, scripts, tracking pixels, and nested divs that waste 70–90% of prompt tokens. Clean Markdown cuts token cost and improves extraction accuracy.'
      }
    ]
  },
  {
    slug: 'thai-hosting-domain-cloudflare-pages-guide',
    title: 'วิธีเลือก Hosting, จดโดเมน .COM และใช้ Cloudflare Pages ฟรี ให้เว็บไทยโหลดไวติด SEO (2026)',
    shortTitle: 'คู่มือ Hosting, โดเมน & Cloudflare ไทย',
    category: 'SEO & Meta',
    seoTitle: 'วิธีเลือก Hosting, จดโดเมน .COM และ Cloudflare Pages ฟรี ให้เว็บเร็ว 100/100 SEO | ClickMeDesign Tools',
    seoDescription:
      'เปรียบเทียบ Cloud Hosting, การจดโดเมน .com และ Static Edge Hosting บน Cloudflare Pages ฟรี พร้อมเช็ก DNS/RDAP WHOIS และตั้งค่า Security Headers ให้ติดอันดับ Google',
    summary:
      'เลือกโครงสร้างโฮสติ้งและโดเมนให้เหมาะกับโปรเจกต์: เว็บองค์กร/WordPress ใช้ NVMe Hosting ส่วนเว็บเครื่องมือ/Landing Page ใช้ Cloudflare Pages + ตรวจ DNS/WHOIS ก่อนเปิดจริง',
    relatedToolSlugs: ['csp-header-generator', 'robots-schema-generator', 'og-meta-generator', 'image-compressor'],
    promoTarget: 'netintel',
    sections: [
      {
        heading: 'เลือกโฮสติ้งและโดเมนแบบไหนให้คุ้มค่าและไม่กระทบ SEO',
        points: [
          'Static Site & Web Tools (HTML/CSS/JS, Next.js Static, Astro): Deploy บน Cloudflare Pages ฟรี ได้ Edge CDN ทั่วโลก TTFB < 50ms โดยไม่ต้องเช่าเซิร์ฟเวอร์',
          'WordPress, WooCommerce & เว็บธุรกิจ: เลือก Cloud/NVMe SSD Hosting อย่าง Hostinger ที่มี LiteSpeed Cache และ SSL ฟรี ช่วยลด TTFB ในไทยและเอเชีย',
          'การจดโดเมน .com / .dev / .ai: แยกจดกับ Registrar ที่ให้ Whois Privacy ฟรีและจัดการ DNS ง่าย เช่น Namecheap แล้วชี้ Nameserver มาที่ Cloudflare เพื่อเปิด HTTPS + HTTP/3'
        ]
      },
      {
        heading: 'เช็กลิสต์ DNS, Security Headers และ Sitemap ก่อนเปิดตัวเว็บ',
        points: [
          'ตรวจสอบ CNAME / A / MX / TXT และวันหมดอายุโดเมน (RDAP WHOIS) ให้เรียบร้อยก่อนย้าย DNS — เรียกตรวจอัตโนมัติได้ทันทีผ่าน NetIntel Edge API',
          'สร้างไฟล์ _headers เพิ่ม HSTS, X-Content-Type-Options และ Content-Security-Policy จากเครื่องมือ CSP Generator ของเราเพื่อป้องกัน XSS และ Clickjacking',
          'บีบอัดรูปปกเป็น WebP และสร้าง robots.txt + sitemap.xml ให้พร้อมยื่น Google Search Console และ IndexNow ตั้งแต่วันแรก'
        ]
      }
    ],
    faqs: [
      {
        q: 'ใช้ Subdomain แยกสำหรับ Static Tools บน Cloudflare Pages กระทบเว็บหลักบนโฮสติ้งเดิมไหม?',
        a: 'ไม่กระทบครับ เพียงเพิ่มเฉพาะ CNAME Record ของ Subdomain (เช่น tools.example.com) ชี้ไปที่ Cloudflare Pages โดยไม่ต้องแก้ A Record หรือ MX ของโดเมนหลัก'
      },
      {
        q: 'จะเช็กชื่อเสียงโดเมน DNSSEC และวันหมดอายุของโดเมนเก่าก่อนซื้อหรือย้ายอย่างไร?',
        a: 'ใช้มาตรฐาน IANA RDAP ผ่าน NetIntel Edge API บน RapidAPI (มีแพ็กเกจฟรี) เพื่อดูอายุโดเมน (domainAgeDays), Registrar, Nameservers และ DNS records ทั้งหมดในครั้งเดียว'
      }
    ]
  },
  {
    slug: 'json-to-typescript-zod-schema-validation-guide',
    title: 'JSON to TypeScript Interfaces & Zod Runtime Schemas: API Integration Guide (2026)',
    shortTitle: 'JSON to TypeScript & Zod Guide',
    category: 'Developer & Data',
    seoTitle: 'Convert JSON to TypeScript Interfaces & Zod Validation Schemas Safely | ClickMeDesign Tools',
    seoDescription:
      'Generate strict TypeScript interfaces and runtime Zod schemas from raw API or scraper JSON payloads in your browser, with nested object, union, and CSV export workflows.',
    summary:
      'TypeScript types vanish at runtime. Pair inferred TS interfaces with Zod schemas so external APIs, webhooks, and scraped datasets never crash your app silently.',
    relatedToolSlugs: ['json-typescript', 'json-csv-converter', 'sql-formatter', 'jwt-decoder'],
    promoTarget: 'apify',
    sections: [
      {
        heading: 'Why Static TypeScript Interfaces Need Runtime Zod Validation',
        points: [
          'TypeScript compiles away completely at runtime — a single unexpected null, stringified number, or missing nested key from a third-party API can crash downstream UI rendering.',
          'Generate both your TypeScript interface and matching Zod schema instantly from a real sample payload inside our 100% offline JSON → TypeScript tool (no sensitive payloads uploaded).',
          'Inspect exact line/column syntax errors before committing webhook fixtures, OpenAPI mock payloads, or Cloudflare Worker JSON configs.'
        ]
      },
      {
        heading: 'From Structured API & Scraper Feeds to Production Pipelines',
        points: [
          'Validate responses coming from CleanPage (URL-to-Markdown & JSON-LD), MailCheck (email & SPF/DMARC JSON), or NetIntel (RDAP WHOIS JSON) with strict Zod schemas.',
          'Need clean recurring JSON datasets from Shopify, Hacker News, Bluesky, or B2B domains? Run our 7 ready-to-use Apify Actors and convert results to TS/Zod or Excel CSV locally.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Does pasting proprietary API responses into the JSON-to-TypeScript tool send data anywhere?',
        a: 'No. Parsing, syntax error location, TypeScript interface inference, and Zod schema generation execute 100% in your browser RAM with zero server requests.'
      },
      {
        q: 'Can I turn a JSON array from an API or Apify dataset directly into an Excel spreadsheet?',
        a: 'Yes — open our JSON ↔ CSV Converter to flatten nested keys and download a UTF-8 BOM CSV file that renders Thai and Unicode characters cleanly in Excel.'
      }
    ]
  },
  {
    slug: 'http-security-headers-csp-hsts-cloudflare-guide',
    title: 'HTTP Security Headers & CSP Policy Cheat Sheet for Cloudflare Pages, Nginx & Vercel (2026)',
    shortTitle: 'HTTP Security Headers & CSP Guide',
    category: 'Developer & Data',
    seoTitle: 'HTTP Security Headers, CSP & HSTS Config Guide for Cloudflare Pages & Nginx | ClickMeDesign Tools',
    seoDescription:
      'Stop XSS and clickjacking with copyable Content-Security-Policy (CSP), HSTS, X-Frame-Options, and Referrer-Policy configs for Cloudflare _headers, Nginx, and Vercel.',
    summary:
      'Harden static sites, SaaS frontends, and Cloudflare Pages deployments in 60 seconds with production-tested CSP directives, HSTS headers, and live DNS/WHOIS verification.',
    relatedToolSlugs: ['csp-header-generator', 'jwt-decoder', 'robots-schema-generator', 'url-slug-parser'],
    promoTarget: 'netintel',
    sections: [
      {
        heading: 'Core Security Headers Every Modern Site Should Ship',
        points: [
          'Content-Security-Policy (CSP): restrict script-src, style-src, img-src, and frame-ancestors so injected inline scripts or unauthorized third-party iframes cannot execute.',
          'X-Content-Type-Options: nosniff + X-Frame-Options: SAMEORIGIN + Referrer-Policy: strict-origin-when-cross-origin prevent MIME-sniffing and clickjacking with zero runtime overhead.',
          'Strict-Transport-Security (HSTS): enforce HTTPS across subdomains with max-age=31536000; includeSubDomains once SSL/TLS is verified across every active CNAME.'
        ]
      },
      {
        heading: 'Cloudflare Pages _headers vs Nginx & Infrastructure Audits',
        points: [
          'Cloudflare Pages reads a plain-text _headers file at the root of your dist/ output, letting you set per-path Cache-Control alongside global security headers.',
          'Before tightening CSP or HSTS on a multi-subdomain brand, audit all active DNS records (A, AAAA, CNAME, CAA, TXT) and registrar DNSSEC status via NetIntel Edge API.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Will adding a strict Content-Security-Policy break Google Analytics or EthicalAds?',
        a: 'Only if their script/connect domains are omitted from script-src and connect-src. Build and customize your exact allowlist in our CSP Header Generator before deploying.'
      },
      {
        q: 'How can I check my domain CAA records and DNSSEC status programmatically?',
        a: 'Call NetIntel Edge API on RapidAPI (/v1/dns and /v1/domain-intel) to inspect A, AAAA, CNAME, MX, NS, TXT, CAA records and RDAP WHOIS metadata in one call.'
      }
    ]
  },
  {
    slug: 'thai-json-csv-sql-developer-workflow-guide',
    title: 'วิธีแปลง JSON เป็น Excel CSV (ภาษาไทยไม่เพี้ยน), TypeScript และจัดรูปแบบ SQL ออนไลน์ฟรี (2026)',
    shortTitle: 'คู่มือแปลง JSON/CSV/SQL ไทย',
    category: 'Developer & Data',
    seoTitle: 'แปลง JSON เป็น Excel CSV ภาษาไทยไม่เพี้ยน, TypeScript & SQL Formatter ฟรี | ClickMeDesign Tools',
    seoDescription:
      'แก้ปัญหาเปิดไฟล์ CSV ภาษาไทยใน Excel แล้วเป็นภาษาต่างดาว พร้อมวิธีแปลง JSON เป็น TypeScript/Zod และจัด Format SQL Query บนเบราว์เซอร์ 100% ไม่อัปโหลดข้อมูล',
    summary:
      'รวมเครื่องมือจัดการ Data สำหรับนักพัฒนาและ Data Analyst ไทย: แปลง JSON เป็น Excel CSV ที่รองรับสระไทย 100%, สร้าง TypeScript/Zod และจัดรูปแบบ SQL ในคลิกเดียว',
    relatedToolSlugs: ['json-csv-converter', 'json-typescript', 'sql-formatter', 'text-diff-checker'],
    promoTarget: 'apify',
    sections: [
      {
        heading: 'แก้ปัญหาเปิดไฟล์ CSV ภาษาไทยใน Excel แล้วอ่านไม่ออก',
        points: [
          'สาเหตุหลักเกิดจากไฟล์ CSV ทั่วไปขาดรหัส UTF-8 BOM (Byte Order Mark) ที่ส่วนหัวไฟล์ ทำให้ Microsoft Excel บน Windows/Mac อ่านภาษาไทยเป็นอักขระต่างดาว',
          'เครื่องมือ JSON ↔ CSV Converter ของเราเติม UTF-8 BOM ให้อัตโนมัติและ Flatten Nested Object ให้พร้อมเปิดใน Excel หรือนำเข้า Google Sheets ได้ทันทีโดยไม่ต้องส่งไฟล์ลูกค้าขึ้นเซิร์ฟเวอร์'
        ]
      },
      {
        heading: 'ต่อยอดจากไฟล์ JSON ตัวอย่างสู่ระบบดึงข้อมูลอัตโนมัติ (Apify Cloud Actors)',
        points: [
          'วาง JSON จาก API เพื่อตรวจสอบ Syntax และสร้าง TypeScript Interface + Zod Schema ได้ทันทีในหน้า JSON to TypeScript',
          'หากต้องการดึงข้อมูลจริงจาก Shopify, Hacker News, Bluesky, Substack, Podcasts, Remote Jobs หรือข้อมูล Domain Contact + Tech Stack อัตโนมัติ สามารถใช้งาน 7 Apify Actors พร้อมรันบนคลาวด์ได้ทันที'
        ]
      }
    ],
    faqs: [
      {
        q: 'ข้อมูล JSON หรือ SQL ที่วางในเครื่องมือถูกส่งไปเก็บที่เซิร์ฟเวอร์หรือไม่?',
        a: 'ไม่ครับ โค้ดทั้งหมดทำงานใน JavaScript ภายในเบราว์เซอร์ของคุณ 100% เหมาะกับการจัดการ Payload ภายในองค์กรและข้อมูลลูกค้า'
      },
      {
        q: 'สามารถนำข้อมูลจาก Apify Actors มาแปลงเป็น Excel CSV ภาษาไทยด้วยเครื่องมือนี้ได้ไหม?',
        a: 'ได้ทันทีครับ เพียง Export ผลลัพธ์จาก Apify เป็น JSON แล้วนำมาวางในหน้า JSON ↔ CSV Converter เพื่อดาวน์โหลดเป็นไฟล์ .csv แบบ UTF-8 BOM ที่เปิดใน Excel ได้สมบูรณ์'
      }
    ]
  },
  {
    slug: 'jwt-decoding-and-api-security-debugging-guide',
    title: 'Offline JWT Decoding, Base64url UTF-8 & API Auth Security Checklist (2026)',
    shortTitle: 'JWT Decoding & Auth Security',
    category: 'Developer & Data',
    seoTitle: 'Decode JWT Tokens Offline Safely & API Auth Security Checklist | ClickMeDesign Tools',
    seoDescription:
      'Never paste live bearer tokens into server-logged debuggers. Inspect JWT headers, exp/iat timestamps, Base64url UTF-8 claims, and harden signup auth endpoints.',
    summary:
      'Debug JSON Web Tokens 100% locally in browser memory, validate exp/nbf Unix timestamps, and protect auth signups against disposable emails and spoofing.',
    relatedToolSlugs: ['jwt-decoder', 'timestamp-converter', 'uuid-password-generator', 'csp-header-generator'],
    promoTarget: 'mailcheck',
    sections: [
      {
        heading: 'Why Sensitive JWT Bearer Tokens Must Be Decoded Locally',
        points: [
          'Standard JWT payloads are Base64url-encoded JSON — anyone with access to server logs on a cloud JWT debugger can read active user claims, tenant IDs, and roles.',
          'Our JWT Decoder parses header, payload, UTF-8 text, and exp/iat/nbf Unix epochs strictly inside browser RAM with zero outbound network requests.',
          'Always verify alg against an explicit allowlist on your backend (never trust alg: none) and pair session tokens with strict CSP and HttpOnly Secure cookies.'
        ]
      },
      {
        heading: 'Hardening Auth & SaaS Signup Flows End-to-End',
        points: [
          'Generate cryptographically random API keys and RFC 9562 UUID v7 database identifiers locally using window.crypto.getRandomValues().',
          'Before issuing onboarding JWTs or magic links, screen signup emails against disposable burner domains, typos, and MX/SPF/DMARC validity with MailCheck Edge API.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Does decoding a JWT verify its cryptographic signature?',
        a: 'No — decoding Base64url reveals header and payload claims for debugging. Signature verification requires your HMAC secret or JWKS public key on your trusted backend or edge middleware.'
      },
      {
        q: 'How do I prevent fake accounts from abusing free API keys or JWT trial credits?',
        a: 'Validate every signup email with MailCheck Edge API on RapidAPI ($0 free tier) to block 200+ temporary email providers, catch common domain typos, and verify live MX records in <50ms.'
      }
    ]
  },
  {
    slug: 'thai-wcag-color-css-clamp-responsive-design-guide',
    title: 'คู่มือเช็กสี WCAG Contrast, ทำ Glassmorphism และคำนวณ PX เป็น REM / CSS Clamp (2026)',
    shortTitle: 'คู่มือสี WCAG & CSS Responsive ไทย',
    category: 'Design & CSS',
    seoTitle: 'เช็กสี WCAG Contrast, CSS Glassmorphism และแปลง PX เป็น REM / Clamp ฟรี | ClickMeDesign Tools',
    seoDescription:
      'เทคนิคออกแบบ UI ให้ตัวอักษรอ่านง่ายผ่านมาตรฐาน WCAG AA (4.5:1), สร้างเฉดสี Tailwind 50–950, ทำกระจก Glassmorphism และคำนวณ CSS clamp() แบบ Responsive ไม่ต้องใช้ Media Query',
    summary:
      'ยกระดับงานออกแบบ UI/Frontend: เช็กค่าความคมชัดสี WCAG, แปลง PX เป็น REM/Tailwind และสร้าง Fluid Typography ด้วย CSS clamp() บนเบราว์เซอร์ฟรี',
    relatedToolSlugs: ['wcag-color-contrast', 'css-generator', 'px-rem-tailwind-converter', 'aspect-ratio-calculator'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'มาตรฐานสี WCAG 2.1 และการปรับสีปุ่ม CTA ให้เพิ่ม Conversion',
        points: [
          'ข้อความปกติต้องมีอัตรา Contrast อย่างน้อย 4.5:1 (AA) และ 7.0:1 (AAA) ส่วนหัวข้อใหญ่ >= 18pt หรือเส้นขอบปุ่มต้องได้อย่างน้อย 3.0:1',
          'ใช้ปุ่ม Auto-Fix ในเครื่องมือ WCAG Contrast ของเราเพื่อปรับความสว่าง/มืดของสีแบรนด์โดยคงโทนสีเดิม และสร้างชุดสี Tailwind 50–950 พร้อมใช้งานในคลิกเดียว'
        ]
      },
      {
        heading: 'Responsive Spacing ด้วย PX/REM และ Fluid CSS clamp()',
        points: [
          'ใช้หน่วย rem (อิง root 16px) แทน px สำหรับขนาดฟอนต์และระยะห่าง เพื่อให้รองรับการซูมหน้าจอและการตั้งค่าขนาดอักษรของมือถือผู้ใช้',
          'สร้างสูตร clamp(min, preferred, max) เพื่อปรับขนาดหัวข้อ H1 ระหว่างจอมือถือ 375px และจอเดสก์ท็อป 1280px อย่างลื่นไหลโดยไม่ต้องเขียน Media Query ซ้ำซ้อน'
        ]
      }
    ],
    faqs: [
      {
        q: 'ทำไมสีขาวบนปุ่มสีเขียวมรกต (#10b981) ถึงไม่ผ่าน WCAG AA?',
        a: 'เพราะสี #10b981 มีความสว่างสูง เมื่อวางตัวอักษรสีขาวจะได้ Contrast ประมาณ 2.5:1 ซึ่งต่ำกว่าเกณฑ์ 4.5:1 แนะนำให้ใช้ตัวอักษรเข้ม (#032217) หรือปรับสีพื้นหลังเป็น #047857'
      },
      {
        q: 'สามารถวิเคราะห์ Tech Stack และสี/โครงสร้างเว็บคู่แข่งแบบอัตโนมัติได้ไหม?',
        a: 'ได้ครับ ใช้ CleanPage Edge API บน RapidAPI (มี Free Tier) เพื่อดึง Metadata, โครงสร้างหัวข้อ และ Tech Stack ของหน้าเว็บใดก็ได้ในไม่กี่มิลลิวินาที'
      }
    ]
  },
  {
    slug: 'cloudflare-cron-triggers-and-utc-timestamp-guide',
    title: 'Cloudflare Workers Cron Triggers & Unix Epoch Timestamp Cheat Sheet (2026)',
    shortTitle: 'Cloudflare Cron & Timestamp Guide',
    category: 'Developer & Data',
    seoTitle: 'Cloudflare Workers Cron Syntax, Next Runs & Unix Epoch Timestamp Guide | ClickMeDesign Tools',
    seoDescription:
      'Write bug-free 5-field cron schedules for Cloudflare Workers, Linux crontab, and GitHub Actions in UTC, and convert 10-digit vs 13-digit Unix timestamps cleanly.',
    summary:
      'Avoid timezone off-by-one bugs in scheduled jobs: validate 5-field UTC cron expressions, inspect the next 5 execution timestamps, and convert seconds vs milliseconds.',
    relatedToolSlugs: ['cron-generator', 'timestamp-converter', 'uuid-password-generator', 'json-typescript'],
    promoTarget: 'netintel',
    sections: [
      {
        heading: 'Cloudflare Workers & GitHub Actions Cron Rules (UTC Only)',
        points: [
          'Both Cloudflare Workers Cron Triggers and GitHub Actions scheduled workflows always evaluate 5-field expressions in UTC—for Bangkok (UTC+7), 10:00 AM ICT equals 03:00 UTC (0 3 * * *).',
          'Standard 5-field order is: minute (0-59), hour (0-23), day-of-month (1-31), month (1-12), weekday (0-6, Sunday=0). Preview the next 5 UTC runs in our Cron Generator before deploying.',
          'Avoid */1 * * * * unless strictly necessary; batch daily SEO/monitoring checks into staggered hourly or daily windows to reduce worker invocations and quota burn.'
        ]
      },
      {
        heading: 'Unix Epoch Seconds (10-digit) vs Milliseconds (13-digit)',
        points: [
          'JWT exp/iat claims and SQL UNIX_TIMESTAMP() use 10-digit seconds (~1797390000 in late 2026), while JavaScript Date.now() uses 13-digit milliseconds.',
          'Convert between Unix timestamps, ISO-8601 UTC strings, and Asia/Bangkok local time instantly inside our offline Timestamp Converter, or schedule automated RDAP/DNS uptime monitoring with NetIntel Edge API.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Why did my Cloudflare Cron Trigger run 7 hours late in Thailand?',
        a: 'Cloudflare Cron Triggers always run in Coordinated Universal Time (UTC), not local ICT (+07:00). Subtract 7 hours from your desired Bangkok hour when writing the cron expression.'
      },
      {
        q: 'How can scheduled cron jobs monitor domain expiry or DNS drift automatically?',
        a: 'Pair a daily Cloudflare Worker or n8n cron with NetIntel Edge API (/v1/domain-intel) to track daysUntilExpiry, registrar changes, and DNS records in structured JSON.'
      }
    ]
  },
  {
    slug: 'thai-email-validation-whois-dns-api-guide',
    title: 'วิธีเช็กอีเมลปลอม (Disposable Email), ตรวจ MX/SPF/DMARC และดู RDAP WHOIS อัตโนมัติ (2026)',
    shortTitle: 'คู่มือเช็กอีเมล & RDAP WHOIS API ไทย',
    category: 'Developer & Data',
    seoTitle: 'วิธีบล็อกอีเมลปลอม ตรวจ MX/SPF/DMARC และเช็กโดเมน RDAP WHOIS ผ่าน Edge API | ClickMeDesign Tools',
    seoDescription:
      'ป้องกันสแปมสมัครสมาชิกและอีเมลเด้ง (Bounce) ด้วยการกรองโดเมนชั่วคราว 200+ รายชื่อ ตรวจค่า MX/SPF/DMARC และดึงข้อมูล RDAP WHOIS + DNS ครบทุก Record ในเสี้ยววินาที',
    summary:
      'รวมวิธีป้องกันบัญชีปลอมในระบบ SaaS/E-commerce และตรวจสอบความน่าเชื่อถือโดเมนคู่ค้าผ่าน MailCheck และ NetIntel Edge API บน RapidAPI (เริ่มต้นฟรี)',
    relatedToolSlugs: ['regex-tester', 'csp-header-generator', 'url-slug-parser', 'jwt-decoder'],
    promoTarget: 'mailcheck',
    sections: [
      {
        heading: 'ทำไมการเช็ก Email ด้วย Regex อย่างเดียวถึงเอาไม่อยู่',
        points: [
          'Regex ตรวจได้แค่รูปแบบตัวอักษร (@ และ .) แต่ไม่สามารถรู้ได้ว่าโดเมนนั้นเป็นอีเมลใช้แล้วทิ้ง (เช่น Mailinator), พิมพ์ผิดจาก @gmail.com เป็น @gmial.com หรือไม่มี MX Record รับเมลจริง',
          'การส่งอีเมลไปยังที่อยู่ปลอมทำให้ Bounce Rate พุ่งเกินเกณฑ์และเสี่ยงทำให้โดเมนส่งเมลหลักของบริษัทติด Blacklist',
          'เชื่อมต่อ MailCheck Edge API (RapidAPI $0 Free Tier) เพื่อตรวจ Syntax, คำแนะนำคำผิด (didYouMean), รายชื่อ Disposable 200+ โดเมน และเกรดความปลอดภัย MX/SPF/DMARC ได้ใน <50ms'
        ]
      },
      {
        heading: 'เช็กอายุโดเมน, Registrar และ DNS ครบทุก Record ผ่าน NetIntel RDAP API',
        points: [
          'ก่อนอนุมัติพาร์ทเนอร์ B2B หรือย้ายระบบ DNS ให้ตรวจอายุโดเมน (domainAgeDays), วันหมดอายุ และ DNSSEC ผ่านโปรโตคอล IANA RDAP ที่ให้ JSON มาตรฐานแทน WHOIS ข้อความดิบแบบเดิม',
          'เรียกใช้งานได้ทั้งใน n8n, Node.js, Python หรือเชื่อมเข้า Claude/Cursor ผ่าน Edge Intel MCP Server ได้ใน 10 วินาที'
        ]
      }
    ],
    faqs: [
      {
        q: 'สามารถทดลองใช้ MailCheck และ NetIntel Edge API ฟรีได้ไหม?',
        a: 'ได้ครับ ทั้ง CleanPage, MailCheck และ NetIntel มีแพ็กเกจ $0 Basic Free Tier บน RapidAPI ให้ทดสอบผ่าน curl, n8n หรือโค้ดจริงได้ทันทีก่อนอัปเกรดเป็น Pro ($9/เดือน)'
      },
      {
        q: 'มีวิธีเรียก API ทั้ง 3 ตัวจากใน Claude Desktop หรือ Cursor โดยตรงไหม?',
        a: 'มีครับ สามารถติดตั้ง MCP Server (github:bugkerb/edge-intel-mcp) แล้วใส่ RAPIDAPI_KEY เพื่อสั่งให้ AI Agent ดึง Markdown, ตรวจอีเมล และเช็ก WHOIS/DNS ได้อัตโนมัติ'
      }
    ]
  },
  {
    slug: 'tinypng-and-realfavicongenerator-privacy-alternative',
    title: 'Zero-Upload Alternative to TinyPNG, RealFaviconGenerator & SVGOMG (2026)',
    shortTitle: 'TinyPNG & Favicon Zero-Upload Alt',
    category: 'Images & Media',
    seoTitle: 'Zero-Upload Alternative to TinyPNG, RealFaviconGenerator & SVGOMG | ClickMeDesign Tools',
    seoDescription:
      'Compress PNG/JPEG to WebP with batch ZIP, build real multi-size .ico favicons, and optimize SVG markup into React JSX 100% locally in your browser without file uploads.',
    summary:
      'Keep unreleased UI mocks, client logos, and product photos off third-party compression queues with instant client-side WebP, .ico, and SVG optimization.',
    relatedToolSlugs: ['image-compressor', 'favicon-generator', 'svg-optimizer', 'aspect-ratio-calculator'],
    promoTarget: 'cleanpage',
    sections: [
      {
        heading: 'Why Privacy-First Teams Switch to Client-Side Media Tools',
        points: [
          'Server-side compressors require uploading confidential client assets and strip away control when batch quotas hit daily paywalls.',
          'Our HTML5 Canvas Image Compressor converts PNG/JPEG to WebP locally, strips camera EXIF/GPS metadata automatically, and packs a zero-dependency ZIP archive right in RAM.',
          'Our Favicon Maker packs genuine multi-resolution binary favicon.ico (16x16, 32x32, 48x48) plus 180px Apple Touch & 512px PWA PNGs without round-tripping servers.'
        ]
      },
      {
        heading: 'Shipping Fast Static Sites Without Image Bottlenecks',
        points: [
          'Minify SVG icons from Figma/Illustrator into inline CSS Data-URIs or clean React JSX components in one click.',
          'After deploying optimized assets to Cloudflare Pages or Hostinger, verify live OpenGraph image rendering and metadata across URLs using CleanPage Edge API.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Is there a 20-image cap or file-size upload limit like server compressors?',
        a: 'No server limits or watermarks apply—images never leave your browser, so batch processing runs as fast as your device CPU/GPU.'
      },
      {
        q: 'Does the Favicon Generator produce a real .ico binary or just a renamed PNG?',
        a: 'It constructs a genuine binary ICONDIR header containing 16x16, 32x32, and 48x48 PNG frames inside favicon.ico alongside site.webmanifest and HTML <link> tags.'
      }
    ]
  },
  {
    slug: 'thai-qr-code-svg-free-no-expiry-line-oa-business',
    title: 'วิธีสร้าง QR Code ฟรี ไม่มีวันหมดอายุ (SVG/PNG) สำหรับร้านค้า, LINE OA และ GA4 UTM (2026)',
    shortTitle: 'สร้าง QR Code ฟรี ไม่มีวันหมดอายุ',
    category: 'SEO & Meta',
    seoTitle: 'สร้าง QR Code ฟรี ไม่มีวันหมดอายุ ไฟล์ SVG/PNG คมชัด สำหรับ LINE OA & GA4 | ClickMeDesign Tools',
    seoDescription:
      'วิธีสร้าง QR Code แบบ Static Direct Encode ที่ไม่มีวันหมดอายุและไม่ติดโฆษณาคั่น พร้อมติดแท็ก UTM วัดยอดขายใน GA4 และส่งออกเป็นไฟล์ SVG/PNG ความละเอียดสูงสำหรับงานพิมพ์',
    summary:
      'หมดปัญหา QR Code หมดอายุหรือโดนบังคับจ่ายรายเดือน: สร้าง Static QR Code คมชัดระดับ Vector SVG พร้อมแท็ก UTM สำหรับป้ายหน้าร้านและ LINE OA ฟรี 100%',
    relatedToolSlugs: ['qr-utm-builder', 'url-slug-parser', 'og-meta-generator', 'aspect-ratio-calculator'],
    promoTarget: 'apify',
    sections: [
      {
        heading: 'ทำไมเว็บสร้าง QR Code ฟรีหลายเจ้าถึงใช้ไปแล้ว "ลิงก์หมดอายุ"',
        points: [
          'เว็บที่ให้ "Dynamic QR Code" มักจะย่อลิงก์ผ่านโดเมนกลางของเขา เมื่อครบ 14 วันหรือเกินโควตาสแกน ลิงก์หน้าร้านหรือเมนูอาหารของคุณจะถูกปิดจนกว่าจะจ่ายเงินรายเดือน',
          'เครื่องมือ QR & UTM Builder ของเราเข้ารหัส URL ปลายทางลงในภาพ QR โดยตรง (ISO/IEC 18004) จึงไม่มีวันหมดอายุ ไม่มีตัวกลางคอยดักข้อมูล และสแกนติดไวกว่าเดิม'
        ]
      },
      {
        heading: 'เคล็ดลับติด UTM สำหรับหน้าร้าน LINE OA และงานพิมพ์ขนาดใหญ่',
        points: [
          'ติดแท็ก utm_source=standee, utm_medium=offline, utm_campaign=promo_2026 ก่อนสร้าง QR เพื่อแยกยอดเข้าเว็บจากป้ายหน้าร้านใน Google Analytics 4 ได้แม่นยำ',
          'ดาวน์โหลดเป็นไฟล์ .SVG สำหรับส่งโรงพิมพ์ป้ายไวนิลหรือสติกเกอร์ (ขยายใหญ่แค่ไหนก็ไม่แตก) หรือ .PNG สำหรับโพสต์ลง Facebook/LINE OA'
        ]
      }
    ],
    faqs: [
      {
        q: 'QR Code ที่สร้างจากที่นี่จะหมดอายุไหมถ้าเปิดใช้งานไปหลายปี?',
        a: 'ไม่มีวันหมดอายุตราบใดที่ URL เว็บไซต์ปลายทางของคุณยังออนไลน์อยู่ เพราะข้อมูลถูกฝังในรูปแบบ Static QR Code โดยตรง ไม่ผ่านเซิร์ฟเวอร์ย่อลิงก์ใดๆ'
      },
      {
        q: 'หากต้องการดึงข้อมูลคู่แข่งหรือติดตามราคาสินค้า Shopify/E-commerce อัตโนมัติทำอย่างไร?',
        a: 'สามารถใช้งาน 7 Apify Cloud Actors ของเราสำหรับดึงข้อมูล Shopify, Domain Contacts และแหล่งข่าวเทคอัตโนมัติ แล้วนำผลลัพธ์ JSON มาแปลงเป็น Excel CSV ในเว็บนี้ได้ทันที'
      }
    ]
  }
];

export function getGuideBySlug(slug) {
  return GUIDES.find((g) => g.slug === slug);
}
