import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CHAIRS_BANNER } from '../data/homepageData';
import type { DesignOption } from './MobileHeader';

interface ChairsPromoBannerProps {
  variant: DesignOption;
  onClick?: () => void;
}

export function ChairsPromoBanner({ variant, onClick }: ChairsPromoBannerProps) {
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  if (isOpt4) {
    return (
      <section aria-label="Gaming Chairs Promotion" className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileTap={{ scale: 0.985 }}
          onClick={onClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick?.();
            }
          }}
          className="relative w-full h-[176px] rounded-[20px] overflow-hidden bg-[#0D0E12] cursor-pointer group shadow-[0_8px_22px_rgba(13,14,18,0.08)]"
        >
          <img
            src={CHAIRS_BANNER.image}
            alt={CHAIRS_BANNER.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D0E12] via-[#0D0E12]/72 to-black/15"
          />
          <div className="absolute inset-0 p-5 flex flex-col justify-center">
            <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
              {CHAIRS_BANNER.kicker}
            </p>
            <h2 className="text-[23px] font-bold text-white tracking-[-0.02em] leading-[1.12] mb-1">
              {CHAIRS_BANNER.title}
            </h2>
            <p className="text-[12.5px] font-normal text-white/85">
              {CHAIRS_BANNER.subtitle}
            </p>
          </div>
        </motion.div>
      </section>
    );
  }

  if (isOpt3) {
    return (
      <section aria-label="Gaming Chairs Promotion" className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          whileTap={{ scale: 0.985 }}
          onClick={onClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick?.();
            }
          }}
          className="rounded-[24px] bg-white p-2.5 shadow-[0_4px_20px_rgba(13,14,18,0.05)] border border-black/[0.04] cursor-pointer group"
        >
          <div className="relative w-full h-[182px] rounded-[18px] overflow-hidden bg-[#0D0E12]">
            <img
              src={CHAIRS_BANNER.image}
              alt={CHAIRS_BANNER.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/52 to-black/15"
            />
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-[#DC1E2D] transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
            </div>
            <div className="absolute inset-0 px-4 flex flex-col justify-center">
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
                {CHAIRS_BANNER.kicker}
              </p>
              <h2 className="text-[25px] font-bold text-white tracking-[-0.02em] leading-[1.1] mb-1">
                {CHAIRS_BANNER.title}
              </h2>
              <p className="text-[12.5px] font-normal text-white/90">
                {CHAIRS_BANNER.subtitle}
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section aria-label="Gaming Chairs Promotion" className="px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        whileTap={{ scale: 0.985 }}
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick?.();
          }
        }}
        className="relative w-full overflow-hidden bg-[#0D0E12] cursor-pointer group h-[184px] rounded-[22px] shadow-[0_8px_24px_rgba(13,14,18,0.1)]"
      >
        <img
          src={CHAIRS_BANNER.image}
          alt={CHAIRS_BANNER.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/55 to-black/15"
        />
        <div className="absolute inset-0 px-5 flex flex-col justify-center">
          <p className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#FF4754] mb-1">
            {CHAIRS_BANNER.kicker}
          </p>
          <h2 className="font-editorial italic font-medium text-[28px] text-white tracking-[-0.015em] leading-[1.08] mb-1">
            {CHAIRS_BANNER.title}
          </h2>
          <p className="text-[13px] font-normal text-white/90">
            {CHAIRS_BANNER.subtitle}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
