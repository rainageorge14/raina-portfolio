import Image from 'next/image';

/**
 * Renders the finalized static split portrait seamlessly on the matching #F5EFE7 ivory canvas.
 * Preserves the original 4:3 (1448x1086) aspect ratio, brushstrokes, and facial geometry
 * without distortion, borders, or dynamic eye/mask transformations.
 */
export function HeroPortrait() {
  return (
    <div
      data-hero-portrait
      className="relative mx-auto w-[min(90vw,23rem)] sm:w-[min(78vw,27rem)] md:w-[min(68vw,30rem)] lg:w-full lg:max-w-[35rem] xl:max-w-[37.5rem]"
    >
      <Image
        src="/images/portrait/hero-portrait.webp"
        alt="Split portrait of Raina George: colourful painted brushstrokes on the left representing design, and monochrome photography on the right representing engineering."
        width={1448}
        height={1086}
        priority
        quality={95}
        sizes="(max-width: 639px) 90vw, (max-width: 1023px) 72vw, 38rem"
        className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] select-none"
      />
    </div>
  );
}
