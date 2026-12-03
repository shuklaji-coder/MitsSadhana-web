'use client';

import { motion } from 'framer-motion';

const MANTRAS = [
  '॥ ॐ नमः शिवाय ॥',
  '॥ ॐ नमो भगवते वासुदेवाय ॥',
  '॥ ॐ गं गणपतये नमः ॥',
  '॥ शुभं करोति कल्याणम् आरोग्यं धनसम्पदः ॥',
  '॥ ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यम् ॥',
  '॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
] as const;

export function ShlokaMarquee() {
  const items = [...MANTRAS, ...MANTRAS];

  return (
    <div
      aria-label="Sacred Sanskrit Om Mantras"
      className="relative overflow-hidden bg-gradient-to-r from-[#B03B04] via-[#D85208] to-[#B03B04] border-y border-[#FFE8A3]/50 py-3.5 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#B03B04] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#B03B04] to-transparent z-10"
      />
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        className="flex w-max will-change-transform"
      >
        {items.map((mantra, idx) => (
          <div key={`${mantra}-${idx}`} className="inline-flex items-center gap-6 px-4 whitespace-nowrap">
            <span className="font-serif text-xs sm:text-sm font-semibold tracking-wide text-[#FFF4D6]">
              {mantra}
            </span>
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.22, 1], opacity: [0.75, 1, 0.75] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: (idx % MANTRAS.length) * 0.25,
              }}
              className="font-serif text-sm font-bold text-[#FFD166] drop-shadow-[0_0_8px_#FFD166]"
            >
              ॐ
            </motion.span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
