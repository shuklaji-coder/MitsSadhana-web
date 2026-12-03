'use client';

import type { KeyboardEvent } from 'react';
import { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl, PLAY_STORE_URL } from '@/lib/company';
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

type EcoStage = 'collect' | 'transform' | 'karma';

const STAGE_TIMESTAMPS: Record<EcoStage, number> = {
  collect: 0,
  transform: 5,
  karma: 10,
};

const ECO_STAGES: readonly {
  id: EcoStage;
  step: string;
  label: string;
  title: string;
  sublabel: string;
  badge: string;
  description: string;
  image: string;
  alt: string;
  objectPosition: string;
}[] = [
  {
    id: 'collect',
    step: 'STEP 01',
    label: '1. Doorstep Pickup',
    title: 'Respectful Doorstep Collection',
    sublabel: 'Free scheduled collection',
    badge: '100% Free Pickup',
    description:
      'Our verified Mits Sadhana Eco-Seva partner collects dried garlands, belpatra, tulsi, and clay diyas right from your home in breathable eco jute bags.',
    image: '/images/eco/step-1-pickup.jpg',
    alt: 'Mits Sadhana Eco-Seva partner collecting sacred puja flowers in a woven jute bag at doorstep',
    objectPosition: '50% 15%',
  },
  {
    id: 'transform',
    step: 'STEP 02',
    label: '2. Dhoop & Compost',
    title: 'Pure Dhoop, Agarbatti & Compost',
    sublabel: 'Pure natural upcycling',
    badge: 'Zero Waste Upcycling',
    description:
      'Consecrated marigold and rose petals are sun-dried, blended with natural herbs, and transformed into charcoal-free temple dhoop cones and organic soil compost.',
    image: '/images/eco/step-2-upcycle.jpg',
    alt: 'Dried marigold petals transformed into handmade natural dhoop cones, incense sticks and rich organic compost',
    objectPosition: '50% 50%',
  },
  {
    id: 'karma',
    step: 'STEP 03',
    label: '3. Karma & Clean Rivers',
    title: 'Clean Sacred Rivers & Karma Rewards',
    sublabel: '+10 Karma pts per pickup',
    badge: 'Karma Points Seva',
    description:
      'Prevent river and plastic pollution while earning Karma Points on every eco pickup — redeemable for brass diyas, sacred puja kits, and blessings.',
    image: '/images/eco/step-3-karma.jpg',
    alt: 'Eco jute flower bag and glowing brass diya beside a clean sacred river ghat with Karma Points reward',
    objectPosition: '50% 45%',
  },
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeStage, setActiveStage] = useState<EcoStage>('collect');
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([
    'Dried Flowers & Garlands',
    'Belpatra, Tulsi & Durva',
  ]);
  const [selectedQty, setSelectedQty] = useState<string>('1–2 Bags (1–2 kg)');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);

  const jumpToStage = (stageId: EcoStage) => {
    setActiveStage(stageId);
    const video = videoRef.current;
    if (video) {
      video.currentTime = STAGE_TIMESTAMPS[stageId];
      if (video.paused) {
        void video.play();
        setIsPlaying(true);
      }
    }
  };

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    const nextStage: EcoStage = t >= 10 ? 'karma' : t >= 5 ? 'transform' : 'collect';
    setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
  };

  const toggleMaterial = (label: string) => {
    setSelectedMaterials((prev) => {
      if (prev.includes(label)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== label);
      }
      return [...prev, label];
    });
  };

  const handleStageKeyDown = (e: KeyboardEvent<HTMLElement>, stageId: EcoStage) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      jumpToStage(stageId);
    }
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

        {/* 3-Step Visual Nirmalaya Journey Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          {/* Step 01: Portrait Hero Photo Card */}
          <RevealOnScroll direction="left" className="lg:col-span-4 flex">
            <TiltCard3D glowVariant="saffron" maxTilt={5} className="w-full rounded-3xl flex">
              <article
                role="button"
                tabIndex={0}
                aria-pressed={activeStage === ECO_STAGES[0].id}
                onClick={() => jumpToStage(ECO_STAGES[0].id)}
                onKeyDown={(e) => handleStageKeyDown(e, ECO_STAGES[0].id)}
                className={`group w-full text-left rounded-3xl overflow-hidden bg-[#8A2C04] text-white border transition-all duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFD166] ${
                  activeStage === ECO_STAGES[0].id
                    ? 'animate-temple-glow border-[#FFD166] ring-2 ring-[#FF6B00]/60'
                    : 'border-[#F2D3A8]/50 hover:border-[#FFD166]/85 shadow-lg'
                }`}
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#6E2102]">
                  <Image
                    src={ECO_STAGES[0].image}
                    alt={ECO_STAGES[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    style={{ objectPosition: ECO_STAGES[0].objectPosition }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#8A2C04] via-transparent to-[#5A1A02]/30"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
                  />
                  <span className="absolute top-3.5 left-3.5 text-[10px] font-extrabold uppercase tracking-widest bg-[#6E2102]/85 backdrop-blur-md text-[#FFF4D6] border border-[#FFD166]/45 px-3 py-1 rounded-full">
                    {ECO_STAGES[0].step}
                  </span>
                  <span className="absolute top-3.5 right-3.5 text-[10px] font-bold bg-emerald-950/85 backdrop-blur-md text-emerald-300 border border-emerald-400/40 px-2.5 py-1 rounded-full">
                    {ECO_STAGES[0].badge}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FFF4D6] group-hover:text-white transition-colors">
                      {ECO_STAGES[0].title}
                    </h3>
                    <p className="text-xs text-amber-50/85 mt-2 leading-relaxed">
                      {ECO_STAGES[0].description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#FFE099]">
                    <span>{activeStage === ECO_STAGES[0].id ? 'Now Playing in Film' : 'Jump to Scene'}</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </TiltCard3D>
          </RevealOnScroll>

          {/* Steps 02 & 03: Stacked Landscape Photo Cards */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            {ECO_STAGES.slice(1).map((stage, idx) => {
              const isActive = activeStage === stage.id;
              return (
                <RevealOnScroll key={stage.id} delayMs={(idx + 1) * 90} direction="right" className="flex-1 flex">
                  <TiltCard3D glowVariant="light" maxTilt={5} className="w-full rounded-3xl flex">
                    <article
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      onClick={() => jumpToStage(stage.id)}
                      onKeyDown={(e) => handleStageKeyDown(e, stage.id)}
                      className={`group w-full text-left rounded-3xl overflow-hidden bg-white border transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 items-stretch cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF6B00] ${
                        isActive
                          ? 'border-[#FF6B00] ring-2 ring-[#FFD166]/80 shadow-xl shadow-orange-950/10'
                          : 'border-[#F2D3A8] hover:border-[#FF8C1A] shadow-sm'
                      }`}
                    >
                      <div className="sm:col-span-6 relative aspect-[3/2] sm:aspect-auto sm:min-h-[250px] overflow-hidden bg-[#6E2102]">
                        <Image
                          src={stage.image}
                          alt={stage.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 420px"
                          style={{ objectPosition: stage.objectPosition }}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5A1A02]/50 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#5A1A02]/15"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
                        />
                        <span className="absolute top-3.5 left-3.5 text-[10px] font-extrabold uppercase tracking-widest bg-[#6E2102]/85 backdrop-blur-md text-[#FFF4D6] border border-[#FFD166]/45 px-3 py-1 rounded-full">
                          {stage.step}
                        </span>
                      </div>

                      <div className="sm:col-span-6 p-6 flex flex-col justify-between">
                        <div>
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#047857] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                            {stage.badge}
                          </span>
                          <h3 className="font-serif text-xl font-bold text-[#240B03] group-hover:text-[#D9480F] transition-colors">
                            {stage.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#5E3A22] mt-2.5 leading-relaxed">
                            {stage.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-3.5 border-t border-[#F2D3A8]/70 flex items-center justify-between gap-2 text-xs font-bold">
                          <span className={isActive ? 'text-[#D9480F]' : 'text-[#9A3412]'}>
                            {isActive ? 'Now Playing in Film' : 'Jump to Scene'}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#E85D04]">
                            <span>{stage.sublabel}</span>
                            <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Eco-Seva Brand Film Stage (Replaces 3D Model) */}
          <RevealOnScroll direction="left" className="lg:col-span-6 flex flex-col">
            <div className="animate-temple-glow relative flex-1 rounded-[2rem] bg-gradient-to-br from-[#7D2703] via-[#9E3605] to-[#0E3A24] text-white border border-[#FFD166]/45 overflow-hidden flex flex-col justify-between p-5 sm:p-6">
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 px-3 py-1 rounded-full">
                  <LeafIcon className="w-3.5 h-3.5 text-emerald-300" />
                  Zero River Pollution
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#FF6B00]/25 text-[#FFD166] border border-[#FFD166]/40 px-3 py-1 rounded-full">
                  +10 Karma Points
                </span>
              </div>

              <div className="relative my-4 flex items-center justify-center">
                <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-[#FFD166]/55 bg-[#240B03] shadow-2xl shadow-black/40">
                  <video
                    ref={videoRef}
                    src="/videos/eco-seva-film.mp4"
                    poster="/images/eco/step-1-pickup.jpg"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    onTimeUpdate={handleTimeUpdate}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    aria-label="Mits Sadhana Eco-Seva Nirmalaya Pickup and Upcycling Film"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="inline-flex items-center gap-1.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-[#FFD166]/45 px-3 py-1.5 text-[11px] font-bold text-[#FFF4D6] transition-colors cursor-pointer"
                    >
                      <span>{isPlaying ? '❚❚ Pause' : '▶ Play'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      className="inline-flex items-center gap-1.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-[#FFD166]/45 px-3 py-1.5 text-[11px] font-bold text-[#FFF4D6] transition-colors cursor-pointer"
                    >
                      <span>{isMuted ? '🔇 Sound Off' : '🔊 Sound On'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 3-Stage Video Chapter Switcher with Photo Thumbnails */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#FFD166]/20">
                {ECO_STAGES.map((stage) => {
                  const isActive = activeStage === stage.id;
                  return (
                    <motion.button
                      key={stage.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => jumpToStage(stage.id)}
                      className={`relative text-left rounded-xl px-3 py-2.5 transition-colors duration-200 cursor-pointer border flex items-center gap-2.5 overflow-hidden ${
                        isActive
                          ? 'border-[#FFD166] text-white shadow-md'
                          : 'bg-white/5 border-white/10 text-amber-100/75 hover:bg-white/10'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="eco-stage-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/35 to-emerald-500/30"
                        />
                      )}
                      <div className="relative z-10 w-9 h-9 rounded-lg overflow-hidden border border-[#FFD166]/45 shrink-0 bg-[#6E2102]">
                        <Image
                          src={stage.image}
                          alt={stage.title}
                          fill
                          sizes="36px"
                          style={{ objectPosition: stage.objectPosition }}
                          className="object-cover"
                        />
                      </div>
                      <div className="relative z-10 min-w-0">
                        <span className="block text-xs font-bold text-[#FFD166] truncate">{stage.label}</span>
                        <span className="block text-[10px] text-amber-100/75 mt-0.5 truncate">{stage.sublabel}</span>
                      </div>
                    </motion.button>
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
                          <motion.button
                            key={item.id}
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            whileHover={{ y: -1 }}
                            onClick={() => toggleMaterial(item.label)}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border transition-colors duration-200 cursor-pointer ${
                              selected
                                ? 'bg-[#FFF3DE] border-[#FF6B00] text-[#9A3412] shadow-xs'
                                : 'bg-white border-[#EED9BD] text-[#5E3A22] hover:border-[#FF8C1A]'
                            }`}
                          >
                            <AnimatePresence initial={false}>
                              {selected && (
                                <motion.span
                                  initial={{ scale: 0, width: 0, opacity: 0 }}
                                  animate={{ scale: 1, width: 'auto', opacity: 1 }}
                                  exit={{ scale: 0, width: 0, opacity: 0 }}
                                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                                  className="inline-flex overflow-hidden"
                                >
                                  <CheckCircleIcon className="w-3.5 h-3.5 text-[#E85D04]" />
                                </motion.span>
                              )}
                            </AnimatePresence>
                            <span>{item.label}</span>
                          </motion.button>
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
                          <motion.button
                            key={q.id}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedQty(value)}
                            className={`relative rounded-xl border px-3 py-2.5 text-center transition-colors cursor-pointer overflow-hidden ${
                              selected
                                ? 'border-[#9A3405] text-[#FFF4D6] shadow-sm'
                                : 'bg-[#FFFBF4] border-[#F2D3A8] text-[#4A2511] hover:border-[#C84B07]'
                            }`}
                          >
                            {selected && (
                              <motion.span
                                layoutId="eco-qty-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                className="absolute inset-0 bg-[#9A3405]"
                              />
                            )}
                            <span className="relative z-10 block text-xs font-bold">{q.label}</span>
                            <span className={`relative z-10 block text-[10px] mt-0.5 ${selected ? 'text-amber-100/80' : 'text-[#7C5638]'}`}>
                              {q.note}
                            </span>
                          </motion.button>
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
                          <motion.button
                            key={slot}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedSlot(slot)}
                            className={`relative rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer overflow-hidden ${
                              selected
                                ? 'border-[#FF6B00] text-[#9A3412]'
                                : 'bg-white border-[#EED9BD] text-[#5E3A22] hover:border-[#FF8C1A]'
                            }`}
                          >
                            {selected && (
                              <motion.span
                                layoutId="eco-slot-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                className="absolute inset-0 bg-[#FFF3DE]"
                              />
                            )}
                            <span className="relative z-10">{slot}</span>
                          </motion.button>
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
                      className="group flex-1 inline-flex items-center justify-center gap-2 bg-[#9A3405] hover:bg-[#7D2703] text-[#FFF4D6] px-5 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 hover:-translate-y-0.5"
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
