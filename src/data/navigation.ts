export interface NavLinkItem {
  readonly id: 'about' | 'work' | 'playground' | 'contact';
  readonly label: string;
  readonly href: `#${string}`;
}

export interface SocialLinkItem {
  readonly id: 'github' | 'linkedin';
  readonly label: string;
  /** Set to null when a verified destination URL is not yet available. */
  readonly href: string | null;
}

export interface ResumeConfig {
  readonly label: string;
  readonly href: string;
  readonly available: boolean;
  readonly unavailableNote: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'playground', label: 'Playground', href: '#playground' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const RESUME_CONFIG: ResumeConfig = {
  label: 'Resume',
  href: '/documents/resume.pdf',
  available: false,
  unavailableNote: 'Resume coming soon',
};

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/rainageorge14',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    // Temporarily omitted until verified LinkedIn URL is provided.
    href: null,
  },
];
