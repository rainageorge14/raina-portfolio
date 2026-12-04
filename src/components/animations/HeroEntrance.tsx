'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { type ReactNode, useRef } from 'react';
import { SPLASH_STORAGE_KEY } from '@/data/signature';

gsap.registerPlugin(useGSAP);

interface HeroEntranceProps {
  readonly children: ReactNode;
}

/**
 * Coordinates the homepage entrance sequence with the handwritten signature splash screen.
 * Keeps all elements visible by default when JavaScript is unavailable or reduced motion is enabled.
 */
export function HeroEntrance({ children }: HeroEntranceProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) {
        return;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const nav = root.querySelector<HTMLElement>('[data-hero-nav]');
      const portrait = root.querySelector<HTMLElement>('[data-hero-portrait]');
      const designerHeading = root.querySelector<HTMLElement>('[data-hero-designer-heading]');
      const coderHeading = root.querySelector<HTMLElement>('[data-hero-coder-heading]');
      const supporting = root.querySelectorAll<HTMLElement>('[data-hero-supporting]');
      const scrollCue = root.querySelector<HTMLElement>('[data-hero-scroll]');

      const animatedTargets = [
        nav,
        portrait,
        designerHeading,
        coderHeading,
        ...Array.from(supporting),
        scrollCue,
      ].filter((el): el is HTMLElement => el !== null);

      if (animatedTargets.length === 0) {
        return;
      }

      let hasStarted = false;
      let fallbackTimer: number | null = null;
      let timeline: gsap.core.Timeline | null = null;

      // Initial concealed offsets are set only once GSAP is ready to reveal them.
      if (nav) gsap.set(nav, { autoAlpha: 0, y: -10 });
      if (portrait) gsap.set(portrait, { autoAlpha: 0, y: 18 });
      if (designerHeading) gsap.set(designerHeading, { autoAlpha: 0, x: -20 });
      if (coderHeading) gsap.set(coderHeading, { autoAlpha: 0, x: 20 });
      if (supporting.length > 0) gsap.set(supporting, { autoAlpha: 0, y: 10 });
      if (scrollCue) gsap.set(scrollCue, { autoAlpha: 0, y: 8 });

      const playEntrance = (delaySeconds: number) => {
        if (hasStarted) {
          return;
        }
        hasStarted = true;

        if (fallbackTimer !== null) {
          window.clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }

        timeline = gsap.timeline({
          delay: delaySeconds,
          defaults: { ease: 'power3.out' },
          onComplete: () => {
            gsap.set(animatedTargets, { clearProps: 'transform,opacity,visibility' });
          },
        });

        if (nav) {
          timeline.to(nav, { autoAlpha: 1, y: 0, duration: 0.5 }, 0);
        }

        if (portrait) {
          timeline.to(portrait, { autoAlpha: 1, y: 0, duration: 0.72 }, 0.1);
        }

        if (designerHeading) {
          timeline.to(designerHeading, { autoAlpha: 1, x: 0, duration: 0.62 }, 0.22);
        }

        if (coderHeading) {
          timeline.to(coderHeading, { autoAlpha: 1, x: 0, duration: 0.62 }, 0.28);
        }

        if (supporting.length > 0) {
          timeline.to(
            supporting,
            { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' },
            0.4
          );
        }

        if (scrollCue) {
          timeline.to(scrollCue, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.52);
        }
      };

      const splashState = document.documentElement.dataset.splashState;
      let sessionSeen = false;
      try {
        sessionSeen = window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === '1';
      } catch {
        sessionSeen = false;
      }

      const isDevSplashReplay =
        process.env.NODE_ENV === 'development' &&
        new URLSearchParams(window.location.search).get('splash') === '1';

      if (splashState === 'done' || (sessionSeen && !isDevSplashReplay)) {
        playEntrance(0.05);
      } else if (splashState === 'revealing') {
        playEntrance(0.25);
      }

      const handleSplashReveal = (event: Event) => {
        const customEvent = event as CustomEvent<{ immediate?: boolean }>;
        const delay = customEvent.detail?.immediate ? 0.05 : 0.28;
        playEntrance(delay);
      };

      window.addEventListener('raina:splash-reveal', handleSplashReveal);

      // Fail-safe so homepage elements are never left invisible if an event is missed.
      if (!hasStarted) {
        fallbackTimer = window.setTimeout(() => {
          playEntrance(0);
        }, 5200);
      }

      return () => {
        window.removeEventListener('raina:splash-reveal', handleSplashReveal);
        if (fallbackTimer !== null) {
          window.clearTimeout(fallbackTimer);
        }
        timeline?.kill();
        gsap.set(animatedTargets, { clearProps: 'transform,opacity,visibility' });
      };
    },
    { scope: rootRef }
  );

  return <div ref={rootRef}>{children}</div>;
}
