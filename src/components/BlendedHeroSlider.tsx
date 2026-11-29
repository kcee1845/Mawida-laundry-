import { useEffect, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS } from '../data/mawidaData';

export interface HeroAction {
  label: string;
  href: string;
  isExternal?: boolean;
}

interface BlendedHeroSliderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  description: string;
  primaryAction: HeroAction;
  secondaryAction?: HeroAction;
  highlights?: string[];
  pageSlide: {
    src: string;
    alt: string;
    caption: string;
  };
  onNavigate?: (path: string) => void;
  customActions?: React.ReactNode;
  children?: React.ReactNode;
}

interface SlideConfig {
  id: string;
  src: string;
  imgClass: string;
}

export function BlendedHeroSlider({
  eyebrow,
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  highlights,
  pageSlide,
  onNavigate,
  customActions,
  children,
}: BlendedHeroSliderProps) {
  const slides: SlideConfig[] = [
    {
      id: 'cloud-wash',
      src: '/assets/aistudio/image_9338f310.png',
      imgClass: 'w-full h-full object-cover object-right',
    },
    {
      id: 'sunny-laundry',
      src: '/assets/aistudio/image_9044d1fd.png',
      imgClass: 'w-full h-full object-cover object-[78%_50%] scale-[1.08]',
    },
    {
      id: 'atelier-care',
      src: pageSlide.src,
      imgClass: 'w-full h-full object-cover object-center',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeIndex];

  const handleAction = (
    e: React.MouseEvent<HTMLAnchorElement>,
    action: HeroAction
  ) => {
    if (action.isExternal || !onNavigate) return;
    e.preventDefault();
    onNavigate(action.href);
  };

  return (
    <section
      aria-label="Mawida Laundry & Dry Cleaners hero showcase"
      className="relative overflow-hidden bg-[#072A6C] text-white on-navy border-b border-[#0B3C82]"
    >
      {/* Full-Bleed Blended Hero Background Auto-Slider (4s interval) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.src}
              alt=""
              referrerPolicy="no-referrer"
              className={currentSlide.imgClass}
            />
          </motion.div>
        </AnimatePresence>

        {/* Left-Side Royal Blue Gradient Fade + Top/Bottom Contrast Scrims */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, #072A6C 0%, #09357A 34%, rgba(10, 56, 128, 0.90) 50%, rgba(13, 71, 161, 0.42) 72%, rgba(13, 71, 161, 0.10) 100%), linear-gradient(180deg, rgba(7, 42, 108, 0.45) 0%, transparent 22%, transparent 76%, rgba(7, 42, 108, 0.68) 100%)',
          }}
        />
        {/* Mobile & Tablet Vertical-First Gradient Fade */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 42, 108, 0.92) 0%, rgba(9, 53, 122, 0.85) 58%, rgba(13, 71, 161, 0.55) 100%)',
          }}
        />
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Existing Mawida Information over Faded Gradient */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold tracking-wide text-[#7CE8FF]">
              {eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-white">
              {title}
            </h1>

            {subtitle && (
              <p className="text-lg sm:text-xl font-semibold text-[#BAE6FD] max-w-2xl">
                {subtitle}
              </p>
            )}

            <p className="text-base text-white/95 leading-relaxed max-w-2xl">
              {description}
            </p>

            {customActions ? (
              <div className="pt-1 flex flex-wrap items-center gap-3">
                {customActions}
              </div>
            ) : (
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={primaryAction.href}
                  onClick={(e) => handleAction(e, primaryAction)}
                  target={primaryAction.isExternal ? '_blank' : undefined}
                  rel={primaryAction.isExternal ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-white text-[#083073] text-sm font-bold whitespace-nowrap shrink-0 hover:bg-[#E0F2FE] transition-colors"
                >
                  <span>{primaryAction.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                {secondaryAction && (
                  <a
                    href={secondaryAction.href}
                    onClick={(e) => handleAction(e, secondaryAction)}
                    target={secondaryAction.isExternal ? '_blank' : undefined}
                    rel={
                      secondaryAction.isExternal ? 'noopener noreferrer' : undefined
                    }
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#7CE8FF]/75 bg-[#072A6C]/55 text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-white/15 transition-colors"
                  >
                    {secondaryAction.label}
                  </a>
                )}

                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2.5 text-sm font-semibold text-[#7CE8FF] hover:text-white whitespace-nowrap shrink-0 tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            )}

            {highlights && highlights.length > 0 && (
              <div className="pt-3 border-t border-white/20 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/90 font-medium">
                {highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#7CE8FF]">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}
