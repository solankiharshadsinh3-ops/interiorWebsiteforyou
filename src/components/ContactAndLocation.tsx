import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import type { Language } from '../types';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/business';
import { TRANSLATIONS } from '../data/translations';
import { RevealBlock, SectionDivider } from './ui/MotionPrimitives';

const StudioMapEmbed = lazy(() => import('./StudioMapEmbed'));

interface ContactAndLocationProps {
  language: Language;
  preselectedService: string;
}

export const ContactAndLocation: React.FC<ContactAndLocationProps> = ({
  language,
  preselectedService,
}) => {
  const tContact = TRANSLATIONS[language].contact;
  const tLoc = TRANSLATIONS[language].location;
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(
    tContact.form.serviceOptions[0]
  );
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || shouldLoadMap) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  useEffect(() => {
    if (preselectedService) {
      setServiceRequired(preselectedService);
    } else {
      setServiceRequired(tContact.form.serviceOptions[0]);
    }
  }, [preselectedService, language, tContact.form.serviceOptions]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = tContact.form.errors.nameRequired;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = tContact.form.errors.phoneInvalid;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = tContact.form.errors.emailInvalid;
    }
    if (!details.trim()) {
      nextErrors.details = tContact.form.errors.detailsRequired;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildInquiryWhatsAppHref = () => {
    const lines = [
      `Hello Woodcast Design,`,
      `Name: ${name.trim() || 'Prospective Client'}`,
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      `Service Required: ${serviceRequired}`,
      details.trim() ? `Project Details: ${details.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return buildWhatsAppUrl(lines);
  };

  const inputBase =
    'w-full px-4 py-3 text-sm bg-[#FAF8F4] text-[#1C1B19] placeholder:text-[#8C857B] border border-[#D5CCB9] rounded-md focus:outline-none focus:border-[#8C6B37] focus:ring-1 focus:ring-[#8C6B37] transition-colors';

  return (
    <>
      <SectionDivider variant="arch" surface="ivory" />

      {/* 14. Contact & Project Inquiry Section */}
      <section id="contact" className="py-20 sm:py-28 bg-[#F3EFE7] scroll-mt-20 perf-section">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                    {tContact.kicker}
                  </p>
                  <h2
                    className="font-display font-normal text-[#1C1B19] leading-[1.12] mb-4"
                    style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.9rem)' }}
                  >
                    {tContact.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                    {tContact.subtitle}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#DDD4C2] space-y-4">
                  <div className="flex items-start gap-3.5 text-sm text-[#1C1B19]">
                    <span className="w-10 h-10 rounded-md bg-[#FAF8F4] border border-[#E2DAC9] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#8C6B37]" />
                    </span>
                    <div>
                      <p className="text-xs text-[#57534E]">{STUDIO_INFO.name}</p>
                      <p className="text-sm text-[#1C1B19] leading-relaxed">
                        {STUDIO_INFO.address.shortLocation}
                      </p>
                    </div>
                  </div>

                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="flex items-center gap-3.5 text-sm text-[#1C1B19] hover:text-[#8C6B37] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-md bg-[#FAF8F4] border border-[#E2DAC9] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#8C6B37]" />
                    </span>
                    <div>
                      <p className="text-xs text-[#57534E]">{tLoc.callNow}</p>
                      <p className="font-medium tabular-nums">
                        {STUDIO_INFO.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      TRANSLATIONS[language].floating.whatsappPrefill
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-sm text-[#1C1B19] hover:text-[#8C6B37] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-md bg-[#FAF8F4] border border-[#E2DAC9] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4 text-[#8C6B37]" />
                    </span>
                    <div>
                      <p className="text-xs text-[#57534E]">{tLoc.whatsappChat}</p>
                      <p className="font-medium tabular-nums">
                        {STUDIO_INFO.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-sm text-[#1C1B19] hover:text-[#8C6B37] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-md bg-[#FAF8F4] border border-[#E2DAC9] flex items-center justify-center shrink-0">
                      <Instagram className="w-4 h-4 text-[#8C6B37]" />
                    </span>
                    <div>
                      <p className="text-xs text-[#57534E]">{tLoc.instagramLink}</p>
                      <p className="font-medium">{STUDIO_INFO.instagramHandle}</p>
                    </div>
                  </a>

                  <a
                    href={STUDIO_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-sm text-[#1C1B19] hover:text-[#8C6B37] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-md bg-[#FAF8F4] border border-[#E2DAC9] flex items-center justify-center shrink-0">
                      <ExternalLink className="w-4 h-4 text-[#8C6B37]" />
                    </span>
                    <div>
                      <p className="text-xs text-[#57534E]">Google Maps</p>
                      <p className="font-medium">{tLoc.openMaps}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-[#FAF8F4] border border-[#E2DAC9] rounded-xl p-6 sm:p-10 shadow-[0_12px_36px_rgba(28,27,25,0.05)]">
                  {submitted ? (
                    <div className="py-6 text-center space-y-5">
                      <div className="w-14 h-14 mx-auto rounded-full bg-[#EFE9DC] border border-[#C8A870] flex items-center justify-center text-[#8C6B37]">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h3 className="font-display text-3xl font-normal text-[#1C1B19]">
                        {tContact.form.successTitle}
                      </h3>
                      <p className="text-sm sm:text-base text-[#57534E] max-w-md mx-auto leading-relaxed">
                        {tContact.form.successBody}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={buildInquiryWhatsAppHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>{tContact.form.whatsappBtn}</span>
                        </a>
                        <a
                          href={STUDIO_INFO.phoneHref}
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#D5CCB9] text-[#1C1B19] rounded-md hover:border-[#8C6B37] hover:bg-[#F3EFE7] transition-colors"
                        >
                          <Phone className="w-4 h-4 text-[#8C6B37]" />
                          <span>{tContact.form.callBtn}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="px-5 py-3 text-sm font-medium border border-[#D5CCB9] text-[#57534E] rounded-md hover:text-[#1C1B19] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
                        >
                          {tContact.form.sendAnother}
                        </button>
                      </div>
                      <p className="text-xs text-[#57534E] max-w-md mx-auto pt-2 leading-relaxed">
                        {tContact.form.backendNote}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="inquiry-name"
                            className="block text-xs font-medium text-[#2B2925] mb-1.5"
                          >
                            {tContact.form.nameLabel} *
                          </label>
                          <input
                            id="inquiry-name"
                            type="text"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                            }}
                            placeholder={tContact.form.namePlaceholder}
                            className={inputBase}
                            aria-invalid={Boolean(errors.name)}
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs text-[#9F2D2D]" role="alert">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-phone"
                            className="block text-xs font-medium text-[#2B2925] mb-1.5"
                          >
                            {tContact.form.phoneLabel} *
                          </label>
                          <input
                            id="inquiry-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                            }}
                            placeholder={tContact.form.phonePlaceholder}
                            className={`${inputBase} tabular-nums`}
                            aria-invalid={Boolean(errors.phone)}
                          />
                          {errors.phone && (
                            <p className="mt-1.5 text-xs text-[#9F2D2D]" role="alert">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="inquiry-email"
                            className="block text-xs font-medium text-[#2B2925] mb-1.5"
                          >
                            {tContact.form.emailLabel}
                          </label>
                          <input
                            id="inquiry-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                            }}
                            placeholder={tContact.form.emailPlaceholder}
                            className={inputBase}
                            aria-invalid={Boolean(errors.email)}
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-[#9F2D2D]" role="alert">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-service"
                            className="block text-xs font-medium text-[#2B2925] mb-1.5"
                          >
                            {tContact.form.serviceLabel}
                          </label>
                          <select
                            id="inquiry-service"
                            value={serviceRequired}
                            onChange={(e) => setServiceRequired(e.target.value)}
                            className={inputBase}
                          >
                            {!tContact.form.serviceOptions.includes(serviceRequired) && (
                              <option value={serviceRequired}>{serviceRequired}</option>
                            )}
                            {tContact.form.serviceOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-details"
                          className="block text-xs font-medium text-[#2B2925] mb-1.5"
                        >
                          {tContact.form.detailsLabel} *
                        </label>
                        <textarea
                          id="inquiry-details"
                          rows={4}
                          value={details}
                          onChange={(e) => {
                            setDetails(e.target.value);
                            if (errors.details) setErrors((p) => ({ ...p, details: '' }));
                          }}
                          placeholder={tContact.form.detailsPlaceholder}
                          className={inputBase}
                          aria-invalid={Boolean(errors.details)}
                        />
                        {errors.details && (
                          <p className="mt-1.5 text-xs text-[#9F2D2D]" role="alert">
                            {errors.details}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <Send className="w-4 h-4" />
                          <span>{tContact.form.submitBtn}</span>
                        </button>

                        <a
                          href={buildInquiryWhatsAppHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#D5CCB9] text-[#1C1B19] rounded-md hover:border-[#8C6B37] hover:bg-[#F3EFE7] transition-all whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 text-[#8C6B37]" />
                          <span>{tContact.form.whatsappBtn}</span>
                        </a>

                        <a
                          href={STUDIO_INFO.phoneHref}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#D5CCB9] text-[#1C1B19] rounded-md hover:border-[#8C6B37] hover:bg-[#F3EFE7] transition-all whitespace-nowrap"
                        >
                          <Phone className="w-4 h-4 text-[#8C6B37]" />
                          <span>{tContact.form.callBtn}</span>
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <SectionDivider variant="stepped" surface="alabaster" />

      {/* 15. Google Maps Location */}
      <section id="location" className="py-20 sm:py-28 bg-[#FAF8F4] perf-section">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-12">
              <p className="text-xs font-medium tracking-[0.08em] text-[#8C6B37] mb-3">
                {tLoc.kicker}
              </p>
              <h2
                className="font-display font-normal text-[#1C1B19] leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
              >
                {tLoc.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Interactive Google Map (viewport-lazy loaded) */}
              <div
                ref={mapContainerRef}
                className="lg:col-span-7 h-[340px] sm:h-[420px] rounded-xl overflow-hidden border border-[#E2DAC9] bg-[#EFE9DC]"
              >
                {mapsApiKey ? (
                  shouldLoadMap ? (
                    <Suspense
                      fallback={
                        <div className="w-full h-full flex items-center justify-center bg-[#F3EFE7] text-xs text-[#57534E]">
                          {STUDIO_INFO.name}
                        </div>
                      }
                    >
                      <StudioMapEmbed apiKey={mapsApiKey} language={language} />
                    </Suspense>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F3EFE7]">
                      <MapPin className="w-7 h-7 text-[#8C6B37] mb-2" />
                      <p className="text-sm font-medium text-[#1C1B19]">
                        {STUDIO_INFO.name}
                      </p>
                    </div>
                  )
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F3EFE7]">
                    <MapPin className="w-8 h-8 text-[#8C6B37] mb-3" />
                    <p className="font-display text-2xl text-[#1C1B19] mb-2">
                      {STUDIO_INFO.name}
                    </p>
                    <p className="text-sm text-[#57534E] max-w-md mb-5">
                      {tLoc.mapFallbackNote}
                    </p>
                    <a
                      href={STUDIO_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] transition-colors"
                    >
                      <span>{tLoc.openMaps}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              {/* Verified Workshop Address & Direct Actions Card */}
              <div className="lg:col-span-5 bg-[#F3EFE7] border border-[#E2DAC9] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.06em] text-[#8C6B37] mb-2">
                      {tLoc.addressTitle}
                    </p>
                    <h3 className="font-display text-2xl font-normal text-[#1C1B19] mb-2">
                      {STUDIO_INFO.name}
                    </h3>
                    <p className="text-sm text-[#2B2925] leading-relaxed">
                      {STUDIO_INFO.address.full}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#DDD4C2]">
                    <p className="text-xs text-[#57534E] mb-1.5">{tLoc.contactTitle}</p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="text-base font-medium text-[#1C1B19] hover:text-[#8C6B37] transition-colors tabular-nums"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="pt-5 border-t border-[#DDD4C2]">
                    <p className="text-xs font-medium text-[#1C1B19] mb-1.5">
                      {tLoc.visitNoteTitle}
                    </p>
                    <p className="text-sm text-[#57534E] leading-relaxed">
                      {tLoc.visitNote}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#DDD4C2] flex flex-wrap gap-3">
                  <a
                    href={STUDIO_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#1C1B19] text-[#FAF8F4] rounded-md hover:bg-[#8C6B37] transition-colors whitespace-nowrap"
                  >
                    <span>{tLoc.openMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#D5CCB9] bg-[#FAF8F4] text-[#1C1B19] rounded-md hover:border-[#8C6B37] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8C6B37]" />
                    <span>{tLoc.callNow}</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
};
