'use client';

import React, { useRef, useState } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowVariant?: 'light' | 'saffron' | 'dark';
}

/** Hardware-accelerated 3D cursor-perspective card with dynamic saffron specular light sheen. */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 8,
  glowVariant = 'light',
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches)
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = -(py - 0.5) * (maxTilt * 2);

    setIsInteracting(true);
    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setSpotlight({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setIsInteracting(false);
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  const sheenGradient =
    glowVariant === 'dark'
      ? `radial-gradient(460px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 209, 102, 0.22), rgba(255, 107, 0, 0.12), transparent 65%)`
      : glowVariant === 'saffron'
      ? `radial-gradient(440px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 255, 255, 0.28), rgba(255, 209, 102, 0.14), transparent 65%)`
      : `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 140, 26, 0.18), rgba(255, 209, 102, 0.12), transparent 65%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: isInteracting
          ? 'transform 90ms ease-out'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(255,107,0,0.14)] ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        style={{
          background: sheenGradient,
          opacity: spotlight.opacity,
          transition: 'opacity 300ms ease',
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-10"
      />
      {children}
    </div>
  );
}
