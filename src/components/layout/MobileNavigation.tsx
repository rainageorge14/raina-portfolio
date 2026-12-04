'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SignatureMark } from '@/components/ui/SignatureMark';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { NAV_LINKS, RESUME_CONFIG, SOCIAL_LINKS, type SocialLinkItem } from '@/data/navigation';

/**
 * Accessible mobile navigation drawer backed by a native modal <dialog>.
 * Handles focus trapping, Escape dismissal, backdrop click, and scroll containment natively.
 */
export function MobileNavigation() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }
    dialog.showModal();
    setIsOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      return;
    }
    dialog.close();
    setIsOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const handleClose = () => {
      setIsOpen(false);
    };

    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  const activeSocialLinks = SOCIAL_LINKS.filter(
    (item): item is SocialLinkItem & { href: string } => item.href !== null
  );

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={openMenu}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-dialog"
        aria-label="Open navigation menu"
        className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-sm border border-border-subtle bg-transparent p-2 text-foreground transition-colors hover:border-border-strong"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-navigation-dialog"
        aria-label="Mobile navigation"
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMenu();
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overscroll-contain border-0 bg-ivory p-0 text-foreground backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-near-black/45"
      >
        <div className="container-wide flex min-h-dvh flex-col justify-between py-6">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <a
              href="#top"
              onClick={closeMenu}
              aria-label="Raina George — Back to top"
              className="inline-flex items-center text-foreground"
            >
              <SignatureMark className="h-9 w-auto" />
            </a>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-sm border border-border-subtle p-2 text-foreground transition-colors hover:border-border-strong"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="my-auto py-8">
            <ul className="space-y-5">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block py-1 font-display text-4xl font-medium tracking-tight text-foreground transition-colors hover:text-coral"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
            {RESUME_CONFIG.available ? (
              <a
                href={RESUME_CONFIG.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.1em] text-foreground uppercase underline decoration-border-strong underline-offset-4"
              >
                <span>{RESUME_CONFIG.label}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                aria-disabled="true"
                aria-label={`${RESUME_CONFIG.label} — ${RESUME_CONFIG.unavailableNote}`}
                onClick={(event) => event.preventDefault()}
                className="inline-flex cursor-not-allowed items-center gap-2 font-mono text-xs tracking-[0.1em] text-foreground-secondary uppercase opacity-75"
              >
                <span>{RESUME_CONFIG.label}</span>
                <span className="rounded-sm border border-border-subtle px-1.5 py-0.5 text-[10px] tracking-[0.06em]">
                  Soon
                </span>
              </button>
            )}

            <div className="flex items-center gap-3">
              {activeSocialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile (opens in new tab)`}
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-sm text-foreground-secondary transition-colors hover:text-foreground"
                >
                  <SocialIcon id={social.id} className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
