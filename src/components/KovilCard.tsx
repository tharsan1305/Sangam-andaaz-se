import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { KovilDish } from '../data/konguHeritage';
import { RegionBadge } from './RegionBadge';

interface KovilCardProps {
  dish: KovilDish;
}

export function KovilCard({ dish }: KovilCardProps) {
  return (
    <article className="group animate-fade-in flex flex-col justify-between rounded-3xl border border-[var(--color-turmeric)]/35 bg-[var(--color-cream-dark)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-maroon)]/60 hover:shadow-md">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <RegionBadge region={dish.festival} tone="turmeric" />
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-[var(--color-maroon)]">
            {dish.name}
          </h3>
          <p
            lang="ta"
            className="mt-0.5 text-sm font-medium text-[var(--color-ink-muted)]"
            style={{ fontFamily: 'var(--font-tamil)' }}
          >
            {dish.tamilName}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[var(--color-ink)]">{dish.occasionNote}</p>
        <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
          {dish.traditionNote}
        </p>
      </div>

      <div className="mt-5 border-t border-[var(--color-turmeric)]/25 pt-3">
        <Link
          to={`/recipe/${encodeURIComponent(dish.recipeId)}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--color-maroon)] underline decoration-[var(--color-turmeric)] decoration-2 underline-offset-4 transition hover:text-[var(--color-maroon-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] rounded-lg px-1"
        >
          <span>View measured recipe</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
