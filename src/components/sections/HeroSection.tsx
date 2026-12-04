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
 * static Split Portrait (center), and Developer (right) identities,
 * with restrained GSAP text emphasis and gentle parallax on decorative accents only.
 */
export function HeroSection({ portrait }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const designerBlockRef = useRef<HTMLDivElement>(null);
  const designerBarRef = useRef<HTMLSpanElement>(null);
  const designerDecorRef = useRef<HTMLDivElement>(null);
  const coderBlockRef = useRef<HTMLDivElement>(null);
  const coderBarRef = useRef<HTMLSpanElement>(null);
  const coderDecorRef = useRef<HTMLDivElement>(null);

  const quickRefs = useRef<{
    designerX?: gsap.QuickToFunc;
    designerScaleX?: gsap.QuickToFunc;
    designerScaleY?: gsap.QuickToFunc;
    designerOpacity?: gsap.QuickToFunc;
    designerBarScale?: gsap.QuickToFunc;
    designerDecorX?: gsap.QuickToFunc;
    designerDecorY?: gsap.QuickToFunc;
    designerDecorRotate?: gsap.QuickToFunc;
    coderX?: gsap.QuickToFunc;
    coderScaleX?: gsap.QuickToFunc;
    coderScaleY?: gsap.QuickToFunc;
    coderOpacity?: gsap.QuickToFunc;
    coderBarScale?: gsap.QuickToFunc;
    coderDecorX?: gsap.QuickToFunc;
    coderDecorY?: gsap.QuickToFunc;
  }>({});

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const designerEl = designerBlockRef.current;
    const designerBar = designerBarRef.current;
    const designerDecor = designerDecorRef.current;
    const coderEl = coderBlockRef.current;
    const coderBar = coderBarRef.current;
    const coderDecor = coderDecorRef.current;

    const textConfig = { duration: 0.55, ease: 'power3.out' } as const;
    const decorConfig = { duration: 0.75, ease: 'power2.out' } as const;

    if (designerEl) {
      quickRefs.current.designerX = gsap.quickTo(designerEl, 'x', textConfig);
      quickRefs.current.designerScaleX = gsap.quickTo(designerEl, 'scaleX', textConfig);
      quickRefs.current.designerScaleY = gsap.quickTo(designerEl, 'scaleY', textConfig);
      quickRefs.current.designerOpacity = gsap.quickTo(designerEl, 'opacity', textConfig);
    }

    if (designerBar) {
      quickRefs.current.designerBarScale = gsap.quickTo(designerBar, 'scaleX', textConfig);
    }

    if (designerDecor) {
      quickRefs.current.designerDecorX = gsap.quickTo(designerDecor, 'x', decorConfig);
      quickRefs.current.designerDecorY = gsap.quickTo(designerDecor, 'y', decorConfig);
      quickRefs.current.designerDecorRotate = gsap.quickTo(designerDecor, 'rotation', decorConfig);
    }

    if (coderEl) {
      quickRefs.current.coderX = gsap.quickTo(coderEl, 'x', textConfig);
      quickRefs.current.coderScaleX = gsap.quickTo(coderEl, 'scaleX', textConfig);
      quickRefs.current.coderScaleY = gsap.quickTo(coderEl, 'scaleY', textConfig);
      quickRefs.current.coderOpacity = gsap.quickTo(coderEl, 'opacity', textConfig);
    }

    if (coderBar) {
      quickRefs.current.coderBarScale = gsap.quickTo(coderBar, 'scaleX', textConfig);
    }

    if (coderDecor) {
      quickRefs.current.coderDecorX = gsap.quickTo(coderDecor, 'x', decorConfig);
      quickRefs.current.coderDecorY = gsap.quickTo(coderDecor, 'y', decorConfig);
    }

    return () => {
      quickRefs.current = {};
    };
  }, []);

  const handlePointerChange = useCallback((pos: PointerPosition) => {
    const q = quickRefs.current;
    if (!pos.active) {
      q.designerX?.(0);
      q.designerScaleX?.(1);
      q.designerScaleY?.(1);
      q.designerOpacity?.(1);
      q.designerBarScale?.(1);
      q.designerDecorX?.(0);
      q.designerDecorY?.(0);
      q.designerDecorRotate?.(0);
      q.coderX?.(0);
      q.coderScaleX?.(1);
      q.coderScaleY?.(1);
      q.coderOpacity?.(1);
      q.coderBarScale?.(1);
      q.coderDecorX?.(0);
      q.coderDecorY?.(0);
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

    const designerScale = 1 + designerBias * 0.025;
    q.designerX?.(-designerBias * 5);
    q.designerScaleX?.(designerScale);
    q.designerScaleY?.(designerScale);
    q.designerOpacity?.(1 - coderBias * 0.42);
    q.designerBarScale?.(1 + designerBias * 0.55);
    q.designerDecorX?.(-adjustedX * 7 - designerBias * 4);
    q.designerDecorY?.(pos.y * 5);
    q.designerDecorRotate?.(-designerBias * 6);

    const coderScale = 1 + coderBias * 0.025;
    q.coderX?.(coderBias * 5);
    q.coderScaleX?.(coderScale);
    q.coderScaleY?.(coderScale);
    q.coderOpacity?.(1 - designerBias * 0.42);
    q.coderBarScale?.(1 + coderBias * 0.55);
    q.coderDecorX?.(-adjustedX * 7 + coderBias * 4);
    q.coderDecorY?.(pos.y * 5);
  }, []);

  usePointerPosition({
    targetRef: heroRef,
    onChange: handlePointerChange,
  });

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-identity-heading"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between pt-5 pb-7 sm:min-h-[calc(100svh-5rem)] sm:pt-7 sm:pb-9 lg:pt-6 lg:pb-9"
    >
      <h1 id="hero-identity-heading" className="visually-hidden">
        Raina George — Designer and Developer
      </h1>

      <div className="container-wide my-auto flex flex-col items-center">
        {/* Personal editorial introduction */}
        <p
          data-hero-intro
          className="mb-4 text-center font-mono text-[11px] font-medium tracking-[0.24em] text-foreground-secondary uppercase sm:mb-5 sm:text-xs lg:mb-2"
        >
          HI, I&apos;M RAINA GEORGE
        </p>

        {/* Three-part hero composition */}
        <div className="mx-auto grid w-full max-w-[84rem] grid-cols-1 items-center gap-y-8 md:grid-cols-2 md:gap-x-10 md:gap-y-10 lg:grid-cols-[minmax(14rem,1fr)_clamp(22rem,35vw,37rem)_minmax(14rem,1fr)] lg:gap-x-4 xl:gap-x-6">
          {/* Centre static portrait (order-1 on mobile/tablet, mathematically centered on desktop) */}
          <div className="order-1 flex justify-center md:col-span-2 lg:order-2 lg:col-span-1">
            {portrait}
          </div>

          {/* Left — Designer */}
          <div
            ref={designerBlockRef}
            className="relative order-2 flex flex-col items-start text-left md:order-2 md:items-start lg:order-1 lg:items-end lg:text-right"
          >
            {/* Understated artistic accents (hand-drawn curve + sketch asterisk) */}
            <div
              ref={designerDecorRef}
              data-hero-supporting
              aria-hidden="true"
              className="pointer-events-none mb-2 flex items-center gap-3 text-coral/80 lg:mb-3 lg:flex-row-reverse"
            >
              <svg viewBox="0 0 48 14" fill="none" className="h-3 w-10">
                <path
                  d="M 2 10 C 12 2, 26 2, 46 8"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
              <svg viewBox="0 0 16 16" fill="none" className="size-3.5 text-mustard">
                <path
                  d="M 8 1.5 L 8 14.5 M 2.4 4.7 L 13.6 11.3 M 13.6 4.7 L 2.4 11.3"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div
              data-hero-supporting
              className="mb-2 flex items-center gap-2.5 lg:flex-row-reverse"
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
              className="font-display text-[clamp(2.625rem,5.4vw,5.35rem)] leading-[0.94] font-medium tracking-[-0.03em] text-foreground"
            >
              designer<span className="text-coral">.</span>
            </h2>

            <p
              data-hero-supporting
              className="mt-3 max-w-[26ch] font-sans text-sm leading-relaxed text-foreground-secondary sm:text-base lg:mt-4"
            >
              Designing experiences where creativity meets purpose.
            </p>
          </div>

          {/* Right — Developer */}
          <div
            ref={coderBlockRef}
            className="relative order-3 flex flex-col items-start border-t border-border-subtle pt-7 text-left md:order-3 md:border-t-0 md:pt-0 lg:order-3"
          >
            {/* Understated technical accents (geometric crosshair + coordinate mark) */}
            <div
              ref={coderDecorRef}
              data-hero-supporting
              aria-hidden="true"
              className="pointer-events-none mb-2 flex items-center gap-3 text-teal lg:mb-3"
            >
              <svg viewBox="0 0 14 14" fill="none" className="size-3">
                <path
                  d="M 7 1 V 13 M 1 7 H 13"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-mono text-[10px] tracking-[0.18em] text-foreground-secondary/75">
                [X:50.0 / 02]
              </span>
            </div>

            <div data-hero-supporting className="mb-2 flex items-center gap-2.5">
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
              className="font-mono text-[clamp(1.95rem,3.85vw,3.8rem)] leading-[1.0] font-medium tracking-[-0.04em] text-foreground"
            >
              <span className="text-foreground-secondary">&lt;</span>
              coder
              <span className="text-teal">/&gt;</span>
            </h2>

            <p
              data-hero-supporting
              className="mt-3 max-w-[26ch] font-sans text-sm leading-relaxed text-foreground-secondary sm:text-base lg:mt-4"
            >
              Turning ideas into thoughtful digital products.
            </p>
          </div>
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
            className="animate-scroll-float size-3.5 transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transform-none"
          />
        </a>
      </div>
    </section>
  );
}
