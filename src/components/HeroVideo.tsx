import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OPEN_SOURCE_DISH_MEDIA } from '../data/konguHeritage';
import { KolamBackground } from './KolamBackground';

interface HeroVideoProps {
  posterSrc?: string;
  videoSrc?: string;
  title?: string;
  tamilTitle?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export function HeroVideo({
  posterSrc = OPEN_SOURCE_DISH_MEDIA.hero.url,
  videoSrc,
  title = "Kongu Nadu's Kitchen Heritage, Measured to the Gram",
  tamilTitle = 'கொங்கு நாட்டுச் சமையல் · பாட்டியின் கைப்பக்குவம்',
  subtitle = 'From Coimbatore clay pots and Erode gingelly oil to Kovil festival prasadam—hear family recipes in Tamil and cook them with confidence.',
  ctaLabel = 'Explore Kongu Kitchen',
  ctaTo = '/kongu-kitchen',
}: HeroVideoProps) {
  return (
    <section className="relative flex min-h-[76vh] w-full items-center overflow-hidden bg-[var(--color-maroon-dark)] text-[var(--color-cream)]">
      {/* Poster / optional looping video background */}
      {videoSrc ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <img
          src={posterSrc}
          alt="Traditional South Indian Kongu Nadu meal on banana leaf"
          onError={(e) => {
            e.currentTarget.src = OPEN_SOURCE_DISH_MEDIA.hero.fallback;
          }}
          className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700"
        />
      )}

      {/* Warm maroon-to-ink gradient overlay for WCAG AA text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[var(--color-maroon-dark)]/95 via-[var(--color-maroon)]/80 to-[var(--color-ink)]/75"
      />

      {/* Large slow-rotating kolam circle */}
      <KolamBackground variant="circle" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl space-y-5">
          <p
            lang="ta"
            className="inline-block rounded-full border border-[var(--color-turmeric)]/50 bg-[var(--color-maroon-dark)]/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--color-turmeric)]"
            style={{ fontFamily: 'var(--font-tamil)' }}
          >
            {tamilTitle}
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-[var(--color-cream)] sm:text-6xl">
            {title}
          </h1>

          <p className="text-base leading-relaxed text-[var(--color-cream)]/90 sm:text-lg">
            {subtitle}
          </p>

          <div className="pt-2">
            <Link
              to={ctaTo}
              className="btn-heritage inline-flex min-h-[54px] items-center gap-2.5 rounded-2xl bg-[var(--color-turmeric)] px-7 py-3.5 text-base font-bold text-[var(--color-ink)] shadow-lg hover:bg-[var(--color-brass)] focus:outline-none focus:ring-2 focus:ring-[var(--color-cream)] focus:ring-offset-2 focus:ring-offset-[var(--color-maroon-dark)]"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
