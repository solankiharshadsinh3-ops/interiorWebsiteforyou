import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { HERO_IMAGE } from '../data/business';
import { ResilientImage } from './ui/MotionPrimitives';

interface HeroProps {
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = TRANSLATIONS[language].hero;

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] w-full flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#1C1B19]"
    >
      {/* Full-bleed luxury architectural interior photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="Woodcast Design fluted wooden wall panels and backlit CNC geometric jali interior in Ahmedabad"
          eager
          sizes="100vw"
          className="w-full h-full object-cover object-center animate-float-hero"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#161513]/90 via-[#161513]/45 to-[#161513]/35"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.08em] text-[#E5D5B5] mb-4">
            {t.locationLine}
          </p>

          <h1
            className="font-display font-normal text-white leading-[1.06] tracking-[-0.015em] mb-5"
            style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4.15rem)' }}
          >
            {t.headline}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#EDE8DF]/90 leading-relaxed max-w-2xl mb-8 font-normal">
            {t.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium tracking-[0.04em] bg-[#C8A870] text-[#1C1B19] rounded-md hover:bg-[#D9BD8B] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium tracking-[0.04em] text-white border border-white/35 rounded-md hover:bg-white/10 hover:border-white/70 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>{t.secondaryCta}</span>
              <ArrowDownRight className="w-4 h-4 text-[#C8A870]" />
            </a>
          </div>
        </div>

        <div className="hidden md:flex justify-end mt-10">
          <a
            href="#about"
            className="text-xs tracking-[0.06em] text-white/75 hover:text-white transition-colors inline-flex items-center gap-2"
          >
            <span>{t.scrollLabel}</span>
            <span className="w-8 h-px bg-white/45 inline-block" />
          </a>
        </div>
      </div>
    </section>
  );
};
