import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import type { Language } from '../types';
import { STUDIO_INFO } from '../data/business';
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

const SECTION_IDS = ['about', 'services', 'portfolio', 'transformations', 'contact'] as const;

export const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const t = TRANSLATIONS[language];
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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

  const getNavLinkClass = (sectionId: string) => {
    const isActive = activeSection === sectionId;
    return `relative text-[13px] font-medium tracking-[0.03em] transition-colors duration-200 whitespace-nowrap shrink-0 py-1.5 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:transition-transform after:duration-200 after:origin-left ${
      isActive
        ? scrolled
          ? 'text-[#8C6B37] after:bg-[#8C6B37] after:scale-x-100'
          : 'text-[#E5D5B5] after:bg-[#C8A870] after:scale-x-100'
        : scrolled
        ? 'text-[#2B2925] hover:text-[#8C6B37] after:bg-[#8C6B37] after:scale-x-0 hover:after:scale-x-100'
        : 'text-white/85 hover:text-white after:bg-[#C8A870] after:scale-x-0 hover:after:scale-x-100'
    }`;
  };

  const serviceDropdownItems = [
    { num: '01', href: '#service-cnc-mdf', label: t.nav.serviceItems[0] },
    { num: '02', href: '#service-hdhmr', label: t.nav.serviceItems[1] },
    { num: '03', href: '#service-wood-carving', label: t.nav.serviceItems[2] },
    { num: '04', href: '#service-wall-panels', label: t.nav.serviceItems[3] },
    { num: '05', href: '#service-laser-cutting', label: t.nav.serviceItems[4] },
    { num: '06', href: '#service-wooden-jali', label: t.nav.serviceItems[5] },
    { num: '07', href: '#service-architectural-woodwork', label: t.nav.serviceItems[6] },
    { num: '08', href: '#service-interior-woodwork', label: t.nav.serviceItems[7] },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-lg border-b border-[#DDD4C2] shadow-[0_4px_24px_rgba(28,27,25,0.06)]'
          : 'bg-[#161513]/45 backdrop-blur-md border-b border-white/12'
      }`}
    >
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Bespoke Architectural Woodcraft Monogram & Wordmark */}
        <a
          href="#hero"
          className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap min-w-0 transition-colors ${
            scrolled ? 'text-[#1C1B19]' : 'text-white'
          }`}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="hidden min-[360px]:block w-6 h-6 sm:w-7 sm:h-7 shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="25"
              height="25"
              rx="2"
              stroke={scrolled ? '#8C6B37' : '#C8A870'}
              strokeWidth="1.25"
            />
            <path
              d="M5.5 9L7.75 19L10.25 11.5L12.75 19L15 9M17.5 9H19.75C21.8 9 23 10.6 23 14C23 17.4 21.8 19 19.75 19H17.5V9Z"
              stroke={scrolled ? '#1C1B19' : '#FAF8F4'}
              strokeWidth="1.25"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
          <span className="font-display text-[15px] sm:text-xl lg:text-[22px] font-medium tracking-[0.06em] sm:tracking-[0.12em] truncate">
            WOODCAST DESIGN
          </span>
        </a>

        {/* Zone 2: Refined Single-Line Editorial Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          <a href="#about" className={getNavLinkClass('about')}>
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
              className={`${getNavLinkClass('services')} inline-flex items-center gap-1.5 cursor-pointer`}
            >
              <span>{t.nav.services}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-3 w-64 z-50">
                <div className="bg-[#FAF8F4] border border-[#DDD4C2] rounded-lg shadow-[0_16px_40px_rgba(28,27,25,0.14)] py-2 overflow-hidden">
                  <a
                    href="#services"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#8C6B37] hover:bg-[#F3EFE7] transition-colors"
                  >
                    <span>{t.nav.allServices}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <div className="my-1 border-t border-[#EAE3D5]" />
                  {serviceDropdownItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#1C1B19] hover:bg-[#F3EFE7] hover:text-[#8C6B37] transition-colors"
                    >
                      <span className="text-[11px] font-medium text-[#8C6B37] tabular-nums">
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a href="#portfolio" className={getNavLinkClass('portfolio')}>
            {t.nav.portfolio}
          </a>
          <a href="#transformations" className={getNavLinkClass('transformations')}>
            {t.nav.transformations}
          </a>
          <a href="#contact" className={getNavLinkClass('contact')}>
            {t.nav.contact}
          </a>
        </nav>

        {/* Zone 3: Language Switcher & Executive CTA */}
        <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
          <div
            className={`flex items-center rounded-md p-0.5 border transition-colors ${
              scrolled
                ? 'bg-[#F3EFE7] border-[#D5CCB9]'
                : 'bg-white/10 border-white/20'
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
                  className={`px-1.5 sm:px-2.5 py-1 text-[11px] font-medium rounded transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? scrolled
                        ? 'bg-[#1C1B19] text-[#FAF8F4] shadow-xs'
                        : 'bg-[#FAF8F4] text-[#1C1B19] shadow-xs'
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
            className={`hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium tracking-[0.02em] rounded-md transition-all duration-200 whitespace-nowrap shrink-0 ${
              scrolled
                ? 'bg-[#1C1B19] text-[#FAF8F4] hover:bg-[#8C6B37] active:scale-[0.98]'
                : 'bg-[#C8A870] text-[#1C1B19] hover:bg-[#D9BD8B] active:scale-[0.98]'
            }`}
          >
            <span>{t.nav.bookConsultation}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden p-2 rounded-md border transition-colors cursor-pointer w-10 h-10 shrink-0 flex items-center justify-center ${
              scrolled
                ? 'text-[#1C1B19] border-[#D5CCB9] bg-[#F3EFE7]/70 hover:bg-[#EFE9DC]'
                : 'text-white border-white/25 bg-white/10 hover:bg-white/20'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F4] border-t border-[#DDD4C2] shadow-[0_16px_40px_rgba(28,27,25,0.14)] px-5 py-5 space-y-4">
          <div className="divide-y divide-[#EAE3D5]">
            {([
              { href: '#about', label: t.nav.about },
              { href: '#services', label: t.nav.services },
              ...serviceDropdownItems.map((item) => ({
                href: item.href,
                label: `${item.num} · ${item.label}`,
                sub: true,
              })),
              { href: '#portfolio', label: t.nav.portfolio },
              { href: '#transformations', label: t.nav.transformations },
              { href: '#process', label: t.nav.process },
              { href: '#contact', label: t.nav.contact },
            ] as { href: string; label: string; sub?: boolean }[]).map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 px-2 transition-colors ${
                  item.sub
                    ? 'pl-5 text-xs font-medium text-[#57534E] hover:text-[#8C6B37]'
                    : 'text-sm font-medium text-[#1C1B19] hover:text-[#8C6B37]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] transition-colors"
            >
              <span>{t.nav.bookConsultation}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={STUDIO_INFO.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium border border-[#D5CCB9] text-[#1C1B19] bg-[#F3EFE7] rounded-md hover:border-[#8C6B37] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#8C6B37]" />
              <span>{STUDIO_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
