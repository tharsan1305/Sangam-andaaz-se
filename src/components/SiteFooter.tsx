import { Link } from 'react-router-dom';

function GopuramLine() {
  return (
    <div className="w-full overflow-hidden border-b border-[var(--color-brass)]/35 bg-[var(--color-maroon-dark)]">
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="h-6 w-full text-[var(--color-brass)]"
        aria-hidden="true"
      >
        <path
          d="M0 31H540L555 23H575L588 12L600 3L612 12L625 23H645L660 31H1200"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="600" cy="3" r="2.2" fill="var(--color-turmeric)" />
      </svg>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="no-print bg-[var(--color-maroon)] text-[var(--color-cream)]">
      <GopuramLine />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-[var(--color-turmeric)]">
              Sangam Andaaz Se
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-cream)]/85">
              Preserving Kongu Nadu kitchen wisdom and Tamil temple-style festival recipes in exact
              gram measurements.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-[var(--color-turmeric)]">
              Heritage Kitchens
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/kongu-kitchen" className="hover:text-[var(--color-turmeric)] hover:underline">
                  Kongu Kitchen
                </Link>
              </li>
              <li>
                <Link to="/kovil-kitchen" className="hover:text-[var(--color-turmeric)] hover:underline">
                  Kovil Kitchen
                </Link>
              </li>
              <li>
                <Link to="/cooking-basics" className="hover:text-[var(--color-turmeric)] hover:underline">
                  Kongu Cooking Basics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-[var(--color-turmeric)]">
              Measure &amp; Save
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/record" className="hover:text-[var(--color-turmeric)] hover:underline">
                  Record Paati&apos;s Recipe
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[var(--color-turmeric)] hover:underline">
                  Family Recipe Book
                </Link>
              </li>
              <li>
                <Link
                  to="/recipe/kongu-nattu-kozhi-kuzhambu"
                  className="hover:text-[var(--color-turmeric)] hover:underline"
                >
                  Featured Kongu Kuzhambu
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--color-cream)]/20 pt-5 text-center text-xs text-[var(--color-cream)]/85">
          <p lang="ta" style={{ fontFamily: 'var(--font-tamil)' }}>
            © 2026 சங்கம் அந்தாஸ் சே · கொங்கு நாட்டுப் பாரம்பரிய சமையல் · Preserved in exact grams
          </p>
        </div>
      </div>
    </footer>
  );
}
