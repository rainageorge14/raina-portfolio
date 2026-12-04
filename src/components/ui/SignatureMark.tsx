import { SIGNATURE_STROKES, SIGNATURE_VIEWBOX } from '@/data/signature';

interface SignatureMarkProps {
  readonly className?: string;
}

/**
 * Static vector brand mark rendering Raina George's authentic handwritten signature.
 * Uses currentColor so it adapts seamlessly to light or dark surfaces.
 */
export function SignatureMark({ className }: SignatureMarkProps) {
  return (
    <svg viewBox={SIGNATURE_VIEWBOX} fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {SIGNATURE_STROKES.map((stroke) => (
          <path key={stroke.id} d={stroke.d} strokeWidth={stroke.strokeWidth * 1.15} />
        ))}
      </g>
    </svg>
  );
}
