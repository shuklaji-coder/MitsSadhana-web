'use client';

import { useMemo, useState } from 'react';
import { buildWhatsAppUrl, PLAY_STORE_URL } from '@/lib/company';
import { EcoNirmalayaCanvas3D, type EcoStage } from '@/components/EcoNirmalayaCanvas3D';
import { TiltCard3D } from '@/components/TiltCard3D';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  GiftIcon,
  LeafIcon,
  PlayStoreIcon,
  RecycleIcon,
  WhatsAppIcon,
} from '@/components/Icons';

const ECO_STAGES: readonly {
  id: EcoStage;
  label: string;
  sublabel: string;
}[] = [
  { id: 'collect', label: '1. Doorstep Pickup', sublabel: 'Free scheduled collection' },
  { id: 'transform', label: '2. Dhoop & Compost', sublabel: 'Pure natural upcycling' },
  { id: 'karma', label: '3. Karma & Clean Rivers', sublabel: '+10 Karma pts per pickup' },
];

const SACRED_MATERIALS = [
  { id: 'flowers', label: 'Dried Flowers & Garlands' },
  { id: 'leaves', label: 'Belpatra, Tulsi & Durva' },
  { id: 'bhasma', label: 'Havan Bhasma & Coconuts' },
  { id: 'diyas', label: 'Clay Diyas & Dhoop' },
  { id: 'texts', label: 'Sacred Texts & Images' },
] as const;

const QUANTITY_OPTIONS = [
  { id: 'small', label: '1–2 Bags', note: '1–2 kg' },
  { id: 'medium', label: '3–5 Bags', note: '3–5 kg' },
  { id: 'bulk', label: 'Temple / Society', note: '5+ kg' },
] as const;

const TIME_SLOTS = [
  '09:00 AM – 12:00 PM',
  '12:00 PM – 03:00 PM',
  '04:00 PM – 07:00 PM',
] as const;

const KARMA_MILESTONES = [
  { points: '200 pts', title: 'Blessing Coupon', detail: 'Special savings on Samagri & Puja kits' },
  { points: '350 pts', title: 'Pure Brass Diya', detail: 'Traditional Varanasi brass oil lamp' },
  { points: '500 pts', title: 'Sacred Kit', detail: 'Consecrated Diyas & natural Agarbattis' },
  { points: '800+ pts', title: 'VVIP Darshan & Mala', detail: 'Priority temple Aarti & Rudraksha Mala' },
] as const;

export function EcoNirmalayaSection() {
  const [activeStage, setActiveStage] = useState<EcoStage>('collect');
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([
    'Dried Flowers & Garlands',
    'Belpatra, Tulsi & Durva',
  ]);
  const [selectedQty, setSelectedQty] = useState<string>('1–2 Bags (1–2 kg)');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);

  const toggleMaterial = (label: string) => {
    setSelectedMaterials((prev) => {
      if (prev.includes(label)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== label);
      }
      return [...prev, label];
    });
  };

  const whatsappScheduleHref = useMemo(() => {
    const itemsText = selectedMaterials.join(', ');
    return buildWhatsAppUrl(
      `Namaste Mits Sadhana team! I want to schedule a FREE Pavitra Prawah Eco Nirmalaya Pickup.\nOfferings: ${itemsText}\nQuantity: ${selectedQty}\nPreferred Slot: ${selectedSlot}`
    );
  }, [selectedMaterials, selectedQty, selectedSlot]);

  return (
    <section
      id="eco-pickup"
      aria-labelledby="eco-pickup-heading"
      className="relative overflow-hidden py-20 px-5 sm:px-8 bg-gradient-to-b from-white via-[#FFF7EA] to-[#FFF1DC] border-t border-[#F2D3A8]"
    >
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#047857] bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full mb-4">
            <RecycleIcon className="w-3.5 h-3.5 text-[#059669]" />
            <span>Pavitra Prawah • 100% Free Eco Seva</span>
          </span>

          <h2 id="eco-pickup-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#240B03] mb-4">
            Sacred Nirmalaya Recycling &amp;{' '}
            <span className="text-[#D9480F]">Free Doorstep Pickup</span>
          </h2>

          <p className="text-[#5E3A22] text-sm sm:text-base leading-relaxed">
            Never let consecrated flowers end up in plastic bags or polluted rivers. Schedule a free doorstep pickup to
            respectfully transform dried offerings into pure Dhoop, Agarbatti, and organic compost — while earning{' '}
            <strong className="text-[#9A3412]">+10 Karma Points</strong> every pickup.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Interactive 3D Three.js Sacred Kalash & Recycle Chakra Stage */}
          <RevealOnScroll direction="left" className="lg:col-span-6 flex flex-col">
            <div className="animate-temple-glow relative flex-1 rounded-[2rem] bg-gradient-to-br from-[#1A0702] via-[#2B1004] to-[#0D2116] text-white border border-[#FFD166]/40 overflow-hidden flex flex-col justify-between p-5 sm:p-6">
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 px-3 py-1 rounded-full">
                  <LeafIcon className="w-3.5 h-3.5 text-emerald-300" />
                  Zero River Pollution
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#FF6B00]/25 text-[#FFD166] border border-[#FFD166]/40 px-3 py-1 rounded-full">
                  +10 Karma Points
                </span>
              </div>

              <div className="relative flex-1 min-h-[340px] sm:min-h-[410px] my-2">
                <EcoNirmalayaCanvas3D stage={activeStage} />
              </div>

              {/* 3-Stage Interactive Mode Switcher */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#FFD166]/20">
                {ECO_STAGES.map((stage) => {
                  const isActive = activeStage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStage(stage.id)}
                      className={`text-left rounded-xl px-3.5 py-2.5 transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? 'bg-gradient-to-r from-[#FF6B00]/30 to-emerald-500/25 border-[#FFD166] text-white shadow-md -translate-y-0.5'
                          : 'bg-white/5 border-white/10 text-amber-100/75 hover:bg-white/10 hover:-translate-y-0.5'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#FFD166]">{stage.label}</span>
                      <span className="block text-[11px] text-amber-100/75 mt-0.5">{stage.sublabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          {/* Interactive 3D Pickup Planner & WhatsApp / App Booking Card */}
          <RevealOnScroll delayMs={100} direction="right" className="lg:col-span-6 flex">
            <TiltCard3D glowVariant="light" maxTilt={5} className="w-full rounded-[2rem] flex">
              <div className="w-full rounded-[2rem] bg-white border border-[#F2D3A8] shadow-xl shadow-orange-950/5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#F2D3A8]">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#047857]">
                        Sacred Eco Planner
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#240B03] mt-0.5">
                        Customize Your Eco Pickup
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#047857] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      100% Free Service
                    </span>
                  </div>

                  {/* Step 1: Offerings */}
                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E492D] mb-2.5">
                      1. Select Puja Offerings
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SACRED_MATERIALS.map((item) => {
                        const selected = selectedMaterials.includes(item.label);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleMaterial(item.label)}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border transition-all duration-200 active:scale-95 cursor-pointer ${
                              selected
                                ? 'bg-[#FFF3DE] border-[#FF6B00] text-[#9A3412] shadow-xs'
                                : 'bg-white border-[#EED9BD] text-[#5E3A22] hover:border-[#FF8C1A]'
                            }`}
                          >
                            {selected && <CheckCircleIcon className="animate-pop-in w-3.5 h-3.5 text-[#E85D04]" />}
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Quantity */}
                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E492D] mb-2.5">
                      2. Estimated Quantity
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {QUANTITY_OPTIONS.map((q) => {
                        const value = `${q.label} (${q.note})`;
                        const selected = selectedQty === value;
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setSelectedQty(value)}
                            className={`rounded-xl border px-3 py-2.5 text-center transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#240B03] border-[#240B03] text-[#FFD166] shadow-sm'
                                : 'bg-[#FFFBF4] border-[#F2D3A8] text-[#4A2511] hover:border-[#FF8C1A]'
                            }`}
                          >
                            <span className="block text-xs font-bold">{q.label}</span>
                            <span className={`block text-[10px] mt-0.5 ${selected ? 'text-amber-100/80' : 'text-[#7C5638]'}`}>
                              {q.note}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Time Slot */}
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E492D] mb-2.5">
                      3. Preferred Pickup Slot
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const selected = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#FFF3DE] border-[#FF6B00] text-[#9A3412]'
                                : 'bg-white border-[#EED9BD] text-[#5E3A22] hover:border-[#FF8C1A]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Instant Scheduling CTAs */}
                <div className="pt-4 border-t border-[#F2D3A8] space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-saffron-shine group flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#FFB703] hover:from-[#E85D04] hover:to-[#FF6B00] text-[#1A0702] px-5 py-3.5 rounded-2xl font-extrabold text-sm shadow-md shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <PlayStoreIcon className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                      <span>Schedule in App</span>
                      <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>

                    <a
                      href={whatsappScheduleHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex-1 inline-flex items-center justify-center gap-2 bg-[#240B03] hover:bg-[#3A1204] text-[#FFD166] px-5 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366] transition-transform duration-300 group-hover:scale-110" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                  <p className="text-[11px] text-center text-[#7C5638]">
                    Currently active across Mumbai Metropolitan &amp; Vasai-Virar service pincodes • Live status in app
                  </p>
                </div>
              </div>
            </TiltCard3D>
          </RevealOnScroll>
        </div>

        {/* Karma Rewards Milestones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KARMA_MILESTONES.map((tier, idx) => (
            <RevealOnScroll key={tier.title} delayMs={idx * 85} direction="scale">
              <TiltCard3D glowVariant="light" maxTilt={7} className="h-full rounded-2xl">
                <div className="group h-full rounded-2xl p-5 bg-white border border-[#F2D3A8] hover:border-[#FF8C1A]/60 flex items-start gap-3.5 shadow-xs transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B00]/15 to-amber-100 border border-[#FFD166]/60 text-[#D9480F] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <GiftIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                      {tier.points}
                    </span>
                    <h3 className="font-serif text-base font-bold text-[#240B03] mt-0.5">{tier.title}</h3>
                    <p className="text-xs text-[#5E3A22] mt-1 leading-relaxed">{tier.detail}</p>
                  </div>
                </div>
              </TiltCard3D>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
