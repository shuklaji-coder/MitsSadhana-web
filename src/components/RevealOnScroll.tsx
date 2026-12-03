'use client';

import React from 'react';
import { motion, type TargetAndTransition } from 'framer-motion';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale';

interface RevealOnScrollProps {
  children: React.ReactNode;
  delayMs?: number;
  durationMs?: number;
  direction?: RevealDirection;
  className?: string;
}

const INITIAL_STATES: Record<RevealDirection, TargetAndTransition> = {
  up: { opacity: 0, y: 28, scale: 0.98 },
  down: { opacity: 0, y: -24, scale: 0.98 },
  left: { opacity: 0, x: -32, y: 10, scale: 0.98 },
  right: { opacity: 0, x: 32, y: 10, scale: 0.98 },
  scale: { opacity: 0, y: 16, scale: 0.93 },
};

const VISIBLE_STATE: TargetAndTransition = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
};

/** Choreographed Framer Motion entrance triggered once as each element enters the viewport. */
export function RevealOnScroll({
  children,
  delayMs = 0,
  durationMs = 700,
  direction = 'up',
  className = '',
}: RevealOnScrollProps) {
  return (
    <motion.div
      initial={INITIAL_STATES[direction]}
      whileInView={VISIBLE_STATE}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: durationMs / 1000,
        delay: delayMs / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
