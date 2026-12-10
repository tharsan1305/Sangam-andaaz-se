import { BookOpen } from 'lucide-react';
import { GlossaryTerm } from '../components/GlossaryTerm';
import { KolamDivider } from '../components/KolamDivider';
import { COOKING_BASICS, TAMIL_GLOSSARY } from '../data/konguHeritage';

export function CookingBasicsPage() {
  return (
    <div className="animate-fade-in space-y-6 pb-8">
      <header className="space-y-2">
        <h1 className="font-serif text-3xl font-bold text-[var(--color-maroon)] sm:text-4xl">
          Kongu Cooking Basics
        </h1>
        <p
          lang="ta"
          className="text-base font-medium text-[var(--color-ink-muted)]"
          style={{ fontFamily: 'var(--font-tamil)' }}
        >
          கொங்கு சமையல் அடிப்படைகள்
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Essential ingredients, vessels, and kitchen vocabulary that give Kongu Nadu dishes their
          clean, aromatic character.
        </p>
      </header>

      <KolamDivider />

      <section aria-labelledby="techniques-heading" className="space-y-4">
        <h2
          id="techniques-heading"
          className="font-serif text-2xl font-bold text-[var(--color-maroon)]"
        >
          Pantry &amp; technique notes
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {COOKING_BASICS.map((topic) => (
            <article
              key={topic.id}
              className="flex flex-col justify-between rounded-3xl border border-[var(--color-turmeric)]/35 bg-white p-5 shadow-sm"
            >
              <div className="space-y-2.5">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--color-maroon)]">
                    {topic.title}
                  </h3>
                  <p
                    lang="ta"
                    className="text-xs font-medium text-[var(--color-ink-muted)]"
                    style={{ fontFamily: 'var(--font-tamil)' }}
                  >
                    {topic.tamilTitle}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-ink)]">{topic.summary}</p>
                <div className="rounded-2xl border-l-4 border-[var(--color-leaf)] bg-[var(--color-leaf-light)] p-3 text-xs leading-relaxed text-[var(--color-ink)]">
                  <span className="font-semibold text-[var(--color-maroon)]">Technique note: </span>
                  {topic.techniqueNote}
                </div>
              </div>

              <p className="mt-3 border-t border-[var(--color-turmeric)]/20 pt-2.5 text-xs italic text-[var(--color-ink-muted)]">
                {topic.caption}
              </p>
            </article>
          ))}
        </div>
      </section>

      <KolamDivider />

      <section aria-labelledby="glossary-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[var(--color-maroon)]" aria-hidden="true" />
          <h2
            id="glossary-heading"
            className="font-serif text-2xl font-bold text-[var(--color-maroon)]"
          >
            Tamil cooking glossary
          </h2>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TAMIL_GLOSSARY.map((entry) => (
            <GlossaryTerm key={entry.term} entry={entry} />
          ))}
        </dl>
      </section>
    </div>
  );
}
