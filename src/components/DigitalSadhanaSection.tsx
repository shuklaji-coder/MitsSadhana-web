'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PLAY_STORE_URL } from '@/lib/company';
import { JapaMalaCanvas3D } from '@/components/JapaMalaCanvas3D';
import { TiltCard3D } from '@/components/TiltCard3D';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { ArrowRightIcon, PlayStoreIcon } from '@/components/Icons';

interface MantraItem {
  id: string;
  name: string;
  transliteration: string;
  meaning: string;
}

const MANTRAS: readonly MantraItem[] = [
  {
    id: 'm1',
    name: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    meaning: 'I bow to Lord Shiva, the auspicious and supreme consciousness.',
  },
  {
    id: 'm2',
    name: 'महामृत्युंजय मंत्र',
    transliteration: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam',
    meaning: 'Bestow spiritual strength, healing, fearlessness, and inner peace.',
  },
  {
    id: 'm3',
    name: 'गायत्री मंत्र',
    transliteration: 'Om Bhur Bhuva Swaha Tat Savitur Varenyam',
    meaning: 'May the divine solar radiance illuminate our intellect cleanly.',
  },
  {
    id: 'm4',
    name: 'ॐ नमो भगवते वासुदेवाय',
    transliteration: 'Om Namo Bhagavate Vasudevaya',
    meaning: 'Humbling salutations to the omnipresent Lord Vasudeva Krishna.',
  },
  {
    id: 'm5',
    name: 'ॐ श्री राम दूताय नमः',
    transliteration: 'Om Shri Ram Dutaya Namah',
    meaning: 'Invoking Shri Hanuman Ji for unwavering devotion and courage.',
  },
  {
    id: 'm6',
    name: 'ॐ गं गणपतये नमः',
    transliteration: 'Om Gam Ganapataye Namah',
    meaning: 'Salutations to Lord Ganesha, remover of all obstacles.',
  },
];

const SADHANA_FEATURES = [
  {
    id: 'panchang',
    title: 'Daily Hindu Panchang & Calendar',
    sub: 'Tithi, Muhurat & Vrat Alerts',
    badge: 'Daily Vedic Panchang',
    desc: 'Brahmamuhurta, Godhuli Vela, Ekadashi, Pradosh, and festival dates ready every morning in the app.',
    image: '/images/sadhana/ganga_aarti.png',
    alt: 'Sacred evening Ganga Aarti backdrop for Hindu Panchang',
  },
  {
    id: 'gita',
    title: 'Bhagavad Gita & Ramcharitmanas',
    sub: 'All 18 Chapters & Sacred Verses',
    badge: 'Scripture Reader',
    desc: 'Read adhyaya-wise Sanskrit shlokas with simple Hindi & English insights plus verse bookmarking.',
    image: '/images/sadhana/bhagwadgeeta.png',
    alt: 'Shrimad Bhagavad Gita scripture reader preview',
  },
  {
    id: 'aarti',
    title: 'Morning Aarti & Chalisa Library',
    sub: 'Ganesh, Shiva, Hanuman & Lakshmi',
    badge: 'Devotional Audio & Lyrics',
    desc: 'Synchronized Hindi and Sanskrit lyrics for Ganesh Aarti, Shiv Tandav, and serene daily worship.',
    image: '/images/sadhana/aarti_shiva.jpg',
    alt: 'Lord Shiva Aarti and devotional hymns preview',
  },
  {
    id: 'ai-guru',
    title: 'AI Vedic Guru & Kundli',
    sub: 'Instant Shastra & Dharma Guidance',
    badge: 'Vedic AI + Kundli',
    desc: 'Ask spiritual questions, check Shubh Muhurat dates, or explore your Vedic birth chart anytime.',
    image: '/images/sadhana/gita_bg.jpg',
    alt: 'AI Vedic Guru and spiritual wisdom companion preview',
  },
] as const;

export function DigitalSadhanaSection() {
  const [selectedMantra, setSelectedMantra] = useState<MantraItem>(MANTRAS[0]);
  const [chantCount, setChantCount] = useState<number>(0);
  const [completedMalas, setCompletedMalas] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showCompletionModal, setShowCompletionModal] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playTempleChime = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(528, now);
      gain1.gain.setValueAtTime(0.24, now);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1056, now);
      gain2.gain.setValueAtTime(0.1, now);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.2);
      osc2.stop(now + 1.2);
    } catch {
      // Ignore if Web Audio is restricted by browser autoplay policy
    }
  }, []);

  const handleChantTap = useCallback(() => {
    if (soundEnabled) {
      playTempleChime();
    }

    setChantCount((prev) => {
      const next = prev + 1;
      if (next >= 108) {
        setCompletedMalas((m) => m + 1);
        setShowCompletionModal(true);
        return 0;
      }
      return next;
    });
  }, [playTempleChime, soundEnabled]);

  const progressPercent = Math.min(Math.round((chantCount / 108) * 100), 100);

  return (
    <section
      id="sadhana"
      aria-labelledby="sadhana-heading"
      className="relative overflow-hidden py-20 px-5 sm:px-8 bg-gradient-to-b from-[#190702] via-[#2B0E03] to-[#1D0802] text-white border-t border-[#FFD166]/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#FF6B00]/12 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FFD166] bg-[#FF6B00]/20 border border-[#FFD166]/40 px-4 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB703] animate-pulse" />
            <span>Interactive Digital Sadhana Zone</span>
          </span>

          <h2 id="sadhana-heading" className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight mb-4">
            Experience the{' '}
            <span className="text-saffron-shimmer">3D 108 Japa Mala</span> &amp; Sacred App
          </h2>

          <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed">
            Try our real-time 5-Mukhi 3D Rudraksha bead counter with temple bell chime right here — then unlock full daily
            Panchang, Gita chapters, Aarti audio, and AI Vedic Guru inside the app.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive 3D Japa Mala Counter */}
          <RevealOnScroll className="lg:col-span-7">
            <div className="rounded-[2rem] bg-gradient-to-b from-[#2A0E04]/95 via-[#1C0802]/95 to-[#140501] border border-[#FFD166]/35 p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-[#FFD166]/15">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#FFD166]">{selectedMantra.name}</h3>
                  <p className="text-xs text-amber-100/75 mt-0.5">{selectedMantra.transliteration}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSoundEnabled((prev) => !prev)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      soundEnabled
                        ? 'bg-[#FF6B00]/25 border-[#FFD166]/50 text-[#FFD166]'
                        : 'bg-white/5 border-white/15 text-amber-100/65 hover:text-white'
                    }`}
                  >
                    {soundEnabled ? 'Om Chime On' : 'Chime Muted'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setChantCount(0)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/15 border border-white/15 text-amber-100/85 transition-colors cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Mantra Selector Pills */}
              <div className="mb-4">
                <p className="text-[11px] font-bold text-[#FF8C1A] uppercase tracking-wider mb-2">
                  Choose Mantra
                </p>
                <div className="flex flex-wrap gap-2">
                  {MANTRAS.map((m) => {
                    const active = m.id === selectedMantra.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSelectedMantra(m);
                          setChantCount(0);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#FF6B00] to-[#FFB703] text-[#1A0702] border-[#FFD166] shadow-sm'
                            : 'bg-white/5 border-[#FFD166]/20 text-amber-100/80 hover:bg-white/10'
                        }`}
                      >
                        {m.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3D WebGL Bead Viewport */}
              <div className="relative rounded-2xl bg-[#130501] border border-[#FFD166]/25 overflow-hidden">
                <JapaMalaCanvas3D chantCount={chantCount} onTapBead={handleChantTap} />

                <div className="absolute top-3.5 left-3.5 pointer-events-none px-3.5 py-1.5 rounded-xl bg-[#190702]/80 border border-[#FFD166]/35 backdrop-blur-md">
                  <span className="text-[10px] font-bold text-[#FF8C1A] uppercase tracking-wider block">
                    Current Bead
                  </span>
                  <span className="text-2xl font-extrabold text-[#FFD166]">
                    {chantCount} <span className="text-xs font-normal text-amber-100/65">/ 108</span>
                  </span>
                </div>

                <div className="absolute top-3.5 right-3.5 pointer-events-none px-3.5 py-1.5 rounded-xl bg-[#190702]/80 border border-[#FFD166]/35 backdrop-blur-md text-right">
                  <span className="text-[10px] font-bold text-[#FF8C1A] uppercase tracking-wider block">
                    Malas Completed
                  </span>
                  <span className="text-2xl font-extrabold text-emerald-300">{completedMalas}</span>
                </div>
              </div>

              {/* Progress Bar & Chant Trigger */}
              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-amber-100/85 mb-1.5">
                    <span>Mala Progress</span>
                    <span>
                      {progressPercent}% ({108 - chantCount} remaining)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#120501] rounded-full border border-[#FFD166]/25 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#FFD166] rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleChantTap}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#FFB703] hover:from-[#E85D04] hover:to-[#FF6B00] text-[#1A0702] font-extrabold text-base shadow-[0_10px_30px_rgba(255,107,0,0.35)] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-3"
                >
                  <span>Chant &amp; Advance Bead (+1)</span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#1A0702]/15">
                    108 Goal
                  </span>
                </button>

                <p className="text-center text-xs text-amber-100/65 italic">
                  &ldquo;{selectedMantra.meaning}&rdquo;
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: Gita, Aarti, Panchang & AI Guru App Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {SADHANA_FEATURES.map((feat, idx) => (
              <RevealOnScroll key={feat.id} delayMs={idx * 75}>
                <TiltCard3D glowVariant="dark" maxTilt={6} className="rounded-2xl">
                  <div className="rounded-2xl p-4 sm:p-5 bg-white/5 backdrop-blur-md border border-[#FFD166]/25 hover:border-[#FFD166]/55 transition-colors flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#FFD166]/45 shrink-0 bg-[#190702]">
                      <Image
                        src={feat.image}
                        alt={feat.alt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#FFD166] bg-[#FF6B00]/20 border border-[#FFD166]/30 px-2.5 py-0.5 rounded-full mb-1">
                        {feat.badge}
                      </span>
                      <h4 className="font-serif text-base font-bold text-white leading-snug">{feat.title}</h4>
                      <p className="text-[11px] font-semibold text-[#FF8C1A]">{feat.sub}</p>
                      <p className="text-xs text-amber-100/75 mt-1 leading-relaxed">{feat.desc}</p>
                    </div>
                  </div>
                </TiltCard3D>
              </RevealOnScroll>
            ))}

            <RevealOnScroll delayMs={280}>
              <div className="rounded-2xl p-6 bg-gradient-to-br from-[#FF6B00]/25 via-[#3B1404] to-[#1C0802] border border-[#FFD166]/45 text-center">
                <h4 className="font-serif text-lg font-bold text-[#FFD166] mb-1.5">
                  Read Gita, Aarti &amp; Panchang in the App
                </h4>
                <p className="text-xs text-amber-100/80 mb-4 leading-relaxed">
                  Save daily 108 Mala streaks, bookmark Bhagavad Gita shlokas, listen to Aarti, and ask AI Vedic Guru.
                </p>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#FFB703] text-[#1A0702] px-6 py-3 rounded-xl font-extrabold text-sm shadow-md transition-all hover:-translate-y-0.5"
                >
                  <PlayStoreIcon className="w-4 h-4" />
                  <span>Open Mits Sadhana App</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {showCompletionModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mala-complete-heading"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div className="max-w-md w-full bg-gradient-to-b from-[#2B0E03] to-[#160602] border-2 border-[#FFD166] rounded-3xl p-6 text-center shadow-2xl">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FF6B00]/25 text-[#FFD166] border border-[#FFD166]/40 uppercase tracking-widest inline-block mb-3">
              Purna Ahuti • 108 Beads
            </span>
            <h3 id="mala-complete-heading" className="font-serif text-2xl font-bold text-[#FFD166] mb-2">
              Sacred Mala Completed!
            </h3>
            <p className="text-sm text-amber-100/85 mb-6 leading-relaxed">
              You have completed 1 full 108-bead Japa Mala of{' '}
              <strong className="text-white">{selectedMantra.name}</strong>. May stillness and blessings stay with you.
            </p>
            <button
              type="button"
              onClick={() => setShowCompletionModal(false)}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FFB703] text-[#1A0702] font-extrabold text-sm cursor-pointer"
            >
              Chant Another Mala (108)
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
