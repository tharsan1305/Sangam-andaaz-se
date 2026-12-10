import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-cream)]/85 text-[var(--color-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[var(--color-maroon)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-cream)]"
      >
        Skip to content
      </a>

      <SiteHeader />

      {!isHome && <div aria-hidden="true" className="no-print recipe-outline-bg" />}

      <main
        id="main-content"
        className={
          isHome
            ? 'w-full flex-1'
            : 'mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8'
        }
      >
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}
