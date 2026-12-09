import { ArrowRight, BookOpen, Calendar, Mic, UtensilsCrossed } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorCard } from '../components/ErrorCard';
import { KolamDivider } from '../components/KolamDivider';
import { LoadingCard } from '../components/LoadingCard';
import { useAppState } from '../context/AppStateContext';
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
          {recipes.map((recipe) => {
            const formattedDate = new Date(recipe.createdAt).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });

            return (
              <Link
                key={recipe.id}
                to={`/recipe/${encodeURIComponent(recipe.id)}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E8A317]/35 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#6B1E2E]/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
              >
                {recipe.photoUrl ? (
                  <img
                    src={recipe.photoUrl}
                    alt={recipe.name}
                    className="h-40 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#F7ECD6] via-[#FFF8EC] to-[#E8A317]/25">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6B1E2E] text-[#E8A317] shadow-sm transition group-hover:scale-105">
                      <UtensilsCrossed className="h-7 w-7" aria-hidden="true" />
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#6B1E2E] group-hover:underline">
                      {recipe.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#6C5245]">
                      {recipe.ingredients.length} ingredients · {recipe.servings} servings
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E8A317]/20 pt-3 text-xs font-medium text-[#6C5245]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#E8A317]" aria-hidden="true" />
                      {formattedDate}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#6B1E2E]">
                      Open
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
