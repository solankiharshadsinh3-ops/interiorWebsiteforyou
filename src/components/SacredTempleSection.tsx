import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import type { Language, SacredArtItem, SacredSubCategory } from '../types';
import { SACRED_ART_ITEMS } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl } from '../data/business';
import { RevealBlock, ResilientImage, SectionDivider } from './ui/MotionPrimitives';

interface SacredTempleSectionProps {
  language: Language;
}

export const SacredTempleSection: React.FC<SacredTempleSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language].sacredArt;
  const [filter, setFilter] = useState<SacredSubCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'all'
      ? SACRED_ART_ITEMS
      : SACRED_ART_ITEMS.filter((item) => item.subCategory === filter);

  const activeItem: SacredArtItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const filterButtons: { id: SacredSubCategory; label: string }[] = [
    { id: 'all', label: t.filters.all },
    { id: 'deity-carvings', label: t.filters.deityCarvings },
    { id: 'temple-doors', label: t.filters.templeDoors },
    { id: 'spiritual-art', label: t.filters.spiritualArt },
  ];

  return (
    <>
      <SectionDivider variant="diamond" surface="ivory" />
      <section
        id="sacred-art"
        className="py-20 sm:py-28 bg-[#F3EFE7] scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8C6B37] mb-3">
                {t.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#1C1B19] leading-[1.12] mb-3"
                style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.9rem)' }}
              >
                {t.title}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            <div className="flex justify-center mb-10">
              <div
                className="flex flex-wrap justify-center items-center gap-1.5 p-1 bg-[#E8E0D1] border border-[#D8CEBB] rounded-lg"
                role="tablist"
                aria-label="Sacred artwork categories"
              >
                {filterButtons.map((btn) => {
                  const active = filter === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setFilter(btn.id);
                        setLightboxIndex(null);
                      }}
                      className={`px-4 py-2 text-xs font-medium rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1C1B19] text-[#FAF8F4] shadow-sm'
                          : 'text-[#57534E] hover:text-[#1C1B19]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealBlock>

          {/* Zero-orphan edge-to-edge portrait sanctuary gallery matching 9:16/2:3/3:4 art ratios */}
          {(() => {
            const count = filteredItems.length;
            const gridClass =
              count === 1
                ? 'grid grid-cols-1 max-w-sm mx-auto gap-5'
                : count === 4
                ? 'grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5'
                : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5';

            return (
              <div className={gridClass}>
                {filteredItems.map((item, idx) => (
                  <RevealBlock key={item.id} delayMs={(idx % 5) * 40}>
                    <article className="h-full group rounded-xl overflow-hidden border border-[#DDD2BE] bg-[#FAF8F4] transition-all duration-300 hover:border-[#B69458] hover:shadow-[0_14px_36px_rgba(28,27,25,0.08)] flex flex-col">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`${t.viewDetails}: ${item.title[language]}`}
                        className="w-full flex-1 flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C6B37]"
                      >
                        <div className="relative w-full aspect-[2/3] overflow-hidden bg-[#EAE3D5]">
                          <ResilientImage
                            src={item.image}
                            alt={`${item.title[language]} — Woodcast Design`}
                            fallbackTitle={item.title[language]}
                            containerClassName="bg-[#EAE3D5]"
                            objectPosition={item.objectPosition}
                            sizes={
                              count === 1
                                ? '(max-width: 640px) 100vw, 384px'
                                : count === 4
                                ? '(max-width: 1024px) 50vw, 300px'
                                : '(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 240px'
                            }
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                          />
                          <span
                            className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#1C1B19]/75 text-[#FAF8F4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                            aria-hidden="true"
                          >
                            <Expand className="w-3.5 h-3.5" />
                          </span>
                        </div>

                        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between border-t border-[#EAE1D0]">
                          <div>
                            <p className="text-[10.5px] font-medium tracking-[0.04em] text-[#8C6B37] mb-1 line-clamp-1">
                              {item.deityLabel[language]}
                            </p>
                            <h3 className="font-display text-base sm:text-[1.15rem] font-normal text-[#1C1B19] group-hover:text-[#8C6B37] transition-colors leading-snug mb-1">
                              {item.title[language]}
                            </h3>
                          </div>
                          <p className="text-[11px] text-[#57534E] line-clamp-1">
                            {item.material[language]}
                          </p>
                        </div>
                      </button>
                    </article>
                  </RevealBlock>
                ))}
              </div>
            );
          })()}

          <p className="mt-8 text-xs text-[#57534E] text-center max-w-2xl mx-auto leading-relaxed">
            {t.respectNote}
          </p>
        </div>

        {/* Fullscreen Lightbox for Detailed Uncropped Inspection */}
        {activeItem && lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-[70] bg-[#141311]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title[language]}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label={t.previous}
                  className="hidden sm:flex absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label={t.next}
                  className="hidden sm:flex absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="max-w-5xl w-full bg-[#1C1B19] border border-white/10 rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#0F0E0D] flex items-center justify-center p-3 sm:p-5 h-[52vh] lg:h-[76vh]">
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.title[language]}
                  containerClassName="bg-[#0F0E0D]"
                  eager
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#1C1B19] text-[#FAF8F4]">
                <div>
                  <p className="text-xs tracking-[0.06em] text-[#C8A870] mb-2">
                    {activeItem.deityLabel[language]}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-white mb-3 leading-snug">
                    {activeItem.title[language]}
                  </h3>
                  <p className="text-sm text-[#D5CCB9] leading-relaxed mb-5">
                    {activeItem.description[language]}
                  </p>
                  <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs text-[#A8A095]">
                    <p>{activeItem.material[language]}</p>
                    <p>WOODCAST DESIGN · Bhuvaladi, Ahmedabad</p>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Woodcast Design, I would like to inquire about "${activeItem.title.en}" (${activeItem.deityLabel.en}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium bg-[#C8A870] text-[#1C1B19] rounded-md hover:bg-[#D9BD8B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.inquirePiece}</span>
                  </a>
                  {filteredItems.length > 1 && (
                    <div className="flex sm:hidden items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                          )
                        }
                        className="px-3 py-2 text-xs text-[#D5CCB9] border border-white/15 rounded cursor-pointer"
                      >
                        {t.previous}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                        }
                        className="px-3 py-2 text-xs text-[#D5CCB9] border border-white/15 rounded cursor-pointer"
                      >
                        {t.next}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};
