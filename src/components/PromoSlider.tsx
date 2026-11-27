import { useState, type TouchEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES } from '../data/homepageData';
import type { DesignOption } from './MobileHeader';

interface PromoSliderProps {
  variant: DesignOption;
  onSelectSlide?: (slideId: string) => void;
}

export function PromoSlider({ variant, onSelectSlide }: PromoSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 36) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    setTouchStartX(null);
  };

  const currentSlide = HERO_SLIDES[activeIndex];
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  if (isOpt4) {
    return (
      <section aria-label="Promotions" className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => onSelectSlide?.(currentSlide.id)}
          className="relative w-full h-[202px] rounded-[20px] overflow-hidden bg-[#0D0E12] cursor-pointer select-none shadow-[0_8px_24px_rgba(13,14,18,0.08)]"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0.45, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.45, scale: 0.98 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-right"
            />
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D0E12] via-[#0D0E12]/80 to-[#0D0E12]/20"
          />

          <div className="relative z-10 h-full p-5 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={`opt4-copy-${currentSlide.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="max-w-[225px]"
              >
                <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#FF4754] mb-1">
                  {currentSlide.kicker}
                </p>
                <h1 className="text-[22px] font-bold text-white tracking-[-0.02em] leading-[1.15] mb-1.5 text-balance">
                  {currentSlide.title}
                </h1>
                <p className="text-[12px] font-normal text-white/80 leading-[1.4] line-clamp-2">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSlide?.(currentSlide.id);
                }}
                className="h-9 px-6 rounded-full bg-white hover:bg-[#F3F4F6] text-[#0D0E12] text-[13px] font-semibold shadow-xs transition-colors"
              >
                Shop Now
              </motion.button>

              <div
                className="flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-[5px] rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-5 bg-[#DC1E2D]'
                          : 'w-[5px] bg-white/45 hover:bg-white/80'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    );
  }

  if (isOpt3) {
    return (
      <section aria-label="Promotions" className="px-4 pt-1">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="rounded-[24px] bg-white p-2.5 shadow-[0_4px_22px_rgba(13,14,18,0.05)] border border-black/[0.04] select-none"
        >
          <div
            onClick={() => onSelectSlide?.(currentSlide.id)}
            className="relative w-full h-[264px] rounded-[18px] overflow-hidden bg-[#0D0E12] cursor-pointer"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.title}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.4, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4, scale: 0.98 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover object-center"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/20"
            />

            {/* Top floating controls echoing reference canvas */}
            <div
              className="absolute top-3 inset-x-3 flex items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-9 px-2 rounded-full bg-white/95 backdrop-blur-xs shadow-sm flex items-center gap-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#F3F4F6] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={2} />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#0D0E12] hover:bg-[#F3F4F6] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={2} />
                </motion.button>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                onClick={() => onSelectSlide?.(currentSlide.id)}
                aria-label="Explore featured collection"
                className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-sm flex items-center justify-center text-[#DC1E2D]"
              >
                <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${currentSlide.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-0 p-4"
              >
                <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
                  {currentSlide.kicker}
                </p>
                <h1 className="text-[26px] font-bold text-white tracking-[-0.02em] leading-[1.1] mb-1 text-balance">
                  {currentSlide.title}
                </h1>
                <p className="text-[12.5px] font-normal text-white/90 leading-[1.35] max-w-[270px]">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom bar inside the card frame */}
          <div className="pt-2.5 px-1 pb-0.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={slide.id}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-9 px-3 rounded-full text-[12px] font-semibold transition-colors ${
                      isActive ? 'text-white' : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-slide-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0D0E12]"
                      />
                    )}
                    <span className="relative z-10">0{idx + 1}</span>
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              onClick={() => onSelectSlide?.(currentSlide.id)}
              className="h-9 px-5 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[12.5px] font-semibold shadow-[0_4px_14px_rgba(220,30,45,0.24)] transition-colors"
            >
              Shop Now
            </motion.button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section aria-label="Promotions">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={() => onSelectSlide?.(currentSlide.id)}
        className="relative w-full overflow-hidden bg-[#0D0E12] select-none h-[296px] cursor-pointer"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.title}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0.4, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/35"
        />

        <div className="absolute inset-x-0 bottom-0 px-5 pt-14 flex items-end justify-between gap-3 pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`hero-copy-${currentSlide.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 flex-1"
            >
              <p className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
                {currentSlide.kicker}
              </p>
              <h1 className="font-editorial italic font-medium text-[31px] text-white tracking-[-0.015em] leading-[1.08] mb-1.5 text-balance">
                {currentSlide.title}
              </h1>
              <p className="text-[13px] font-normal text-white/90 leading-[1.38] max-w-[270px]">
                {currentSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          <div
            className="flex items-center gap-1.5 pb-1 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-[5px] rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-5 bg-[#DC1E2D]'
                      : 'w-[5px] bg-white/55 hover:bg-white/85'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
