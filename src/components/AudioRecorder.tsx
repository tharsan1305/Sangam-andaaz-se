import { Mic, Pause, Play, RotateCcw, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface AudioRecorderProps {
  onRecordingReady: (blob: Blob | null, filename?: string) => void;
  disabled?: boolean;
}

type RecordState = 'idle' | 'recording' | 'paused' | 'recorded';

const WAVEFORM_HEIGHTS = [35, 65, 90, 50, 80, 100, 60, 85, 45, 75, 95, 55];

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AudioRecorder({ onRecordingReady, disabled = false }: AudioRecorderProps) {
  const [recordState, setRecordState] = useState<RecordState>('idle');
  const [seconds, setSeconds] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopStreamTracks = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopTimer();
      stopStreamTracks();
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const startTimer = () => {
    stopTimer();
    timerRef.current = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const handleStart = async () => {
    setMicError(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError(
        'Voice recording is not supported in this browser. You can upload an audio file below instead.'
      );
      return;
    }

    if (typeof MediaRecorder === 'undefined') {
      setMicError(
        'Audio recording is unavailable here. Please upload an mp3, wav, m4a, or webm file below.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const mimeType = preferredTypes.find((type) => MediaRecorder.isTypeSupported(type));

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        stopTimer();
        stopStreamTracks();
        const finalType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: finalType });
        const ext = finalType.includes('mp4') ? 'm4a' : finalType.includes('ogg') ? 'ogg' : 'webm';

        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        setRecordState('recorded');
        onRecordingReady(blob, `paati-recording.${ext}`);
      };

      recorder.start(250);
      setSeconds(0);
      setRecordState('recording');
      startTimer();
    } catch (err) {
      stopStreamTracks();
      const errorName = err instanceof DOMException ? err.name : '';
      if (errorName === 'NotAllowedError' || errorName === 'PermissionDeniedError') {
        setMicError(
          'Microphone permission was denied. Please allow mic access in your browser address bar, or upload an audio file below.'
        );
      } else if (errorName === 'NotFoundError' || errorName === 'DevicesNotFoundError') {
        setMicError(
          'No microphone was detected on this device. You can upload an audio file below instead.'
        );
      } else {
        setMicError(
          'Could not access the microphone. Please check your device settings or upload an audio file below.'
        );
      }
    }
  };

  const handlePauseResume = () => {
    const recorder = mediaRecorderRef.current;
    if (!recorder) return;

    if (recordState === 'recording' && recorder.state === 'recording') {
      recorder.pause();
      stopTimer();
      setRecordState('paused');
    } else if (recordState === 'paused' && recorder.state === 'paused') {
      recorder.resume();
      startTimer();
      setRecordState('recording');
    }
  };

  const handleStop = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop();
    }
  };

  const handleReset = () => {
    stopTimer();
    stopStreamTracks();
    mediaRecorderRef.current = null;
    chunksRef.current = [];
    setSeconds(0);
    setMicError(null);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setRecordState('idle');
    onRecordingReady(null);
  };

  return (
    <div className="rounded-3xl border border-[#E8A317]/35 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col items-center text-center">
        {/* Mic visual + pulse */}
        <div className="relative my-3 flex h-24 w-24 items-center justify-center">
          {recordState === 'recording' && (
            <span
              aria-hidden="true"
              className="animate-pulse-ring absolute inset-0 rounded-full bg-[#E8A317]/35"
            />
          )}
          <div
            className={`relative flex h-20 w-20 items-center justify-center rounded-full shadow-md transition ${
              recordState === 'recording'
                ? 'bg-[#6B1E2E] text-[#FFF8EC]'
                : recordState === 'paused'
                  ? 'bg-[#E8A317] text-[#2F1B12]'
                  : recordState === 'recorded'
                    ? 'bg-[#3F7D4E] text-[#FFF8EC]'
                    : 'bg-[#FFF8EC] text-[#6B1E2E] ring-2 ring-[#E8A317]/60'
            }`}
          >
            <Mic className="h-9 w-9" aria-hidden="true" />
          </div>
        </div>

        {/* Live timer */}
        <div
          aria-live="polite"
          className="font-mono text-2xl font-bold tracking-wider text-[#6B1E2E]"
        >
          {formatTimer(seconds)}
        </div>
        <p className="mt-1 text-xs font-medium text-[#6C5245]">
          {recordState === 'idle' && 'Tap Start to record Paati speaking Tamil or Tanglish'}
          {recordState === 'recording' && 'Listening carefully — speak naturally while cooking'}
          {recordState === 'paused' && 'Recording paused'}
          {recordState === 'recorded' && 'Recording ready — listen back before creating recipe'}
        </p>

        {/* Animated waveform */}
        {(recordState === 'recording' || recordState === 'paused') && (
          <div
            aria-hidden="true"
            className="mt-4 flex h-10 items-center justify-center gap-1.5 px-4"
          >
            {WAVEFORM_HEIGHTS.map((height, idx) => (
              <span
                key={idx}
                style={{
                  height: `${height}%`,
                  animationDelay: `${idx * 75}ms`,
                  animationPlayState: recordState === 'recording' ? 'running' : 'paused',
                }}
                className="animate-waveform w-1.5 rounded-full bg-[#E8A317]"
              />
            ))}
          </div>
        )}

        {/* Recorder controls */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {recordState === 'idle' && (
            <button
              type="button"
              onClick={handleStart}
              disabled={disabled}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#6B1E2E] px-6 py-3 text-base font-semibold text-[#FFF8EC] shadow-sm transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317] focus:ring-offset-2 disabled:opacity-50"
            >
              <Mic className="h-5 w-5" aria-hidden="true" />
              Start recording
            </button>
          )}

          {(recordState === 'recording' || recordState === 'paused') && (
            <>
              <button
                type="button"
                onClick={handlePauseResume}
                disabled={disabled}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border-2 border-[#E8A317] bg-[#FFF8EC] px-5 py-2.5 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#E8A317]/20 focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
              >
                {recordState === 'recording' ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Resume
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleStop}
                disabled={disabled}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#6B1E2E] px-5 py-2.5 text-sm font-semibold text-[#FFF8EC] transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
              >
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                Stop
              </button>
            </>
          )}

          {recordState === 'recorded' && (
            <button
              type="button"
              onClick={handleReset}
              disabled={disabled}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#6B1E2E]/25 bg-[#FFF8EC] px-4 py-2 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#E8A317]/15 focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Record again
            </button>
          )}
        </div>

        {/* Audio playback */}
        {previewUrl && recordState === 'recorded' && (
          <div className="mt-5 w-full rounded-2xl bg-[#FFF8EC] p-3.5 text-left">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#6B1E2E]">
              Preview recording
            </p>
            <audio
              controls
              src={previewUrl}
              className="w-full"
              aria-label="Playback of recorded recipe audio"
            />
          </div>
        )}

        {/* Friendly mic error */}
        {micError && (
          <div
            role="alert"
            className="mt-4 w-full rounded-2xl border border-[#6B1E2E]/25 bg-[#6B1E2E]/5 p-4 text-left text-sm text-[#6B1E2E]"
          >
            <p className="font-semibold">Microphone unavailable</p>
            <p className="mt-1 text-xs leading-relaxed text-[#6C5245]">{micError}</p>
            <button
              type="button"
              onClick={handleStart}
              className="mt-2.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#6B1E2E] px-3.5 py-1.5 text-xs font-semibold text-[#FFF8EC] hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
