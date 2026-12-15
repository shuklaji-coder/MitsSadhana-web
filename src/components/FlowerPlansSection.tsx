'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { FLOWER_PLANS, PLAY_STORE_URL, WHATSAPP_URL } from '@/lib/company';
import { TiltCard3D } from '@/components/TiltCard3D';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { CheckCircleIcon, WhatsAppIcon } from '@/components/Icons';

export function FlowerPlansSection() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section
      id="plans"
      className="py-20 px-5 sm:px-8 bg-gradient-to-b from-[#FFF1DC]/70 via-[#FFF8EE] to-white border-t border-[#F2D3A8]"
    >
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C] bg-orange-100 border border-orange-200 px-4 py-1 rounded-full mb-3">
            Morning Doorstep Puja Flowers
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#240B03] mb-4">
            Daily Flower Subscription Plans
          </h2>
          <p className="text-[#5E3A22] text-sm sm:text-base leading-relaxed">
            Real morning flowers plucked at dawn and delivered between 6:00 AM and 8:00 AM — pause anytime during travel without losing days.
          </p>
        </RevealOnScroll>

        {/* Monthly vs Yearly layoutId Spring Toggle */}
        <RevealOnScroll delayMs={80} className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Subscription billing cycle"
            className="inline-flex items-center p-1.5 rounded-full bg-white border border-[#E9C28E] shadow-sm shadow-orange-950/5"
          >
            {(
              [
                { key: 'monthly', label: 'Monthly Plans' },
                { key: 'yearly', label: 'Yearly Saver', badge: 'Save ₹1,200' },
              ] as const
            ).map((option) => {
              const active = billing === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBilling(option.key)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-2 ${
                    active ? 'text-[#FFFDF7]' : 'text-[#5E3A22] hover:text-[#240B03]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="flower-billing-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C84B07] via-[#E85D04] to-[#B53D04] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                  {'badge' in option && option.badge && (
                    <span
                      className={`relative z-10 text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        active
                          ? 'bg-[#FFD166] text-[#5C1B02]'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {option.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {FLOWER_PLANS.map((plan, idx) => {
            const isFeatured = Boolean(plan.featured);
            const displayPrice = billing === 'yearly' ? plan.yearlyPrice : plan.price;
            const periodLabel = billing === 'yearly' ? '/ year' : '/ month';
            const noteLabel = billing === 'yearly' ? plan.yearlyHighlightNote : plan.highlightNote;

            return (
              <RevealOnScroll key={plan.id} delayMs={idx * 90} direction="scale" className="flex">
                <TiltCard3D
                  glowVariant={isFeatured ? 'dark' : 'light'}
                  maxTilt={7}
                  className={`w-full rounded-3xl flex ${isFeatured ? 'xl:-translate-y-2' : ''}`}
                >
                  <div
                    className={`group relative w-full rounded-3xl flex flex-col justify-between transition-all duration-300 overflow-hidden ${
                      isFeatured
                        ? 'animate-temple-glow bg-gradient-to-b from-[#8A2C04] via-[#C44907] to-[#983204] text-white border-2 border-[#FFD166]'
                        : plan.accent === 'value'
                          ? 'bg-white text-[#1F0E04] border-2 border-[#C84B07]/75 hover:border-[#B84205] shadow-sm'
                          : 'bg-white text-[#1F0E04] border border-[#F2D3A8] hover:border-[#C84B07]/70 shadow-sm'
                    }`}
                  >
                    {/* Smooth diagonal shine sweep on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent z-20"
                    />

                    <div>
                      {/* Real Bamboo-Tokri Product Photo */}
                      <div className="relative h-44 w-full overflow-hidden bg-[#240B03]">
                        <Image
                          src={plan.image}
                          alt={`${plan.name} — exact daily flower pack in bamboo tokri`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#240B03]/85 via-[#240B03]/20 to-transparent"
                        />

                        {plan.badge && (
                          <div
                            className={`animate-float-3d absolute top-3 right-3 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md whitespace-nowrap ${
                              isFeatured
                                ? 'bg-gradient-to-r from-[#FFF9F0] via-[#FFE9B3] to-[#FFD166] text-[#5C1B02] border border-[#FFD166]'
                                : 'bg-[#9A3405] text-[#FFF4D6] border border-[#FFD166]/40'
                            }`}
                          >
                            {plan.badge}
                          </div>
                        )}

                        <span
                          className={`absolute bottom-3 left-4 inline-block text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest backdrop-blur-md ${
                            isFeatured
                              ? 'bg-[#5A1A02]/75 text-[#FFEBB8] border border-[#FFD166]/50'
                              : 'bg-white/90 text-[#9A4208]'
                          }`}
                        >
                          {plan.tag}
                        </span>
                      </div>

                      <div className="p-6 pb-0">
                        <h3 className={`font-serif text-xl font-bold ${isFeatured ? 'text-white' : 'text-[#240B03]'}`}>
                          {plan.name}
                        </h3>
                        <p className={`text-xs mt-1 ${isFeatured ? 'text-amber-50/90' : 'text-[#6E492D]'}`}>
                          {plan.subtitle}
                        </p>

                        {/* Rolling vertical price flip */}
                        <div className="my-5 pb-4 border-b border-current/15 overflow-hidden">
                          <div className="flex items-baseline gap-1.5 min-h-[44px]">
                            <AnimatePresence mode="popLayout" initial={false}>
                              <motion.span
                                key={`${plan.id}-${billing}`}
                                initial={{ y: 18, opacity: 0, rotateX: -35 }}
                                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                                exit={{ y: -18, opacity: 0, rotateX: 35 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className={`text-3xl sm:text-4xl font-extrabold inline-block origin-left ${
                                  isFeatured ? 'text-[#FFF4D6]' : 'text-[#240B03]'
                                }`}
                              >
                                ₹{displayPrice.toLocaleString('en-IN')}
                              </motion.span>
                            </AnimatePresence>
                            <span className={`text-xs font-medium ${isFeatured ? 'text-amber-100/80' : 'text-[#6E492D]'}`}>
                              {periodLabel}
                            </span>
                          </div>
                          <p className={`text-xs font-semibold mt-1 ${isFeatured ? 'text-[#FFE099]' : 'text-[#C84B07]'}`}>
                            {noteLabel}
                          </p>
                        </div>

                        <ul className={`space-y-2.5 text-xs mb-6 ${isFeatured ? 'text-amber-50/95' : 'text-[#3D2210]'}`}>
                          {plan.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            >
                              <CheckCircleIcon
                                className={`w-4 h-4 shrink-0 mt-0.5 ${isFeatured ? 'text-[#FFD166]' : 'text-[#E85D04]'}`}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <a
                        href={PLAY_STORE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full text-center font-bold py-3.5 rounded-2xl text-sm transition-all duration-300 hover:-translate-y-0.5 ${
                          isFeatured
                            ? 'btn-saffron-shine bg-gradient-to-r from-[#FFF9F0] via-[#FFE9B3] to-[#FFD166] hover:from-white hover:to-[#FFE294] text-[#5C1B02] shadow-lg shadow-orange-950/25'
                            : plan.accent === 'value'
                              ? 'bg-[#9A3405] hover:bg-[#7D2703] text-[#FFF4D6]'
                              : 'bg-[#FFF4E0] hover:bg-[#FFE4BD] text-[#9A3412] border border-[#F2D3A8]'
                        }`}
                      >
                        {plan.ctaLabel}
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll delayMs={180} className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white border border-[#F2D3A8] rounded-2xl px-6 py-4 shadow-xs">
            <span className="text-sm text-[#4A2511]">
              Need a custom temple or residential society flower supply?
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C2410C] hover:text-[#7C2D12] underline underline-offset-4"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
              <span>Chat with our team</span>
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
