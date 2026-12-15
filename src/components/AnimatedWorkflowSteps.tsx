'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { TiltCard3D } from '@/components/TiltCard3D';

export interface WorkflowStepItem {
  step: string;
  title: string;
  desc: string;
}

export function AnimatedWorkflowSteps({ steps }: { steps: readonly WorkflowStepItem[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.25 });

  return (
    <div ref={gridRef} className="relative grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {/* Animated left-to-right connecting golden track on desktop */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-11 left-[16%] right-[16%] h-[3px] rounded-full bg-[#FFE8A3]/20 overflow-hidden"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#FFD166] via-[#FFF4D6] to-[#FFD166] shadow-[0_0_14px_rgba(255,209,102,0.85)]"
        />
      </div>

      {steps.map((item, idx) => (
        <RevealOnScroll
          key={item.step}
          delayMs={idx * 130}
          direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
        >
          <TiltCard3D glowVariant="dark" maxTilt={7} className="h-full rounded-3xl">
            <div className="group h-full rounded-3xl p-7 bg-[#8C2B03]/65 backdrop-blur-md border border-[#FFE8A3]/40 hover:border-white/80 transition-all duration-300 relative z-10">
              <motion.span
                initial={{ boxShadow: '0 0 0 rgba(255, 209, 102, 0)' }}
                animate={
                  inView
                    ? {
                        boxShadow: [
                          '0 0 0 rgba(255, 209, 102, 0)',
                          '0 0 18px rgba(255, 209, 102, 0.55)',
                          '0 0 6px rgba(255, 209, 102, 0.25)',
                        ],
                      }
                    : undefined
                }
                transition={{ duration: 1.4, delay: idx * 0.28 }}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#FFF4D6] bg-[#6E2102]/65 border border-[#FFE8A3]/55 px-3.5 py-1 rounded-full mb-4 transition-transform duration-300 group-hover:scale-105"
              >
                <span className="w-2 h-2 rounded-full bg-[#FFE8A3] animate-pulse" />
                STEP {item.step}
              </motion.span>
              <h3 className="font-serif text-lg font-bold text-[#FFFDF7] mb-2 group-hover:text-white transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-amber-50/90 leading-relaxed">{item.desc}</p>
            </div>
          </TiltCard3D>
        </RevealOnScroll>
      ))}
    </div>
  );
}
