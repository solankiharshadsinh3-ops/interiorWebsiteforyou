import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { Language } from '../types';
import { EDITABLE_SERVICES } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { RevealBlock, ResilientImage, SectionDivider } from './ui/MotionPrimitives';

interface AboutAndServicesProps {
  language: Language;
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

export const AboutAndServices: React.FC<AboutAndServicesProps> = ({
  language,
  onSelectServiceForInquiry,
}) => {
  const tAbout = TRANSLATIONS[language].about;
  const tServices = TRANSLATIONS[language].servicesOverview;
  const tDedicated = TRANSLATIONS[language].dedicatedSections;

  const spotlightServices = EDITABLE_SERVICES.filter((service) => service.spotlight);

  return (
    <>
      {/* 2. About Woodcast Design */}
      <section id="about" className="py-20 sm:py-28 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                  {tAbout.kicker}
                </p>
                <h2
                  className="font-display font-normal text-[#1C1B19] leading-[1.12]"
                  style={{ fontSize: 'clamp(1.9rem, 3.5vw, 3rem)' }}
                >
                  {tAbout.title}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="text-base sm:text-lg text-[#1C1B19] leading-relaxed font-normal">
                  {tAbout.lead}
                </p>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {tAbout.body}
                </p>
              </div>
            </div>
          </RevealBlock>

          {/* Verified Business Fact Strip */}
          <RevealBlock delayMs={100}>
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2DAC9] divide-y lg:divide-y-0 lg:divide-x divide-[#E2DAC9]">
              {tAbout.pillars.map((pillar) => (
                <div key={pillar.label} className="py-6 px-4 sm:px-6 first:pl-0">
                  <p className="text-xs text-[#57534E] mb-1.5">{pillar.label}</p>
                  <p className="text-sm sm:text-base font-medium text-[#1C1B19] tabular-nums">
                    {pillar.value}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <SectionDivider variant="arch" surface="ivory" />

      {/* 3. CNC Woodworking & Design Services Overview (All 8 Editable Services) */}
      <section id="services" className="py-20 sm:py-28 bg-[#F3EFE7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                  {tServices.kicker}
                </p>
                <h2
                  className="font-display font-normal text-[#1C1B19] leading-[1.12] mb-3"
                  style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
                >
                  {tServices.title}
                </h2>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {tServices.subtitle}
                </p>
              </div>
              <p className="text-xs text-[#57534E] max-w-xs">
                {tServices.editableNote}
              </p>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {EDITABLE_SERVICES.map((service, idx) => (
              <RevealBlock key={service.id} delayMs={idx * 45}>
                <article
                  id={service.spotlight ? undefined : service.anchorId}
                  className="h-full bg-[#FAF8F4] border border-[#E2DAC9] rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#C8A870] hover:shadow-[0_12px_32px_rgba(28,27,25,0.06)] scroll-mt-24"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-display text-2xl text-[#8C6B37] tabular-nums">
                        {service.number}.
                      </span>
                      <a
                        href={service.spotlight ? `#${service.anchorId}` : '#contact'}
                        onClick={() => {
                          if (!service.spotlight) {
                            onSelectServiceForInquiry(service.title[language]);
                          }
                        }}
                        className="text-xs font-medium text-[#57534E] hover:text-[#1C1B19] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>
                          {service.spotlight ? tServices.exploreCta : tDedicated.inquireService.split(' ')[0]}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <h3 className="font-display text-xl sm:text-[1.4rem] font-normal text-[#1C1B19] mb-2.5 leading-snug">
                      {service.title[language]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mb-5">
                      {service.summary[language]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EAE3D5] space-y-2">
                    {service.deliverables[language].slice(0, 3).map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-[#2B2925]">
                        <Check className="w-3.5 h-3.5 text-[#8C6B37] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="diamond" surface="alabaster" />

      {/* 4. Alternating Featured Craft Spotlights (preserves float-slot-0..3 & stepped dividers) */}
      <section className="py-16 sm:py-24 bg-[#FAF8F4] space-y-16 sm:space-y-24">
        {spotlightServices.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={service.anchorId}
              id={service.anchorId}
              className="max-w-[1200px] mx-auto px-5 sm:px-8 scroll-mt-24"
            >
              <RevealBlock>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      className={`group aspect-[4/5] sm:aspect-[3/4] max-h-[540px] w-full rounded-xl overflow-hidden border border-[#E2DAC9] bg-[#EAE3D5] float-slot-${idx}`}
                    >
                      <ResilientImage
                        src={service.image}
                        alt={`${service.title[language]} — Woodcast Design`}
                        fallbackTitle={service.title[language]}
                        containerClassName="bg-[#EAE3D5]"
                        objectPosition={service.objectPosition}
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-center py-2 ${
                      reversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                    }`}
                  >
                    <p className="text-xs font-medium tracking-[0.06em] text-[#8C6B37] mb-3">
                      {tDedicated.tags[idx]}
                    </p>
                    <h3
                      className="font-display font-normal text-[#1C1B19] leading-[1.14] mb-4"
                      style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                    >
                      {service.title[language]}
                    </h3>
                    <p className="text-sm sm:text-base text-[#57534E] leading-relaxed mb-6">
                      {service.summary[language]}
                    </p>

                    <div className="mb-8">
                      <p className="text-xs font-medium text-[#1C1B19] mb-3">
                        {tDedicated.keyFocus}
                      </p>
                      <ul className="space-y-2.5 border-t border-[#E2DAC9] pt-4">
                        {service.deliverables[language].map((point) => (
                          <li
                            key={point}
                            className="flex items-center gap-3 text-sm text-[#2B2925]"
                          >
                            <span
                              className="w-1.5 h-1.5 rotate-45 bg-[#8C6B37] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <a
                        href="#contact"
                        onClick={() => onSelectServiceForInquiry(service.title[language])}
                        className="inline-flex items-center gap-2.5 px-5 py-3 text-xs sm:text-sm font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] active:scale-[0.98] transition-all whitespace-nowrap"
                      >
                        <span>{tDedicated.inquireService}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealBlock>
              {idx < spotlightServices.length - 1 && (
                <div className="pt-14 sm:pt-20">
                  <SectionDivider variant="stepped" surface="transparent" />
                </div>
              )}
            </div>
          );
        })}
      </section>
    </>
  );
};
