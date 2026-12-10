interface RegionBadgeProps {
  region: string;
  tone?: 'turmeric' | 'leaf';
  className?: string;
}

export function RegionBadge({ region, tone = 'turmeric', className = '' }: RegionBadgeProps) {
  const toneClasses =
    tone === 'leaf'
      ? 'bg-[var(--color-leaf)] text-[var(--color-cream)] border-[var(--color-leaf)]'
      : 'bg-[var(--color-turmeric)] text-[var(--color-ink)] border-[var(--color-turmeric-dark)]/40';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide ${toneClasses} ${className}`}
    >
      {region}
    </span>
  );
}
