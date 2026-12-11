import { useEffect, useState } from 'react';
import type { Language } from './types';
import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutAndServices } from './components/AboutAndServices';
import { PortfolioSection } from './components/PortfolioSection';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { ProcessTrustFaq } from './components/ProcessTrustFaq';
import { ContactAndLocation } from './components/ContactAndLocation';
import { FloatingActions, Footer } from './components/FooterAndFloating';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('kk_studio_lang');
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
      window.localStorage.setItem('kk_studio_lang', language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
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
        <PortfolioSection language={language} />
        <BeforeAfterShowcase language={language} />
        <ProcessTrustFaq language={language} />
        <ContactAndLocation
          language={language}
          preselectedService={preselectedService}
        />
      </main>

      <Footer language={language} onLanguageChange={setLanguage} />
      <FloatingActions language={language} />
    </div>
  );
}
