'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { WHATSAPP_URL } from '@/lib/company';
import { WhatsAppIcon } from '@/components/Icons';

export function FloatingStickyCta() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 520;
    if (next !== visible) setVisible(next);
  });

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0, scale: 0.94 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-md pointer-events-none"
        >
          <div className="pointer-events-auto flex items-center justify-between gap-2 rounded-full bg-[#240B03]/95 text-[#FFFDF7] border border-[#FFD166]/45 shadow-[0_14px_40px_rgba(36,11,3,0.38)] backdrop-blur-xl px-2.5 py-2">
            <a
              href="#plans"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#E85D04] hover:from-[#FF7D1A] hover:to-[#C84B07] text-white text-xs sm:text-sm font-extrabold px-4 py-2.5 shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>🌸</span>
              <span>Start Morning Puja @ ₹299</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold px-3.5 py-2.5 transition-transform hover:scale-105"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Hide quick bar"
              className="w-7 h-7 rounded-full text-[#FFD166]/80 hover:text-white hover:bg-white/10 inline-flex items-center justify-center text-xs font-bold cursor-pointer transition-colors"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
