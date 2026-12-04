'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { SPLASH_STORAGE_KEY } from '@/data/signature';

export type SplashPhase = 'idle' | 'playing' | 'exiting' | 'done';

interface UseSplashScreenResult {
  readonly phase: SplashPhase;
  readonly prefersReducedMotion: boolean;
  readonly beginExit: () => void;
  readonly finishSplash: () => void;
  readonly replaySplash: () => void;
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function readSessionSeen(): boolean {
  try {
    return window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeSessionSeen(): void {
  try {
    window.sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
  } catch {
    // Ignore storage failures (private browsing / restricted storage).
  }
}

function shouldAutoPlaySplash(): boolean {
  const isDev = process.env.NODE_ENV === 'development';
  const hasDevReplayParam =
    isDev && new URLSearchParams(window.location.search).get('splash') === '1';
  return hasDevReplayParam || !readSessionSeen();
}

function clearPreHydrationMask(): void {
  document.documentElement.removeAttribute('data-splash');
}

/**
 * Manages session-scoped splash screen playback, reduced-motion detection,
 * fail-safe completion, and a development-only replay trigger.
 */
export function useSplashScreen(): UseSplashScreenResult {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const [overridePhase, setOverridePhase] = useState<SplashPhase | null>(null);

  const phase: SplashPhase = !isHydrated
    ? 'idle'
    : overridePhase !== null
      ? overridePhase
      : shouldAutoPlaySplash()
        ? 'playing'
        : 'done';

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    clearPreHydrationMask();
    if (phase === 'done') {
      document.documentElement.dataset.splashState = 'done';
      window.dispatchEvent(new CustomEvent('raina:splash-reveal', { detail: { immediate: true } }));
    } else if (phase === 'playing') {
      document.documentElement.dataset.splashState = 'playing';
    }
  }, [isHydrated, phase]);

  const beginExit = useCallback(() => {
    writeSessionSeen();
    document.documentElement.dataset.splashState = 'revealing';
    setOverridePhase((current) =>
      current === 'exiting' || current === 'done' ? current : 'exiting'
    );
  }, []);

  const finishSplash = useCallback(() => {
    writeSessionSeen();
    clearPreHydrationMask();
    document.documentElement.dataset.splashState = 'done';
    window.dispatchEvent(new CustomEvent('raina:splash-reveal', { detail: { immediate: true } }));
    setOverridePhase('done');
  }, []);

  const replaySplash = useCallback(() => {
    if (process.env.NODE_ENV !== 'development') {
      return;
    }
    try {
      window.sessionStorage.removeItem(SPLASH_STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
    setOverridePhase('playing');
  }, []);

  // Fail-safe guard so the splash can never permanently block access to the portfolio.
  useEffect(() => {
    if (phase !== 'playing' && phase !== 'exiting') {
      return;
    }

    const safetyTimeout = window.setTimeout(() => {
      finishSplash();
    }, 6000);

    return () => {
      window.clearTimeout(safetyTimeout);
    };
  }, [phase, finishSplash]);

  return {
    phase,
    prefersReducedMotion,
    beginExit,
    finishSplash,
    replaySplash,
  };
}
