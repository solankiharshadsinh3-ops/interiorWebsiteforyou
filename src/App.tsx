import { Suspense, lazy, useEffect, useState } from 'react';
import type { Language } from './types';
import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutAndServices } from './components/AboutAndServices';
import { FloatingActions, Footer } from './components/FooterAndFloating';

const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const SacredTempleSection = lazy(() =>
  import('./components/SacredTempleSection').then((m) => ({ default: m.SacredTempleSection }))
);
const BeforeAfterShowcase = lazy(() =>
  import('./components/BeforeAfterShowcase').then((m) => ({ default: m.BeforeAfterShowcase }))
);
const ProcessTrustFaq = lazy(() =>
  import('./components/ProcessTrustFaq').then((m) => ({ default: m.ProcessTrustFaq }))
);
const ContactAndLocation = lazy(() =>
  import('./components/ContactAndLocation').then((m) => ({ default: m.ContactAndLocation }))
);

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('woodcast_design_lang');
      if (saved === 'en' || saved === 'gu' || saved === 'hi') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [preselectedService, setPreselectedService] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem('woodcast_design_lang', language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Idle-prefetch lazy sections after first paint for zero-stall smooth scrolling
  useEffect(() => {
    const prefetch = () => {
      void import('./components/PortfolioSection');
      void import('./components/SacredTempleSection');
      void import('./components/BeforeAfterShowcase');
      void import('./components/ProcessTrustFaq');
      void import('./components/ContactAndLocation');
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(prefetch, { timeout: 2000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetch, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1B19] flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[75] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <ScrollProgressBar />
      <Header language={language} onLanguageChange={setLanguage} />

      <main className="flex-1">
        <Hero language={language} />
        <AboutAndServices
          language={language}
          onSelectServiceForInquiry={(title) => setPreselectedService(title)}
        />
        <Suspense fallback={<div className="min-h-[480px] bg-[#FAF8F4]" aria-hidden="true" />}>
          <PortfolioSection language={language} />
        </Suspense>
        <Suspense fallback={<div className="min-h-[520px] bg-[#F3EFE7]" aria-hidden="true" />}>
          <SacredTempleSection language={language} />
        </Suspense>
        <Suspense fallback={<div className="min-h-[520px] bg-[#1C1B19]" aria-hidden="true" />}>
          <BeforeAfterShowcase language={language} />
        </Suspense>
        <Suspense fallback={<div className="min-h-[480px] bg-[#FAF8F4]" aria-hidden="true" />}>
          <ProcessTrustFaq language={language} />
        </Suspense>
        <Suspense fallback={<div className="min-h-[520px] bg-[#F3EFE7]" aria-hidden="true" />}>
          <ContactAndLocation
            language={language}
            preselectedService={preselectedService}
          />
        </Suspense>
      </main>

      <Footer language={language} onLanguageChange={setLanguage} />
      <FloatingActions language={language} />
    </div>
  );
}
