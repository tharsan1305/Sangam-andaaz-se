import { Loader2 } from 'lucide-react';

interface LoadingCardProps {
  title?: string;
  subtitle?: string;
}

export function LoadingCard({
  title = 'Heating up the stove...',
  subtitle = 'Fetching the latest details from the kitchen.',
}: LoadingCardProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-3xl border border-[#E8A317]/30 bg-white/90 px-6 py-12 text-center shadow-sm"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8A317]/15 text-[#6B1E2E]">
        <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
      </div>
      <h2 className="font-serif text-xl font-semibold text-[#6B1E2E]">{title}</h2>
      <p className="mt-1.5 max-w-sm text-sm text-[#6C5245]">{subtitle}</p>
    </div>
  );
}
