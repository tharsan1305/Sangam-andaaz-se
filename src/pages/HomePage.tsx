import { ArrowRight, BookOpen, Mic, Scale, Sparkles, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KolamDivider } from '../components/KolamDivider';

export function HomePage() {
  return (
    <div className="space-y-8 pb-6">
      {/* Hero section */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E8A317]/35 bg-white p-6 shadow-sm sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#E8A317]/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#6B1E2E]/10 blur-2xl"
        />

        <div className="relative max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E8A317]/45 bg-[#FFF8EC] px-3.5 py-1.5 text-xs font-semibold text-[#6B1E2E]">
            <Sparkles className="h-3.5 w-3.5 text-[#E8A317]" aria-hidden="true" />
            <span>Tamil &amp; Tanglish kitchen wisdom, measured</span>
          </div>

          <h1 className="font-serif text-4xl font-bold tracking-tight text-[#6B1E2E] sm:text-5xl">
            Andaaz Se
          </h1>
          <p className="font-serif text-xl font-medium text-[#6B1E2E]/85 sm:text-2xl">
            Paati&apos;s recipes, in real measurements
          </p>
          <p className="text-base leading-relaxed text-[#6C5245]">
            Record your grandmother explaining her sambar, rasam, or kootu while she cooks. We
            listen to Tamil and Tanglish and turn vague cues like{' '}
            <span className="font-semibold italic text-[#6B1E2E]">&ldquo;oru kai paruppu&rdquo;</span>{' '}
            or <span className="font-semibold italic text-[#6B1E2E]">&ldquo;lemon size puli&rdquo;</span>{' '}
            into reliable gram weights you can cook every time.
          </p>

          {/* Primary & secondary CTAs */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/record"
              className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl bg-[#6B1E2E] px-7 py-3.5 text-base font-semibold text-[#FFF8EC] shadow-md transition hover:bg-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317] focus:ring-offset-2 focus:ring-offset-white"
            >
              <Mic className="h-5 w-5 text-[#E8A317]" aria-hidden="true" />
              <span>Record paati&apos;s recipe</span>
            </Link>

            <Link
              to="/record?mode=upload"
              className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl border-2 border-[#E8A317] bg-[#FFF8EC] px-6 py-3.5 text-base font-semibold text-[#6B1E2E] transition hover:bg-[#E8A317]/20 focus:outline-none focus:ring-2 focus:ring-[#6B1E2E] focus:ring-offset-2 focus:ring-offset-white"
            >
              <Upload className="h-5 w-5" aria-hidden="true" />
              <span>Upload an audio file</span>
            </Link>
          </div>

          <div className="pt-1">
            <Link
              to="/book"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#6B1E2E] underline decoration-[#E8A317] decoration-2 underline-offset-4 transition hover:text-[#4F1420] focus:outline-none focus:ring-2 focus:ring-[#E8A317] rounded-lg px-1"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Family recipe book</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <KolamDivider />

      {/* How it works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-4">
        <h2
          id="how-it-works-heading"
          className="text-center font-serif text-2xl font-bold text-[#6B1E2E]"
        >
          From kitchen voice note to gram scale
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-[#E8A317]/30 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6B1E2E]/10 text-[#6B1E2E]">
              <Mic className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#6B1E2E]">
              1. Capture her voice
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6C5245]">
              Record live in the kitchen or upload a voice note in Tamil or Tanglish.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8A317]/30 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8A317]/20 text-[#6B1E2E]">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#6B1E2E]">
              2. Decode &ldquo;oru kai&rdquo;
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6C5245]">
              Amazon Transcribe, Bedrock, and Strands Agent convert handfuls and pinches into grams.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8A317]/30 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3F7D4E]/15 text-[#3F7D4E]">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#6B1E2E]">
              3. Scale &amp; keep forever
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6C5245]">
              Adjust servings or hand size live, print cleanly, and save to your family recipe book.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
