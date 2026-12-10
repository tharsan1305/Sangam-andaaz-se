interface KolamBackgroundProps {
  variant?: 'tile' | 'circle';
  className?: string;
}

export function KolamBackground({ variant = 'tile', className = '' }: KolamBackgroundProps) {
  return <div aria-hidden="true" className={`kolam-${variant} ${className}`} />;
}

export default KolamBackground;
