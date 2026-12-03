'use client';

import { motion, type Variants } from 'framer-motion';
import { PLAY_STORE_URL, WHATSAPP_URL } from '@/lib/company';
import {
  AppleIcon,
  ArrowRightIcon,
  ClockIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  SparkleIcon,
  WhatsAppIcon,
} from '@/components/Icons';

const heroContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.06,
    },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.68,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/** Choreographed Framer Motion hero copy, spring CTA buttons, and floating scroll cue. */
export function HeroContent() {
  return (
    <>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 text-center lg:text-left"
        >
          <motion.div
            variants={heroItem}
            whileHover={{ scale: 1.03 }}
            className="inline-flex items-center gap-2 bg-[#7A2302]/55 border border-[#FFE8A3]/65 text-[#FFF9EC] text-xs font-bold px-4 py-1.5 rounded-full mb-6 backdrop-blur-md shadow-[0_0_24px_rgba(255,209,102,0.18)]"
          >
            <motion.span
              animate={{ rotate: [0, 14, -10, 0], scale: [1, 1.18, 1] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <SparkleIcon className="w-3.5 h-3.5 text-[#FFD166]" />
            </motion.span>
            <span>ॐ India&apos;s Sacred Devotional Sanctuary • Est. 2026</span>
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-8 drop-shadow-[0_4px_20px_rgba(92,24,2,0.38)]"
          >
            <span className="text-white block">Your Daily Path</span>
            <span className="text-saffron-shimmer block mt-1">to the Divine.</span>
          </motion.h1>

          <motion.div
            variants={heroItem}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8"
          >
            <motion.a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="btn-saffron-shine group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#FFFFFF] via-[#FFF4D6] to-[#FFE199] hover:from-white hover:to-[#FFD166] text-[#6E2102] px-7 py-4 rounded-2xl font-extrabold text-base shadow-[0_12px_36px_rgba(92,24,2,0.28)] hover:shadow-[0_18px_44px_rgba(92,24,2,0.42)]"
            >
              <PlayStoreIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              <span>Download on Google Play</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#7A2302]/45 hover:bg-[#7A2302]/65 backdrop-blur-md text-white border border-[#FFE8A3]/65 hover:border-white px-6 py-4 rounded-2xl font-semibold text-base transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#4ADE80] transition-transform duration-300 group-hover:scale-110" />
              <span>WhatsApp Instant Seva</span>
            </motion.a>
          </motion.div>

          <motion.div
            variants={heroItem}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs font-semibold text-[#FFFDF7]"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheckIcon className="w-4 h-4 text-[#FFE8A3]" />
              Razorpay PIN Escrow
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="w-4 h-4 text-[#FFE8A3]" />
              6:00 AM – 8:00 AM Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#FFF4D6]/90">
              <AppleIcon className="w-3.5 h-3.5" />
              iOS Coming Soon
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#services"
        aria-label="Scroll to Sacred Services"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.5 },
          y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 rounded-full bg-[#7A2302]/65 hover:bg-[#7A2302]/85 backdrop-blur-md border border-[#FFE8A3]/55 px-4 py-1.5 text-[11px] font-semibold text-[#FFFDF7] transition-colors"
      >
        <span>Explore Sacred Services</span>
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </motion.a>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden lg:inline-flex items-center gap-2 absolute bottom-6 right-8 z-10 rounded-full bg-[#7A2302]/65 backdrop-blur-md border border-[#FFE8A3]/55 px-4 py-1.5 text-[11px] font-semibold text-[#FFFDF7] shadow-lg"
      >
        <motion.span
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="font-serif text-sm text-[#FFE8A3]"
        >
          ॐ
        </motion.span>
        <span>Pranava Naad 3D • Move cursor or tap hero</span>
      </motion.div>
    </>
  );
}
