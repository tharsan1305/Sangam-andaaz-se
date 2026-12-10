import { ArrowRight, MapPin, Mic } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Frieze } from '../components/Frieze';
import { HeroVideo } from '../components/HeroVideo';
import { KolamBackground } from '../components/KolamBackground';
import { KolamDivider } from '../components/KolamDivider';
import { KonguRecipeCard } from '../components/KonguRecipeCard';
import { KovilCard } from '../components/KovilCard';
import { RegionBadge } from '../components/RegionBadge';
import { Reveal } from '../components/Reveal';
import { ScrollVideo } from '../components/ScrollVideo';
import {
  COOKING_BASICS,
  KONGU_CATEGORIES,
  KONGU_RECIPES,
  KONGU_RECIPE_META,
  KOVIL_DISHES,
  OPEN_SOURCE_DISH_MEDIA,
} from '../data/konguHeritage';

const KONGU_DISTRICTS = [
  {
    name: 'Coimbatore',
    specialty: 'Nattu Kozhi & Vendhaya Kuzhambu',
    note: 'Known for freshly roasted coriander-shallot gravies and light, aromatic Sunday country-chicken curries.',
  },
  {
    name: 'Erode',
    specialty: 'Chekku Nallennai & Turmeric',
    note: 'Heart of cold-pressed sesame oil mills and bright farm-cured turmeric used in daily tempering.',
  },
  {
    name: 'Tiruppur',
    specialty: 'Arisi Paruppu Sadam',
    note: 'Home to Kongu Nadu’s beloved one-pot rice and toor dal meal finished with garlic and gingelly oil.',
  },
  {
    name: 'Salem & Namakkal',
    specialty: 'Ragi Kali & Field-Bean Kuzhambu',
    note: 'Dryland millet belt where steamed finger-millet spheres meet tangy mochai kuzhambu.',
  },
  {
    name: 'Karur',
    specialty: 'Kambu Koozh & Earthen Pots',
    note: 'Warm plains famous for overnight fermented pearl-millet porridge cooled in seasoned clay pots.',
  },
];

export function HomePage() {
  const featuredRecipe = KONGU_RECIPES[0];
  const featuredMeta = KONGU_RECIPE_META[featuredRecipe.id];
  const featuredMedia = OPEN_SOURCE_DISH_MEDIA[featuredRecipe.id];
  const secondaryRecipes = KONGU_RECIPES.slice(1, 4);
  const [selectedDistrict, setSelectedDistrict] = useState(KONGU_DISTRICTS[0]);

  return (
    <div className="space-y-0">
      {/* 1. Full-width Hero with HeroVideo + rotating kolam circle + single CTA */}
      <HeroVideo />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-4">
        <Frieze name="elephant" className="opacity-25" />
        <KolamDivider />
      </div>

      {/* 2. Featured Kongu Dish */}
      <section
        aria-labelledby="featured-kongu-heading"
        className="mx-auto max-w-6xl px-4 py-6 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-leaf)]">
              Featured Kongu Dish
            </p>
            <h2
              id="featured-kongu-heading"
              className="mt-1 font-serif text-3xl font-bold text-[var(--color-maroon)] sm:text-4xl"
            >
              {featuredRecipe.name}
            </h2>
            <p
              lang="ta"
              className="mt-0.5 text-base font-medium text-[var(--color-ink-muted)]"
              style={{ fontFamily: 'var(--font-tamil)' }}
            >
              {featuredMeta.tamilName}
            </p>
          </div>
          <RegionBadge region={featuredMeta.region} tone="turmeric" />
        </div>

        <Reveal>
          <div className="group grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border-2 border-[var(--color-turmeric)]/35 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md lg:grid-cols-2">
            <div className="overflow-hidden">
              <img
                src={featuredMedia?.url ?? '/img/dishes/kongu-curry.svg'}
                alt={`${featuredRecipe.name} (${featuredMeta.tamilName}) served in a clay bowl`}
                loading="lazy"
                onError={(e) => {
                  const fb = featuredMedia?.fallback ?? '/img/dishes/kongu-curry.svg';
                  if (e.currentTarget.src !== window.location.origin + fb) {
                    e.currentTarget.src = fb;
                  }
                }}
                className="h-72 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 lg:h-full"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div className="space-y-4">
                <p className="text-base leading-relaxed text-[var(--color-ink)]">
                  {featuredMeta.regionNote}
                </p>
                <div className="rounded-2xl border-l-4 border-[var(--color-leaf)] bg-[var(--color-leaf-light)] p-4 text-sm text-[var(--color-ink)]">
                  <span className="font-serif font-bold text-[var(--color-maroon)]">
                    Kongu tip:{' '}
                  </span>
                  {featuredMeta.konguTip}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-turmeric)]/20 pt-4">
                <span className="text-xs font-semibold text-[var(--color-ink-muted)]">
                  {featuredRecipe.ingredients.length} measured ingredients · {featuredRecipe.servings}{' '}
                  servings
                </span>
                <Link
                  to={`/recipe/${encodeURIComponent(featuredRecipe.id)}`}
                  className="btn-heritage inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[var(--color-maroon)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream)] hover:bg-[var(--color-kumkum)] focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)]"
                >
                  <span>Open measured recipe</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Supporting Kongu recipe cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {secondaryRecipes.map((recipe, idx) => (
            <Reveal key={recipe.id} delayMs={idx * 90}>
              <KonguRecipeCard
                recipe={recipe}
                meta={KONGU_RECIPE_META[recipe.id]}
                imageSrc={
                  idx === 1 || idx === 2 ? '/img/dishes/kongu-millets.svg' : '/img/dishes/kongu-curry.svg'
                }
              />
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-4">
        <Frieze name="elephant" className="opacity-25" />
        <KolamDivider />
      </div>

      {/* 3. Region Map & Specialty Strip */}
      <section
        aria-labelledby="region-strip-heading"
        className="mx-auto max-w-6xl px-4 py-6 sm:px-6"
      >
        <div className="rounded-3xl border border-[var(--color-turmeric)]/35 bg-[var(--color-cream-dark)] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="region-strip-heading"
                className="font-serif text-2xl font-bold text-[var(--color-maroon)] sm:text-3xl"
              >
                Across Kongu Nadu
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Five sub-regions shaping the pantry of western Tamil Nadu.
              </p>
            </div>
            <Link
              to="/kongu-kitchen"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-maroon)] underline decoration-[var(--color-turmeric)] decoration-2 underline-offset-4"
            >
              <span>Browse all Kongu specialties</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {KONGU_DISTRICTS.map((district) => {
              const isSelected = selectedDistrict.name === district.name;
              return (
                <button
                  key={district.name}
                  type="button"
                  onClick={() => setSelectedDistrict(district)}
                  aria-pressed={isSelected}
                  className={`rounded-2xl border p-4 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] ${
                    isSelected
                      ? ' -translate-y-0.5 border-[var(--color-maroon)] bg-white shadow-sm'
                      : 'border-[var(--color-turmeric)]/30 bg-[var(--color-cream)] hover:-translate-y-0.5 hover:border-[var(--color-maroon)]/60'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-leaf)]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{district.name}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink)]">
                    {district.specialty}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 animate-fade-in rounded-2xl border border-[var(--color-turmeric)]/35 bg-white/90 px-4 py-3 text-sm text-[var(--color-ink)]">
            <span className="font-serif font-bold text-[var(--color-maroon)]">
              {selectedDistrict.name}:{' '}
            </span>
            {selectedDistrict.note}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {KONGU_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <Link
                key={cat}
                to="/kongu-kitchen"
                className="rounded-full border border-[var(--color-maroon)]/25 bg-white px-3.5 py-1 text-xs font-semibold text-[var(--color-maroon)] hover:bg-[var(--color-turmeric)]/25"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-4">
        <Frieze name="elephant" className="opacity-25" />
        <KolamDivider />
      </div>

      {/* 4. Temple and Festival Section with KolamBackground tile */}
      <section
        aria-labelledby="kovil-section-heading"
        className="relative overflow-hidden bg-[var(--color-cream-dark)] py-14"
      >
        <KolamBackground variant="tile" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-leaf)]">
                Temple &amp; Festival Traditions
              </p>
              <h2
                id="kovil-section-heading"
                className="mt-1 font-serif text-3xl font-bold text-[var(--color-maroon)]"
              >
                Kovil Kitchen
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[var(--color-ink)]">
                Prasadam and seasonal festival dishes—sundal, sakkarai pongal, and payasam—prepared
                with whole ingredients and shared in community.
              </p>
            </div>
            <Link
              to="/kovil-kitchen"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-2xl bg-[var(--color-maroon)] px-5 py-2 text-sm font-semibold text-[var(--color-cream)] hover:bg-[var(--color-kumkum)]"
            >
              <span>Open Kovil Kitchen</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {KOVIL_DISHES.map((dish) => (
              <KovilCard key={dish.id} dish={dish} />
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-4">
        <Frieze name="elephant" className="opacity-25" />
        <KolamDivider />
      </div>

      {/* 5. Cooking-Basics Section */}
      <section
        aria-labelledby="basics-section-heading"
        className="mx-auto max-w-6xl px-4 py-6 pb-12 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="basics-section-heading"
              className="font-serif text-3xl font-bold text-[var(--color-maroon)]"
            >
              Kongu Cooking Basics
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              Spice roasting, cold-pressed nallennai, clay-pot simmering, and rainfed millets.
            </p>
          </div>
          <Link
            to="/cooking-basics"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-maroon)] underline decoration-[var(--color-turmeric)] decoration-2 underline-offset-4"
          >
            <span>Read basics &amp; Tamil glossary</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COOKING_BASICS.slice(0, 3).map((topic) => (
            <article
              key={topic.id}
              className="rounded-3xl border border-[var(--color-turmeric)]/30 bg-white p-5 shadow-sm"
            >
              <h3 className="font-serif text-lg font-bold text-[var(--color-maroon)]">
                {topic.title}
              </h3>
              <p
                lang="ta"
                className="text-xs font-medium text-[var(--color-ink-muted)]"
                style={{ fontFamily: 'var(--font-tamil)' }}
              >
                {topic.tamilTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]">
                {topic.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Scroll-driven full-screen storytelling sections */}
      <ScrollVideo
        posterSrc={OPEN_SOURCE_DISH_MEDIA.spices.url}
        fallbackSrc={OPEN_SOURCE_DISH_MEDIA.spices.fallback}
        posterAlt="Whole South Indian spices and coriander seeds in bowls"
        eyebrow="01 · Clay Pot & Nallennai"
        headline="Slow heat in manpaanai, finished with raw gingelly oil"
        tamilHeadline="மண்பானை சமையலும் செக்கு நல்லெண்ணெயும்"
        description="Scroll through the rhythm of a Kongu hearth—where whole coriander and small shallots mellow gently without heavy cream or garam masala."
        ctaLabel="Explore Kongu Basics"
        ctaTo="/cooking-basics"
      />

      <ScrollVideo
        posterSrc={OPEN_SOURCE_DISH_MEDIA['kovil-sakkarai-pongal'].url}
        fallbackSrc={OPEN_SOURCE_DISH_MEDIA['kovil-sakkarai-pongal'].fallback}
        posterAlt="Sakkarai Pongal with jaggery and cashews"
        eyebrow="02 · Kovil & Harvest Calendar"
        headline="From Thai Pongal to Karthigai Deepam, measured to share"
        tamilHeadline="தைப் பொங்கல் முதல் கார்த்திகை தீபம் வரை"
        description="Follow the seasonal festival calendar with exact gram ratios for sakkarai pongal, karuppu kadalai sundal, and nei payasam."
        ctaLabel="View Festival Calendar"
        ctaTo="/kovil-kitchen"
      />

      <ScrollVideo
        posterSrc={OPEN_SOURCE_DISH_MEDIA['kongu-ragi-kali'].url}
        fallbackSrc={OPEN_SOURCE_DISH_MEDIA['kongu-ragi-kali'].fallback}
        posterAlt="Steamed ragi kali finger millet spheres"
        eyebrow="03 · Paati's Voice to Grams"
        headline="Turn 'oru kai paruppu' into a family recipe book"
        tamilHeadline="ஒரு கை அளவு முதல் துல்லிய கிராம் வரை"
        description="Record your grandmother speaking Tamil or Tanglish in the kitchen, convert her handfuls into grams, and print cleanly for the next generation."
        ctaLabel="Record Paati's Recipe"
        ctaTo="/record"
      />

      {/* Quick voice CTA strip */}
      <section className="bg-[var(--color-cream-dark)] py-10 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <Link
            to="/record"
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl bg-[var(--color-leaf)] px-7 py-3 text-base font-semibold text-[var(--color-cream)] shadow-sm transition hover:bg-[var(--color-maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)]"
          >
            <Mic className="h-5 w-5" aria-hidden="true" />
            <span>Record a new family recipe</span>
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <Frieze name="peacock" className="opacity-30" />
      </div>
    </div>
  );
}
