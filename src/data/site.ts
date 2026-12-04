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
    expectedPath: 'public/branding/signature.svg',
    purpose: 'Opening black-and-white splash animation (capital R with George and underline).',
  },
  {
    id: 'hero-portrait',
    label: 'Split Portrait Artwork',
    expectedPath: 'public/images/portrait/hero-portrait.webp',
    purpose: 'Central split portrait connecting artistic design and monochrome engineering sides.',
  },
  {
    id: 'resume-pdf',
    label: 'Resume PDF',
    expectedPath: 'public/documents/resume.pdf',
    purpose: 'Downloadable Resume document linked from the primary navigation.',
  },
];
