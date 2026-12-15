'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowVariant?: 'light' | 'saffron' | 'dark';
}

const TILT_SPRING = { stiffness: 260, damping: 22, mass: 0.6 };

/** Framer Motion spring-physics 3D perspective card with cursor-tracked saffron specular sheen. */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 8,
  glowVariant = 'light',
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const scale = useSpring(rawScale, { stiffness: 320, damping: 24 });
  const opacity = useSpring(sheenOpacity, { stiffness: 240, damping: 26 });

  const sheenGradient = useMotionTemplate`radial-gradient(430px circle at ${mouseX}% ${mouseY}%, ${
    glowVariant === 'dark'
      ? 'rgba(255, 209, 102, 0.26), rgba(255, 107, 0, 0.16)'
      : glowVariant === 'saffron'
        ? 'rgba(255, 255, 255, 0.30), rgba(255, 209, 102, 0.18)'
        : 'rgba(255, 140, 26, 0.22), rgba(255, 209, 102, 0.14)'
  }, transparent 65%)`;

  const outerAuraGradient = useMotionTemplate`radial-gradient(520px circle at ${mouseX}% ${mouseY}%, ${
    glowVariant === 'dark'
      ? 'rgba(255, 209, 102, 0.34)'
      : 'rgba(255, 138, 0, 0.24)'
  }, transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || prefersReducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * (maxTilt * 2));
    rawRotateX.set(-(py - 0.5) * (maxTilt * 2));
    rawScale.set(1.018);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
    sheenOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawScale.set(1);
    sheenOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: 1100,
        rotateX,
        rotateY,
        scale,
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform transition-shadow duration-300 hover:shadow-[0_22px_54px_rgba(255,107,0,0.16)] ${className}`.trim()}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: outerAuraGradient, opacity }}
        className="pointer-events-none -inset-1.5 absolute rounded-[inherit] blur-xl -z-10"
      />
      <motion.div
        aria-hidden="true"
        style={{ background: sheenGradient, opacity }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
      />
      {children}
    </motion.div>
  );
}
