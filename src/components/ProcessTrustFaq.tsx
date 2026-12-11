import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import type { Language } from '../types';
import { STUDIO_INFO } from '../data/business';
import { TRANSLATIONS } from '../data/translations';
import { RevealBlock, SectionDivider } from './ui/MotionPrimitives';

interface ProcessTrustFaqProps {
  language: Language;
}

export const ProcessTrustFaq: React.FC<ProcessTrustFaqProps> = ({ language }) => {
  const tWhy = TRANSLATIONS[language].whyChoose;
  const tProcess = TRANSLATIONS[language].process;
  const tReviews = TRANSLATIONS[language].reviews;
  const tFaq = TRANSLATIONS[language].faq;

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <SectionDivider variant="diamond" surface="ivory" />

      {/* 10. Why Choose Us */}
      <section className="py-20 sm:py-28 bg-[#FAF8F4]">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tWhy.items.map((item, idx) => (
              <RevealBlock key={item.number} delayMs={idx * 60}>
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

      {/* 11. Our Design Process */}
      <section id="process" className="py-20 sm:py-28 bg-[#F3EFE7] scroll-mt-20">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {tProcess.steps.map((step, idx) => (
              <RevealBlock key={step.number} delayMs={idx * 55}>
                <div className="h-full bg-[#FAF8F4] border border-[#E2DAC9] rounded-xl p-6 flex flex-col justify-between">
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

      {/* 12. Verified Google Rating & Client Trust */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="rounded-xl border border-[#E2DAC9] bg-[#F3EFE7] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                  {tReviews.kicker}
                </p>
                <h2
                  className="font-display font-normal text-[#1C1B19] leading-[1.15] mb-4"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
                >
                  {tReviews.title}
                </h2>
                <div className="flex items-center gap-2 mb-2" aria-label={`${STUDIO_INFO.googleRating} stars`}>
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
                <p className="text-xs sm:text-sm text-[#57534E] tabular-nums">
                  {tReviews.ratingLabel} · {tReviews.reviewCountLabel}
                </p>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-[#DDD4C2] lg:pl-10 space-y-5">
                <p className="text-sm sm:text-base text-[#2B2925] leading-relaxed">
                  {tReviews.verifiedNote}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#57534E]">{tReviews.disclaimer}</p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] transition-colors whitespace-nowrap"
                  >
                    <span>{tReviews.shareFeedbackCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <SectionDivider variant="diamond" surface="ivory" />

      {/* 13. Frequently Asked Questions */}
      <section className="py-20 sm:py-28 bg-[#FAF8F4]">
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
