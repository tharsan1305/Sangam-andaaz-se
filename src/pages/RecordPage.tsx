import { ArrowLeft, CheckCircle2, FileAudio, Loader2, Sparkles, Upload } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AudioRecorder } from '../components/AudioRecorder';
import { ErrorCard } from '../components/ErrorCard';
import { KolamDivider } from '../components/KolamDivider';
import { useAppState } from '../context/AppStateContext';
import { api, IS_MOCK_MODE } from '../lib/api';

const ACCEPTED_EXTENSIONS = ['.mp3', '.wav', '.m4a', '.webm'];

function isSupportedAudioFile(file: File): boolean {
  const lower = file.name.toLowerCase();
  if (ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
    return true;
  }
  return file.type.startsWith('audio/');
}

export function RecordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'upload' ? 'upload' : 'record';

  const { setJobSession } = useAppState();

  const [inputMode, setInputMode] = useState<'record' | 'upload'>(initialMode);
  const [recipeName, setRecipeName] = useState("Paati's Sambar");
  const [servings, setServings] = useState<number>(4);

  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedFilename, setRecordedFilename] = useState<string>('paati-recording.webm');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setInputMode(searchParams.get('mode') === 'upload' ? 'upload' : 'record');
  }, [searchParams]);

  const activeAudio: Blob | File | null =
    inputMode === 'record' ? recordedBlob : uploadedFile;

  const activeFilename =
    inputMode === 'record'
      ? recordedFilename
      : uploadedFile?.name ?? 'paati-recipe.mp3';

  const activeContentType =
    (activeAudio && activeAudio.type) || 'audio/webm';

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    setSubmitError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (!isSupportedAudioFile(file)) {
      setFileError('Please choose an mp3, wav, m4a, or webm audio file.');
      setUploadedFile(null);
      return;
    }

    setUploadedFile(file);
  };

  const handleUseDemoSample = () => {
    setFileError(null);
    setSubmitError(null);
    const demoBlob = new File(['demo-paati-sambar-audio'], 'paati-sambar-tamil.m4a', {
      type: 'audio/mp4',
    });
    setInputMode('upload');
    setUploadedFile(demoBlob);
  };

  const submitAudio = async () => {
    if (!activeAudio) {
      setSubmitError('Please record Paati’s voice or upload an audio file first.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const cleanName = recipeName.trim() || "Paati's Sambar";
      const cleanServings = Number.isFinite(servings) && servings > 0 ? Math.round(servings) : 4;

      const { uploadUrl, audioKey, jobId } = await api.getUploadUrl({
        filename: activeFilename,
        contentType: activeContentType,
      });

      await api.uploadAudio(uploadUrl, activeAudio, activeContentType);

      await api.startProcess({
        jobId,
        audioKey,
        recipeName: cleanName,
        servings: cleanServings,
      });

      setJobSession(jobId, {
        recipeName: cleanName,
        servings: cleanServings,
        transcriptReviewed: false,
      });

      navigate(`/processing/${encodeURIComponent(jobId)}`);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not upload audio and start processing. Please try again.'
      );
      setSubmitting(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submitAudio();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-8">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-[#6B1E2E] hover:bg-[#E8A317]/20 focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Home</span>
        </Link>

        {IS_MOCK_MODE && (
          <button
            type="button"
            onClick={handleUseDemoSample}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E8A317] bg-[#FFF8EC] px-3.5 py-1.5 text-xs font-semibold text-[#6B1E2E] shadow-xs transition hover:bg-[#E8A317]/20 focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E8A317]" aria-hidden="true" />
            <span>Load sample Tamil audio</span>
          </button>
        )}
      </div>

      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-bold text-[#6B1E2E]">
          Capture Paati&apos;s recipe
        </h1>
        <p className="text-sm leading-relaxed text-[#6C5245]">
          Record directly while she cooks, or upload a voice clip in Tamil or Tanglish.
        </p>
      </div>

      {/* Mode toggle tabs */}
      <div
        role="tablist"
        aria-label="Audio input method"
        className="grid grid-cols-2 gap-2 rounded-2xl border border-[#E8A317]/35 bg-[#F7ECD6]/70 p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={inputMode === 'record'}
          onClick={() => setInputMode('record')}
          className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#E8A317] ${
            inputMode === 'record'
              ? 'bg-[#6B1E2E] text-[#FFF8EC] shadow-sm'
              : 'text-[#6B1E2E] hover:bg-white/60'
          }`}
        >
          Record voice
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inputMode === 'upload'}
          onClick={() => setInputMode('upload')}
          className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#E8A317] ${
            inputMode === 'upload'
              ? 'bg-[#6B1E2E] text-[#FFF8EC] shadow-sm'
              : 'text-[#6B1E2E] hover:bg-white/60'
          }`}
        >
          Upload audio file
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {inputMode === 'record' ? (
          <AudioRecorder
            disabled={submitting}
            onRecordingReady={(blob, filename) => {
              setRecordedBlob(blob);
              if (filename) setRecordedFilename(filename);
              setSubmitError(null);
            }}
          />
        ) : (
          <div className="rounded-3xl border border-[#E8A317]/35 bg-white p-6 shadow-sm">
            <label
              htmlFor="audio-file-input"
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E8A317]/70 bg-[#FFF8EC]/70 px-6 py-10 text-center transition hover:border-[#6B1E2E] hover:bg-[#FFF8EC]"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8A317]/20 text-[#6B1E2E]">
                <Upload className="h-7 w-7" aria-hidden="true" />
              </div>
              <span className="font-serif text-lg font-semibold text-[#6B1E2E]">
                Choose an audio file
              </span>
              <span className="mt-1 text-xs text-[#6C5245]">
                Supports MP3, WAV, M4A, and WEBM voice notes
              </span>
              <input
                ref={fileInputRef}
                id="audio-file-input"
                type="file"
                accept=".mp3,.wav,.m4a,.webm,audio/*"
                onChange={handleFileChange}
                disabled={submitting}
                className="sr-only"
              />
            </label>

            {uploadedFile && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#3F7D4E]/30 bg-[#EAF4EC] px-4 py-3 text-sm text-[#2F1B12]">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <FileAudio className="h-5 w-5 shrink-0 text-[#3F7D4E]" aria-hidden="true" />
                  <span className="truncate font-medium">{uploadedFile.name}</span>
                </div>
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3F7D4E]" aria-hidden="true" />
              </div>
            )}

            {fileError && (
              <p role="alert" className="mt-3 text-sm font-medium text-[#6B1E2E]">
                {fileError}
              </p>
            )}
          </div>
        )}

        <KolamDivider />

        {/* Recipe metadata inputs */}
        <div className="grid grid-cols-1 gap-4 rounded-3xl border border-[#E8A317]/35 bg-white p-5 shadow-sm sm:grid-cols-3 sm:p-6">
          <div className="sm:col-span-2">
            <label
              htmlFor="recipe-name-input"
              className="block text-sm font-semibold text-[#6B1E2E]"
            >
              Recipe name
            </label>
            <input
              id="recipe-name-input"
              type="text"
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              placeholder="e.g. Paati's sambar"
              disabled={submitting}
              required
              className="mt-1.5 w-full min-h-[48px] rounded-2xl border border-[#E8A317]/50 bg-[#FFF8EC]/60 px-4 py-2.5 text-base text-[#2F1B12] placeholder:text-[#6C5245]/60 focus:border-[#6B1E2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
            />
          </div>

          <div>
            <label
              htmlFor="servings-input"
              className="block text-sm font-semibold text-[#6B1E2E]"
            >
              Servings
            </label>
            <input
              id="servings-input"
              type="number"
              min={1}
              max={50}
              value={servings}
              onChange={(e) => setServings(Math.max(1, Number(e.target.value) || 1))}
              disabled={submitting}
              required
              className="mt-1.5 w-full min-h-[48px] rounded-2xl border border-[#E8A317]/50 bg-[#FFF8EC]/60 px-4 py-2.5 text-base text-[#2F1B12] focus:border-[#6B1E2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
            />
          </div>
        </div>

        {submitError && (
          <ErrorCard
            title="Could not start recipe conversion"
            message={submitError}
            onRetry={() => void submitAudio()}
          />
        )}

        <button
          type="submit"
          disabled={submitting || !activeAudio}
          className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#6B1E2E] px-6 py-4 text-lg font-semibold text-[#FFF8EC] shadow-md transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317] focus:ring-offset-2 focus:ring-offset-[#FFF8EC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Sending to kitchen...</span>
            </>
          ) : (
            <span>Make recipe</span>
          )}
        </button>

        {!activeAudio && (
          <p className="text-center text-xs text-[#6C5245]">
            {inputMode === 'record'
              ? 'Record and stop a voice clip above to enable "Make recipe".'
              : 'Select an audio file above (or load sample audio) to enable "Make recipe".'}
          </p>
        )}
      </form>
    </div>
  );
}
