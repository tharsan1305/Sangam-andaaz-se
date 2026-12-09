import { HelpCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import type { ClarificationPrompt } from '../types/recipe';

interface ClarifyCardProps {
  clarification: ClarificationPrompt;
  onSubmit: (answer: string) => Promise<void>;
}

export function ClarifyCard({ clarification, onSubmit }: ClarifyCardProps) {
  const [submittingOption, setSubmittingOption] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChoose = async (option: string) => {
    setError(null);
    setSubmittingOption(option);
    try {
      await onSubmit(option);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not send your answer. Please try again.'
      );
      setSubmittingOption(null);
    }
  };

  return (
    <section
      aria-labelledby="clarify-heading"
      role="dialog"
      aria-modal="false"
      className="rounded-3xl border-2 border-[#E8A317] bg-white p-6 shadow-lg ring-4 ring-[#E8A317]/15"
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8A317]/20 text-[#6B1E2E]">
          <HelpCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="flex-1">
          <span className="inline-block rounded-full bg-[#E8A317]/20 px-2.5 py-0.5 text-xs font-semibold text-[#6B1E2E]">
            Quick check from Strands Agent
          </span>
          <h2 id="clarify-heading" className="mt-2 font-serif text-xl font-bold text-[#6B1E2E]">
            {clarification.question}
          </h2>
          <p className="mt-1 text-sm text-[#6C5245]">
            This helps convert her handful into the closest gram range.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {clarification.options.map((option) => {
          const isSubmitting = submittingOption === option;
          const isDisabled = submittingOption !== null;
          return (
            <button
              key={option}
              type="button"
              disabled={isDisabled}
              onClick={() => handleChoose(option)}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-[#E8A317]/60 bg-[#FFF8EC] px-4 py-3 text-base font-semibold text-[#6B1E2E] transition hover:border-[#6B1E2E] hover:bg-[#E8A317]/25 focus:outline-none focus:ring-2 focus:ring-[#6B1E2E] focus:ring-offset-2 disabled:opacity-60"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-xl bg-[#6B1E2E]/10 px-4 py-2.5 text-sm text-[#6B1E2E]">
          {error}
        </div>
      )}
    </section>
  );
}
