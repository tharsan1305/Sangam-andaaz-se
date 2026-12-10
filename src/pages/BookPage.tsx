import { BookOpen, Mic } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorCard } from '../components/ErrorCard';
import { KolamDivider } from '../components/KolamDivider';
import { KonguRecipeCard } from '../components/KonguRecipeCard';
import { LoadingCard } from '../components/LoadingCard';
import { useAppState } from '../context/AppStateContext';
import { KONGU_RECIPE_META } from '../data/konguHeritage';
import { api } from '../lib/api';
import type { Recipe } from '../types/recipe';

export function BookPage() {
  const { savedRecipes, setSavedRecipes } = useAppState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>(savedRecipes);

  const loadRecipes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await api.getRecipes();
      setRecipes(list);
      setSavedRecipes(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load saved recipes.');
    } finally {
      setLoading(false);
    }
  }, [setSavedRecipes]);

  useEffect(() => {
    void loadRecipes();
  }, [loadRecipes]);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-bold text-[#6B1E2E] sm:text-4xl">
            Family recipe book
          </h1>
          <p className="text-sm text-[#6C5245]">
            Every dish Paati shared, preserved in exact gram measurements.
          </p>
        </div>

        <Link
          to="/record"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#6B1E2E] px-5 py-2.5 text-sm font-semibold text-[#FFF8EC] shadow-sm transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
        >
          <Mic className="h-4 w-4 text-[#E8A317]" aria-hidden="true" />
          <span>Add another recipe</span>
        </Link>
      </div>

      <KolamDivider />

      {loading && (
        <LoadingCard
          title="Opening family recipe book..."
          subtitle="Dusting off Paati's saved recipes."
        />
      )}

      {!loading && error && (
        <ErrorCard
          title="Could not load recipe book"
          message={error}
          onRetry={() => void loadRecipes()}
        />
      )}

      {!loading && !error && recipes.length === 0 && (
        <div className="rounded-3xl border border-[#E8A317]/35 bg-white px-6 py-12 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E8A317]/15 text-[#6B1E2E]">
            <BookOpen className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#6B1E2E]">
            Your family recipe book is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6C5245]">
            Record Paati explaining her first dish, convert her handfuls into grams, and save it
            here for everyone in the family.
          </p>
          <div className="mt-6">
            <Link
              to="/record"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-[#6B1E2E] px-6 py-3 text-base font-semibold text-[#FFF8EC] shadow-sm transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
            >
              <Mic className="h-5 w-5 text-[#E8A317]" aria-hidden="true" />
              <span>Record paati&apos;s recipe</span>
            </Link>
          </div>
        </div>
      )}

      {!loading && !error && recipes.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <KonguRecipeCard
              key={recipe.id}
              recipe={recipe}
              meta={KONGU_RECIPE_META[recipe.id]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
