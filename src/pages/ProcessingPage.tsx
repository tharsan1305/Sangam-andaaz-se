import { Sparkles } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ClarifyCard } from '../components/ClarifyCard';
import { ErrorCard } from '../components/ErrorCard';
import { LoadingCard } from '../components/LoadingCard';
import { ProcessStepper } from '../components/ProcessStepper';
import { useAppState } from '../context/AppStateContext';
import { api } from '../lib/api';
import type { JobStatusResponse } from '../types/recipe';

const FUN_MESSAGES = [
  'Translating "oru kai" against real kitchen scales...',
  'Listening for pressure cooker whistle cues...',
  'Figuring out how big a "lemon-sized" tamarind ball really is...',
  'Sorting tempering spices from the main pot...',
  'Turning years of instinct into repeatable gram weights...',
];

export function ProcessingPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { jobSessions, setJobSession } = useAppState();

  const [status, setStatus] = useState<JobStatusResponse | null>(null);
  const [pollError, setPollError] = useState<string | null>(null);
  const [messageIndex, setMessageIndex] = useState(0);
  const [retryTick, setRetryTick] = useState(0);

  const session = jobId ? jobSessions[jobId] : undefined;
  const navigatedRef = useRef(false);

  // Rotate fun waiting message every 3.5 seconds
  useEffect(() => {
    const id = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % FUN_MESSAGES.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, []);

  const fetchStatus = useCallback(async () => {
    if (!jobId) return;
    try {
      const next = await api.getJobStatus(jobId);
      setStatus(next);
      setPollError(null);

      // Navigate to transcript check once transcript arrives and hasn't been reviewed/skipped
      if (
        next.transcript &&
        next.transcript.length > 0 &&
        !session?.transcriptReviewed &&
        next.stage !== 'done' &&
        next.stage !== 'error' &&
        !navigatedRef.current
      ) {
        navigatedRef.current = true;
        navigate(`/transcript/${encodeURIComponent(jobId)}`, {
          state: { transcript: next.transcript },
        });
        return;
      }

      if (next.stage === 'done' && next.recipeId && !navigatedRef.current) {
        navigatedRef.current = true;
        navigate(`/recipe/${encodeURIComponent(next.recipeId)}`, { replace: true });
      }
    } catch (err) {
      setPollError(
        err instanceof Error ? err.message : 'Lost connection while checking recipe progress.'
      );
    }
  }, [jobId, navigate, session?.transcriptReviewed]);

  useEffect(() => {
    navigatedRef.current = false;
  }, [jobId]);

  useEffect(() => {
    if (!jobId) return;

    void fetchStatus();

    const intervalId = window.setInterval(() => {
      if (status?.stage === 'done' || status?.stage === 'error') {
        return;
      }
      void fetchStatus();
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, [fetchStatus, jobId, retryTick, status?.stage]);

  const handleClarifySubmit = async (answer: string) => {
    if (!jobId || !status?.clarification) return;
    await api.submitClarification({
      jobId,
      clarificationId: status.clarification.id,
      answer,
    });
    // Mark transcript reviewed if user clarified directly
    if (!session?.transcriptReviewed) {
      setJobSession(jobId, { transcriptReviewed: true });
    }
    await fetchStatus();
  };

  if (!jobId) {
    return (
      <ErrorCard
        title="Missing recipe job"
        message="We couldn't find which recording you're processing."
        onRetry={() => navigate('/record')}
        retryLabel="Go to record"
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-8">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6B1E2E]/75">
          Preparing {session?.recipeName || "Paati's recipe"}
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#6B1E2E]">
          Turning voice into grams
        </h1>
      </div>

      {/* Fun waiting message banner */}
      <div
        aria-live="polite"
        className="flex items-center gap-3 rounded-2xl border border-[#E8A317]/40 bg-[#FFF8EC] px-4 py-3 text-sm text-[#6B1E2E]"
      >
        <Sparkles className="h-4 w-4 shrink-0 text-[#E8A317]" aria-hidden="true" />
        <span className="font-medium">{FUN_MESSAGES[messageIndex]}</span>
      </div>

      {!status && !pollError && (
        <LoadingCard
          title="Checking kitchen progress..."
          subtitle="Connecting to the recipe pipeline."
        />
      )}

      {pollError && (
        <ErrorCard
          title="Could not check status"
          message={pollError}
          onRetry={() => {
            setPollError(null);
            setRetryTick((t) => t + 1);
          }}
        />
      )}

      {status?.stage === 'error' && (
        <ErrorCard
          title="Processing paused with an error"
          message={status.error || 'The backend could not finish processing this audio.'}
          onRetry={() => {
            setStatus(null);
            setRetryTick((t) => t + 1);
          }}
        />
      )}

      {status && status.stage !== 'error' && (
        <div className="rounded-3xl border border-[#E8A317]/35 bg-white p-5 shadow-sm sm:p-6">
          <ProcessStepper stage={status.stage} />
        </div>
      )}

      {/* Clarification prompt when backend asks */}
      {status?.stage === 'needs_clarification' && status.clarification && (
        <ClarifyCard
          clarification={status.clarification}
          onSubmit={handleClarifySubmit}
        />
      )}

      {/* Optional shortcut to inspect transcript once available */}
      {status?.transcript && status.transcript.length > 0 && status.stage !== 'done' && (
        <div className="text-center">
          <Link
            to={`/transcript/${encodeURIComponent(jobId)}`}
            state={{ transcript: status.transcript }}
            className="inline-flex min-h-[40px] items-center rounded-xl px-3 py-1.5 text-xs font-semibold text-[#6B1E2E] underline decoration-[#E8A317] underline-offset-4 hover:text-[#4F1420]"
          >
            Review or edit Tamil transcript
          </Link>
        </div>
      )}
    </div>
  );
}
