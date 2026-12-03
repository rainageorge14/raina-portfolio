import type { PlannedAsset, SiteIdentity } from '@/types/site';

export const SITE_IDENTITY: SiteIdentity = {
  name: 'Raina George',
  roleLine: 'Designer × Developer',
  philosophy: 'Building things that matter.',
  statusLabel: 'Portfolio under development',
  description:
    'Portfolio of Raina George — aspiring full-stack developer with a strong focus on UI/UX design and creative development.',
  locale: 'en_US',
};

/**
 * Expected original media assets to be supplied in later phases.
 * Kept as metadata only so no placeholder images or synthetic SVG paths are fabricated.
 */
export const PLANNED_ASSETS: readonly PlannedAsset[] = [
  {
    id: 'signature-svg',
    label: 'Handwritten Signature Vector',
    expectedPath: 'public/branding/signature-r-george.svg',
    purpose: 'Opening black-and-white splash animation (capital R with George and underline).',
  },
  {
    id: 'portrait-designer',
    label: 'Designer Side Portrait',
    expectedPath: 'public/images/portrait/portrait-designer.webp',
    purpose: 'Split-portrait hero left/creative half representing UI/UX design.',
  },
  {
    id: 'portrait-developer',
    label: 'Developer Side Portrait',
    expectedPath: 'public/images/portrait/portrait-developer.webp',
    purpose: 'Split-portrait hero right/engineering half representing full-stack development.',
  },
];
