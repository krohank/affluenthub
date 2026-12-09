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
