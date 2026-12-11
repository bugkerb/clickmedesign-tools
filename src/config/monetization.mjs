import { SITE } from './site.mjs';

/**
 * Centralized Monetization Configuration
 * ---------------------------------------------------------------------------
 * Update IDs/URLs here once ad networks or affiliate programs are approved.
 * All ad containers reserve explicit min-height to maintain 0.00 CLS.
 */
export const MONETIZATION = {
  ads: {
    provider: 'placeholder', // Switch to 'ethicalads' | 'carbon' | 'adsense'
    ethicalAds: {
      publisherId: '', // e.g. 'clickmedesign-tools'
      keywords: 'webdev|frontend|design|seo|css|javascript'
    },
    carbon: {
      serveId: '', // e.g. 'CKYIK23L'
      placement: 'toolsclickmedesigncom'
    },
    adsense: {
      clientId: '', // e.g. 'ca-pub-XXXXXXXXXXXXXXXX'
      slotBannerId: '',
      slotSidebarId: ''
    }
  },

  /**
   * High-converting SaaS & Hosting Affiliate Stack (replace `url` with tracking links after approval).
   * Tagged with rel="sponsored noopener noreferrer".
   */
  affiliates: [
    {
      id: 'hostinger-cloud',
      name: 'Hostinger Cloud & Web Hosting',
      category: 'Hosting • High Commission',
      pitch: 'NVMe SSD hosting + free domain & SSL for launching static or WordPress client sites fast.',
      cta: 'Check Hosting Plans',
      url: 'https://www.hostinger.com/?utm_source=tools.clickmedesign.com&utm_medium=affiliate-slot',
      badge: 'Up to 60% Partner Tier',
      relevantCategories: ['SEO & Meta', 'Images & Media', 'Developer & Data']
    },
    {
      id: 'namecheap-domains',
      name: 'Namecheap Domains & SSL',
      category: 'Domains • Recurring',
      pitch: 'Register clean .com / .dev / .ai domains with free lifetime Whois privacy and fast DNS.',
      cta: 'Search Domains',
      url: 'https://www.namecheap.com/?utm_source=tools.clickmedesign.com&utm_medium=affiliate-slot',
      badge: 'Free WhoisGuard',
      relevantCategories: ['SEO & Meta', 'Developer & Data']
    },
    {
      id: 'framer-design',
      name: 'Framer Sites & Design-to-Web',
      category: 'Design SaaS • 50% RevShare',
      pitch: 'Ship responsive marketing pages with built-in CMS, animations, and edge hosting directly from design.',
      cta: 'Start Free with Framer',
      url: 'https://www.framer.com/?utm_source=tools.clickmedesign.com&utm_medium=affiliate-slot',
      badge: 'Free Tier Available',
      relevantCategories: ['Design & CSS', 'Images & Media']
    },
    {
      id: 'digitalocean-cloud',
      name: 'DigitalOcean Droplets & App Platform',
      category: 'Cloud Infra • $200 Credit',
      pitch: 'Deploy Node.js APIs, containers, and managed Postgres databases with predictable developer pricing.',
      cta: 'Claim Developer Credit',
      url: 'https://www.digitalocean.com/?utm_source=tools.clickmedesign.com&utm_medium=affiliate-slot',
      badge: 'Developer Favorite',
      relevantCategories: ['Developer & Data', 'Design & CSS']
    }
  ]
};

export function getContextualPortfolioPromo(promoTarget, toolSlug) {
  const target = SITE.portfolio[promoTarget] || SITE.portfolio.cleanpage;
  return {
    ...target,
    href: `${target.utmBase}&utm_campaign=${encodeURIComponent(toolSlug)}`
  };
}

export function getSecondaryPortfolioPromo(promoTarget, toolSlug) {
  const fallbackKey = promoTarget === 'apify' ? 'cleanpage' : 'apify';
  const target = SITE.portfolio[fallbackKey];
  return {
    ...target,
    href: `${target.utmBase}&utm_campaign=slot_${encodeURIComponent(toolSlug)}`
  };
}

export function getAffiliatesForCategory(category) {
  const matched = MONETIZATION.affiliates.filter((item) =>
    item.relevantCategories.includes(category)
  );
  return (matched.length >= 2 ? matched : MONETIZATION.affiliates).slice(0, 3);
}
