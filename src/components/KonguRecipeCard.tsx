import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OPEN_SOURCE_DISH_MEDIA, type KonguRecipeMeta } from '../data/konguHeritage';
import type { Recipe } from '../types/recipe';
import { RegionBadge } from './RegionBadge';

interface KonguRecipeCardProps {
  recipe: Recipe;
  meta?: KonguRecipeMeta;
  imageSrc?: string;
}

export function KonguRecipeCard({ recipe, meta, imageSrc }: KonguRecipeCardProps) {
  const media = OPEN_SOURCE_DISH_MEDIA[recipe.id];
  const displayImage = recipe.photoUrl || media?.url || imageSrc;
  const fallbackImage = media?.fallback || imageSrc || '/img/dishes/kongu-curry.svg';
  const altText = meta
    ? `${recipe.name} (${meta.tamilName}) — ${meta.region}`
    : `${recipe.name} traditional recipe`;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border-2 border-[var(--color-turmeric)]/30 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-maroon)] hover:shadow-lg">
      {/* Subtle kolam corner dots revealed on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-3 w-3 rounded-full border-2 border-[var(--color-turmeric)] bg-[var(--color-maroon)] opacity-0 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100"
      />

      {displayImage ? (
        <div className="overflow-hidden">
          <img
            src={displayImage}
            alt={altText}
            loading="lazy"
            onError={(e) => {
              if (e.currentTarget.src !== window.location.origin + fallbackImage) {
                e.currentTarget.src = fallbackImage;
              }
            }}
            className="h-52 w-full object-cover transition duration-500 ease-out group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex h-52 items-center justify-center bg-gradient-to-br from-[var(--color-cream-dark)] via-[var(--color-cream)] to-[var(--color-turmeric)]/25">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-maroon)] text-[var(--color-turmeric)] shadow-sm">
            <UtensilsCrossed className="h-8 w-8" aria-hidden="true" />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {meta ? (
              <RegionBadge region={meta.region} tone={meta.badgeTone} />
            ) : (
              <RegionBadge region="Kongu Family Kitchen" tone="turmeric" />
            )}
            <span className="text-xs font-medium text-[var(--color-ink-muted)]">
              {recipe.ingredients.length} items · {recipe.servings} srv
            </span>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold text-[var(--color-maroon)] group-hover:underline">
              {recipe.name}
            </h3>
            {meta && (
              <p
                lang="ta"
                className="mt-0.5 text-sm font-medium text-[var(--color-ink-muted)]"
                style={{ fontFamily: 'var(--font-tamil)' }}
              >
                {meta.tamilName}
              </p>
            )}
          </div>

          {meta && (
            <p className="line-clamp-3 text-sm leading-relaxed text-[var(--color-ink)]">
              {meta.regionNote}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-turmeric)]/20 pt-3">
          <span className="text-xs font-semibold text-[var(--color-leaf)]">
            {meta?.category ?? 'Measured in grams'}
          </span>
          <Link
            to={`/recipe/${encodeURIComponent(recipe.id)}`}
            className="btn-heritage inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--color-maroon)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-cream)] hover:bg-[var(--color-kumkum)] focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)]"
          >
            <span>Open recipe</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export { KonguRecipeCard as KongKitchenCard };
