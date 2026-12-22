import React, { useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import type { Language } from '../types';
import { STUDIO_INFO } from '../data/business';
import { INSTAGRAM_GALLERY_ITEMS } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { RevealBlock, ResilientImage, SectionDivider } from './ui/MotionPrimitives';

interface ProcessTrustFaqProps {
  language: Language;
}

export const ProcessTrustFaq: React.FC<ProcessTrustFaqProps> = ({ language }) => {
  const tWhy = TRANSLATIONS[language].whyChoose;
  const tProcess = TRANSLATIONS[language].process;
  const tReviews = TRANSLATIONS[language].reviews;
  const tInstagram = TRANSLATIONS[language].instagram;
  const tFaq = TRANSLATIONS[language].faq;

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <SectionDivider variant="diamond" surface="ivory" />

      {/* 10. Why Choose Us (6 Core Strengths) */}
      <section className="py-20 sm:py-28 bg-[#FAF8F4] perf-section">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                {tWhy.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#1C1B19] leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
              >
                {tWhy.title}
              </h2>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tWhy.items.map((item, idx) => (
              <RevealBlock key={item.number} delayMs={idx * 50}>
                <div className="h-full p-6 rounded-xl border border-[#E2DAC9] bg-[#F3EFE7]/60 hover:bg-[#FAF8F4] hover:border-[#C8A870] transition-colors duration-300">
                  <p className="font-display text-2xl text-[#8C6B37] tabular-nums mb-4">
                    {item.number}.
                  </p>
                  <h3 className="font-display text-xl font-normal text-[#1C1B19] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="stepped" surface="ivory" />

      {/* 11. Our Design Process (6 Steps) */}
      <section id="process" className="py-20 sm:py-28 bg-[#F3EFE7] scroll-mt-20 perf-section">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                {tProcess.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#1C1B19] leading-[1.12] mb-3"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
              >
                {tProcess.title}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {tProcess.subtitle}
              </p>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tProcess.steps.map((step, idx) => (
              <RevealBlock key={step.number} delayMs={idx * 45}>
                <div className="h-full bg-[#FAF8F4] border border-[#E2DAC9] rounded-xl p-6 flex flex-col justify-between hover:border-[#C8A870] transition-colors duration-300">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-display text-xl text-[#8C6B37] tabular-nums">
                        {step.number}
                      </span>
                      <span className="h-px flex-1 bg-[#E2DAC9]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-normal text-[#1C1B19] mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="arch" surface="alabaster" />

      {/* 12. Google Business Trust Section (Verified Details — No Invented Reviews) */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4] perf-section">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="rounded-xl border border-[#E2DAC9] bg-[#F3EFE7] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                  {tReviews.kicker}
                </p>
                <h2
                  className="font-display font-normal text-[#1C1B19] leading-[1.15] mb-1.5"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
                >
                  {STUDIO_INFO.name}
                </h2>
                <p className="text-xs uppercase tracking-[0.08em] text-[#57534E] mb-4">
                  {tReviews.businessCategory}
                </p>
                <div
                  className="flex items-center gap-1.5 mb-2"
                  aria-label={`${STUDIO_INFO.googleRating.toFixed(1)} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-5 h-5 fill-[#C8A870] text-[#8C6B37]"
                    />
                  ))}
                  <span className="ml-2 text-base font-semibold text-[#1C1B19] tabular-nums">
                    {STUDIO_INFO.googleRating.toFixed(1)}
                  </span>
                </div>
                <p className="text-sm text-[#57534E] tabular-nums">
                  {tReviews.reviewCountLabel}
                </p>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-[#DDD4C2] lg:pl-10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#8C6B37] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#57534E] mb-0.5">{tReviews.phoneLabel}</p>
                      <a
                        href={STUDIO_INFO.phoneHref}
                        className="text-sm font-medium text-[#1C1B19] hover:text-[#8C6B37] transition-colors tabular-nums"
                      >
                        {STUDIO_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#8C6B37] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-[#57534E] mb-0.5">{tReviews.addressLabel}</p>
                      <p className="text-sm text-[#1C1B19] leading-relaxed">
                        {STUDIO_INFO.address.full}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{tReviews.callNowCta}</span>
                  </a>
                  <a
                    href={STUDIO_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#D5CCB9] bg-[#FAF8F4] text-[#1C1B19] rounded-md hover:border-[#8C6B37] transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#8C6B37]" />
                    <span>{tReviews.directionsCta}</span>
                  </a>
                  <a
                    href={STUDIO_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#D5CCB9] bg-[#FAF8F4] text-[#1C1B19] rounded-md hover:border-[#8C6B37] transition-colors whitespace-nowrap"
                  >
                    <span>{tReviews.viewProfileCta}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8C6B37]" />
                  </a>
                </div>

                <p className="text-xs text-[#57534E]">{tReviews.disclaimer}</p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <SectionDivider variant="stepped" surface="ivory" />

      {/* Instagram Creative Gallery Section */}
      <section className="py-20 sm:py-24 bg-[#F3EFE7] perf-section">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3 inline-flex items-center gap-2">
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{tInstagram.kicker}</span>
                </p>
                <h2
                  className="font-display font-normal text-[#1C1B19] leading-[1.12] mb-3"
                  style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
                >
                  {tInstagram.title}
                </h2>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {tInstagram.subtitle}
                </p>
              </div>

              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 text-xs font-medium tracking-[0.05em] bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <Instagram className="w-4 h-4" />
                <span>{tInstagram.cta}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {INSTAGRAM_GALLERY_ITEMS.map((item, idx) => (
              <RevealBlock key={item.id} delayMs={idx * 40}>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.caption[language]}
                  className="group block relative aspect-[4/5] rounded-lg overflow-hidden border border-[#E2DAC9] bg-[#EAE3D5] transition-all duration-300 hover:border-[#C8A870] hover:shadow-[0_10px_24px_rgba(28,27,25,0.08)]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.caption[language]}
                    containerClassName="bg-[#EAE3D5]"
                    objectPosition={item.objectPosition}
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1C1B19]/0 group-hover:bg-[#1C1B19]/40 transition-colors flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              </RevealBlock>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#57534E] text-center max-w-2xl mx-auto">
            {tInstagram.previewNote}
          </p>
        </div>
      </section>

      <SectionDivider variant="diamond" surface="alabaster" />

      {/* 13. Frequently Asked Questions */}
      <section className="py-20 sm:py-28 bg-[#FAF8F4] perf-section">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="text-center mb-12">
              <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                {tFaq.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#1C1B19] leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.75rem)' }}
              >
                {tFaq.title}
              </h2>
            </div>
          </RevealBlock>

          <div className="divide-y divide-[#E2DAC9] border-y border-[#E2DAC9]">
            {tFaq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-lg sm:text-xl font-normal text-[#1C1B19] group-hover:text-[#8C6B37] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8C6B37] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-[#57534E] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
