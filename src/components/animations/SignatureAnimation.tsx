'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { SIGNATURE_STROKES, SIGNATURE_VIEWBOX } from '@/data/signature';

gsap.registerPlugin(useGSAP);

interface SignatureAnimationProps {
  readonly prefersReducedMotion: boolean;
  readonly isExiting: boolean;
  readonly onDrawingComplete: () => void;
}

/**
 * Renders the centerline SVG paths of Raina George's handwritten signature
 * and choreographs them in natural pen-stroke order using GSAP.
 */
export function SignatureAnimation({
  prefersReducedMotion,
  isExiting,
  onDrawingComplete,
}: SignatureAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef<boolean>(false);
  const onDrawingCompleteRef = useRef(onDrawingComplete);

  useEffect(() => {
    onDrawingCompleteRef.current = onDrawingComplete;
  }, [onDrawingComplete]);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) {
        return;
      }

      const rStem = container.querySelector<SVGPathElement>('#r-stem');
      const rLoop = container.querySelector<SVGPathElement>('#r-loop');
      const george = container.querySelector<SVGPathElement>('#george-lettering');
      const accent1 = container.querySelector<SVGPathElement>('#george-accent-1');
      const accent2 = container.querySelector<SVGPathElement>('#george-accent-2');
      const underline = container.querySelector<SVGPathElement>('#underline');

      const paths = [rStem, rLoop, george, accent1, accent2, underline].filter(
        (el): el is SVGPathElement => el !== null
      );

      if (paths.length === 0) {
        onDrawingCompleteRef.current();
        return;
      }

      completedRef.current = false;

      if (prefersReducedMotion) {
        gsap.set(paths, {
          autoAlpha: 1,
          strokeDasharray: 'none',
          strokeDashoffset: 0,
        });

        const holdTimer = gsap.delayedCall(0.85, () => {
          if (!completedRef.current) {
            completedRef.current = true;
            onDrawingCompleteRef.current();
          }
        });

        return () => {
          holdTimer.kill();
        };
      }

      // Keep every path hidden (autoAlpha: 0) until its exact stroke start time,
      // and pad dasharray/dashoffset by +2 to avoid round-linecap dots at t=0.
      for (const path of paths) {
        const length = path.getTotalLength();
        const bufferedLength = length + 2;
        gsap.set(path, {
          strokeDasharray: `${bufferedLength} ${bufferedLength}`,
          strokeDashoffset: bufferedLength,
          autoAlpha: 0,
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (!completedRef.current) {
            completedRef.current = true;
            onDrawingCompleteRef.current();
          }
        },
      });

      const scheduleStroke = (
        path: SVGPathElement | null,
        startTime: number,
        duration: number,
        ease: string
      ) => {
        if (!path) {
          return;
        }
        tl.set(path, { autoAlpha: 1 }, startTime);
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration,
            ease,
          },
          startTime
        );
      };

      // 0.0 - 0.3s: Clean black canvas pause before the first stroke touches down.
      // 0.3 - 1.3s: Capital R stem and sweeping outer loop.
      scheduleStroke(rStem, 0.3, 0.22, 'power2.inOut');
      scheduleStroke(rLoop, 0.5, 0.8, 'power1.inOut');

      // 1.3 - 2.4s: George lettering flows naturally from the R spiral + finishing accents.
      scheduleStroke(george, 1.27, 1.03, 'power1.inOut');
      scheduleStroke(accent1, 2.24, 0.08, 'power2.out');
      scheduleStroke(accent2, 2.32, 0.08, 'power2.out');

      // 2.4 - 2.8s: Diagonal underline sweeps upward from left to right.
      scheduleStroke(underline, 2.42, 0.4, 'power2.out');

      // 2.8 - 3.2s: Hold the completed signature before transitioning into the homepage.
      tl.to({}, { duration: 0.4 }, 2.82);

      return () => {
        tl.kill();
      };
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  // If the user skips mid-draw, immediately settle all strokes cleanly as the curtain exits.
  useGSAP(
    () => {
      if (!isExiting || !containerRef.current) {
        return;
      }
      const paths = containerRef.current.querySelectorAll<SVGPathElement>('path');
      gsap.killTweensOf(paths);
      gsap.set(paths, {
        autoAlpha: 1,
        strokeDashoffset: 0,
      });
    },
    { scope: containerRef, dependencies: [isExiting] }
  );

  return (
    <div ref={containerRef} className="flex w-full items-center justify-center">
      <svg
        viewBox={SIGNATURE_VIEWBOX}
        fill="none"
        role="img"
        aria-label="Raina George handwritten signature"
        className="h-auto max-h-[55svh] w-[min(82vw,34rem)] sm:w-[min(70vw,38rem)]"
      >
        <title>Raina George Signature</title>
        <g id="capital-r" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
          {SIGNATURE_STROKES.filter((s) => s.group === 'capital-r').map((stroke) => (
            <path
              key={stroke.id}
              id={stroke.id}
              d={stroke.d}
              strokeWidth={stroke.strokeWidth}
              className="invisible opacity-0"
            />
          ))}
        </g>
        <g id="george" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
          {SIGNATURE_STROKES.filter((s) => s.group === 'george').map((stroke) => (
            <path
              key={stroke.id}
              id={stroke.id}
              d={stroke.d}
              strokeWidth={stroke.strokeWidth}
              className="invisible opacity-0"
            />
          ))}
        </g>
        <g id="underline-group" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
          {SIGNATURE_STROKES.filter((s) => s.group === 'underline').map((stroke) => (
            <path
              key={stroke.id}
              id={stroke.id}
              d={stroke.d}
              strokeWidth={stroke.strokeWidth}
              className="invisible opacity-0"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
