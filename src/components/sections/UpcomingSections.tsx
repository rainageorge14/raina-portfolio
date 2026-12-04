interface SectionPlaceholder {
  readonly id: 'work' | 'about' | 'playground' | 'contact';
  readonly index: string;
  readonly label: string;
  readonly summary: string;
  readonly phaseNote: string;
}

const UPCOMING_SECTIONS: readonly SectionPlaceholder[] = [
  {
    id: 'work',
    index: '01',
    label: 'Selected Work',
    summary:
      'Curated engineering and interface case studies focused on problem framing, craft, and measurable outcomes.',
    phaseNote: 'Scheduled for upcoming phase',
  },
  {
    id: 'about',
    index: '02',
    label: 'About',
    summary:
      'Background, design philosophy, and how visual systems and full-stack architecture come together.',
    phaseNote: 'Scheduled for upcoming phase',
  },
  {
    id: 'playground',
    index: '03',
    label: 'Playground',
    summary: 'Interactive motion experiments, creative coding studies, and spatial web prototypes.',
    phaseNote: 'Scheduled for upcoming phase',
  },
  {
    id: 'contact',
    index: '04',
    label: 'Contact',
    summary:
      'Direct channels for collaborations, product engineering roles, and design-driven builds.',
    phaseNote: 'Scheduled for upcoming phase',
  },
];

/**
 * Minimal below-the-fold editorial anchors prepared for upcoming phases.
 * Ensures smooth anchor navigation without fabricated case studies or filler cards.
 */
export function UpcomingSections() {
  return (
    <div className="container-wide border-t border-border-subtle">
      {UPCOMING_SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="grid scroll-mt-24 grid-cols-1 gap-4 border-b border-border-subtle py-12 sm:py-16 md:grid-cols-[8rem_1fr_auto] md:items-baseline md:gap-8"
        >
          <span className="font-mono text-xs tracking-[0.14em] text-foreground-secondary">
            {section.index}
          </span>

          <div className="max-w-xl space-y-2">
            <h2
              id={`${section.id}-heading`}
              className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl"
            >
              {section.label}
            </h2>
            <p className="font-sans text-sm leading-relaxed text-foreground-secondary sm:text-base">
              {section.summary}
            </p>
          </div>

          <span className="font-mono text-[11px] tracking-[0.12em] text-foreground-secondary uppercase">
            {section.phaseNote}
          </span>
        </section>
      ))}

      <footer className="flex flex-wrap items-center justify-between gap-4 py-8 font-mono text-xs text-foreground-secondary">
        <span>Raina George</span>
        <span>Building things that matter.</span>
      </footer>
    </div>
  );
}
