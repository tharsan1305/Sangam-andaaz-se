export function Pillar({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 400" aria-hidden="true" className={`pillar ${className}`}>
      <rect className="pillar-cap" x="4" y="10" width="72" height="18" rx="2" />
      <rect className="pillar-cap" x="12" y="28" width="56" height="10" />
      <rect className="pillar-shaft" x="22" y="38" width="36" height="320" />
      <rect className="pillar-brass" x="20" y="120" width="40" height="14" />
      <rect className="pillar-brass" x="20" y="300" width="40" height="14" />
      <rect className="pillar-base" x="10" y="358" width="60" height="18" />
      <rect className="pillar-base" x="4" y="376" width="72" height="16" rx="2" />
    </svg>
  );
}

export default Pillar;
