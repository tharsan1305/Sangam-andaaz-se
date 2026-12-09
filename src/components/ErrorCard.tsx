import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorCardProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorCard({
  title = 'Something went wrong in the kitchen',
  message,
  onRetry,
  retryLabel = 'Try again',
}: ErrorCardProps) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-[#6B1E2E]/20 bg-white p-6 shadow-sm"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6B1E2E]/10 text-[#6B1E2E]">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="flex-1 space-y-2">
          <h2 className="font-serif text-lg font-semibold text-[#6B1E2E]">{title}</h2>
          <p className="text-sm leading-relaxed text-[#6C5245]">{message}</p>
          {onRetry && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#6B1E2E] px-5 py-2.5 text-sm font-semibold text-[#FFF8EC] transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317] focus:ring-offset-2 focus:ring-offset-[#FFF8EC]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                {retryLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
