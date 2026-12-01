'use client';

import React, { useEffect, useRef, useState } from 'react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale';

interface RevealOnScrollProps {
  children: React.ReactNode;
  delayMs?: number;
  durationMs?: number;
  direction?: RevealDirection;
  className?: string;
}

const HIDDEN_TRANSFORMS: Record<RevealDirection, string> = {
  up: 'perspective(1100px) translate3d(0, 28px, -24px) rotateX(4deg) scale(0.985)',
  down: 'perspective(1100px) translate3d(0, -24px, -20px) rotateX(-3deg) scale(0.985)',
  left: 'perspective(1100px) translate3d(-28px, 12px, -20px) rotateY(4deg) scale(0.985)',
  right: 'perspective(1100px) translate3d(28px, 12px, -20px) rotateY(-4deg) scale(0.985)',
  scale: 'perspective(1100px) translate3d(0, 14px, -30px) scale(0.94)',
};

/** Choreographed 3D entrance transition triggered once as each element enters the viewport. */
export function RevealOnScroll({
  children,
  delayMs = 0,
  durationMs = 750,
  direction = 'up',
  className = '',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transform: visible
          ? 'perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)'
          : HIDDEN_TRANSFORMS[direction],
        opacity: visible ? 1 : 0,
        filter: visible ? 'blur(0px)' : 'blur(2px)',
        transitionProperty: 'transform, opacity, filter',
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </div>
  );
}
