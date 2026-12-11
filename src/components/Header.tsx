import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const LANGUAGE_LABELS: { code: Language; short: string; native: string }[] = [
  { code: 'en', short: 'EN', native: 'English' },
  { code: 'gu', short: 'ગુજ', native: 'ગુજરાતી' },
  { code: 'hi', short: 'हिं', native: 'हिन्दी' },
];

export const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const t = TRANSLATIONS[language];
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navLinkClass = `text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent ${
    scrolled
      ? 'text-[#2B2925] hover:text-[#8C6B37] hover:border-[#8C6B37]/40'
      : 'text-white/90 hover:text-white hover:border-white/50'
  }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E2DAC9] shadow-[0_2px_16px_rgba(28,27,25,0.04)]'
          : 'bg-gradient-to-b from-[#1C1B19]/70 via-[#1C1B19]/30 to-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="#hero"
          className={`font-display text-xl sm:text-2xl font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors ${
            scrolled ? 'text-[#1C1B19]' : 'text-white'
          }`}
        >
          KK DESIGN STUDIO
        </a>

        {/* Zone 2: Clean single-line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          <a href="#about" className={navLinkClass}>
            {t.nav.about}
          </a>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`${navLinkClass} inline-flex items-center gap-1 cursor-pointer`}
            >
              <span>{t.nav.services}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-60 z-50">
                <div className="bg-[#FAF8F4] border border-[#E2DAC9] rounded-lg shadow-[0_12px_32px_rgba(28,27,25,0.12)] py-2">
                  <a
                    href="#services"
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2 text-xs font-semibold text-[#8C6B37] hover:bg-[#F3EFE7] transition-colors"
                  >
                    {t.nav.allServices}
                  </a>
                  <div className="my-1 border-t border-[#EAE3D5]" />
                  <a
                    href="#service-residential"
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2 text-sm text-[#1C1B19] hover:bg-[#F3EFE7] hover:text-[#8C6B37] transition-colors"
                  >
                    {t.nav.residential}
                  </a>
                  <a
                    href="#service-kitchen"
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2 text-sm text-[#1C1B19] hover:bg-[#F3EFE7] hover:text-[#8C6B37] transition-colors"
                  >
                    {t.nav.kitchen}
                  </a>
                  <a
                    href="#service-bedroom-living"
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2 text-sm text-[#1C1B19] hover:bg-[#F3EFE7] hover:text-[#8C6B37] transition-colors"
                  >
                    {t.nav.bedroomLiving}
                  </a>
                  <a
                    href="#service-commercial"
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2 text-sm text-[#1C1B19] hover:bg-[#F3EFE7] hover:text-[#8C6B37] transition-colors"
                  >
                    {t.nav.commercial}
                  </a>
                </div>
              </div>
            )}
          </div>

          <a href="#portfolio" className={navLinkClass}>
            {t.nav.portfolio}
          </a>
          <a href="#transformations" className={navLinkClass}>
            {t.nav.transformations}
          </a>
          <a href="#contact" className={navLinkClass}>
            {t.nav.contact}
          </a>
        </nav>

        {/* Zone 3: Language Switcher & Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`flex items-center rounded-md p-0.5 border transition-colors ${
              scrolled
                ? 'bg-[#F3EFE7] border-[#DDD4C2]'
                : 'bg-black/30 backdrop-blur-sm border-white/25'
            }`}
            role="group"
            aria-label="Language switcher"
          >
            {LANGUAGE_LABELS.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLanguageChange(item.code)}
                  title={item.native}
                  className={`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? scrolled
                        ? 'bg-[#1C1B19] text-[#FAF8F4]'
                        : 'bg-[#FAF8F4] text-[#1C1B19]'
                      : scrolled
                      ? 'text-[#57534E] hover:text-[#1C1B19]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.short}
                </button>
              );
            })}
          </div>

          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium rounded-md transition-all duration-200 whitespace-nowrap shrink-0 ${
              scrolled
                ? 'bg-[#1C1B19] text-[#FAF8F4] hover:bg-[#8C6B37] active:scale-[0.98]'
                : 'bg-[#FAF8F4] text-[#1C1B19] hover:bg-[#E8E1D3] active:scale-[0.98]'
            }`}
          >
            {t.nav.bookConsultation}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden p-2 rounded-md transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center ${
              scrolled ? 'text-[#1C1B19] hover:bg-[#EFE9DC]' : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F4] border-t border-[#E2DAC9] shadow-lg px-6 py-5 space-y-4">
          <div className="grid grid-cols-1 gap-1">
            {[
              { href: '#about', label: t.nav.about },
              { href: '#services', label: t.nav.services },
              { href: '#service-residential', label: `— ${t.nav.residential}` },
              { href: '#service-kitchen', label: `— ${t.nav.kitchen}` },
              { href: '#service-bedroom-living', label: `— ${t.nav.bedroomLiving}` },
              { href: '#service-commercial', label: `— ${t.nav.commercial}` },
              { href: '#portfolio', label: t.nav.portfolio },
              { href: '#transformations', label: t.nav.transformations },
              { href: '#process', label: t.nav.process },
              { href: '#contact', label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 text-sm font-medium text-[#1C1B19] hover:bg-[#F3EFE7] hover:text-[#8C6B37] rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center py-3 px-4 text-sm font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] transition-colors"
          >
            {t.nav.bookConsultation}
          </a>
        </div>
      )}
    </header>
  );
};
