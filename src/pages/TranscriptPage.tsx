import { ArrowRight, Check, Edit3, FastForward } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ErrorCard } from '../components/ErrorCard';
import { LoadingCard } from '../components/LoadingCard';
import { useAppState } from '../context/AppStateContext';
import { api } from '../lib/api';
import type { TranscriptLine } from '../types/recipe';

interface TranscriptLocationState {
  transcript?: TranscriptLine[];
}

export function TranscriptPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = (location.state as TranscriptLocationState | null) ?? null;

  const { jobSessions, markTranscriptReviewed } = useAppState();
  const session = jobId ? jobSessions[jobId] : undefined;

  const [lines, setLines] = useState<TranscriptLine[]>(
    () => session?.editedTranscript ?? routeState?.transcript ?? []
  );
  const [loading, setLoading] = useState<boolean>(lines.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadTranscript = useCallback(async () => {
    if (!jobId) return;
    setLoading(true);
    setError(null);
    try {
      const status = await api.getJobStatus(jobId);
      if (status.transcript && status.transcript.length > 0) {
        setLines(status.transcript);
      } else {
        setLines([]);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load transcript from the server.'
      );
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    if (lines.length === 0 && jobId) {
      void loadTranscript();
    }
  }, [jobId, lines.length, loadTranscript]);

  const updateLine = (index: number, field: 'ta' | 'en', value: string) => {
    setLines((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleContinue = async (saveEdits: boolean) => {
    if (!jobId) return;
    setSaving(true);
    try {
      if (saveEdits) {
        await api.saveTranscriptDraft(jobId, lines);
      }
      markTranscriptReviewed(jobId, saveEdits ? lines : undefined);
      navigate(`/processing/${encodeURIComponent(jobId)}`, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save transcript changes.');
      setSaving(false);
    }
  };

  const handleSkip = () => {
    if (!jobId) return;
    markTranscriptReviewed(jobId);
    navigate(`/processing/${encodeURIComponent(jobId)}`, { replace: true });
  };

  if (!jobId) {
    return (
      <ErrorCard
        title="Missing recipe job"
        message="No recording job ID was provided."
        onRetry={() => navigate('/record')}
        retryLabel="Back to record"
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-[#E8A317]/20 px-3 py-1 text-xs font-semibold text-[#6B1E2E]">
            Optional check
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#6B1E2E]">
            Check Paati&apos;s words
          </h1>
          <p className="text-sm text-[#6C5245]">
            Edit any Tamil or English line if an ingredient name sounded off, or skip straight ahead.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          disabled={saving}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#6B1E2E]/25 bg-white px-4 py-2 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#E8A317]/15 focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
        >
          <span>Skip</span>
          <FastForward className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {loading && (
        <LoadingCard
          title="Loading transcript..."
          subtitle="Fetching Paati's Tamil and English lines."
        />
      )}

      {error && (
        <ErrorCard
          title="Couldn't load transcript"
          message={error}
          onRetry={() => void loadTranscript()}
        />
      )}

      {!loading && !error && lines.length === 0 && (
        <div className="rounded-3xl border border-[#E8A317]/35 bg-white p-6 text-center shadow-sm">
          <h2 className="font-serif text-xl font-semibold text-[#6B1E2E]">
            Transcript isn&apos;t ready yet
          </h2>
          <p className="mt-1.5 text-sm text-[#6C5245]">
            Audio transcription is still in progress, or you can skip straight back to processing.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => void loadTranscript()}
              className="min-h-[44px] rounded-2xl border border-[#E8A317] bg-[#FFF8EC] px-5 py-2 text-sm font-semibold text-[#6B1E2E]"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[44px] rounded-2xl bg-[#6B1E2E] px-5 py-2 text-sm font-semibold text-[#FFF8EC]"
            >
              Continue processing
            </button>
          </div>
        </div>
      )}

      {!loading && !error && lines.length > 0 && (
        <>
          <div className="space-y-4">
            {lines.map((line, index) => (
              <div
                key={index}
                className="rounded-3xl border border-[#E8A317]/35 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6B1E2E]/70">
                    Line {index + 1}
                  </span>
                  <Edit3 className="h-3.5 w-3.5 text-[#6C5245]" aria-hidden="true" />
                </div>

                <label
                  htmlFor={`ta-line-${index}`}
                  className="block text-xs font-semibold text-[#6B1E2E]"
                >
                  Tamil / Tanglish
                </label>
                <textarea
                  id={`ta-line-${index}`}
                  rows={2}
                  value={line.ta}
                  onChange={(e) => updateLine(index, 'ta', e.target.value)}
                  className="mt-1 w-full rounded-2xl border border-[#E8A317]/40 bg-[#FFF8EC]/60 px-3.5 py-2.5 text-sm font-medium text-[#2F1B12] focus:border-[#6B1E2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                />

                <label
                  htmlFor={`en-line-${index}`}
                  className="mt-3 block text-xs font-semibold text-[#6C5245]"
                >
                  English meaning
                </label>
                <textarea
                  id={`en-line-${index}`}
                  rows={2}
                  value={line.en}
                  onChange={(e) => updateLine(index, 'en', e.target.value)}
                  className="mt-1 w-full rounded-2xl border border-[#E8A317]/30 bg-white px-3.5 py-2 text-sm text-[#6C5245] focus:border-[#6B1E2E] focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleContinue(false)}
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-[#3F7D4E] bg-[#EAF4EC] px-5 py-3 text-base font-semibold text-[#3F7D4E] transition hover:bg-[#3F7D4E] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#3F7D4E] disabled:opacity-60"
            >
              <Check className="h-5 w-5" aria-hidden="true" />
              <span>Looks good</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleContinue(true)}
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#6B1E2E] px-5 py-3 text-base font-semibold text-[#FFF8EC] shadow-sm transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317] disabled:opacity-60"
            >
              <span>Fix and continue</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
