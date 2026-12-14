import { useEffect, useState } from 'react';
import { Moon, Play, Sun } from 'lucide-react';
import { DEFAULT_PORTFOLIO_DATA } from './data/portfolioData';
import { OntologyGraphWorld } from './components/OntologyGraphWorld';
import { WrappedDeck } from './components/WrappedDeck';
import { downloadWrappedCardPng } from './utils/wrappedExport';

const THEME_STORAGE_KEY = 'kalidask-graph-theme';

export default function App() {
  const [wrappedOpen, setWrappedOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Default to obsidian dark
    }
    return 'dark';
  });

  const [reducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[#F5F7FB] text-[#111218] transition-colors duration-200 dark:bg-[#03040A] dark:text-[#F4F4F6]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#F5B82E] focus:px-4 focus:py-2 text-sm font-semibold text-[#070709] shadow-lg focus:outline-none"
      >
        Skip to ontology graph
      </a>

      {/* Floating Minimal Header: Brand + Replay Only */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 h-16">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-5">
          <span className="pointer-events-auto font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 dark:text-white">
            {DEFAULT_PORTFOLIO_DATA.shortBrand}
          </span>

          <div className="pointer-events-auto flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/80 bg-white/85 text-slate-800 shadow-sm backdrop-blur-xl transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/15 dark:bg-[#090D1A]/80 dark:text-slate-100 dark:hover:bg-white/[0.12] dark:focus-visible:ring-[#F5B82E]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#F5B82E]" />
              ) : (
                <Moon className="h-4 w-4 text-[#B45309]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setWrappedOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-900/10 bg-[#111218] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none whitespace-nowrap shrink-0 dark:border-[#F5B82E]/30 dark:bg-[#F5B82E] dark:text-[#070709] dark:hover:bg-[#f7c552] dark:focus-visible:ring-white"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              2026 Replay
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Single-Page Ontology Graph World */}
      <OntologyGraphWorld
        profile={DEFAULT_PORTFOLIO_DATA}
        theme={theme}
        reducedMotion={reducedMotion}
        onDownloadCard={() => downloadWrappedCardPng(DEFAULT_PORTFOLIO_DATA)}
      />

      {/* Fullscreen Build Wrapped 2026 Modal */}
      {wrappedOpen && (
        <WrappedDeck
          profile={DEFAULT_PORTFOLIO_DATA}
          isFullscreen
          initialSlide={0}
          reducedMotion={reducedMotion}
          onCloseFullscreen={() => setWrappedOpen(false)}
        />
      )}
    </div>
  );
}
