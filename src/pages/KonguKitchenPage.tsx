import { MapPin, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { KolamDivider } from '../components/KolamDivider';
import { KonguRecipeCard } from '../components/KonguRecipeCard';
import {
  KONGU_CATEGORIES,
  KONGU_RECIPES,
  KONGU_RECIPE_META,
  type KonguCategory,
} from '../data/konguHeritage';

const DISH_IMAGE_BY_CATEGORY: Record<string, string> = {
  'Kongu Chicken': '/img/dishes/kongu-curry.svg',
  Kuzhambu: '/img/dishes/kongu-curry.svg',
  Millets: '/img/dishes/kongu-millets.svg',
  'Gingelly-Oil': '/img/dishes/kongu-hero.svg',
};

export function KonguKitchenPage() {
  const [selectedCategory, setSelectedCategory] = useState<KonguCategory>('All');
  const [query, setQuery] = useState('');

  const konguItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KONGU_RECIPES.filter((recipe) => {
      const meta = KONGU_RECIPE_META[recipe.id];
      if (!meta || recipe.id.startsWith('kovil-')) return false;
      const matchesCategory = selectedCategory === 'All' || meta.category === selectedCategory;
      const matchesQuery =
        !q ||
        recipe.name.toLowerCase().includes(q) ||
        meta.tamilName.includes(q) ||
        meta.region.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="animate-fade-in space-y-6 pb-8">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-turmeric)]/45 bg-[var(--color-cream-dark)] px-3.5 py-1 text-xs font-semibold text-[var(--color-maroon)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--color-leaf)]" aria-hidden="true" />
          <span>Coimbatore · Erode · Tiruppur · Salem · Namakkal · Karur</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[var(--color-maroon)] sm:text-4xl">
          Kongu Kitchen
        </h1>
        <p
          lang="ta"
          className="text-base font-medium text-[var(--color-ink-muted)]"
          style={{ fontFamily: 'var(--font-tamil)' }}
        >
          கொங்கு நாட்டுச் சமையல்
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Everyday recipes from Kongu Nadu&apos;s dryland farms and chekku oil mills—built around
          freshly roasted coriander, small shallots, rainfed millets, and cold-pressed gingelly
          oil, translated into exact gram measurements.
        </p>
      </header>

      <KolamDivider />

      {/* Search & specialty filter */}
      <section
        aria-label="Search and filter Kongu recipes"
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap gap-2">
          {KONGU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-2xl border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] ${
                  active
                    ? 'border-[var(--color-maroon)] bg-[var(--color-maroon)] text-[var(--color-cream)]'
                    : 'border-[var(--color-turmeric)]/45 bg-[var(--color-cream-dark)] text-[var(--color-maroon)] hover:bg-[var(--color-turmeric)]/20'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full sm:w-64">
          <span className="sr-only">Search Kongu recipes</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dish or district..."
            className="min-h-[40px] w-full rounded-2xl border border-[var(--color-turmeric)]/45 bg-white pr-3 pl-9 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)]"
          />
        </label>
      </section>

      {/* Kongu recipe cards */}
      {konguItems.length === 0 ? (
        <p className="rounded-3xl border border-[var(--color-turmeric)]/30 bg-[var(--color-cream-dark)] p-6 text-center text-sm text-[var(--color-ink-muted)]">
          No Kongu dishes matched your filter. Try selecting &ldquo;All&rdquo;.
        </p>
      ) : (
        <section
          aria-label="Kongu specialty recipes"
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {konguItems.map((recipe) => {
            const meta = KONGU_RECIPE_META[recipe.id];
            return (
              <KonguRecipeCard
                key={recipe.id}
                recipe={recipe}
                meta={meta}
                imageSrc={DISH_IMAGE_BY_CATEGORY[meta.category] ?? '/img/dishes/kongu-curry.svg'}
              />
            );
          })}
        </section>
      )}
    </div>
  );
}
