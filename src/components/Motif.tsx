export type MotifName = 'singam' | 'yali' | 'elephant' | 'peacock' | 'swan';

interface MotifProps {
  name: MotifName;
  size?: number;
  className?: string;
}

export function Motif({ name, size = 64, className = '' }: MotifProps) {
  return (
    <img
      src={`/img/motifs/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={className}
    />
  );
}

export default Motif;
