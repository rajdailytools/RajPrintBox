export const SITE_CONFIG = {
  name: 'RajPrintBox',
  tagline: 'Smart Printing Tools. Made Simple.',
  domain: 'https://rajprintbox.tools',
  founder: 'Raj Singh',
  parentBrand: 'RajToolBox Network',
  copyrightYear: 2026,
  // Set VITE_CONTACT_EMAIL in environment variables when configuring a live inbox.
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '',
  defaultTitle: 'RajPrintBox — Smart Printing Tools & Print Calculators',
  defaultDescription:
    'Free online printing calculators for paper sizes, DPI, GSM, bleed, margins, print costs, ink coverage, booklets, and label layouts. Smart printing tools made simple.',
} as const;

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.domain}${normalized === '/' ? '/' : normalized.replace(/\/$/, '')}`;
}
