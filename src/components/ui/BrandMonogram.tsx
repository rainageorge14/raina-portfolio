/**
 * Editorial serif monogram (`RG.`) used in the primary navigation bar.
 * Leaves the Phase 2 handwritten signature splash screen untouched.
 */
export function BrandMonogram() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-baseline font-display text-[1.875rem] leading-none font-semibold tracking-[-0.04em] text-[#1C1C1C] transition-opacity duration-200 select-none group-hover:opacity-80 sm:text-[2.125rem] lg:text-[2.375rem]"
    >
      <span>RG</span>
      <span className="text-coral transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
        .
      </span>
    </span>
  );
}
