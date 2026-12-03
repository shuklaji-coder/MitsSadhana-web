'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface FaqEntry {
  question: string;
  answer: string;
}

/** Interactive Framer Motion accordion with spring icon rotation and smooth height transitions. */
export function AnimatedFaq({ items }: { items: readonly FaqEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <motion.div
            key={item.question}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'border-[#C84B07]/60 bg-[#FFF8EE] shadow-sm shadow-orange-950/5'
                : 'border-[#F2D3A8] bg-[#FFFDF9] hover:border-[#FF8C1A]/60'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer font-serif text-base sm:text-lg font-bold text-[#240B03] select-none"
            >
              <span>{item.question}</span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className={`w-7 h-7 rounded-full border flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                  isOpen
                    ? 'bg-[#9A3405] border-[#9A3405] text-[#FFF4D6]'
                    : 'bg-[#FFF4E0] border-[#F2D3A8] text-[#9A3412]'
                }`}
              >
                +
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="faq-answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 pt-2 text-sm text-[#5E3A22] leading-relaxed border-t border-[#F2D3A8]/50">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
