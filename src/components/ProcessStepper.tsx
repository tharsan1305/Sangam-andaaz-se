import { Check, Circle, Loader2, X } from 'lucide-react';
import type { JobStage } from '../types/recipe';

export type StepStatus = 'pending' | 'active' | 'done' | 'error';

export interface StepDefinition {
  id: string;
  label: string;
  subtitle: string;
}

const STEPS: StepDefinition[] = [
  {
    id: 'uploading',
    label: 'Uploading audio',
    subtitle: 'Sending your kitchen recording safely',
  },
  {
    id: 'transcribing',
    label: 'Listening to paati (Amazon Transcribe)',
    subtitle: 'Capturing Tamil & Tanglish phrases',
  },
  {
    id: 'understanding',
    label: 'Understanding the recipe (Amazon Bedrock)',
    subtitle: 'Extracting ingredients, steps & cooking cues',
  },
  {
    id: 'converting',
    label: 'Converting "oru kai" to grams (Strands Agent)',
    subtitle: 'Turning andaaz estimates into exact measurements',
  },
  {
    id: 'done',
    label: 'Done',
    subtitle: 'Recipe card ready for your kitchen',
  },
];

function getStepIndexForStage(stage: JobStage): number {
  switch (stage) {
    case 'uploading':
      return 0;
    case 'transcribing':
      return 1;
    case 'understanding':
      return 2;
    case 'needs_clarification':
    case 'converting':
      return 3;
    case 'done':
      return 4;
    case 'error':
      return -1;
  }
}

export function ProcessStepper({ stage }: { stage: JobStage }) {
  const activeIdx = getStepIndexForStage(stage);

  const getStatus = (idx: number): StepStatus => {
    if (stage === 'done') return 'done';
    if (stage === 'error') return idx === 0 ? 'error' : 'pending';
    if (idx < activeIdx) return 'done';
    if (idx === activeIdx) return 'active';
    return 'pending';
  };

  return (
    <ol
      aria-label="Recipe processing stages"
      aria-live="polite"
      className="space-y-3"
    >
      {STEPS.map((step, idx) => {
        const status = getStatus(idx);
        const isLast = idx === STEPS.length - 1;

        return (
          <li key={step.id} className="relative flex items-start gap-4">
            {/* Vertical connector line */}
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute top-10 left-4.5 h-[calc(100%-12px)] w-0.5 transition-colors duration-300 ${
                  status === 'done' ? 'bg-[#3F7D4E]' : 'bg-[#E8A317]/30'
                }`}
              />
            )}

            {/* Status icon */}
            <div
              className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                status === 'done'
                  ? 'border-[#3F7D4E] bg-[#3F7D4E] text-white'
                  : status === 'active'
                    ? 'border-[#E8A317] bg-[#E8A317]/20 text-[#6B1E2E] shadow-sm ring-4 ring-[#E8A317]/20'
                    : status === 'error'
                      ? 'border-[#6B1E2E] bg-[#6B1E2E] text-white'
                      : 'border-[#E8A317]/35 bg-[#FFF8EC] text-[#6C5245]/60'
              }`}
            >
              {status === 'done' && <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />}
              {status === 'active' && (
                <Loader2 className="h-4 w-4 animate-spin text-[#6B1E2E]" aria-hidden="true" />
              )}
              {status === 'error' && <X className="h-4 w-4" aria-hidden="true" />}
              {status === 'pending' && <Circle className="h-3 w-3 fill-current" aria-hidden="true" />}
            </div>

            {/* Step card */}
            <div
              className={`flex-1 rounded-2xl border px-4 py-3 transition-all duration-300 ${
                status === 'active'
                  ? 'border-[#E8A317] bg-[#FFF8EC] shadow-sm'
                  : status === 'done'
                    ? 'border-[#3F7D4E]/30 bg-[#EAF4EC]/55'
                    : 'border-transparent bg-white/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-sm font-semibold ${
                    status === 'pending' ? 'text-[#6C5245]/75' : 'text-[#6B1E2E]'
                  }`}
                >
                  {step.label}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                    status === 'done'
                      ? 'bg-[#3F7D4E]/15 text-[#3F7D4E]'
                      : status === 'active'
                        ? 'bg-[#E8A317]/25 text-[#6B1E2E]'
                        : status === 'error'
                          ? 'bg-[#6B1E2E]/15 text-[#6B1E2E]'
                          : 'bg-[#F7ECD6] text-[#6C5245]'
                  }`}
                >
                  {status}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#6C5245]">{step.subtitle}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
