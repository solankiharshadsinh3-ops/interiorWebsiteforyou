import React, { useEffect, useState } from 'react';
import { ArrowUp, ExternalLink, Instagram, MessageCircle, Phone } from 'lucide-react';
import type { Language } from '../types';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/business';
import { TRANSLATIONS } from '../data/translations';
import { SectionDivider } from './ui/MotionPrimitives';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onLanguageChange }) => {
  const tNav = TRANSLATIONS[language].nav;
  const tFooter = TRANSLATIONS[language].footer;

  return (
    <footer className="bg-[#1C1B19] text-[#EDE8DF] perf-section">
      <div className="pt-6">
        <SectionDivider variant="diamond" surface="charcoal" dark />
      </div>
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#hero"
              className="inline-flex items-center gap-3.5 group"
              aria-label="WOODCAST DESIGN — Back to top"
            >
              <span className="inline-flex shrink-0 overflow-hidden rounded-lg border border-[#C8A870]/50 shadow-[0_6px_20px_rgba(0,0,0,0.35)]">
                <img
                  src={STUDIO_INFO.logo}
                  alt="WOODCAST DESIGN Logo"
                  width={141}
                  height={101}
                  loading="lazy"
                  decoding="async"
                  className="block h-14 w-[78px] sm:h-16 sm:w-[90px] object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </span>
              <span className="flex flex-col">
                <span className="font-display text-2xl font-normal tracking-[0.06em] text-white leading-tight">
                  WOODCAST DESIGN
                </span>
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#C8A870] mt-0.5">
                  Redefining Wood
                </span>
              </span>
            </a>
            <p className="text-sm text-[#B8B0A3] leading-relaxed max-w-sm">
              {tFooter.tagline}
            </p>
            <div className="pt-2 flex items-center gap-2">
              {(['en', 'gu', 'hi'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  className={`px-2.5 py-1 text-xs rounded border transition-colors cursor-pointer ${
                    language === code
                      ? 'bg-[#C8A870] text-[#1C1B19] border-[#C8A870] font-medium'
                      : 'border-white/15 text-[#B8B0A3] hover:text-white'
                  }`}
                >
                  {code === 'en' ? 'English' : code === 'gu' ? 'ગુજરાતી' : 'हिन्दी'}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-medium tracking-[0.06em] text-[#C8A870]">
              {tFooter.quickLinksTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#D5CCB9]">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {tNav.about}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  {tNav.portfolio}
                </a>
              </li>
              <li>
                <a href="#sacred-art" className="hover:text-white transition-colors">
                  {TRANSLATIONS[language].sacredArt.kicker}
                </a>
              </li>
              <li>
                <a href="#transformations" className="hover:text-white transition-colors">
                  {tNav.transformations}
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  {tNav.process}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {tNav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-medium tracking-[0.06em] text-[#C8A870]">
              {tFooter.servicesTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#D5CCB9]">
              <li>
                <a href="#service-cnc-mdf" className="hover:text-white transition-colors">
                  {tNav.serviceItems[0]}
                </a>
              </li>
              <li>
                <a href="#service-hdhmr" className="hover:text-white transition-colors">
                  {tNav.serviceItems[1]}
                </a>
              </li>
              <li>
                <a href="#service-wood-carving" className="hover:text-white transition-colors">
                  {tNav.serviceItems[2]}
                </a>
              </li>
              <li>
                <a href="#service-wall-panels" className="hover:text-white transition-colors">
                  {tNav.serviceItems[3]}
                </a>
              </li>
              <li>
                <a href="#service-wooden-jali" className="hover:text-white transition-colors">
                  {tNav.serviceItems[5]}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-medium tracking-[0.06em] text-[#C8A870]">
              {tFooter.studioTitle}
            </p>
            <p className="text-sm text-[#D5CCB9] leading-relaxed">
              {STUDIO_INFO.address.full}
            </p>
            <div className="space-y-2 pt-1 text-sm">
              <a
                href={STUDIO_INFO.phoneHref}
                className="flex items-center gap-2 text-white hover:text-[#C8A870] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8A870]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#D5CCB9] hover:text-white transition-colors text-xs"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C8A870]" />
                <span>{tFooter.followInstagram}</span>
              </a>
              <a
                href={STUDIO_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#D5CCB9] hover:text-white transition-colors text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#C8A870]" />
                <span>{tFooter.openMaps}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A095]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {STUDIO_INFO.name}. {tFooter.rights}
          </p>
          <p>Bhuvaladi, Ahmedabad · Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
};

export const FloatingActions: React.FC<{ language: Language }> = ({ language }) => {
  const tFloat = TRANSLATIONS[language].floating;
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={tFloat.backToTop}
          title={tFloat.backToTop}
          className="fixed bottom-5 right-5 z-50 w-11 h-11 rounded-full bg-[#FAF8F4] text-[#1C1B19] border border-[#D5CCB9] shadow-lg hover:bg-[#1C1B19] hover:text-[#FAF8F4] hover:border-[#1C1B19] active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Preserved bottom-left floating WhatsApp button */}
      <a
        href={buildWhatsAppUrl(tFloat.whatsappPrefill)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tFloat.whatsappTooltip}
        title={tFloat.whatsappTooltip}
        className="fixed bottom-5 left-5 z-50 group flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#1F5E3B] text-white shadow-[0_10px_28px_rgba(28,27,25,0.28)] hover:bg-[#184D30] active:scale-95 transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
        <span className="hidden sm:inline text-xs font-medium whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </>
  );
};
