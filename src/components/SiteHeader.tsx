import { BookOpen, Menu, Mic, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Motif } from './Motif';

function GopuramMotif({ scrolled }: { scrolled: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-5 w-5"
    >
      {/* Minimal architectural gopuram silhouette */}
      <path
        d="M12 2L14 5H10L12 2Z"
        fill={scrolled ? 'var(--color-turmeric)' : 'var(--color-turmeric)'}
      />
      <path
        d="M8.5 6.5H15.5L17 10H7L8.5 6.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M6 11.5H18L19.5 16H4.5L6 11.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 17.5H20.5V21H3.5V17.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M10.5 21V18.5H13.5V21" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SiteHeader() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinkClass = (active: boolean) => {
    if (scrolled) {
      return active
        ? 'bg-[var(--color-turmeric)] text-[var(--color-ink)]'
        : 'text-[var(--color-cream)] hover:bg-[var(--color-cream)]/15';
    }
    return active
      ? 'bg-[var(--color-maroon)] text-[var(--color-cream)]'
      : 'text-[var(--color-maroon)] hover:bg-[var(--color-turmeric)]/20';
  };

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[var(--color-brass)]/40 bg-[var(--color-maroon)] text-[var(--color-cream)] shadow-md'
          : 'border-b border-[var(--color-turmeric)]/30 bg-[var(--color-cream)]/95 text-[var(--color-ink)] backdrop-blur'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)]"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-2xl shadow-sm transition group-hover:scale-105 ${
              scrolled
                ? 'bg-[var(--color-cream)]/15 text-[var(--color-turmeric)]'
                : 'bg-[var(--color-maroon)] text-[var(--color-turmeric)]'
            }`}
          >
            <GopuramMotif scrolled={scrolled} />
          </span>
          <span>
            <span
              className={`block font-serif text-lg font-bold leading-tight ${
                scrolled ? 'text-[var(--color-cream)]' : 'text-[var(--color-maroon)]'
              }`}
            >
              Sangam Andaaz Se
            </span>
            <span
              className={`hidden text-[11px] font-medium sm:block ${
                scrolled ? 'text-[var(--color-cream)]/80' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              Kongu &amp; Kovil Heritage Kitchen
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 md:flex">
          <Link
            to="/kongu-kitchen"
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] ${navLinkClass(
              isActive('/kongu-kitchen')
            )}`}
          >
            <Motif
              name="yali"
              size={18}
              className={`h-4 w-4 shrink-0 ${
                scrolled || isActive('/kongu-kitchen') ? 'invert opacity-90' : 'opacity-80'
              }`}
            />
            <span>Kongu Kitchen</span>
          </Link>
          <Link
            to="/kovil-kitchen"
            className={`inline-flex min-h-[40px] items-center rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] ${navLinkClass(
              isActive('/kovil-kitchen')
            )}`}
          >
            Kovil Kitchen
          </Link>
          <Link
            to="/cooking-basics"
            className={`inline-flex min-h-[40px] items-center rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] ${navLinkClass(
              isActive('/cooking-basics')
            )}`}
          >
            Basics
          </Link>
          <Link
            to="/record"
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] ${navLinkClass(
              isActive('/record')
            )}`}
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            <span>Record</span>
          </Link>
          <Link
            to="/book"
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--color-turmeric)] ${navLinkClass(
              isActive('/book')
            )}`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Recipe Book</span>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border md:hidden ${
            scrolled
              ? 'border-[var(--color-cream)]/30 text-[var(--color-cream)]'
              : 'border-[var(--color-maroon)]/25 text-[var(--color-maroon)]'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`border-t px-4 py-3 md:hidden ${
            scrolled
              ? 'border-[var(--color-cream)]/20 bg-[var(--color-maroon)]'
              : 'border-[var(--color-turmeric)]/25 bg-[var(--color-cream)]'
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <Link
              to="/kongu-kitchen"
              className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${navLinkClass(
                isActive('/kongu-kitchen')
              )}`}
            >
              Kongu Kitchen
            </Link>
            <Link
              to="/kovil-kitchen"
              className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${navLinkClass(
                isActive('/kovil-kitchen')
              )}`}
            >
              Kovil Kitchen
            </Link>
            <Link
              to="/cooking-basics"
              className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${navLinkClass(
                isActive('/cooking-basics')
              )}`}
            >
              Kongu Cooking Basics
            </Link>
            <Link
              to="/record"
              className={`inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${navLinkClass(
                isActive('/record')
              )}`}
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>Record Recipe</span>
            </Link>
            <Link
              to="/book"
              className={`inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${navLinkClass(
                isActive('/book')
              )}`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Family Recipe Book</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
