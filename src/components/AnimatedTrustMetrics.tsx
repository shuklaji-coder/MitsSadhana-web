'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

interface MetricItem {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

const METRICS: readonly MetricItem[] = [
  {
    target: 10000,
    suffix: '+',
    label: 'Morning Deliveries',
    sublabel: 'Fresh 6 AM – 8 AM doorstep rituals',
  },
  {
    target: 4.9,
    decimals: 1,
    suffix: '★',
    label: 'Devotee Rating',
    sublabel: 'Across flowers, Pandits & samagri',
  },
  {
    target: 100,
    suffix: '%',
    label: 'Verified Acharyas',
    sublabel: 'Gurukul lineage & PIN escrow',
  },
  {
    target: 500,
    suffix: '+ kg',
    label: 'Flowers Upcycled',
    sublabel: 'Into pure dhoop & organic compost',
  },
] as const;

function CountUpNumber({
  target,
  decimals = 0,
  prefix = '',
  suffix,
  active,
}: {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!active) return;
    const controls = animate(0, target, {
      duration: 1.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString('en-IN'));
        }
      },
    });
    return () => controls.stop();
  }, [active, decimals, target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function AnimatedTrustMetrics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  return (
    <section aria-label="Mits Sadhana live trust metrics" className="py-10 px-5 sm:px-8 bg-[#FFFDF8] border-b border-[#F2D3A8]">
      <div
        ref={containerRef}
        className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {METRICS.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-gradient-to-b from-white to-[#FFF7EA] border border-[#F2D3A8] px-5 py-5 text-center shadow-xs hover:border-[#FF8C1A]/65 transition-colors"
          >
            <div className="font-serif text-2xl sm:text-3xl font-extrabold text-[#C2410C]">
              <CountUpNumber
                target={item.target}
                decimals={item.decimals}
                prefix={item.prefix}
                suffix={item.suffix}
                active={isInView}
              />
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#240B03] mt-1">{item.label}</div>
            <div className="text-[11px] text-[#6E492D] mt-0.5">{item.sublabel}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
