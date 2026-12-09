import { BookOpen, Mic, UtensilsCrossed } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { IS_MOCK_MODE } from '../lib/api';

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#FFF8EC] text-[#2F1B12] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#6B1E2E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFF8EC]"
      >
        Skip to content
      </a>

      <header className="no-print sticky top-0 z-30 border-b border-[#E8A317]/25 bg-[#FFF8EC]/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="group flex items-center gap-2.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#E8A317]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#6B1E2E] text-[#E8A317] shadow-sm transition group-hover:scale-105">
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-serif text-lg font-bold leading-tight text-[#6B1E2E]">
                Andaaz Se
              </span>
              <span className="hidden text-[11px] font-medium text-[#6C5245] sm:block">
                Paati&apos;s recipes, in real measurements
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-2">
            {IS_MOCK_MODE && (
              <span
                title="Running in local mock mode"
                className="hidden rounded-full border border-[#E8A317]/50 bg-[#E8A317]/15 px-2.5 py-1 text-xs font-semibold text-[#6B1E2E] sm:inline-flex"
              >
                Demo Mode
              </span>
            )}
            <Link
              to="/record"
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#E8A317] ${
                isActive('/record')
                  ? 'bg-[#6B1E2E] text-[#FFF8EC]'
                  : 'text-[#6B1E2E] hover:bg-[#E8A317]/20'
              }`}
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>Record</span>
            </Link>
            <Link
              to="/book"
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#E8A317] ${
                isActive('/book')
                  ? 'bg-[#6B1E2E] text-[#FFF8EC]'
                  : 'text-[#6B1E2E] hover:bg-[#E8A317]/20'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Family recipe book</span>
              <span className="sm:hidden">Book</span>
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      <footer className="no-print border-t border-[#E8A317]/20 py-5 text-center text-xs text-[#6C5245]">
        <div className="mx-auto max-w-4xl px-4">
          Andaaz Se — Preserving Paati&apos;s Tamil kitchen wisdom in exact grams.
        </div>
      </footer>
    </div>
  );
}
