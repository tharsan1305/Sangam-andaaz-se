import {
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Hand,
  Minus,
  Plus,
  Printer,
  Users,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ErrorCard } from '../components/ErrorCard';
import { KolamDivider } from '../components/KolamDivider';
import { LoadingCard } from '../components/LoadingCard';
import { RegionBadge } from '../components/RegionBadge';
import { useAppState } from '../context/AppStateContext';
import { DEFAULT_KONGU_TIP, KONGU_RECIPE_META } from '../data/konguHeritage';
import { api } from '../lib/api';
import { scaleIngredient } from '../lib/scale';
import type { Recipe } from '../types/recipe';

export function RecipePage() {
  const { id } = useParams<{ id: string }>();
  const { savedRecipes, upsertSavedRecipe } = useAppState();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [servings, setServings] = useState<number>(4);
  const [handAdjustPct, setHandAdjustPct] = useState<number>(0);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const fetchRecipe = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.getRecipe(id);
      setRecipe(data);
      setServings(data.servings > 0 ? data.servings : 4);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load this recipe.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetchRecipe();
  }, [fetchRecipe]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const isSavedInBook = useMemo(() => {
    if (!recipe) return false;
    return justSaved || savedRecipes.some((item) => item.id === recipe.id);
  }, [justSaved, recipe, savedRecipes]);

  const handFactor = 1 + handAdjustPct / 100;

  const scaledIngredients = useMemo(() => {
    if (!recipe) return [];
    return recipe.ingredients.map((ing) =>
      scaleIngredient(ing, servings, recipe.servings, handFactor)
    );
  }, [handFactor, recipe, servings]);

  const handleSave = async () => {
    if (!recipe) return;
    setSaving(true);
    setSaveError(null);
    try {
      await api.saveRecipe(recipe);
      upsertSavedRecipe(recipe);
      setJustSaved(true);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Could not save recipe to book.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleToggleReadAloud = () => {
    if (!recipe?.audioUrl) return;
    if (!audioRef.current) {
      const audio = new Audio(recipe.audioUrl);
      audio.onended = () => setIsPlayingAudio(false);
      audio.onerror = () => setIsPlayingAudio(false);
      audioRef.current = audio;
    }

    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      void audioRef.current.play();
      setIsPlayingAudio(true);
    }
  };

  if (!id) {
    return (
      <ErrorCard
        title="Recipe not found"
        message="No recipe ID was provided."
      />
    );
  }

  if (loading) {
    return (
      <LoadingCard
        title="Plating Paati's recipe..."
        subtitle="Gathering ingredients, gram conversions, and cooking steps."
      />
    );
  }

  if (error || !recipe) {
    return (
      <ErrorCard
        title="Could not open recipe"
        message={error || 'This recipe could not be loaded.'}
        onRetry={() => void fetchRecipe()}
      />
    );
  }

  const formattedDate = new Date(recipe.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const konguMeta = KONGU_RECIPE_META[recipe.id];
  const konguTipText = konguMeta?.konguTip ?? DEFAULT_KONGU_TIP;
  const imageAlt = konguMeta
    ? `${recipe.name} (${konguMeta.tamilName}) plated in a traditional kitchen`
    : `${recipe.name} prepared with measured ingredients`;

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      {/* Main printable recipe card */}
      <article className="print-card overflow-hidden rounded-3xl border border-[#E8A317]/35 bg-white shadow-sm">
        {/* Optional photo header */}
        {recipe.photoUrl ? (
          <img
            src={recipe.photoUrl}
            alt={imageAlt}
            loading="lazy"
            className="h-56 w-full object-cover sm:h-64"
          />
        ) : (
          <div className="flex items-center justify-between bg-gradient-to-r from-[#6B1E2E] via-[#7E2638] to-[#913042] px-6 py-5 text-[#FFF8EC]">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF8EC]/15 text-[#E8A317]">
                <Utensils className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E8A317]">
                  Andaaz Se Recipe Card
                </p>
                <p className="text-xs text-[#FFF8EC]/80">Saved {formattedDate}</p>
              </div>
            </div>
            <span className="rounded-full bg-[#FFF8EC]/15 px-3 py-1 text-xs font-semibold">
              {servings} servings
            </span>
          </div>
        )}

        <div className="space-y-6 p-6 sm:p-8">
          {/* Recipe heading */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              {konguMeta && (
                <div className="pb-1">
                  <RegionBadge region={konguMeta.region} tone={konguMeta.badgeTone} />
                </div>
              )}
              <h1 className="font-serif text-3xl font-bold text-[#6B1E2E] sm:text-4xl">
                {recipe.name}
              </h1>
              {konguMeta && (
                <p
                  lang="ta"
                  className="text-base font-medium text-[var(--color-ink-muted)]"
                  style={{ fontFamily: 'var(--font-tamil)' }}
                >
                  {konguMeta.tamilName}
                </p>
              )}
              <p className="mt-1 text-sm text-[#6C5245]">
                Base recipe for {recipe.servings} servings · Scaled live to{' '}
                <span className="font-semibold text-[#6B1E2E]">{servings} servings</span>
                {handAdjustPct !== 0 && (
                  <span>
                    {' '}
                    ({handAdjustPct > 0 ? `+${handAdjustPct}%` : `${handAdjustPct}%`} handful)
                  </span>
                )}
              </p>
              {konguMeta && (
                <p className="pt-1 text-sm leading-relaxed text-[var(--color-ink)]">
                  {konguMeta.regionNote}
                </p>
              )}
            </div>
          </div>

          {/* Action bar */}
          <div className="no-print flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving || isSavedInBook}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#E8A317] ${
                isSavedInBook
                  ? 'bg-[#3F7D4E] text-white'
                  : 'bg-[#6B1E2E] text-[#FFF8EC] hover:bg-[#4F1420]'
              }`}
            >
              {isSavedInBook ? (
                <>
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Saved to recipe book</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <span>{saving ? 'Saving...' : 'Save to recipe book'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleCopyShareLink()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#E8A317]/60 bg-[#FFF8EC] px-4 py-2.5 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#E8A317]/20 focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-4 w-4 text-[#3F7D4E]" aria-hidden="true" />
                  <span>Copied link!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy share link</span>
                </>
              )}
            </button>

            {recipe.audioUrl && (
              <button
                type="button"
                onClick={handleToggleReadAloud}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#E8A317]/60 bg-[#FFF8EC] px-4 py-2.5 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#E8A317]/20 focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
              >
                {isPlayingAudio ? (
                  <>
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                    <span>Stop audio</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>Read aloud</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#6B1E2E]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#FFF8EC] focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print</span>
            </button>
          </div>

          {saveError && (
            <p role="alert" className="text-sm font-medium text-[#6B1E2E]">
              {saveError}
            </p>
          )}

          {isSavedInBook && (
            <div className="no-print flex items-center justify-between rounded-2xl bg-[#EAF4EC] px-4 py-2.5 text-xs font-semibold text-[#3F7D4E]">
              <span>Added to your family collection.</span>
              <Link to="/book" className="underline underline-offset-2">
                View Family recipe book
              </Link>
            </div>
          )}

          {/* Live scaling controls */}
          <div className="no-print grid grid-cols-1 gap-4 rounded-2xl border border-[#E8A317]/35 bg-[#FFF8EC]/80 p-4 sm:grid-cols-2 sm:p-5">
            {/* Servings slider */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="servings-slider"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#6B1E2E]"
                >
                  <Users className="h-4 w-4 text-[#E8A317]" aria-hidden="true" />
                  <span>Servings</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease servings"
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8A317]/50 bg-white text-[#6B1E2E] hover:bg-[#E8A317]/20"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[2.2rem] text-center font-mono text-sm font-bold text-[#6B1E2E]">
                    {servings}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase servings"
                    onClick={() => setServings((s) => Math.min(12, s + 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8A317]/50 bg-white text-[#6B1E2E] hover:bg-[#E8A317]/20"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <input
                id="servings-slider"
                type="range"
                min={1}
                max={12}
                step={1}
                value={servings}
                onChange={(e) => setServings(Number(e.target.value))}
                className="andaaz-slider mt-3 w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#6C5245]">
                <span>1</span>
                <span>4</span>
                <span>8</span>
                <span>12</span>
              </div>
            </div>

            {/* Hand size slider (-20% to +20%) */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="hand-factor-slider"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#6B1E2E]"
                >
                  <Hand className="h-4 w-4 text-[#E8A317]" aria-hidden="true" />
                  <span>Her handful is bigger/smaller</span>
                </label>
                <span className="font-mono text-sm font-bold text-[#6B1E2E]">
                  {handAdjustPct > 0 ? `+${handAdjustPct}%` : `${handAdjustPct}%`}
                </span>
              </div>
              <input
                id="hand-factor-slider"
                type="range"
                min={-20}
                max={20}
                step={5}
                value={handAdjustPct}
                onChange={(e) => setHandAdjustPct(Number(e.target.value))}
                className="andaaz-slider mt-3 w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#6C5245]">
                <span>-20% smaller</span>
                <span>0%</span>
                <span>+20% bigger</span>
              </div>
            </div>
          </div>

          <KolamDivider />

          {/* Ingredients section */}
          <section aria-labelledby="ingredients-heading" className="print-break-avoid space-y-3">
            <h2
              id="ingredients-heading"
              className="font-serif text-2xl font-bold text-[#6B1E2E]"
            >
              Ingredients
            </h2>

            {scaledIngredients.length === 0 ? (
              <p className="rounded-2xl bg-[#FFF8EC] p-4 text-sm text-[#6C5245]">
                No ingredients were found in this recipe.
              </p>
            ) : (
              <ul className="divide-y divide-[#E8A317]/20 rounded-2xl border border-[#E8A317]/30 bg-[#FFF8EC]/40">
                {scaledIngredients.map((item, idx) => {
                  const isChecked = Boolean(checkedIngredients[idx]);
                  return (
                    <li
                      key={`${item.name}-${idx}`}
                      className={`transition-colors duration-200 ${
                        isChecked ? 'bg-[var(--color-leaf-light)]/75' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleIngredient(idx)}
                        aria-pressed={isChecked}
                        className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3.5 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--color-turmeric)]"
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`no-print inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold transition-colors ${
                              isChecked
                                ? 'border-[var(--color-leaf)] bg-[var(--color-leaf)] text-white'
                                : 'border-[var(--color-maroon)]/40 bg-white'
                            }`}
                          >
                            {isChecked ? '✓' : ''}
                          </span>
                          <div>
                            <span
                              className={`font-semibold transition-colors ${
                                isChecked
                                  ? 'text-[var(--color-ink-muted)] line-through'
                                  : 'text-[#2F1B12]'
                              }`}
                            >
                              {item.name}
                            </span>{' '}
                            <span className="text-sm italic text-[#6C5245]">
                              (paati said: &ldquo;{item.originalPhrase}&rdquo;)
                            </span>
                          </div>
                        </div>
                        <span className="rounded-xl bg-[#E8A317]/20 px-3 py-1 font-mono text-sm font-bold text-[#6B1E2E]">
                          {item.displayAmount}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <KolamDivider />

          {/* Numbered steps */}
          <section aria-labelledby="steps-heading" className="space-y-4">
            <h2 id="steps-heading" className="font-serif text-2xl font-bold text-[#6B1E2E]">
              Cooking steps
            </h2>

            {recipe.steps.length === 0 ? (
              <p className="rounded-2xl bg-[#FFF8EC] p-4 text-sm text-[#6C5245]">
                No cooking steps were recorded for this recipe.
              </p>
            ) : (
              <ol className="space-y-3">
                {recipe.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="print-break-avoid flex items-start gap-4 rounded-2xl border border-[#E8A317]/25 bg-white p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6B1E2E] font-serif text-sm font-bold text-[#FFF8EC]">
                      {idx + 1}
                    </span>
                    <p className="pt-0.5 text-base leading-relaxed text-[#2F1B12]">{step}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>

          {/* Kongu tip callout box (included in print) */}
          <aside
            aria-label="Kongu tip"
            className="kongu-tip-box print-break-avoid rounded-2xl border border-[var(--color-leaf)]/25 border-l-4 border-l-[var(--color-leaf)] bg-[var(--color-leaf-light)] p-4 text-[var(--color-ink)]"
          >
            <p className="font-serif text-sm font-bold text-[var(--color-maroon)]">
              Kongu tip
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink)]">
              {konguTipText}
            </p>
          </aside>
        </div>
      </article>
    </div>
  );
}
