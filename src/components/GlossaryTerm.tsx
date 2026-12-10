import type { GlossaryEntry } from '../data/konguHeritage';

interface GlossaryTermProps {
  entry: GlossaryEntry;
}

export function GlossaryTerm({ entry }: GlossaryTermProps) {
  return (
    <div className="rounded-2xl border border-[var(--color-turmeric)]/30 bg-[var(--color-cream-dark)] p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <dt className="font-serif text-lg font-bold text-[var(--color-maroon)]">{entry.term}</dt>
        <span
          lang="ta"
          className="text-sm font-semibold text-[var(--color-ink)]"
          style={{ fontFamily: 'var(--font-tamil)' }}
        >
          {entry.tamil}
        </span>
      </div>
      <p className="mt-1 text-xs font-medium italic text-[var(--color-ink-muted)]">
        Pronunciation: /{entry.pronunciation}/
      </p>
      <dd className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]">{entry.meaning}</dd>
    </div>
  );
}
