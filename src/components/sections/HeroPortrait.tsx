import Image from 'next/image';

/**
 * Renders the finalized split portrait seamlessly on the matching #F5EFE7 ivory canvas.
 * Preserves the original 4:3 (1448x1086) aspect ratio, brushstrokes, and facial geometry
 * without cards, borders, or distortion filters.
 */
export function HeroPortrait() {
  return (
    <div
      data-hero-portrait
      className="relative mx-auto w-[min(92vw,24rem)] sm:w-[min(82vw,28rem)] md:w-[min(72vw,31rem)] lg:w-full lg:max-w-[40rem]"
    >
      <Image
        src="/images/portrait/hero-portrait.webp"
        alt="Split portrait of Raina George: colourful painted brushstrokes on the left representing design, and monochrome photography on the right representing engineering."
        width={1448}
        height={1086}
        priority
        quality={95}
        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 76vw, 40rem"
        className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_89%,transparent_100%)] select-none"
      />
    </div>
  );
}
