import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MasterProductionLogo } from './MasterProductionLogo';

export type SplashOptionId = 'reference' | 'splash1' | 'splash2' | 'splash3';

const SPLASH_OPTIONS: {
  id: SplashOptionId;
  label: string;
  subtitle: string;
}[] = [
  {
    id: 'reference',
    label: 'Reference',
    subtitle: 'Master Production Splash',
  },
  {
    id: 'splash1',
    label: 'Option 1',
    subtitle: 'Minimal & Premium',
  },
  {
    id: 'splash2',
    label: 'Option 2',
    subtitle: 'Dynamic Tech Animation',
  },
  {
    id: 'splash3',
    label: 'Option 3',
    subtitle: 'Creative Logo Reveal',
  },
];

/* -------------------------------------------------------------------------- */
/* OPTION 1 – Minimal & Premium                                               */
/* Clean light architectural gradient + subtle device-frame silhouette,       */
/* gentle ambient radial motion, and serene fade-in of logo + wordmark (~4s)  */
/* -------------------------------------------------------------------------- */
function SplashOption1() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#F5F5F7] via-[#FFFFFF] to-[#F3F4F6] flex flex-col items-center justify-center px-8 select-none">
      {/* Subtle breathing ambient background orbs */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: [0.35, 0.6, 0.42],
          scale: [0.95, 1.08, 1.0],
          y: [-8, 8, -4],
        }}
        transition={{
          duration: 4.2,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'mirror',
        }}
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(220,30,45,0.12)_0%,rgba(220,30,45,0.03)_50%,transparent_74%)] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.4, 0.7, 0.45],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 4.5,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'mirror',
        }}
        className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(13,14,18,0.06)_0%,transparent_70%)] pointer-events-none"
      />

      {/* Subtle rounded portrait frame outline inspired by reference */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-5 rounded-[36px] border border-black/[0.05] pointer-events-none"
      />

      {/* Centered Master Production logo & wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.65, 0.35], scale: [0.85, 1.12, 1.04] }}
            transition={{ duration: 2.6, delay: 0.4, ease: 'easeOut' }}
            className="absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(220,30,45,0.1)_0%,transparent_70%)]"
          />
          <MasterProductionLogo size={102} tone="light" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-2.5"
        >
          <h1 className="text-[22px] font-bold tracking-[0.16em] uppercase text-[#0D0E12]">
            MASTER PRODUCTION
          </h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 1.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-12 h-[2px] bg-[#DC1E2D] mx-auto origin-center rounded-full"
          />
        </motion.div>
      </div>

      {/* Subtle bottom loading hairline completing within ~3.8s */}
      <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-24 h-[2px] rounded-full bg-black/[0.07] overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.5, delay: 0.25, ease: [0.25, 1, 0.5, 1] }}
          className="w-full h-full bg-[#DC1E2D] origin-left"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* OPTION 2 – Dynamic Tech Animation                                          */
/* Obsidian tech grid + red ambient lighting, subtle floating hardware mosaic */
/* echoing reference depth, red laser sweep, and crisp logo reveal (~4.2s)    */
/* -------------------------------------------------------------------------- */
const TECH_MOSAIC_CARDS = [
  {
    id: 'gpu',
    src: '/images/prod-rx9060xt.png',
    pos: 'top-[13%] left-[8%] w-[86px] h-[86px]',
    delay: 0.25,
    fromX: -20,
    fromY: -18,
  },
  {
    id: 'board',
    src: '/images/prod-b650m.png',
    pos: 'top-[10%] right-[9%] w-[78px] h-[78px]',
    delay: 0.38,
    fromX: 20,
    fromY: -18,
  },
  {
    id: 'case',
    src: '/images/prod-corsair-4000d.png',
    pos: 'bottom-[15%] left-[9%] w-[80px] h-[80px]',
    delay: 0.48,
    fromX: -18,
    fromY: 20,
  },
  {
    id: 'mouse',
    src: '/images/prod-aoc-gm500.png',
    pos: 'bottom-[12%] right-[8%] w-[88px] h-[88px]',
    delay: 0.56,
    fromX: 18,
    fromY: 20,
  },
];

function SplashOption2() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0D0E12] flex flex-col items-center justify-center px-7 select-none">
      {/* Precision dark tech grid */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.28 }}
        transition={{ duration: 1.0 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />

      {/* Atmospheric red radial light bloom (echoing reference top color wash) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{
          opacity: [0.35, 0.85, 0.6],
          scale: [0.82, 1.06, 0.98],
        }}
        transition={{ duration: 3.8, ease: 'easeInOut' }}
        className="absolute -top-20 inset-x-0 h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(220,30,45,0.42)_0%,rgba(220,30,45,0.08)_55%,transparent_80%)] pointer-events-none"
      />

      {/* Subtle corner hardware depth silhouettes inspired by reference collage */}
      {TECH_MOSAIC_CARDS.map((card) => (
        <motion.div
          key={card.id}
          aria-hidden="true"
          initial={{ opacity: 0, x: card.fromX, y: card.fromY, scale: 0.85 }}
          animate={{ opacity: 0.16, x: 0, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute ${card.pos} rounded-[18px] overflow-hidden border border-white/10 pointer-events-none`}
        >
          <img
            src={card.src}
            alt=""
            className="w-full h-full object-cover grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-[#0D0E12]/40" />
        </motion.div>
      ))}

      {/* Dark radial center vignette keeping logo razor crisp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,14,18,0.92)_24%,rgba(13,14,18,0.45)_68%,rgba(13,14,18,0.85)_100%)] pointer-events-none"
      />

      {/* Subtle pulsing red tech ring */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 0.55, 0.25], scale: [0.75, 1.15, 1.05] }}
        transition={{ duration: 2.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute w-[210px] h-[210px] rounded-full border border-[#DC1E2D]/40 shadow-[0_0_50px_rgba(220,30,45,0.28)] pointer-events-none"
      />

      {/* Red laser scan beam sweeping horizontally across center */}
      <motion.div
        aria-hidden="true"
        initial={{ y: -110, opacity: 0 }}
        animate={{ y: 110, opacity: [0, 0.9, 0] }}
        transition={{ duration: 1.4, delay: 0.75, ease: 'easeInOut' }}
        className="absolute w-[240px] h-[2px] bg-gradient-to-r from-transparent via-[#DC1E2D] to-transparent shadow-[0_0_18px_#DC1E2D] pointer-events-none"
      />

      {/* Center logo + reveal */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.72, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6 p-4 rounded-[28px] bg-white/[0.03] border border-white/[0.08] shadow-[0_0_40px_rgba(220,30,45,0.18)]"
        >
          <MasterProductionLogo size={94} tone="dark" />
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 1.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-[22px] font-bold tracking-[0.14em] uppercase text-white"
          >
            MASTER PRODUCTION
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.75, delay: 2.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3.5 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#DC1E2D] to-transparent"
        />
      </div>

      {/* Subtle red-accent bottom progress bar */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-28 h-[3px] rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full bg-gradient-to-r from-[#DC1E2D] to-[#FF4754] origin-left"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* OPTION 3 – Creative Logo Reveal                                            */
/* Dramatic reference-inspired top red-wash fading to crisp white,            */
/* 20 individual geometric diamond tiles flying in and snapping into the      */
/* Master Production emblem, kinetic pulse ring, and clean branded finish     */
/* -------------------------------------------------------------------------- */
function SplashOption3() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-white flex flex-col items-center justify-center px-7 select-none">
      {/* Dynamic top red gradient wash fading softly into clean white (inspired by reference) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.95, y: 0, height: '100%' }}
        animate={{ opacity: 0.9, y: 0, height: '42%' }}
        transition={{ duration: 1.5, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 inset-x-0 bg-gradient-to-b from-[#DC1E2D] via-[#DC1E2D]/35 to-transparent pointer-events-none"
      />

      {/* Crisp rounded inner screen frame silhouette inspired by reference */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-4 rounded-[34px] border border-[#0D0E12]/[0.08] pointer-events-none"
      />

      {/* Geometric crosshair guide lines that draw in and fade out as tiles lock */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: [0, 1, 0.4], opacity: [0, 0.35, 0] }}
        transition={{ duration: 1.6, delay: 0.1, ease: 'easeInOut' }}
        className="absolute w-[220px] h-[1px] bg-[#0D0E12]/25 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: [0, 1, 0.4], opacity: [0, 0.35, 0] }}
        transition={{ duration: 1.6, delay: 0.1, ease: 'easeInOut' }}
        className="absolute h-[220px] w-[1px] bg-[#0D0E12]/25 pointer-events-none"
      />

      {/* Kinetic lock-in shockwave ring as all 20 tiles snap into place */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.4, 1.55], opacity: [0, 0.45, 0] }}
        transition={{ duration: 1.05, delay: 1.15, ease: 'easeOut' }}
        className="absolute w-[150px] h-[150px] rounded-[36px] rotate-45 border-2 border-[#DC1E2D] pointer-events-none"
      />

      {/* Creative 20-tile logo assembly + upward glide */}
      <motion.div
        initial={{ y: 18 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 1.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* Crisp white rounded squircle emblem badge behind logo */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 p-5 rounded-[30px] bg-white shadow-[0_14px_40px_rgba(13,14,18,0.09)] border border-black/[0.05]"
        >
          <MasterProductionLogo size={102} tone="light" animateTiles />
        </motion.div>

        {/* Masked wordmark reveal */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
            className="text-[23px] font-extrabold tracking-[0.12em] uppercase text-[#0D0E12]"
          >
            MASTER <span className="text-[#DC1E2D]">PRODUCTION</span>
          </motion.h1>
        </div>
      </motion.div>

      {/* Clean animated accent bar */}
      <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-24 h-[3px] rounded-full bg-[#F3F4F6] overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 4.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full bg-[#DC1E2D] origin-left"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* REFERENCE SPLASH – Master Production Welcome / Splash Screen               */
/* Recreates the exact reference layout: rich red-to-white top wash,          */
/* inner rounded phone-screen outline with white pill island, Master          */
/* Production logo header, staggered floating hardware photo collage,         */
/* bold black headline + subtitle, and Skip progress ring + Continue pill     */
/* -------------------------------------------------------------------------- */
function SplashReference({ onContinue }: { onContinue: () => void }) {
  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return (
    <div className="relative w-full h-full overflow-hidden bg-white flex flex-col justify-between select-none">
      {/* Top red gradient wash fading smoothly into crisp white */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="absolute inset-x-0 top-0 h-[72%] bg-gradient-to-b from-[#DC1E2D] via-[#DC1E2D]/48 to-transparent pointer-events-none"
      />

      {/* Inner rounded phone-card outline echoing the reference */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-4 top-8 bottom-24 rounded-[34px] border border-white/55 bg-gradient-to-b from-white/[0.06] via-white/[0.15] to-white/95 pointer-events-none"
      />

      {/* Top pill island + Master Production logo header */}
      <div className="relative z-10 pt-10 px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ scaleX: 0.5, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="w-[70px] h-[18px] rounded-full bg-white shadow-xs mb-5"
        />

        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <div className="p-2.5 rounded-2xl bg-white/95 shadow-[0_8px_22px_rgba(13,14,18,0.14)] mb-2.5">
            <MasterProductionLogo size={46} tone="light" />
          </div>
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/90">
            Master Production
          </span>
        </motion.div>
      </div>

      {/* Staggered floating hardware showcase collage */}
      <div className="relative z-10 px-4 -mt-1 flex flex-col items-center">
        {/* Top 3 large tiles */}
        <div className="flex items-start justify-center gap-2.5">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.38 }}
            className="mt-4 w-[82px] h-[82px] rounded-[16px] overflow-hidden bg-white ring-2 ring-white/85 shadow-[0_10px_22px_rgba(13,14,18,0.14)]"
          >
            <img
              src="/images/prod-corsair-570x.png"
              alt="Corsair Crystal Series"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.32 }}
            className="w-[104px] h-[106px] rounded-[18px] overflow-hidden bg-white ring-2 ring-white shadow-[0_14px_30px_rgba(13,14,18,0.18)]"
          >
            <img
              src="/images/prod-rx9060xt.png"
              alt="Radeon RX 9060 XT"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.44 }}
            className="mt-4 w-[82px] h-[82px] rounded-[16px] overflow-hidden bg-white ring-2 ring-white/85 shadow-[0_10px_22px_rgba(13,14,18,0.14)]"
          >
            <img
              src="/images/prod-corsair-4000d.png"
              alt="Corsair iCUE 4000D"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Lower 5 staggered tiles */}
        <div className="mt-2.5 flex items-center justify-center gap-3">
          <div className="flex flex-col gap-2.5">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.52 }}
              className="w-[46px] h-[46px] rounded-[12px] overflow-hidden bg-white ring-2 ring-white shadow-[0_8px_18px_rgba(13,14,18,0.12)]"
            >
              <img
                src="/images/prod-b650m.png"
                alt="GIGABYTE B650M"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.6 }}
              className="w-[46px] h-[46px] rounded-[12px] overflow-hidden bg-white ring-2 ring-white shadow-[0_8px_18px_rgba(13,14,18,0.12)]"
            >
              <img
                src="/images/prod-eureka-desk.png"
                alt="Eureka Gaming Desk"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.48 }}
            className="w-[88px] h-[88px] rounded-[18px] overflow-hidden bg-white ring-2 ring-white shadow-[0_12px_26px_rgba(13,14,18,0.15)]"
          >
            <img
              src="/images/prod-scorpio-chair.png"
              alt="Mastermind Scorpio Chair"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="flex flex-col gap-2.5">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.56 }}
              className="w-[46px] h-[46px] rounded-[12px] overflow-hidden bg-white ring-2 ring-white shadow-[0_8px_18px_rgba(13,14,18,0.12)]"
            >
              <img
                src="/images/prod-aoc-gm500.png"
                alt="AOC GM500 Mouse"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.64 }}
              className="w-[46px] h-[46px] rounded-[12px] overflow-hidden bg-white ring-2 ring-white shadow-[0_8px_18px_rgba(13,14,18,0.12)]"
            >
              <img
                src="/images/prod-scorpio-mouse.png"
                alt="Mastermind Scorpio Mouse"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom headline, subtitle & Skip / Continue action row */}
      <div className="relative z-10 px-6 pb-6 pt-2 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="text-[22px] font-extrabold tracking-[0.04em] uppercase text-[#0D0E12]"
        >
          POWER &amp; PRECISION
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="mt-1.5 text-[12px] font-medium text-[#6B7280] leading-[1.45] max-w-[260px]"
        >
          Explore graphics cards, keyboards, gaming chairs, and accessories
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.86, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 w-full flex items-center justify-between"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onContinue}
            className="relative w-12 h-12 rounded-full bg-white flex items-center justify-center text-[11.5px] font-semibold text-[#DC1E2D] shadow-xs"
          >
            <svg
              className="absolute inset-0 -rotate-90 w-full h-full"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r={ringRadius}
                fill="none"
                stroke="#F3F4F6"
                strokeWidth="2.5"
              />
              <motion.circle
                cx="24"
                cy="24"
                r={ringRadius}
                fill="none"
                stroke="#DC1E2D"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: ringCircumference }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 4.0, delay: 0.4, ease: 'linear' }}
              />
            </svg>
            <span className="relative z-10">Skip</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContinue}
            className="h-12 px-7 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[13.5px] font-semibold shadow-[0_8px_20px_rgba(220,30,45,0.28)] flex items-center gap-2 transition-colors"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Standalone Splash Option Viewer (9:16 mobile aspect ratio container)       */
/* -------------------------------------------------------------------------- */
interface SplashShowcaseProps {
  selectedOption: SplashOptionId;
  onSelectOption: (id: SplashOptionId) => void;
  onOpenHomepage: () => void;
}

export function SplashShowcase({
  selectedOption,
  onSelectOption,
  onOpenHomepage,
}: SplashShowcaseProps) {
  const [replaySeed, setReplaySeed] = useState(0);

  const handleSelect = (id: SplashOptionId) => {
    onSelectOption(id);
    setReplaySeed((s) => s + 1);
  };

  const activeMeta = SPLASH_OPTIONS.find((o) => o.id === selectedOption)!;

  return (
    <div className="min-h-screen w-full bg-[#EFEFF1] flex flex-col items-center justify-center px-4 py-5">
      {/* External controls outside the 9:16 splash screen */}
      <div className="w-full max-w-[520px] flex flex-wrap items-center justify-center gap-2 mb-3.5">
        <div className="flex items-center gap-1 p-1 rounded-full bg-white border border-black/[0.08] shadow-xs">
          {SPLASH_OPTIONS.map((opt) => {
            const isActive = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt.id)}
                className={`relative px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-[#6B7280] hover:text-[#0D0E12]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="splash-option-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#DC1E2D]"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setReplaySeed((s) => s + 1)}
            className="h-9 px-3 rounded-full bg-white border border-black/[0.08] text-[12px] font-semibold text-[#0D0E12] hover:bg-[#F7F7F8] shadow-xs flex items-center gap-1.5 active:scale-95 transition-transform"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#DC1E2D]" strokeWidth={2.2} />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={onOpenHomepage}
            className="h-9 px-3.5 rounded-full bg-[#0D0E12] text-white text-[12px] font-semibold hover:bg-black shadow-xs active:scale-95 transition-transform"
          >
            Homepage
          </button>
        </div>
      </div>

      <p className="text-[12px] font-semibold text-[#6B7280] mb-3 tracking-[0.02em]">
        {activeMeta.label} — {activeMeta.subtitle} (9:16)
      </p>

      {/* Pure 9:16 Portrait Mobile Splash Screen */}
      <div className="w-full max-w-[360px] aspect-[9/16] rounded-[38px] overflow-hidden shadow-[0_24px_64px_rgba(13,14,18,0.18)] ring-1 ring-black/[0.08] bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedOption}-${replaySeed}`}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {selectedOption === 'reference' && (
              <SplashReference onContinue={onOpenHomepage} />
            )}
            {selectedOption === 'splash1' && <SplashOption1 />}
            {selectedOption === 'splash2' && <SplashOption2 />}
            {selectedOption === 'splash3' && <SplashOption3 />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
