import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import type { Language, PortfolioItem, ProjectCategory } from '../types';
import { PORTFOLIO_ITEMS } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl } from '../data/business';
import { RevealBlock, ResilientImage, SectionDivider } from './ui/MotionPrimitives';

interface PortfolioSectionProps {
  language: Language;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language].portfolio;
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  const activeItem: PortfolioItem | null =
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

  const filterButtons: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t.filters.all },
    { id: 'cnc-cutting', label: t.filters.cncCutting },
    { id: 'mdf-designs', label: t.filters.mdfDesigns },
    { id: 'wood-carving', label: t.filters.woodCarving },
    { id: 'decorative-panels', label: t.filters.decorativePanels },
    { id: 'interior-woodwork', label: t.filters.interiorWoodwork },
  ];

  return (
    <>
      <SectionDivider variant="arch" surface="ivory" />
      <section id="portfolio" className="py-20 sm:py-28 bg-[#FAF8F4]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <RevealBlock>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                {t.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#1C1B19] leading-[1.12] mb-3"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
              >
                {t.title}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE9DC] rounded-lg self-start lg:self-auto"
              role="tablist"
              aria-label="Portfolio categories"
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
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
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

        {/* Ratio-Matched Full-Bleed Gallery (Zero Letterbox Bars, Zero Orphan Cards) */}
        {(() => {
          const renderCard = (
            item: PortfolioItem,
            aspectBoxClass: string,
            sizesHint: string,
            extraColClass = ''
          ) => (
            <article
              key={item.id}
              className={`${extraColClass} group relative rounded-xl overflow-hidden border border-[#E2DAC9] bg-[#FAF8F4] flex flex-col transition-all duration-300 hover:border-[#C8A870] hover:shadow-[0_14px_34px_rgba(28,27,25,0.08)]`}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(filteredItems.findIndex((i) => i.id === item.id))
                }
                className="w-full h-full text-left flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#8C6B37] cursor-pointer"
              >
                <div className={`relative w-full ${aspectBoxClass} overflow-hidden bg-[#EAE3D5]`}>
                  <ResilientImage
                    src={item.image}
                    alt={item.title[language]}
                    fallbackTitle={item.title[language]}
                    containerClassName="bg-[#EAE3D5]"
                    objectPosition={item.objectPosition}
                    sizes={sizesHint}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
                  <span
                    className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-[#1C1B19]/70 text-[#FAF8F4] backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                    aria-hidden="true"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                {/* Editorial caption */}
                <div className="p-5 bg-[#FAF8F4] border-t border-[#E2DAC9] flex items-start justify-between gap-4 flex-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-1.5">
                      <span>{item.subtitle[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.dimensions}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-[1.4rem] font-normal text-[#1C1B19] group-hover:text-[#8C6B37] transition-colors leading-snug">
                      {item.title[language]}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-1">
                      {item.palette[language]}
                    </p>
                  </div>
                  <span
                    className="w-8 h-8 rounded-full border border-[#D5CCB9] flex items-center justify-center text-[#1C1B19] group-hover:bg-[#1C1B19] group-hover:text-[#FAF8F4] group-hover:border-[#1C1B19] transition-colors shrink-0 mt-1"
                    aria-hidden="true"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </article>
          );

          if (filter === 'all') {
            const wideItems = filteredItems.filter((i) => i.layoutGroup === 'featured-wide');
            const squareItems = filteredItems.filter((i) => i.layoutGroup === 'square-feature');
            const portraitItems = filteredItems.filter((i) => i.layoutGroup === 'portrait-grid');

            return (
              <div className="space-y-6">
                {wideItems.length > 0 && (
                  <div className="grid grid-cols-1 gap-6">
                    {wideItems.map((item) =>
                      renderCard(
                        item,
                        'aspect-[16/9] lg:max-h-[540px]',
                        '(max-width: 1200px) 100vw, 1200px'
                      )
                    )}
                  </div>
                )}

                {squareItems.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {squareItems.map((item) =>
                      renderCard(
                        item,
                        'aspect-square',
                        '(max-width: 640px) 100vw, 380px'
                      )
                    )}
                  </div>
                )}

                {portraitItems.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portraitItems.map((item) =>
                      renderCard(
                        item,
                        'aspect-[3/4]',
                        '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px'
                      )
                    )}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const isWide = item.layoutGroup === 'featured-wide';
                return renderCard(
                  item,
                  isWide ? 'aspect-[16/9]' : 'aspect-[3/4]',
                  isWide
                    ? '(max-width: 1024px) 100vw, 780px'
                    : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px',
                  isWide ? 'sm:col-span-2' : ''
                );
              })}
            </div>
          );
        })()}

        <p className="mt-6 text-xs text-[#57534E] text-center max-w-2xl mx-auto leading-relaxed">
          {t.placeholderNote}
        </p>
      </div>

      {/* Fullscreen Lightbox Modal */}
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
            <div className="lg:col-span-8 bg-[#0F0E0D] flex items-center justify-center p-3 sm:p-5 h-[50vh] lg:h-[72vh]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title[language]}
                containerClassName="bg-[#0F0E0D]"
                eager
                className="w-full h-full object-contain"
              />
            </div>
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#1C1B19] text-[#FAF8F4]">
              <div>
                <p className="text-xs text-[#C8A870] mb-2">
                  {activeItem.subtitle[language]} · <span className="tabular-nums">{activeItem.dimensions}</span>
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-white mb-3">
                  {activeItem.title[language]}
                </h3>
                <p className="text-sm text-[#D5CCB9] leading-relaxed mb-5">
                  {activeItem.description[language]}
                </p>
                <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-[#A8A095]">
                  <p>{activeItem.palette[language]}</p>
                  <p>{activeItem.locationLabel[language]}</p>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Woodcast Design, I liked the "${activeItem.title.en}" concept and would like to inquire about similar CNC / woodworking designs.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium bg-[#C8A870] text-[#1C1B19] rounded-md hover:bg-[#D9BD8B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.inquireStyle}</span>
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
