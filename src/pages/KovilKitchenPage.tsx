import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Frieze } from '../components/Frieze';
import { KolamDivider } from '../components/KolamDivider';
import { KovilCard } from '../components/KovilCard';
import { Motif } from '../components/Motif';
import { Pillar } from '../components/Pillar';
import { FESTIVAL_CALENDAR, KOVIL_DISHES } from '../data/konguHeritage';

export function KovilKitchenPage() {
  return (
    <div className="animate-fade-in space-y-6 pb-8">
      <section className="temple-hall rounded-3xl border border-[var(--color-turmeric)]/35 bg-[var(--color-cream-dark)]/90 px-4 py-8 sm:px-6">
        <Pillar className="self-center" />

        <div className="space-y-4 text-center">
          <div className="space-y-1">
            <Motif name="singam" size={64} className="mx-auto opacity-80" />
            <p className="text-[11px] font-medium italic text-[var(--color-ink-muted)]">
              Singam: strength and protection in Tamil temple art
            </p>
          </div>

          <header className="space-y-2">
            <h1 className="font-serif text-3xl font-bold text-[var(--color-maroon)] sm:text-4xl">
              Kovil Kitchen
            </h1>
            <p
              lang="ta"
              className="text-base font-medium text-[var(--color-ink-muted)]"
              style={{ fontFamily: 'var(--font-tamil)' }}
            >
              கோவில் மற்றும் பண்டிகை உணவுகள்
            </p>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
              An independent cultural guide to Tamil temple-style prasadam and seasonal festival
              dishes prepared in home kitchens across Kongu Nadu—measured in exact grams so family
              traditions stay easy to share.
            </p>
          </header>

          <div className="rounded-2xl border border-[var(--color-turmeric)]/30 bg-[var(--color-cream)]/90 p-5 text-left">
            <h2 className="font-serif text-lg font-bold text-[var(--color-maroon)]">
              How prasadam and festival dishes are prepared and shared
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
              Traditional temple-style offerings such as sundal, sakkarai pongal, and milk payasam
              are cooked simply with clean, whole ingredients—raw rice, split moong dal, cane
              jaggery, gingelly oil, and fresh coconut—often without onion or garlic. Once prepared
              in brass or earthenware vessels, the food is offered in gratitude and distributed
              equally in small portions to family, neighbors, and visitors.
            </p>
          </div>
        </div>

        <Pillar className="self-center" />
      </section>

      <KolamDivider />

      <section aria-labelledby="kovil-dishes-heading" className="space-y-4">
        <h2
          id="kovil-dishes-heading"
          className="font-serif text-2xl font-bold text-[var(--color-maroon)]"
        >
          Festival &amp; prasadam recipes
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {KOVIL_DISHES.map((dish) => (
            <KovilCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      <KolamDivider />

      <Frieze name="swan" className="opacity-30" />

      <section aria-labelledby="festival-calendar-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-[var(--color-maroon)]" aria-hidden="true" />
          <h2
            id="festival-calendar-heading"
            className="font-serif text-2xl font-bold text-[var(--color-maroon)]"
          >
            Seasonal festival calendar
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {FESTIVAL_CALENDAR.map((item) => (
            <div
              key={item.festival}
              className="flex flex-col justify-between rounded-3xl border border-[var(--color-turmeric)]/30 bg-white p-5 shadow-sm"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-leaf)]">
                  {item.season}
                </p>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[var(--color-maroon)]">
                    {item.festival}
                  </h3>
                  <p
                    lang="ta"
                    className="text-xs font-medium text-[var(--color-ink-muted)]"
                    style={{ fontFamily: 'var(--font-tamil)' }}
                  >
                    {item.tamilName}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 border-t border-[var(--color-turmeric)]/20 pt-3">
                <Link
                  to={`/recipe/${encodeURIComponent(item.linkedRecipeId)}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[var(--color-maroon)] underline decoration-[var(--color-turmeric)] decoration-2 underline-offset-4 hover:text-[var(--color-maroon-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] rounded-lg px-1"
                >
                  <span>{item.linkedDishName}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
