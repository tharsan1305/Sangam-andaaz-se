import type { MotifName } from './Motif';

interface FriezeProps {
  name?: MotifName;
  className?: string;
}

export function Frieze({ name = 'singam', className = '' }: FriezeProps) {
  return (
    <div
      aria-hidden="true"
      className={`motif-frieze ${className}`}
      style={{
        WebkitMaskImage: `url(/img/motifs/${name}.svg)`,
        maskImage: `url(/img/motifs/${name}.svg)`,
      }}
    />
  );
}

export default Frieze;
