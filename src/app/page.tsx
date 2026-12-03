import { SITE_IDENTITY } from '@/data/site';

export default function HomePage() {
  return (
    <div className="container-content flex min-h-svh flex-col justify-between py-8 sm:py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <span className="font-mono text-xs tracking-[0.14em] text-foreground-secondary uppercase">
          {SITE_IDENTITY.roleLine}
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-foreground-secondary uppercase">
          <span aria-hidden="true" className="inline-block size-2 rounded-full bg-teal" />
          {SITE_IDENTITY.statusLabel}
        </span>
      </header>

      <main id="main-content" tabIndex={-1} className="my-auto py-16 sm:py-24">
        <div className="max-w-3xl space-y-6">
          <h1
            className="font-display font-medium tracking-[-0.025em] text-foreground"
            style={{ fontSize: 'var(--text-display)', lineHeight: 'var(--leading-none)' }}
          >
            {SITE_IDENTITY.name}
          </h1>

          <p
            className="font-display text-foreground-secondary italic"
            style={{ fontSize: 'var(--text-2xl)', lineHeight: 'var(--leading-snug)' }}
          >
            {SITE_IDENTITY.philosophy}
          </p>
        </div>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5 font-mono text-xs text-foreground-secondary">
        <span>{SITE_IDENTITY.name}</span>
        <span>Phase 1 — Foundation</span>
      </footer>
    </div>
  );
}
