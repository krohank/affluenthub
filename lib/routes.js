/* The live address. Change this one line when the site moves to its own domain (sitemap, link previews, canonical links). */
export const SITE_URL = 'https://affluenthub.vercel.app';

/* Link-preview card (WhatsApp, LinkedIn, Facebook, X). Shared by the layout and every page, because a page that sets
   its own openGraph replaces the layout's whole openGraph object (Next.js merges metadata shallowly). */
export const SHARE_DESC = 'Strategy, creative, performance marketing and AI automation. Google, Meta and LinkedIn campaigns run by senior strategists, with live dashboards and every lead called within the hour.';
export const SHARE_IMAGE = { url: '/og.jpg', width: 1200, height: 630, alt: 'A lion carrying a Strategy sign with its cub in a sunlit jungle — Affluent Hub' };
export function shareFor(title, path) {
  return { type: 'website', siteName: 'Affluent Hub', locale: 'en_IN', url: path || '/', title: title, description: SHARE_DESC, images: [SHARE_IMAGE] };
}

/* Every page of the site, for static export and page titles. */
export const SERVICES = [
  ['strategy', 'Brand and growth strategy'],
  ['performance-marketing', 'Performance marketing'],
  ['ai-automation', 'AI automation'],
  ['creative', 'Creative and brand storytelling'],
  ['seo', 'SEO and organic growth'],
  ['social-media', 'Social media and community'],
  ['lead-generation', 'Lead generation'],
  ['ecommerce', 'E-commerce and D2C growth'],
  ['analytics', 'Data and analytics'],
  ['web-development', 'Websites and conversion'],
];

export const PAGES = [
  [],
  ['services'],
  ...SERVICES.map(([s]) => ['services', s]),
  ['work'],
  ['case-studies'],
  ['about'],
  ['insights'],
  ['contact'],
  ...SERVICES.map(([s]) => ['contact', s]),
  ['privacy'],
];

const TITLES = {
  '': 'Affluent Hub — Digital Marketing Agency for India and the Gulf',
  services: 'Services — Affluent Hub',
  work: 'Case studies — Affluent Hub',
  'case-studies': 'Case studies — Affluent Hub',
  about: 'About us — Affluent Hub',
  insights: 'Insights — Affluent Hub',
  contact: 'Contact — Affluent Hub',
  privacy: 'Privacy and terms — Affluent Hub',
};

export function titleFor(slug) {
  const p0 = (slug && slug[0]) || '';
  if (p0 === 'services' && slug[1]) {
    const hit = SERVICES.find(([s]) => s === slug[1]);
    if (hit) return hit[1] + ' — Affluent Hub';
  }
  return TITLES[p0] || TITLES[''];
}
