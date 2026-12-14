import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Download,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { HERO_ARTWORK, PortfolioProfile, PortfolioProject } from '../data/portfolioData';
import { buildWrappedSummaryText, downloadWrappedCardPng } from '../utils/wrappedExport';
import { ResilientImage } from './ResilientImage';

interface WrappedDeckProps {
  profile: PortfolioProfile;
  isFullscreen?: boolean;
  initialSlide?: number;
  reducedMotion?: boolean;
  onExpandFullscreen?: (currentSlide: number) => void;
  onCloseFullscreen?: () => void;
  onSelectProject?: (project: PortfolioProject) => void;
}

const SLIDE_LABELS = [
  '01. Cover',
  '02. Capability Split',
  '03. Principal Systems',
  '04. 16-Year Arc',
  '05. Archetype',
  '06. Receipt',
];

const SLIDE_DURATION_MS = 6800;

export function WrappedDeck({
  profile,
  isFullscreen = false,
  initialSlide = 0,
  reducedMotion = false,
  onExpandFullscreen,
  onCloseFullscreen,
  onSelectProject,
}: WrappedDeckProps) {
  const osReducedMotion = useReducedMotion();
  const disableMotion = Boolean(reducedMotion || osReducedMotion);

  const [slideIndex, setSlideIndex] = useState(initialSlide);
  const [isPlaying, setIsPlaying] = useState(isFullscreen && !disableMotion);
  const [selectedMilestoneIdx, setSelectedMilestoneIdx] = useState<number>(
    Math.max(0, profile.wrapped.careerMilestones.length - 1)
  );
  const [copied, setCopied] = useState(false);

  const totalSlides = SLIDE_LABELS.length;

  useEffect(() => {
    setSlideIndex(initialSlide);
  }, [initialSlide]);

  useEffect(() => {
    if (disableMotion) setIsPlaying(false);
  }, [disableMotion]);

  const goNext = useCallback(() => {
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isPlaying || disableMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, disableMotion, totalSlides]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onCloseFullscreen?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, goNext, goPrev, onCloseFullscreen]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildWrappedSummaryText(profile));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  const transition = disableMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const };

  const activeMilestone =
    profile.wrapped.careerMilestones[selectedMilestoneIdx] ??
    profile.wrapped.careerMilestones[profile.wrapped.careerMilestones.length - 1];

  const deckBody = (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-white/12 dark:bg-[#101014] dark:text-[#F4F4F6] dark:shadow-none ${
        isFullscreen ? 'h-[min(88vh,760px)] w-full max-w-[560px]' : 'h-full min-h-[520px] w-full'
      }`}
    >
      {/* Top Progress Segments & Controls */}
      <div className="relative z-20 px-5 pt-5">
        <div
          className="grid grid-cols-6 gap-1.5"
          role="tablist"
          aria-label="Build Wrapped 2026 chapters"
        >
          {SLIDE_LABELS.map((label, idx) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={slideIndex === idx}
              aria-label={`Jump to chapter ${label}`}
              onClick={() => setSlideIndex(idx)}
              className="group py-2 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:focus-visible:ring-[#F5B82E]"
            >
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/15">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${
                    idx <= slideIndex
                      ? 'w-full bg-[#B45309] dark:bg-[#F5B82E]'
                      : 'w-0 bg-zinc-400 group-hover:w-1/2 dark:bg-white/40'
                  }`}
                />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between gap-3 text-xs">
          <span className="font-mono tabular-nums text-zinc-700 dark:text-[#E4E4EA]">
            {SLIDE_LABELS[slideIndex]} · {profile.wrapped.edition}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              disabled={disableMotion}
              aria-label={isPlaying ? 'Pause autoplay' : 'Play Wrapped slides'}
              title={disableMotion ? 'Autoplay paused while Reduced Motion is on' : undefined}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors hover:bg-zinc-100 disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-[#E4E4EA] dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#F5B82E]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            {!isFullscreen && onExpandFullscreen && (
              <button
                type="button"
                onClick={() => onExpandFullscreen(slideIndex)}
                aria-label="Open fullscreen Build Wrapped story"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-[#E4E4EA] dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#F5B82E]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            )}

            {isFullscreen && onCloseFullscreen && (
              <button
                type="button"
                onClick={onCloseFullscreen}
                aria-label="Close fullscreen story"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-300 bg-zinc-100 text-zinc-900 transition-colors hover:bg-zinc-200 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:border-white/15 dark:bg-white/[0.08] dark:text-[#F4F4F6] dark:hover:bg-white/[0.16] dark:focus-visible:ring-[#F5B82E]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stage Body */}
      <div className="relative z-10 flex flex-1 flex-col px-6 py-4" aria-live="polite">
        <AnimatePresence mode="wait">
          {slideIndex === 0 && (
            <motion.div
              key="slide-cover"
              initial={disableMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={disableMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-[#0A0A0D]"
            >
              <ResilientImage
                src={HERO_ARTWORK}
                alt="Architectural obsidian monoliths illuminated by an amber beam"
                fallbackTitle="Build Wrapped 2026"
                className="absolute inset-0 h-full w-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/65 to-[#070709]/25" />

              <div className="relative z-10 flex items-center justify-between p-5 font-mono text-xs text-[#E4E4EA]">
                <span>{profile.organization}</span>
                <span className="tabular-nums">Since {profile.buildingSince}</span>
              </div>

              <div className="relative z-10 p-5">
                <p className="text-xs font-semibold text-[#F5B82E]">
                  {profile.name} · {profile.role}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                  {profile.wrapped.headlineStatValue}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#E4E4EA]">
                  {profile.wrapped.headlineStatLabel}
                </p>
              </div>
            </motion.div>
          )}

          {slideIndex === 1 && (
            <motion.div
              key="slide-stack"
              initial={disableMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={disableMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition}
              className="flex flex-1 flex-col justify-between py-2"
            >
              <div>
                <p className="text-xs font-semibold text-[#B45309] dark:text-[#F5B82E]">
                  Platform Capability Split
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F4F4F6]">
                  Breadth With a Platform Center
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-[#B4B4C0]">
                  Core engineering languages:{' '}
                  <span className="font-medium text-zinc-900 dark:text-[#F4F4F6]">
                    {profile.wrapped.coreLanguage}
                  </span>
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {profile.wrapped.skillTracks.map((track, idx) => (
                  <div key={track.name}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="font-semibold text-zinc-900 dark:text-[#F4F4F6]">
                        {track.name}
                      </span>
                      <span className="font-mono text-xs font-medium tabular-nums text-[#B45309] dark:text-[#F5B82E]">
                        {track.share}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                      <motion.div
                        initial={disableMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          disableMotion
                            ? { duration: 0 }
                            : { duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }
                        }
                        style={{ width: `${track.share}%`, transformOrigin: 'left' }}
                        className={`h-full rounded-full ${
                          idx === 0
                            ? 'bg-[#B45309] dark:bg-[#F5B82E]'
                            : 'bg-zinc-700 dark:bg-[#D4D4DC]'
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-[#A6A6B2]">
                      {track.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {slideIndex === 2 && (
            <motion.div
              key="slide-builds"
              initial={disableMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={disableMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition}
              className="flex flex-1 flex-col justify-between py-2"
            >
              <div>
                <p className="text-xs font-semibold text-[#B45309] dark:text-[#F5B82E]">
                  Principal Systems
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F4F4F6]">
                  Platforms Built for Leverage
                </h3>
              </div>

              <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-white/10 dark:border-white/10">
                {profile.projects.slice(0, 4).map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProject?.(proj)}
                    className="group flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:hover:bg-white/[0.04] dark:focus-visible:ring-[#F5B82E]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs tabular-nums text-[#B45309] dark:text-[#F5B82E]">
                          {proj.index}.
                        </span>
                        <span className="truncate font-semibold text-zinc-900 transition-colors group-hover:text-[#B45309] dark:text-[#F4F4F6] dark:group-hover:text-[#F5B82E]">
                          {proj.title}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate pl-7 text-xs text-zinc-600 dark:text-[#A6A6B2]">
                        {proj.domainTag} · {proj.stack.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-zinc-700 group-hover:text-zinc-950 dark:text-[#C9C9D2] dark:group-hover:text-white">
                      Inspect
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-3 text-xs text-zinc-600 dark:text-[#A6A6B2]">
                Select any system to open its architecture and outcome case study.
              </p>
            </motion.div>
          )}

          {slideIndex === 3 && (
            <motion.div
              key="slide-arc"
              initial={disableMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={disableMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition}
              className="flex flex-1 flex-col justify-between py-2"
            >
              <div>
                <p className="text-xs font-semibold text-[#B45309] dark:text-[#F5B82E]">
                  16-Year Career Arc
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F4F4F6]">
                  2009 to 2026 Across 11 Companies
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600 dark:text-[#B4B4C0]">
                  Select or focus any milestone bar below to inspect scope growth.
                </p>
              </div>

              <div className="my-5">
                <div
                  className="grid grid-cols-9 items-end gap-2 pt-4"
                  role="group"
                  aria-label="Career progression milestones from 2009 to 2026"
                >
                  {profile.wrapped.careerMilestones.map((m, idx) => {
                    const isSelected = idx === selectedMilestoneIdx;
                    const heights = ['h-10', 'h-14', 'h-20', 'h-28'];
                    const barHeight = heights[Math.min(3, Math.max(0, m.intensity - 1))];
                    return (
                      <button
                        key={`${m.year}-${m.company}`}
                        type="button"
                        onClick={() => setSelectedMilestoneIdx(idx)}
                        onMouseEnter={() => setSelectedMilestoneIdx(idx)}
                        onFocus={() => setSelectedMilestoneIdx(idx)}
                        aria-pressed={isSelected}
                        aria-label={`${m.year}: ${m.company}, ${m.role}`}
                        className="group flex flex-col items-center gap-2 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none dark:focus-visible:ring-[#F5B82E]"
                      >
                        <div
                          className={`w-full rounded-t-md transition-colors ${barHeight} ${
                            isSelected
                              ? 'bg-[#B45309] dark:bg-[#F5B82E]'
                              : 'bg-zinc-300 group-hover:bg-zinc-400 dark:bg-white/18 dark:group-hover:bg-white/35'
                          }`}
                        />
                        <span className="font-mono text-[11px] tabular-nums text-zinc-600 dark:text-[#A6A6B2]">
                          {m.year.slice(0, 4)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {activeMilestone && (
                  <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/10 dark:bg-[#0A0A0D]">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-lg font-bold text-zinc-900 dark:text-[#F4F4F6]">
                        {activeMilestone.company}
                      </p>
                      <span className="font-mono text-xs tabular-nums text-[#B45309] dark:text-[#F5B82E]">
                        {activeMilestone.year}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-zinc-800 dark:text-[#E4E4EA]">
                      {activeMilestone.role}
                    </p>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-[#A6A6B2]">
                      {activeMilestone.scope}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {slideIndex === 4 && (
            <motion.div
              key="slide-archetype"
              initial={disableMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={disableMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition}
              className="flex flex-1 flex-col justify-between py-2"
            >
              <div>
                <p className="text-xs font-semibold text-[#B45309] dark:text-[#F5B82E]">
                  2026 Platform Archetype
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-[#F4F4F6]">
                  {profile.wrapped.archetype}
                </h3>
                <blockquote className="mt-3 text-sm italic leading-relaxed text-zinc-700 dark:text-[#E4E4EA]">
                  “{profile.wrapped.quote}”
                </blockquote>
              </div>

              <div className="mt-5 space-y-3.5 border-t border-zinc-200 pt-4 dark:border-white/10">
                {profile.principles.map((p) => (
                  <div key={p.index} className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#B45309] dark:text-[#F5B82E]">
                      {p.index}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-[#F4F4F6]">
                        {p.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-[#B4B4C0]">
                        {p.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {slideIndex === 5 && (
            <motion.div
              key="slide-receipt"
              initial={disableMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={disableMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition}
              className="flex flex-1 flex-col justify-between py-1"
            >
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 font-mono dark:border-white/12 dark:bg-[#0A0A0D]">
                <div className="flex items-center justify-between border-b border-dashed border-zinc-300 pb-3 text-xs dark:border-white/15">
                  <span className="font-semibold text-[#B45309] dark:text-[#F5B82E]">
                    BUILD RECEIPT · {profile.wrapped.edition}
                  </span>
                  <span className="text-zinc-600 dark:text-[#B4B4C0]">{profile.email}</span>
                </div>

                <div className="mt-3.5 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="text-zinc-600 dark:text-[#A6A6B2]">ENGINEER</span>
                    <span className="text-right font-medium text-zinc-900 dark:text-[#F4F4F6]">
                      {profile.name}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-zinc-600 dark:text-[#A6A6B2]">CURRENT</span>
                    <span className="text-right text-zinc-900 dark:text-[#F4F4F6]">
                      Comcast · Ex-Nike & Walmart
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-zinc-600 dark:text-[#A6A6B2]">CERTIFIED</span>
                    <span className="text-right font-medium text-[#B45309] dark:text-[#F5B82E]">
                      AWS · AEP · Looker
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-zinc-600 dark:text-[#A6A6B2]">EXPERIENCE</span>
                    <span className="tabular-nums text-zinc-900 dark:text-[#F4F4F6]">
                      {profile.wrapped.yearsExperience} Years · {profile.wrapped.companiesServed} Orgs
                    </span>
                  </div>
                </div>

                <div className="mt-4 border-t border-dashed border-zinc-300 pt-3 text-xs text-zinc-600 dark:border-white/15 dark:text-[#A6A6B2]">
                  Comcast · NIKE · Walmart · VSP · Nationwide · FIS
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => downloadWrappedCardPng(profile)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#111218] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none whitespace-nowrap dark:bg-[#F5B82E] dark:text-[#070709] dark:hover:bg-[#f7c552] dark:focus-visible:ring-white"
                >
                  <Download className="h-4 w-4" />
                  Download PNG Card
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none whitespace-nowrap dark:border-white/15 dark:bg-white/[0.04] dark:text-[#F4F4F6] dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#F5B82E]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#B45309] dark:text-[#F5B82E]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copied ? 'Copied' : 'Copy Summary'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Chapter Stepper */}
      <div className="relative z-20 flex items-center justify-between border-t border-zinc-200 px-5 py-3 dark:border-white/10">
        <button
          type="button"
          onClick={goPrev}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none whitespace-nowrap dark:text-[#D4D4DC] dark:hover:bg-white/[0.06] dark:hover:text-white dark:focus-visible:ring-[#F5B82E]"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        <span className="font-mono text-xs tabular-nums text-zinc-600 dark:text-[#B4B4C0]">
          {slideIndex + 1} / {totalSlides}
        </span>

        <button
          type="button"
          onClick={goNext}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:outline-none whitespace-nowrap dark:text-[#F4F4F6] dark:hover:bg-white/[0.06] dark:focus-visible:ring-[#F5B82E]"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  if (isFullscreen) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label="Build Wrapped 2026 Fullscreen Replay"
        onClick={(e) => {
          if (e.target === e.currentTarget) onCloseFullscreen?.();
        }}
      >
        {deckBody}
      </div>
    );
  }

  return deckBody;
}
