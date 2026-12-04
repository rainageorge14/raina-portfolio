'use client';

import { type RefObject, useEffect, useRef } from 'react';

export interface PointerPosition {
  /** Normalized horizontal offset from container center (-1 left to +1 right). */
  readonly x: number;
  /** Normalized vertical offset from container center (-1 top to +1 bottom). */
  readonly y: number;
  /** True while a fine mouse pointer is actively hovering inside the target. */
  readonly active: boolean;
}

interface UsePointerPositionOptions {
  readonly targetRef: RefObject<HTMLElement | null>;
  readonly enabled?: boolean;
  readonly onChange: (position: PointerPosition) => void;
}

const NEUTRAL_POINTER: PointerPosition = { x: 0, y: 0, active: false };

/**
 * Tracks normalized pointer coordinates relative to a target element on devices
 * with a fine hover-capable pointer and without reduced-motion preference.
 * Uses requestAnimationFrame coalescing so consumers can drive GSAP smoothly without React re-renders.
 */
export function usePointerPosition({
  targetRef,
  enabled = true,
  onChange,
}: UsePointerPositionOptions): void {
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const target = targetRef.current;
    if (!target || !enabled) {
      onChangeRef.current(NEUTRAL_POINTER);
      return;
    }

    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId: number | null = null;
    let latestPosition: PointerPosition = NEUTRAL_POINTER;
    let isListening = false;

    const flush = () => {
      rafId = null;
      onChangeRef.current(latestPosition);
    };

    const scheduleEmit = (position: PointerPosition) => {
      latestPosition = position;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }

      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      const rawX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const rawY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      scheduleEmit({
        x: Math.max(-1, Math.min(1, rawX)),
        y: Math.max(-1, Math.min(1, rawY)),
        active: true,
      });
    };

    const handlePointerLeave = () => {
      scheduleEmit(NEUTRAL_POINTER);
    };

    const attach = () => {
      if (isListening || !finePointerQuery.matches || reducedMotionQuery.matches) {
        return;
      }
      target.addEventListener('pointermove', handlePointerMove, { passive: true });
      target.addEventListener('pointerleave', handlePointerLeave);
      isListening = true;
    };

    const detach = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (isListening) {
        target.removeEventListener('pointermove', handlePointerMove);
        target.removeEventListener('pointerleave', handlePointerLeave);
        isListening = false;
      }
      onChangeRef.current(NEUTRAL_POINTER);
    };

    const syncCapability = () => {
      if (finePointerQuery.matches && !reducedMotionQuery.matches) {
        attach();
      } else {
        detach();
      }
    };

    syncCapability();

    finePointerQuery.addEventListener('change', syncCapability);
    reducedMotionQuery.addEventListener('change', syncCapability);

    return () => {
      finePointerQuery.removeEventListener('change', syncCapability);
      reducedMotionQuery.removeEventListener('change', syncCapability);
      detach();
    };
  }, [targetRef, enabled]);
}
