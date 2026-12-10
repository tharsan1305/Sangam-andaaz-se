import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface ScrollVideoProps {
  videoSrc?: string;
  posterSrc: string;
  fallbackSrc?: string;
  posterAlt: string;
  eyebrow: string;
  headline: string;
  tamilHeadline?: string;
  description: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export function ScrollVideo({
  videoSrc,
  posterSrc,
  fallbackSrc = '/img/dishes/kongu-hero.svg',
  posterAlt,
  eyebrow,
  headline,
  tamilHeadline,
  description,
  ctaLabel,
  ctaTo,
}: ScrollVideoProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePref = () => setReducedMotion(mq.matches);
    updatePref();
    mq.addEventListener('change', updatePref);
    return () => mq.removeEventListener('change', updatePref);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = window.innerHeight + rect.height;
        const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
        setScrollProgress(progress);

        const vid = videoRef.current;
        if (vid && Number.isFinite(vid.duration) && vid.duration > 0) {
          vid.currentTime = progress * vid.duration;
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const scaleStyle = reducedMotion
    ? undefined
    : { transform: `scale(${1 + scrollProgress * 0.08})` };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[75vh] w-full items-center justify-center overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)]"
    >
      {videoSrc && !reducedMotion ? (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="metadata"
          poster={posterSrc}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <img
          src={posterSrc}
          alt={posterAlt}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== window.location.origin + fallbackSrc) {
              e.currentTarget.src = fallbackSrc;
            }
          }}
          style={scaleStyle}
          className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-150 ease-out"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/90 via-[var(--color-maroon-dark)]/55 to-[var(--color-ink)]/70"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-turmeric)]">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl font-bold text-[var(--color-cream)] sm:text-5xl">
          {headline}
        </h2>
        {tamilHeadline && (
          <p
            lang="ta"
            className="mt-2 text-base font-medium text-[var(--color-turmeric)]"
            style={{ fontFamily: 'var(--font-tamil)' }}
          >
            {tamilHeadline}
          </p>
        )}
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--color-cream)]/90">
          {description}
        </p>
        {ctaLabel && ctaTo && (
          <div className="mt-6">
            <Link
              to={ctaTo}
              className="inline-flex min-h-[44px] items-center rounded-2xl border border-[var(--color-turmeric)] bg-[var(--color-maroon)]/85 px-6 py-2.5 text-sm font-semibold text-[var(--color-cream)] transition hover:bg-[var(--color-turmeric)] hover:text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)]"
            >
              {ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
