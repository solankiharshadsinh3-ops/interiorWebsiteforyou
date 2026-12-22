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
        className="h-full origin-left bg-gradient-to-r from-[#8C6B37] via-[#C8A870] to-[#8C6B37] will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};

export type DividerVariant = 'diamond' | 'arch' | 'stepped';
export type DividerSurface = 'ivory' | 'alabaster' | 'charcoal' | 'transparent';

interface SectionDividerProps {
  dark?: boolean;
  variant?: DividerVariant;
  surface?: DividerSurface;
}

const SURFACE_BG: Record<DividerSurface, string> = {
  ivory: 'bg-[#FAF8F4]',
  alabaster: 'bg-[#F3EFE7]',
  charcoal: 'bg-[#1C1B19]',
  transparent: 'bg-transparent',
};

export const SectionDivider: React.FC<SectionDividerProps> = ({
  dark,
  variant = 'diamond',
  surface = 'transparent',
}) => {
  const isDark = dark ?? surface === 'charcoal';
  const lineLeft = isDark
    ? 'bg-gradient-to-r from-transparent via-white/15 to-[#C8A870]/45'
    : 'bg-gradient-to-r from-transparent via-[#D5CCB9]/65 to-[#8C6B37]/45';
  const lineRight = isDark
    ? 'bg-gradient-to-l from-transparent via-white/15 to-[#C8A870]/45'
    : 'bg-gradient-to-l from-transparent via-[#D5CCB9]/65 to-[#8C6B37]/45';
  const strokeColor = isDark ? '#C8A870' : '#8C6B37';
  const subtleColor = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(140,107,55,0.35)';

  return (
    <div
      className={`w-full py-2 sm:py-3 flex items-center justify-center ${SURFACE_BG[surface]}`}
      aria-hidden="true"
    >
      <div className="w-full max-w-[1200px] px-5 sm:px-8 flex items-center gap-4 sm:gap-5">
        <div className={`h-px flex-1 ${lineLeft}`} />

        {variant === 'diamond' && (
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="w-4 h-px hidden sm:inline-block"
              style={{ backgroundColor: subtleColor }}
            />
            <span
              className="w-1.5 h-1.5 rotate-45 border"
              style={{ borderColor: strokeColor }}
            />
            <span
              className="w-2.5 h-2.5 rotate-45 border flex items-center justify-center"
              style={{ borderColor: strokeColor }}
            >
              <span
                className="w-1 h-1"
                style={{ backgroundColor: strokeColor }}
              />
            </span>
            <span
              className="w-1.5 h-1.5 rotate-45 border"
              style={{ borderColor: strokeColor }}
            />
            <span
              className="w-4 h-px hidden sm:inline-block"
              style={{ backgroundColor: subtleColor }}
            />
          </div>
        )}

        {variant === 'arch' && (
          <svg
            width="44"
            height="14"
            viewBox="0 0 44 14"
            fill="none"
            className="shrink-0"
          >
            <path
              d="M2 12H13C13 6.477 17.029 2 22 2C26.971 2 31 6.477 31 12H42"
              stroke={strokeColor}
              strokeWidth="1"
              strokeLinecap="round"
            />
            <circle cx="22" cy="8.5" r="1.5" fill={strokeColor} />
          </svg>
        )}

        {variant === 'stepped' && (
          <svg
            width="48"
            height="12"
            viewBox="0 0 48 12"
            fill="none"
            className="shrink-0"
          >
            <path
              d="M0 6H12V2H36V10H12V6M36 6H48"
              stroke={strokeColor}
              strokeWidth="0.95"
              opacity="0.85"
            />
            <line
              x1="24"
              y1="0"
              x2="24"
              y2="12"
              stroke={subtleColor}
              strokeWidth="0.9"
            />
          </svg>
        )}

        <div className={`h-px flex-1 ${lineRight}`} />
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
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 will-change-[opacity,transform]'
      } ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  eager?: boolean;
  sizes?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = 'bg-[#EAE3D5]',
  objectPosition,
  eager = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const isLocalOptimized = src.startsWith('/src/assets/images/') && src.endsWith('.jpg');
  const isUploadedPhoto =
    src.startsWith('/assets/aistudio/') &&
    src.endsWith('.png') &&
    !src.endsWith('image_877c730d.png');
  const base = isLocalOptimized
    ? src.slice(0, -4)
    : isUploadedPhoto
    ? src.slice(0, -4)
    : '';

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
    <div className={`relative w-full h-full overflow-hidden ${containerClassName}`}>
      {!loaded && (
        <div
          className={`absolute inset-0 ${containerClassName}`}
          aria-hidden="true"
        />
      )}
      <picture className="block w-full h-full">
        {isLocalOptimized && (
          <>
            <source
              type="image/avif"
              srcSet={`${base}-768.avif 768w, ${base}.avif 1376w`}
              sizes={sizes}
            />
            <source
              type="image/webp"
              srcSet={`${base}-768.webp 768w, ${base}.webp 1376w`}
              sizes={sizes}
            />
          </>
        )}
        {isUploadedPhoto && <source type="image/webp" srcSet={`${base}.webp`} />}
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={objectPosition ? { objectPosition } : undefined}
          className={`transition-opacity duration-300 ${loaded || eager ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      </picture>
    </div>
  );
};
