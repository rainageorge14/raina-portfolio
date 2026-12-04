import { ArrowUpRight } from 'lucide-react';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { BrandMonogram } from '@/components/ui/BrandMonogram';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { NAV_LINKS, RESUME_CONFIG, SOCIAL_LINKS, type SocialLinkItem } from '@/data/navigation';

/**
 * Editorial top navigation bar featuring the RG. monogram,
 * centralized section anchors, Resume status control, and verified social icons.
 */
export function Navbar() {
  const activeSocialLinks = SOCIAL_LINKS.filter(
    (item): item is SocialLinkItem & { href: string } => item.href !== null
  );

  return (
    <header
      data-hero-nav
      className="sticky top-0 z-30 border-b border-border-subtle/80 bg-ivory/92 backdrop-blur-[2px]"
    >
      <div className="container-wide flex h-18 items-center justify-between gap-6 sm:h-20">
        <a
          href="#top"
          aria-label="Raina George — Home"
          className="group inline-flex shrink-0 items-center rounded-sm py-1"
        >
          <BrandMonogram />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="relative py-1.5 font-sans text-sm tracking-[0.02em] text-foreground-secondary transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 motion-reduce:after:transition-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden items-center gap-4 md:flex">
            {RESUME_CONFIG.available ? (
              <a
                href={RESUME_CONFIG.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.08em] text-foreground uppercase underline decoration-border-strong underline-offset-4 transition-colors hover:text-coral hover:decoration-coral"
              >
                <span>{RESUME_CONFIG.label}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                aria-disabled="true"
                aria-label={`${RESUME_CONFIG.label} — ${RESUME_CONFIG.unavailableNote}`}
                className="inline-flex cursor-not-allowed items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-foreground-secondary uppercase opacity-75"
              >
                <span>{RESUME_CONFIG.label}</span>
                <span className="rounded-sm border border-border-subtle px-1.5 py-0.5 text-[10px] tracking-[0.06em]">
                  Soon
                </span>
              </button>
            )}

            <span aria-hidden="true" className="h-4 w-px bg-border-subtle" />

            {activeSocialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} profile (opens in new tab)`}
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-sm text-foreground-secondary transition-colors hover:text-foreground"
              >
                <SocialIcon id={social.id} className="size-[18px]" />
              </a>
            ))}
          </div>

          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
