'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { type ReactNode, useCallback, useRef } from 'react';
import { usePointerPosition, type PointerPosition } from '@/hooks/usePointerPosition';

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  readonly portrait: ReactNode;
}

/**
 * Three-part editorial hero composition connecting the Designer (left),
 * finalized Split Portrait (center), and Developer (right) identities,
 * with subtle GSAP pointer emphasis on fine-pointer desktop devices.
 */
export function HeroSection({ portrait }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const designerBlockRef = useRef<HTMLDivElement>(null);
  const designerBarRef = useRef<HTMLSpanElement>(null);
  const coderBlockRef = useRef<HTMLDivElement>(null);
  const coderBarRef = useRef<HTMLSpanElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  const quickRefs = useRef<{
    designerX?: gsap.QuickToFunc;
    designerScale?: gsap.QuickToFunc;
    designerOpacity?: gsap.QuickToFunc;
    designerBarScale?: gsap.QuickToFunc;
    coderX?: gsap.QuickToFunc;
    coderScale?: gsap.QuickToFunc;
    coderOpacity?: gsap.QuickToFunc;
    coderBarScale?: gsap.QuickToFunc;
    portraitX?: gsap.QuickToFunc;
    portraitY?: gsap.QuickToFunc;
  }>({});

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const designerEl = designerBlockRef.current;
      const designerBar = designerBarRef.current;
      const coderEl = coderBlockRef.current;
      const coderBar = coderBarRef.current;
      const portraitEl = portraitWrapRef.current;

      const config = { duration: 0.55, ease: 'power3.out' } as const;

      if (designerEl) {
        quickRefs.current.designerX = gsap.quickTo(designerEl, 'x', config);
        quickRefs.current.designerScale = gsap.quickTo(designerEl, 'scale', config);
        quickRefs.current.designerOpacity = gsap.quickTo(designerEl, 'opacity', config);
      }

      if (designerBar) {
        quickRefs.current.designerBarScale = gsap.quickTo(designerBar, 'scaleX', config);
      }

      if (coderEl) {
        quickRefs.current.coderX = gsap.quickTo(coderEl, 'x', config);
        quickRefs.current.coderScale = gsap.quickTo(coderEl, 'scale', config);
        quickRefs.current.coderOpacity = gsap.quickTo(coderEl, 'opacity', config);
      }

      if (coderBar) {
        quickRefs.current.coderBarScale = gsap.quickTo(coderBar, 'scaleX', config);
      }

      if (portraitEl) {
        quickRefs.current.portraitX = gsap.quickTo(portraitEl, 'x', {
          duration: 0.7,
          ease: 'power2.out',
        });
        quickRefs.current.portraitY = gsap.quickTo(portraitEl, 'y', {
          duration: 0.7,
          ease: 'power2.out',
        });
      }

      return () => {
        quickRefs.current = {};
      };
    },
    { scope: heroRef }
  );

  const handlePointerChange = useCallback((pos: PointerPosition) => {
    const q = quickRefs.current;
    if (!pos.active) {
      q.designerX?.(0);
      q.designerScale?.(1);
      q.designerOpacity?.(1);
      q.designerBarScale?.(1);
      q.coderX?.(0);
      q.coderScale?.(1);
      q.coderOpacity?.(1);
      q.coderBarScale?.(1);
      q.portraitX?.(0);
      q.portraitY?.(0);
      return;
    }

    // Gentle dead-zone near center keeps the resting composition balanced.
    const deadZone = 0.08;
    const adjustedX =
      Math.abs(pos.x) < deadZone
        ? 0
        : ((Math.abs(pos.x) - deadZone) / (1 - deadZone)) * Math.sign(pos.x);

    const designerBias = Math.max(0, -adjustedX);
    const coderBias = Math.max(0, adjustedX);

    q.designerX?.(-designerBias * 6);
    q.designerScale?.(1 + designerBias * 0.025);
    q.designerOpacity?.(1 - coderBias * 0.42);
    q.designerBarScale?.(1 + designerBias * 0.55);

    q.coderX?.(coderBias * 6);
    q.coderScale?.(1 + coderBias * 0.025);
    q.coderOpacity?.(1 - designerBias * 0.42);
    q.coderBarScale?.(1 + coderBias * 0.55);

    // Subtle spatial drift only; never stretch, skew, or distort the portrait.
    q.portraitX?.(adjustedX * 3);
    q.portraitY?.(pos.y * 1.5);
  }, []);

  usePointerPosition({
    targetRef: heroRef,
    onChange: handlePointerChange,
  });

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-identity-heading"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between pt-6 pb-8 sm:min-h-[calc(100svh-5rem)] sm:pt-8 sm:pb-10 lg:pt-4 lg:pb-10"
    >
      <h1 id="hero-identity-heading" className="visually-hidden">
        Raina George — Designer and Developer
      </h1>

      <div className="container-wide my-auto grid grid-cols-1 items-center gap-y-8 md:grid-cols-2 md:gap-x-10 md:gap-y-10 lg:grid-cols-[minmax(14rem,1fr)_clamp(24rem,40vw,40rem)_minmax(14rem,1fr)] lg:gap-x-6 xl:gap-x-10">
        {/* Centre on mobile/tablet (order-1), mathematically centered on desktop (lg:order-2) */}
        <div className="order-1 flex justify-center md:col-span-2 lg:order-2 lg:col-span-1">
          <div ref={portraitWrapRef} className="w-full will-change-transform">
            {portrait}
          </div>
        </div>

        {/* Left — Designer */}
        <div
          ref={designerBlockRef}
          className="order-2 flex flex-col items-start text-left md:order-2 md:items-start lg:order-1 lg:items-end lg:text-right"
        >
          <div
            data-hero-supporting
            className="mb-2.5 flex items-center gap-2.5 lg:flex-row-reverse"
          >
            <span
              ref={designerBarRef}
              aria-hidden="true"
              className="inline-block h-px w-5 origin-left bg-coral lg:origin-right"
            />
            <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-foreground-secondary uppercase">
              THE CREATIVE SIDE
            </span>
          </div>

          <h2
            data-hero-designer-heading
            className="font-display text-[clamp(2.625rem,4.8vw,4.65rem)] leading-[0.94] font-medium tracking-[-0.03em] text-foreground"
          >
            designer<span className="text-coral">.</span>
          </h2>

          <p
            data-hero-supporting
            className="mt-3 max-w-[28ch] font-sans text-sm leading-relaxed text-foreground-secondary sm:text-base lg:mt-4"
          >
            Designing meaningful digital experiences that combine creativity, usability and purpose.
          </p>
        </div>

        {/* Right — Developer */}
        <div
          ref={coderBlockRef}
          className="order-3 flex flex-col items-start border-t border-border-subtle pt-7 text-left md:order-3 md:border-t-0 md:pt-0 lg:order-3"
        >
          <div data-hero-supporting className="mb-2.5 flex items-center gap-2.5">
            <span
              ref={coderBarRef}
              aria-hidden="true"
              className="inline-block h-px w-5 origin-left bg-teal"
            />
            <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-foreground-secondary uppercase">
              THE TECHNICAL SIDE
            </span>
          </div>

          <h2
            data-hero-coder-heading
            className="font-mono text-[clamp(2rem,3.45vw,3.35rem)] leading-[1.02] font-medium tracking-[-0.04em] text-foreground"
          >
            <span className="text-foreground-secondary">&lt;</span>
            coder
            <span className="text-teal">/&gt;</span>
          </h2>

          <p
            data-hero-supporting
            className="mt-3 max-w-[29ch] font-sans text-sm leading-relaxed text-foreground-secondary sm:text-base lg:mt-4"
          >
            Building thoughtful, scalable digital products that solve real-world problems.
          </p>
        </div>
      </div>

      {/* Below-the-fold scroll cue */}
      <div data-hero-scroll className="container-wide mt-8 flex justify-center lg:mt-4">
        <a
          href="#work"
          className="group inline-flex flex-col items-center gap-2 rounded-sm px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-foreground-secondary uppercase transition-colors hover:text-foreground"
        >
          <span>EXPLORE MY WORK</span>
          <ArrowDown
            aria-hidden="true"
            className="size-3.5 transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transform-none"
          />
        </a>
      </div>
    </section>
  );
}
