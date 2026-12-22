import React, { useCallback, useRef, useState } from 'react';
import { ArrowRight, Columns2, MoveHorizontal, SlidersHorizontal } from 'lucide-react';
import type { Language } from '../types';
import { BEFORE_AFTER_PROJECTS } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { RevealBlock, ResilientImage, SectionDivider } from './ui/MotionPrimitives';

interface BeforeAfterShowcaseProps {
  language: Language;
}

const ArchitecturalDraftCanvas: React.FC<{
  badge: string;
  caption: string;
  projectTitle: string;
}> = ({ badge, caption, projectTitle }) => {
  return (
    <div className="relative w-full h-full bg-[#1E1D1B] text-[#E8E1D3] overflow-hidden select-none">
      {/* Fine Architectural Grid */}
      <svg
        className="w-full h-full"
        viewBox="0 0 1200 675"
        preserveAspectRatio="xMidYMid slice"
        aria-label={`${projectTitle} architectural layout draft`}
      >
        <defs>
          <pattern id="minorGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(200,168,112,0.08)" strokeWidth="0.7" />
          </pattern>
          <pattern id="majorGrid" width="120" height="120" patternUnits="userSpaceOnUse">
            <rect width="120" height="120" fill="url(#minorGrid)" />
            <path d="M 120 0 L 0 0 0 120" fill="none" stroke="rgba(200,168,112,0.18)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1200" height="675" fill="url(#majorGrid)" />

        {/* Architectural perspective wireframe */}
        <g stroke="rgba(232,225,211,0.45)" strokeWidth="1.2" fill="none">
          <rect x="110" y="95" width="980" height="485" />
          <line x1="110" y1="95" x2="260" y2="190" />
          <line x1="1090" y1="95" x2="940" y2="190" />
          <line x1="110" y1="580" x2="260" y2="480" />
          <line x1="1090" y1="580" x2="940" y2="480" />
          <rect x="260" y="190" width="680" height="290" strokeDasharray="6 4" />
        </g>

        {/* Elevation & Cabinet / Wall Structural Modules */}
        <g stroke="#C8A870" strokeWidth="1.1" fill="rgba(200,168,112,0.04)">
          <rect x="300" y="220" width="210" height="260" />
          <line x1="300" y1="320" x2="510" y2="320" />
          <rect x="530" y="220" width="370" height="115" />
          <line x1="650" y1="220" x2="650" y2="335" />
          <line x1="775" y1="220" x2="775" y2="335" />
          <rect x="410" y="385" width="460" height="135" strokeWidth="1.5" />
          <line x1="410" y1="412" x2="870" y2="412" />
        </g>

        {/* Dimension callouts */}
        <g stroke="rgba(232,225,211,0.55)" strokeWidth="0.9" fill="rgba(232,225,211,0.75)">
          <line x1="260" y1="158" x2="940" y2="158" />
          <line x1="260" y1="150" x2="260" y2="166" />
          <line x1="940" y1="150" x2="940" y2="166" />
          <text x="600" y="148" textAnchor="middle" fontSize="13" fontFamily="monospace">
            ELEVATION SPAN · 4,200 MM
          </text>
          <text x="165" y="340" textAnchor="middle" fontSize="12" fontFamily="monospace" transform="rotate(-90 165 340)">
            CLEAR CEILING · 3,050 MM
          </text>
        </g>
      </svg>

      <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:bottom-6 max-w-md pointer-events-none">
        <p className="text-[11px] font-medium tracking-[0.06em] text-[#C8A870] mb-1">
          {badge}
        </p>
        <p className="text-xs text-[#E8E1D3]/80">{caption}</p>
      </div>
    </div>
  );
};

export const BeforeAfterShowcase: React.FC<BeforeAfterShowcaseProps> = ({ language }) => {
  const t = TRANSLATIONS[language].beforeAfter;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [viewMode, setViewMode] = useState<'slider' | 'split'>('slider');
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const activeProject = BEFORE_AFTER_PROJECTS[selectedIndex];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(pct, 4), 96));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      draggingRef.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already released
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - 3));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + 3));
    }
  };

  const renderBeforeSurface = () => {
    if (activeProject.beforeMode === 'photo' && activeProject.beforeImage) {
      return (
        <ResilientImage
          src={activeProject.beforeImage}
          alt={`${activeProject.title[language]} — ${t.beforeLabel}`}
          sizes="(max-width: 1200px) 100vw, 1200px"
          className="w-full h-full object-cover select-none"
        />
      );
    }
    return (
      <ArchitecturalDraftCanvas
        badge={t.draftBadge}
        caption={t.draftCaption}
        projectTitle={activeProject.title[language]}
      />
    );
  };

  return (
    <section
      id="transformations"
      className="pt-8 pb-20 sm:pt-10 sm:pb-28 bg-[#1C1B19] text-[#FAF8F4] perf-section"
    >
      <div className="pb-12 sm:pb-16">
        <SectionDivider variant="diamond" surface="charcoal" dark />
      </div>
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <RevealBlock>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[#C8A870] mb-3">
                {t.kicker}
              </p>
              <h2
                className="font-display font-normal text-white leading-[1.12] mb-3"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
              >
                {t.title}
              </h2>
              <p className="text-sm sm:text-base text-[#D5CCB9] leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* View mode toggle: Interactive Slider vs Side-by-Side */}
            <div
              className="inline-flex items-center p-1 bg-[#2B2925] border border-white/10 rounded-md self-start lg:self-auto shrink-0"
              role="group"
              aria-label="Comparison layout mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('slider')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'slider'
                    ? 'bg-[#C8A870] text-[#1C1B19]'
                    : 'text-[#D5CCB9] hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{t.sliderView}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'split'
                    ? 'bg-[#C8A870] text-[#1C1B19]'
                    : 'text-[#D5CCB9] hover:text-white'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>{t.splitView}</span>
              </button>
            </div>
          </div>
        </RevealBlock>

        {/* Project comparison selector */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {BEFORE_AFTER_PROJECTS.map((item, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedIndex(idx);
                  setSliderPos(52);
                }}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md border transition-all duration-200 cursor-pointer text-left ${
                  active
                    ? 'bg-[#FAF8F4] text-[#1C1B19] border-[#FAF8F4]'
                    : 'bg-[#252320] text-[#D5CCB9] border-white/10 hover:border-[#C8A870]/50 hover:text-white'
                }`}
              >
                <span className="tabular-nums opacity-60 mr-2">0{idx + 1}.</span>
                {item.title[language]}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Stage */}
        {viewMode === 'slider' ? (
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            role="slider"
            tabIndex={0}
            aria-label={`${activeProject.title[language]} — ${t.dragHint}`}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border border-white/15 bg-[#121110] cursor-ew-resize touch-none select-none focus-visible:outline-2 focus-visible:outline-[#C8A870]"
          >
            {/* Base layer: AFTER */}
            <div className="absolute inset-0">
              <ResilientImage
                src={activeProject.afterImage}
                alt={`${activeProject.title[language]} — ${t.afterLabel}`}
                containerClassName="bg-[#181715]"
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>

            {/* Clipped overlay layer: BEFORE */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              {renderBeforeSurface()}
            </div>

            {/* Corner Labels */}
            <div className="absolute top-4 left-4 z-20 pointer-events-none">
              <span className="inline-block px-3 py-1.5 text-xs font-medium tracking-wide bg-[#1C1B19]/85 text-[#FAF8F4] border border-white/15 rounded">
                {t.beforeLabel}
              </span>
            </div>
            <div className="absolute top-4 right-4 z-20 pointer-events-none">
              <span className="inline-block px-3 py-1.5 text-xs font-medium tracking-wide bg-[#C8A870] text-[#1C1B19] rounded">
                {t.afterLabel}
              </span>
            </div>

            {/* Draggable Vertical Line & Handle */}
            <div
              className="absolute top-0 bottom-0 z-30 w-0.5 bg-[#FAF8F4] shadow-[0_0_14px_rgba(0,0,0,0.65)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#FAF8F4] text-[#1C1B19] border-2 border-[#C8A870] shadow-xl flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>

            {/* Subtle Drag Hint */}
            <div className="hidden sm:block absolute bottom-4 right-4 z-20 pointer-events-none">
              <span className="text-[11px] text-white/80 bg-[#1C1B19]/70 px-3 py-1.5 rounded border border-white/10">
                {t.dragHint}
              </span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-[#121110]">
              {renderBeforeSurface()}
              <span className="absolute top-4 left-4 px-3 py-1.5 text-xs font-medium bg-[#1C1B19]/85 text-[#FAF8F4] border border-white/15 rounded">
                {t.beforeLabel}
              </span>
            </div>
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-[#121110]">
              <ResilientImage
                src={activeProject.afterImage}
                alt={`${activeProject.title[language]} — ${t.afterLabel}`}
                containerClassName="bg-[#181715]"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1.5 text-xs font-medium bg-[#C8A870] text-[#1C1B19] rounded">
                {t.afterLabel}
              </span>
            </div>
          </div>
        )}

        {/* Project Meta & Highlights Strip */}
        <div className="mt-8 pt-7 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs text-[#C8A870] mb-1">
              {activeProject.subtitle[language]}
            </p>
            <h3 className="font-display text-2xl font-normal text-white mb-1">
              {activeProject.title[language]}
            </h3>
            <p className="text-xs text-[#A8A095]">
              {activeProject.scopeNote[language]}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#D5CCB9] mb-2">
              {t.highlightsTitle}
            </p>
            <ul className="space-y-1.5">
              {activeProject.highlights[language].map((point) => (
                <li key={point} className="text-xs sm:text-sm text-[#EDE8DF]/85 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#C8A870] shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:flex lg:justify-end">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium bg-[#C8A870] text-[#1C1B19] rounded-md hover:bg-[#D9BD8B] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span>{t.inquireTransform}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
