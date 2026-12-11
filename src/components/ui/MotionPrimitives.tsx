import React, { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#8C6B37] via-[#C8A870] to-[#8C6B37] transition-transform duration-75 ease-out will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};

export const SectionDivider: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  return (
    <div className="w-full py-2 flex items-center justify-center" aria-hidden="true">
      <div className="w-full max-w-[1200px] px-6 lg:px-10 flex items-center gap-4">
        <div
          className={`h-px flex-1 ${
            dark
              ? 'bg-gradient-to-r from-transparent via-white/15 to-white/25'
              : 'bg-gradient-to-r from-transparent via-[#D5CCB9]/60 to-[#C8A870]/50'
          }`}
        />
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`w-1.5 h-1.5 rotate-45 border ${
              dark ? 'border-[#C8A870]/70' : 'border-[#8C6B37]/60'
            }`}
          />
          <span
            className={`w-2 h-2 rotate-45 ${
              dark ? 'bg-[#C8A870]/60' : 'bg-[#8C6B37]/40'
            }`}
          />
          <span
            className={`w-1.5 h-1.5 rotate-45 border ${
              dark ? 'border-[#C8A870]/70' : 'border-[#8C6B37]/60'
            }`}
          />
        </div>
        <div
          className={`h-px flex-1 ${
            dark
              ? 'bg-gradient-to-l from-transparent via-white/15 to-white/25'
              : 'bg-gradient-to-l from-transparent via-[#D5CCB9]/60 to-[#C8A870]/50'
          }`}
        />
      </div>
    </div>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DC] via-[#E8E1D3] to-[#DDD4C2] text-[#57534E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-7 h-7 text-[#8C6B37] mb-2" strokeWidth={1.5} />
        <p className="text-xs font-medium tracking-wide text-[#1C1B19]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#EAE3D5]">
      {!loaded && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#EAE3D5] via-[#F2ECE0] to-[#EAE3D5] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </div>
  );
};
