'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

/** Global Framer Motion configuration respecting the user's reduced-motion OS preference. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionConfig>
  );
}
