'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useCallback, useEffect, useRef } from 'react';
import { SignatureAnimation } from '@/components/animations/SignatureAnimation';
import { useSplashScreen } from '@/hooks/useSplashScreen';

gsap.registerPlugin(useGSAP);

/**
 * Fullscreen black-and-white handwritten signature splash overlay.
 * Plays once per browser session, respects prefers-reduced-motion,
 * provides an accessible skip action, and removes itself cleanly on exit.
 */
export function SignatureSplash() {
  const { phase, prefersReducedMotion, beginExit, finishSplash, replaySplash } = useSplashScreen();

  const overlayRef = useRef<HTMLDivElement>(null);
  const signatureWrapRef = useRef<HTMLDivElement>(null);
  const skippedRef = useRef<boolean>(false);

  const isOverlayMounted = phase === 'playing' || phase === 'exiting';

  const handleSkip = useCallback(() => {
    if (phase !== 'playing') {
      return;
    }
    skippedRef.current = true;
    beginExit();
  }, [phase, beginExit]);

  const handleReplay = useCallback(() => {
    skippedRef.current = false;
    replaySplash();
  }, [replaySplash]);

  // Keep background application content non-interactive while the splash is mounted,
  // and allow Escape to skip the introduction immediately.
  useEffect(() => {
    if (!isOverlayMounted) {
      return;
    }

    const appShell = document.getElementById('app-shell');
    if (appShell) {
      appShell.inert = true;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (appShell) {
        appShell.inert = false;
      }
    };
  }, [isOverlayMounted, handleSkip]);

  // 3.2 - 4.0s: Smooth cinematic fade into the warm ivory homepage.
  useGSAP(
    () => {
      if (phase !== 'exiting') {
        return;
      }

      const overlay = overlayRef.current;
      const signatureWrap = signatureWrapRef.current;

      if (!overlay) {
        finishSplash();
        return;
      }

      const isFastExit = skippedRef.current || prefersReducedMotion;
      window.dispatchEvent(
        new CustomEvent('raina:splash-reveal', { detail: { immediate: isFastExit } })
      );
      const tl = gsap.timeline({
        onComplete: () => {
          finishSplash();
        },
      });

      if (signatureWrap && !prefersReducedMotion) {
        tl.to(
          signatureWrap,
          {
            opacity: 0,
            scale: 0.985,
            duration: isFastExit ? 0.2 : 0.45,
            ease: 'power2.inOut',
          },
          0
        );
      }

      tl.to(
        overlay,
        {
          opacity: 0,
          duration: isFastExit ? 0.22 : 0.75,
          ease: 'power2.inOut',
        },
        isFastExit ? 0 : 0.1
      );

      return () => {
        tl.kill();
      };
    },
    { scope: overlayRef, dependencies: [phase, prefersReducedMotion, finishSplash] }
  );

  return (
    <>
      {isOverlayMounted && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Raina George signature introduction"
          className="fixed inset-0 z-50 flex touch-none items-center justify-center overscroll-contain bg-near-black px-6 py-10"
        >
          <div ref={signatureWrapRef} className="flex w-full items-center justify-center">
            <SignatureAnimation
              prefersReducedMotion={prefersReducedMotion}
              isExiting={phase === 'exiting'}
              onDrawingComplete={beginExit}
            />
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="fixed right-6 bottom-6 min-h-9 min-w-14 cursor-pointer rounded-sm px-3 py-1.5 font-mono text-xs tracking-[0.14em] text-white/60 uppercase transition-colors hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Skip
          </button>
        </div>
      )}

      {process.env.NODE_ENV === 'development' && phase === 'done' && (
        <button
          type="button"
          onClick={handleReplay}
          className="fixed right-4 bottom-4 z-40 cursor-pointer rounded-sm border border-border-strong bg-surface/90 px-3 py-1.5 font-mono text-xs tracking-[0.08em] text-foreground-secondary uppercase transition-colors hover:border-foreground hover:text-foreground"
        >
          Replay splash
        </button>
      )}
    </>
  );
}
