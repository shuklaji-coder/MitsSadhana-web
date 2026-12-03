'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl, PLAY_STORE_URL } from '@/lib/company';
import { PanditHavanCanvas3D } from '@/components/PanditHavanCanvas3D';
import { TiltCard3D } from '@/components/TiltCard3D';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircleIcon,
  ClockIcon,
  FlameIcon,
  LockKeyIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from '@/components/Icons';

type RitualCategory = 'all' | 'griha' | 'shiva' | 'katha' | 'havan';

interface AcharyaLineage {
  id: string;
  badge: string;
  title: string;
  tradition: string;
  specialties: string;
  languages: string;
  experience: string;
  image: string;
  alt: string;
}

interface PujaPackage {
  id: string;
  category: Exclude<RitualCategory, 'all'>;
  categoryLabel: string;
  title: string;
  sanskritSub: string;
  duration: string;
  dakshina: number;
  samagriAddOn: number;
  description: string;
  featured?: boolean;
}

const ACHARYA_LINEAGES: readonly AcharyaLineage[] = [
  {
    id: 'kashi',
    badge: 'Vedic Karmakand',
    title: 'Kashi Vidwat Lineage',
    tradition: 'Gurukul Certified Acharyas',
    specialties: 'Griha Pravesh, Vastu Shanti & Sankalp Vidhi',
    languages: 'Hindi • Sanskrit',
    experience: '15+ Yrs Tradition',
    image: '/images/pandits/pandit-1.png',
    alt: 'Verified Kashi Vidwat Vedic Acharya in saffron angavastram',
  },
  {
    id: 'ujjain',
    badge: 'Shaiva Agam',
    title: 'Ujjain & Haridwar Lineage',
    tradition: 'Rudra & Shiv Pujan Scholars',
    specialties: 'Maha Rudrabhishek & Mahamrityunjaya Jaap',
    languages: 'Hindi • Sanskrit • Marathi',
    experience: '15+ Yrs Tradition',
    image: '/images/pandits/pandit-2.png',
    alt: 'Verified Ujjain and Haridwar Rudrabhishek Acharya',
  },
  {
    id: 'ayodhya',
    badge: 'Katha & Sanskar',
    title: 'Ayodhya Dham Lineage',
    tradition: 'Shastri & Purohit Mandali',
    specialties: 'Satyanarayan Katha, Ganesh & Sanskar',
    languages: 'Hindi • Sanskrit • Gujarati',
    experience: '10+ Yrs Tradition',
    image: '/images/pandits/pandit-3.png',
    alt: 'Verified Ayodhya Dham Katha and Puja Purohit',
  },
];

const CATEGORY_TABS: readonly { id: RitualCategory; label: string }[] = [
  { id: 'all', label: 'All Pujas' },
  { id: 'griha', label: 'Griha & Vastu' },
  { id: 'shiva', label: 'Shiva & Rudra' },
  { id: 'katha', label: 'Katha & Ganesh' },
  { id: 'havan', label: 'Havan & Jaap' },
];

const LANGUAGES = ['Hindi', 'Sanskrit', 'Marathi', 'Gujarati'] as const;

const PUJA_PACKAGES: readonly PujaPackage[] = [
  {
    id: 'griha-pravesh',
    category: 'griha',
    categoryLabel: 'New Home',
    title: 'Vedic Griha Pravesh',
    sanskritSub: 'गृह प्रवेश एवं वास्तु पूजा',
    duration: '2–3 Hours',
    dakshina: 3101,
    samagriAddOn: 1101,
    description:
      'Complete housewarming ritual with Kalash Sthapana, Dwara Puja, Vastu Shanti Homam, and Navgrah peace.',
    featured: true,
  },
  {
    id: 'satyanarayan',
    category: 'katha',
    categoryLabel: 'Family Peace',
    title: 'Satyanarayan Katha',
    sanskritSub: 'श्री सत्यनारायण व्रत कथा',
    duration: '1.5 Hours',
    dakshina: 1101,
    samagriAddOn: 501,
    description:
      'Auspicious full 5-Adhyaya Katha path, Panchamrit abhishek, and Aarti for family harmony and prosperity.',
  },
  {
    id: 'rudrabhishek',
    category: 'shiva',
    categoryLabel: 'Shiv Sadhana',
    title: 'Maha Rudrabhishek',
    sanskritSub: 'रुद्राष्टाध्यायी महाभिषेक',
    duration: '1.5 Hours',
    dakshina: 2101,
    samagriAddOn: 701,
    description:
      'Powerful Vedic Shiva Lingam abhishek performed with milk, bilvapatra, honey, and Yajurveda mantras.',
  },
  {
    id: 'maha-homam',
    category: 'havan',
    categoryLabel: 'Sacred Yagya',
    title: 'Maha Homam & Havan',
    sanskritSub: 'महाहवन एवं पूर्णाहुति',
    duration: '3 Hours',
    dakshina: 5101,
    samagriAddOn: 1501,
    description:
      'Grand Vedic fire ritual with 108/1008 pure ahutis for home protection, health, and auspicious beginnings.',
  },
  {
    id: 'navgrah-shanti',
    category: 'havan',
    categoryLabel: 'Planetary Peace',
    title: 'Navgrah Shanti Puja',
    sanskritSub: 'नवग्रह शांति अनुष्ठान',
    duration: '2 Hours',
    dakshina: 2100,
    samagriAddOn: 701,
    description:
      'Targeted mantra jaap, Samidha ahutis, and Havan to harmonize all nine planetary influences.',
  },
  {
    id: 'ganesh-puja',
    category: 'katha',
    categoryLabel: 'Auspicious Start',
    title: 'Ganesh & Bhumi Pujan',
    sanskritSub: 'श्री गणेश एवं भूमि पूजन',
    duration: '1.5 Hours',
    dakshina: 1101,
    samagriAddOn: 450,
    description:
      'Invoke Pratham Poojya Lord Ganesha before new business launches, office openings, or property milestones.',
  },
];

const VERIFICATION_PILLARS = [
  {
    icon: AwardIcon,
    title: 'Gurukul & ID Vetted',
    detail: 'Manual credential check from recognized Vedic institutes',
  },
  {
    icon: LockKeyIcon,
    title: '4-Digit PIN Escrow',
    detail: 'Dakshina releases only after you share completion PIN',
  },
  {
    icon: FlameIcon,
    title: 'Pure Samagri Option',
    detail: 'Add temple-grade samagri & fresh flowers in one tap',
  },
  {
    icon: ClockIcon,
    title: 'Muhurat Punctuality',
    detail: 'Confirmed slot tracking & instant direct coordination',
  },
] as const;

export function PanditSevaSection() {
  const [activeCategory, setActiveCategory] = useState<RitualCategory>('all');
  const [selectedLang, setSelectedLang] = useState<string>('Hindi');
  const [includeSamagri, setIncludeSamagri] = useState<boolean>(true);

  const visiblePujas =
    activeCategory === 'all'
      ? PUJA_PACKAGES
      : PUJA_PACKAGES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="pandits"
      aria-labelledby="pandits-heading"
      className="relative overflow-hidden py-20 px-5 sm:px-8 bg-[#FFF8EE] border-t border-[#F2D3A8]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Heading */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A3412] bg-orange-100 border border-orange-200 px-4 py-1.5 rounded-full mb-4">
            <ShieldCheckIcon className="w-3.5 h-3.5 text-[#E85D04]" />
            <span>Verified Vedic Pandits Available • Vasai &amp; Mumbai Societies</span>
          </span>

          <h2 id="pandits-heading" className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#240B03] leading-tight mb-4">
            Book Background-Verified{' '}
            <span className="text-[#D9480F]">Vedic Acharyas</span> for Sacred Rituals
          </h2>

          <p className="text-[#5E3A22] text-sm sm:text-base leading-relaxed">
            Every Purohit on Mits Sadhana undergoes strict credential and identity verification. Compare transparent
            Dakshina, include pure consecrated Samagri in one toggle, and enjoy{' '}
            <strong className="text-[#240B03]">PIN-Escrow payment safety</strong>.
          </p>
        </RevealOnScroll>

        {/* Upper Sanctuary Bento: 3D Agni Havan Canvas + Verified Acharya Lineages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch mb-14">
          {/* Left: 3D Havan Kund & Living Agni Stage */}
          <RevealOnScroll direction="left" className="lg:col-span-5 flex">
            <div className="animate-temple-glow relative w-full rounded-[2rem] bg-gradient-to-br from-[#7D2703] via-[#B84205] to-[#8C2D05] text-white border border-[#FFD166]/45 overflow-hidden p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 relative z-10">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#5A1A02]/45 text-[#FFEBB8] border border-[#FFD166]/45 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Acharyas Available
                </span>
                <span className="text-[11px] font-semibold text-amber-100/80">
                  Interactive 3D Havan
                </span>
              </div>

              <div className="relative flex-1 min-h-[290px] sm:min-h-[340px] my-1">
                <PanditHavanCanvas3D />
              </div>

              <div className="relative z-10 pt-4 border-t border-[#FFD166]/20 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-serif font-bold text-[#FFD166]">Sanatan Vidwat Sampradaya</p>
                  <p className="text-amber-100/70 text-[11px]">Shukla Yajurveda &amp; Karmakand Vidhi</p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-white/10 border border-[#FFD166]/30 px-3 py-1.5 rounded-xl text-[11px] font-semibold text-[#FFD166]">
                  <LockKeyIcon className="w-3.5 h-3.5 text-[#FF8C1A]" />
                  PIN Escrow Safe
                </span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: 3 Verified Lineage Portrait Cards + 4-Pillar Security Bar */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
              {ACHARYA_LINEAGES.map((acharya, idx) => (
                <RevealOnScroll key={acharya.id} delayMs={idx * 80} className="flex">
                  <TiltCard3D glowVariant="dark" maxTilt={7} className="w-full rounded-3xl flex">
                    <article className="w-full rounded-3xl bg-[#8A2C04] border border-[#FFD166]/45 overflow-hidden shadow-lg flex flex-col justify-between group">
                      <div className="relative aspect-[4/3.6] overflow-hidden bg-[#6E2102]">
                        <Image
                          src={acharya.image}
                          alt={acharya.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#8A2C04] via-transparent to-[#5A1A02]/35"
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-emerald-950/85 backdrop-blur-sm text-emerald-300 border border-emerald-400/40 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                          <CheckCircleIcon className="w-3 h-3 text-emerald-400" />
                          Verified
                        </span>
                      </div>

                      <div className="p-4 text-white flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFE099]">
                            {acharya.badge}
                          </span>
                          <h3 className="font-serif text-base font-bold text-[#FFF4D6] mt-0.5 leading-snug">
                            {acharya.title}
                          </h3>
                          <p className="text-[11px] text-amber-50/85 mt-1.5 leading-relaxed">
                            {acharya.specialties}
                          </p>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-[#FFD166]/20 flex items-center justify-between gap-2 text-[10px] text-amber-50/80">
                          <span>{acharya.languages}</span>
                          <span className="font-semibold text-[#FFD166]">{acharya.experience}</span>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </RevealOnScroll>
              ))}
            </div>

            {/* 4-Pillar Trust Architecture */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {VERIFICATION_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <RevealOnScroll key={pillar.title} delayMs={idx * 70} direction="up">
                    <div className="group h-full rounded-2xl bg-white border border-[#F2D3A8] hover:border-[#FF8C1A]/60 p-4 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#FFF3DE] border border-[#FFD166]/60 text-[#D9480F] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-serif text-xs font-bold text-[#240B03]">{pillar.title}</p>
                        <p className="text-[11px] text-[#6E492D] mt-0.5 leading-snug">{pillar.detail}</p>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Pro Puja Configurator & Transparent Dakshina Explorer */}
        <RevealOnScroll className="rounded-[2rem] bg-white border border-[#F2D3A8] shadow-xl shadow-orange-950/5 p-6 sm:p-8">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-6 mb-7 border-b border-[#F2D3A8]">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E85D04]">
                Transparent Dakshina Estimator
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#240B03] mt-1">
                Explore Available Pujas &amp; Muhurat Slots
              </h3>
            </div>

            {/* Controls: Language Pills + Samagri Toggle */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1 bg-[#FFF8EE] border border-[#F2D3A8] rounded-xl p-1">
                {LANGUAGES.map((lang) => {
                  const isLangActive = selectedLang === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLang(lang)}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isLangActive ? 'text-[#FFF4D6]' : 'text-[#5E3A22] hover:text-[#240B03]'
                      }`}
                    >
                      {isLangActive && (
                        <motion.span
                          layoutId="pandit-lang-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-[#9A3405] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{lang}</span>
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                role="switch"
                aria-checked={includeSamagri}
                whileTap={{ scale: 0.97 }}
                onClick={() => setIncludeSamagri((prev) => !prev)}
                className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  includeSamagri
                    ? 'bg-[#FFF3DE] border-[#FF6B00] text-[#9A3412]'
                    : 'bg-white border-[#E5D3BC] text-[#5E3A22]'
                }`}
              >
                <span
                  className={`relative inline-flex w-9 h-5 rounded-full transition-colors items-center px-[3px] ${
                    includeSamagri ? 'bg-[#FF6B00] justify-end' : 'bg-[#D6C2AA] justify-start'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                    className="inline-block w-3.5 h-3.5 rounded-full bg-white shadow-xs"
                  />
                </span>
                <span>Include Pure Puja Samagri</span>
              </motion.button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-7">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'text-white border-[#E85D04]'
                      : 'bg-[#FFFBF4] text-[#5E3A22] border-[#F2D3A8] hover:border-[#FF8C1A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pandit-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#E85D04] shadow-sm shadow-orange-500/20"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* 3D Interactive Ritual Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
            {visiblePujas.map((puja, idx) => {
              const total = includeSamagri ? puja.dakshina + puja.samagriAddOn : puja.dakshina;
              const muhuratHref = buildWhatsAppUrl(
                `Namaste Mits Sadhana! I want to book ${puja.title} in ${selectedLang} language (${
                  includeSamagri ? 'with Samagri' : 'Dakshina only'
                } — est. ₹${total.toLocaleString('en-IN')}). Please share available Muhurat slots & verified Pandit.`
              );

              return (
                <motion.div
                  key={puja.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -12 }}
                  transition={{
                    duration: 0.34,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex"
                >
                  <TiltCard3D glowVariant={puja.featured ? 'dark' : 'light'} maxTilt={6} className="w-full rounded-3xl flex">
                    <article
                      className={`group w-full rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                        puja.featured
                          ? 'animate-temple-glow bg-gradient-to-b from-[#8A2C04] via-[#C44907] to-[#983204] text-white border-2 border-[#FFD166]'
                          : 'bg-[#FFFDF9] text-[#1F0E04] border border-[#F2D3A8] hover:border-[#C84B07]/70 shadow-xs'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                              puja.featured
                                ? 'bg-[#5A1A02]/45 text-[#FFEBB8] border border-[#FFD166]/45'
                                : 'bg-[#FFF3DE] text-[#9A3412]'
                            }`}
                          >
                            {puja.categoryLabel}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                              puja.featured ? 'text-amber-50/90' : 'text-[#7C5638]'
                            }`}
                          >
                            <ClockIcon className={`w-3.5 h-3.5 ${puja.featured ? 'text-[#FFD166]' : 'text-[#FF8C1A]'}`} />
                            {puja.duration}
                          </span>
                        </div>

                        <h4 className={`font-serif text-xl font-bold ${puja.featured ? 'text-white' : 'text-[#240B03]'}`}>
                          {puja.title}
                        </h4>
                        <p className={`text-xs font-medium mt-0.5 ${puja.featured ? 'text-[#FFE099]' : 'text-[#C2410C]'}`}>
                          {puja.sanskritSub}
                        </p>

                        <p className={`text-xs leading-relaxed mt-3 ${puja.featured ? 'text-amber-50/90' : 'text-[#5E3A22]'}`}>
                          {puja.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-current/15">
                        <div className="flex items-baseline justify-between gap-2 mb-4">
                          <motion.div
                            key={`${puja.id}-${total}`}
                            initial={{ opacity: 0.4, scale: 0.9, y: 4 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          >
                            <span className={`text-2xl font-extrabold ${puja.featured ? 'text-[#FFF4D6]' : 'text-[#240B03]'}`}>
                              ₹{total.toLocaleString('en-IN')}
                            </span>
                            <span className={`text-[11px] ml-1.5 ${puja.featured ? 'text-amber-50/80' : 'text-[#6E492D]'}`}>
                              {includeSamagri ? 'w/ Samagri' : 'Dakshina only'}
                            </span>
                          </motion.div>
                          <span className={`text-[10px] font-semibold ${puja.featured ? 'text-amber-100/85' : 'text-[#8B5E3C]'}`}>
                            {includeSamagri
                              ? `₹${puja.dakshina.toLocaleString('en-IN')} + ₹${puja.samagriAddOn} Kit`
                              : 'Samagri optional'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <a
                            href={PLAY_STORE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all duration-200 hover:-translate-y-0.5 ${
                              puja.featured
                                ? 'btn-saffron-shine bg-gradient-to-r from-[#FFF9F0] via-[#FFE9B3] to-[#FFD166] text-[#5C1B02] hover:opacity-95'
                                : 'bg-[#9A3405] text-[#FFF4D6] hover:bg-[#7D2703]'
                            }`}
                          >
                            <PlayStoreIcon className="w-3.5 h-3.5" />
                            <span>Book in App</span>
                          </a>

                          <a
                            href={muhuratHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all duration-200 hover:-translate-y-0.5 ${
                              puja.featured
                                ? 'bg-[#5A1A02]/35 text-white border-[#FFD166]/50 hover:bg-[#5A1A02]/55'
                                : 'bg-[#FFF8EE] text-[#9A3412] border-[#F2D3A8] hover:border-[#C84B07]'
                            }`}
                          >
                            <WhatsAppIcon className={`w-3.5 h-3.5 ${puja.featured ? 'text-[#4ADE80]' : 'text-[#16A34A]'}`} />
                            <span>Muhurat</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </motion.div>
              );
            })}
            </AnimatePresence>
          </motion.div>
        </RevealOnScroll>

        {/* Pandit Partner Onboarding Banner */}
        <RevealOnScroll delayMs={120} className="mt-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#7D2703] via-[#BA4406] to-[#7D2703] border border-[#FFD166]/45 p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6 text-white shadow-lg">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-[#FFD166]/60 shrink-0 hidden sm:block">
                <Image
                  src="/images/pandits/acharya-ghat.jpg"
                  alt="Vedic Acharya performing sandhya ritual"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFE099]">
                  Pandit Ji Partner Portal
                </span>
                <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FFF4D6]">
                  Are you a Vedic Scholar or Karmakand Purohit?
                </h4>
                <p className="text-xs text-amber-50/90 mt-0.5">
                  Set your own Puja Dakshina, manage your Muhurat calendar, and receive direct Razorpay escrow payouts.
                </p>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                'Namaste Mits Sadhana! I am a Vedic Pandit and would like to apply for Verified Acharya Onboarding.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-saffron-shine group inline-flex items-center gap-2 bg-gradient-to-r from-[#FFF9F0] via-[#FFE9B3] to-[#FFD166] hover:from-white hover:to-[#FFE294] text-[#5C1B02] px-6 py-3 rounded-2xl font-extrabold text-sm shrink-0 shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Join as Verified Pandit</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
