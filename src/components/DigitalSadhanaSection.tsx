'use client';

import { useState, useCallback } from 'react';
import { JapaMalaCanvas3D } from './JapaMalaCanvas3D';

interface MantraItem {
  id: string;
  name: string;
  transliteration: string;
  deity: string;
  icon: string;
  meaning: string;
}

const MANTRAS: MantraItem[] = [
  {
    id: 'm1',
    name: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    deity: 'Lord Shiva',
    icon: '🔱',
    meaning: 'I bow to Lord Shiva, the auspicious and supreme consciousness.',
  },
  {
    id: 'm2',
    name: 'महामृत्युंजय मंत्र',
    transliteration: 'Tryambakam Yajamahe Sugandhim Pushtivardhanam',
    deity: 'Maha Mrityunjaya',
    icon: '☸️',
    meaning: 'Conquer fear of mortality, bestow health and supreme liberation.',
  },
  {
    id: 'm3',
    name: 'गायत्री मंत्र',
    transliteration: 'Om Bhur Bhuva Swaha Tat Savitur Varenyam',
    deity: 'Mata Gayatri',
    icon: '☀️',
    meaning: 'May the divine light illuminate our intellect and dispel darkness.',
  },
  {
    id: 'm4',
    name: 'ॐ नमो भगवते वासुदेवाय',
    transliteration: 'Om Namo Bhagavate Vasudevaya',
    deity: 'Lord Vishnu',
    icon: '🪷',
    meaning: 'Salutations to the omnipresent Lord Vasudeva Krishna.',
  },
  {
    id: 'm5',
    name: 'ॐ श्री राम दूताय नमः',
    transliteration: 'Om Shri Ram Dutaya Namah',
    deity: 'Shri Hanuman',
    icon: '🚩',
    meaning: 'I invoke Hanuman Ji, the ultimate embodiment of devotion and strength.',
  },
  {
    id: 'm6',
    name: 'ॐ गं गणपतये नमः',
    transliteration: 'Om Gam Ganapataye Namah',
    deity: 'Lord Ganesha',
    icon: '🐘',
    meaning: 'Salutations to the remover of obstacles and lord of auspicious beginnings.',
  },
];

const SADHANA_FEATURES = [
  {
    id: 'panchang',
    title: 'Daily Hindu Panchang',
    sub: 'Tithi, Nakshatra & Shubh Muhurat',
    icon: '🗓️',
    desc: 'Accurate Vedic astronomical calculations for your city. Instant alerts for Rahu Kaal, Abhijit Muhurat, Ekadashi, Pradosh, and Amavasya.',
    badge: 'DAILY VEDIC UPDATES',
    accent: 'from-amber-500/20 to-orange-500/10',
  },
  {
    id: 'gita',
    title: 'Bhagavad Gita & Ramcharitmanas',
    sub: 'Authentic Shlokas & Hindi Meaning',
    icon: '📜',
    desc: 'All 18 chapters with verse-by-verse audio recitations, Sanskrit pronunciation, and easy-to-understand contextual commentaries.',
    badge: 'OFFLINE AUDIO',
    image: '/images/sadhana/bhagwadgeeta.png',
    accent: 'from-red-500/20 to-amber-500/10',
  },
  {
    id: 'aarti',
    title: 'Consecrated Aarti & Stotrams',
    sub: 'Morning & Evening Divine Library',
    icon: '🪔',
    desc: 'Shiv Tandav Stotram, Hanuman Chalisa, Ganga Aarti, and Lakshmi Aarti with real-time synchronized Sanskrit & Hindi lyrics.',
    badge: 'STUDIO RECORDINGS',
    image: '/images/sadhana/aarti_shiva.jpg',
    accent: 'from-orange-500/20 to-rose-500/10',
  },
  {
    id: 'ai-guru',
    title: 'AI Vedic Guru & Kundli',
    sub: 'Sanatan Guidance Grounded in Shastras',
    icon: '🕉️',
    desc: 'Ask complex dharma questions, muhurat queries, and horoscope insights powered by our custom Vedic AI trained on classical scriptures.',
    badge: 'INSTANT SPIRITUAL AI',
    accent: 'from-yellow-500/20 to-amber-500/10',
  },
];

/** Synthesize a rich crystalline temple bell chime via Web Audio API */
function playTempleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Fundamental Bell Frequency (~528Hz - Ancient Solfeggio Love/Healing tone)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(528, now);

    // Harmonic bell overtone (~1056Hz)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(1056, now);

    // Envelope for natural brass resonance decay
    gain1.gain.setValueAtTime(0.28, now);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    gain2.gain.setValueAtTime(0.12, now);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);

    osc1.stop(now + 1.5);
    osc2.stop(now + 1.5);
  } catch {
    // Graceful fallback if audio permissions are blocked
  }
}

export function DigitalSadhanaSection() {
  const [selectedMantra, setSelectedMantra] = useState<MantraItem>(MANTRAS[0]);
  const [chantCount, setChantCount] = useState<number>(0);
  const [completedMalas, setCompletedMalas] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showCompletionModal, setShowCompletionModal] = useState<boolean>(false);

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
  }, [soundEnabled]);

  const handleReset = useCallback(() => {
    setChantCount(0);
  }, []);

  const progressPercent = Math.min(Math.round((chantCount / 108) * 100), 100);

  return (
    <section id="sadhana" className="relative py-24 bg-gradient-to-b from-[#120703] via-[#1a0c06] to-[#0e0502] text-white overflow-hidden">
      {/* Decorative background aura and sacred geometry */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-[550px] h-[550px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <span>📿</span>
            <span>Digital Sadhana Zone</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Interactive <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-400 bg-clip-text text-transparent">3D 108 Japa Mala</span> &amp; Sacred App
          </h2>

          <p className="text-base sm:text-lg text-amber-100/80 leading-relaxed">
            Elevate your daily nitya karma. Chant sacred mantras with our real-time WebGL Rudraksha counter, immerse in the Shrimad Bhagavad Gita, and follow live Hindu Panchang.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: 3D Japa Mala Counter (7 Cols) */}
          <div className="lg:col-span-7 bg-gradient-to-b from-amber-950/40 via-stone-900/60 to-black/80 border border-amber-500/20 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative">
            {/* Top Bar: Mantra Info & Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-amber-500/15">
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2 rounded-2xl bg-amber-500/15 border border-amber-500/30">
                  {selectedMantra.icon}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-amber-200">{selectedMantra.name}</h3>
                  <p className="text-xs text-amber-300/70">{selectedMantra.transliteration}</p>
                </div>
              </div>

              {/* Sound & Reset Toggles */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSoundEnabled((prev) => !prev)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                    soundEnabled
                      ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                      : 'bg-white/5 border-white/10 text-stone-400 hover:text-white'
                  }`}
                  title={soundEnabled ? 'Temple Bell Sound Enabled' : 'Muted'}
                >
                  <span>{soundEnabled ? '🔔 Chime On' : '🔕 Muted'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-stone-300 transition-colors"
                  title="Reset Counter"
                >
                  ↻ Reset
                </button>
              </div>
            </div>

            {/* Mantra Selector Carousel Chips */}
            <div className="mb-4">
              <p className="text-xs font-medium text-amber-300/80 mb-2 uppercase tracking-wider">Select Sacred Mantra</p>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-amber-500/20">
                {MANTRAS.map((m) => {
                  const isSelected = m.id === selectedMantra.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSelectedMantra(m);
                        setChantCount(0);
                      }}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-stone-950 font-semibold border-amber-400 shadow-md shadow-amber-500/20'
                          : 'bg-stone-900/60 border-amber-500/20 text-stone-300 hover:bg-stone-800 hover:border-amber-500/40'
                      }`}
                    >
                      <span>{m.icon}</span>
                      <span>{m.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3D WebGL Rudraksha Canvas Area */}
            <div className="relative rounded-2xl bg-gradient-to-b from-stone-950/70 to-[#120703] border border-amber-500/20 shadow-inner overflow-hidden">
              <JapaMalaCanvas3D chantCount={chantCount} onTapBead={handleChantTap} isSoundMuted={!soundEnabled} />

              {/* Floating Chant Stat Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none">
                <div className="px-3 py-1 rounded-lg bg-black/60 border border-amber-500/30 backdrop-blur-md">
                  <span className="text-[10px] text-amber-400 uppercase tracking-widest block font-medium">Current Bead</span>
                  <span className="text-2xl font-black text-amber-200 tracking-tight">{chantCount} <span className="text-xs text-amber-400/70 font-normal">/ 108</span></span>
                </div>
              </div>

              <div className="absolute top-4 right-4 flex flex-col gap-1.5 pointer-events-none">
                <div className="px-3 py-1 rounded-lg bg-black/60 border border-amber-500/30 backdrop-blur-md text-right">
                  <span className="text-[10px] text-amber-400 uppercase tracking-widest block font-medium">Malas Done</span>
                  <span className="text-2xl font-black text-emerald-300 tracking-tight">{completedMalas} <span className="text-xs text-emerald-400/70 font-normal">completed</span></span>
                </div>
              </div>
            </div>

            {/* Progress Bar & Big Tap Trigger */}
            <div className="mt-6 space-y-4">
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-amber-200/90 mb-1.5">
                  <span>Mala Progress</span>
                  <span>{progressPercent}% Complete ({108 - chantCount} chants left)</span>
                </div>
                <div className="w-full h-3 bg-stone-900/80 rounded-full border border-amber-500/20 overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-300 rounded-full transition-all duration-300 shadow-sm shadow-amber-500/50"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Big Tap Button */}
              <button
                type="button"
                onClick={handleChantTap}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:via-orange-400 hover:to-amber-500 text-stone-950 font-extrabold text-lg tracking-wide shadow-lg shadow-orange-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                <span>📿</span>
                <span>Chant Now (+1 Bead)</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-black/20 text-stone-900 font-bold">108 Goal</span>
              </button>

              <p className="text-center text-xs text-amber-300/60 italic">
                &ldquo;{selectedMantra.meaning}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: App Digital Sadhana Showcase Cards (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
              <span className="text-2xl">📱</span>
              <div>
                <h4 className="text-sm font-bold text-amber-200">Integrated Sadhana in Mits App</h4>
                <p className="text-xs text-amber-100/70">Sync your daily japa mala streaks, panchang alarms, and audio scriptures.</p>
              </div>
            </div>

            {/* Feature Cards */}
            {SADHANA_FEATURES.map((feat) => (
              <div
                key={feat.id}
                className="group relative p-5 rounded-2xl bg-gradient-to-b from-stone-900/80 to-black/80 border border-amber-500/15 hover:border-amber-500/40 transition-all hover:shadow-xl hover:shadow-amber-500/5"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/30 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                    {feat.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        {feat.badge}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white group-hover:text-amber-200 transition-colors">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-amber-400/80 font-medium mb-1.5">{feat.sub}</p>
                    <p className="text-xs text-stone-300/80 leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Download App CTA */}
            <div className="mt-2 p-6 rounded-2xl bg-gradient-to-br from-amber-600/20 via-orange-600/15 to-transparent border border-amber-500/30 text-center">
              <h4 className="text-lg font-bold text-white mb-2">Practice Sacred Sadhana Anywhere</h4>
              <p className="text-xs text-amber-200/80 mb-4">Available for Android. Complete with offline Gita recitations, automated Panchang notifications, and personalized AI Vedic Guru.</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=com.mitssadhana.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold text-sm shadow-md transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M3.609 1.814L13.793 12 3.61 22.186a2.38 2.38 0 01-.61-1.63V3.443c0-.623.23-1.196.609-1.63zm11.232 11.234l2.585 2.585-11.83 6.81 9.245-9.395zm0-2.096L5.596 1.557l11.83 6.81-2.585 2.585zm1.472 1.048l3.968 2.285a1.88 1.88 0 010 3.23l-3.968 2.285-2.285-2.285 2.285-2.285z" />
                  </svg>
                  <span>Install Mits Sadhana App</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 108 Mala Completion Celebration Modal */}
      {showCompletionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="max-w-md w-full bg-gradient-to-b from-stone-900 via-amber-950/60 to-black border-2 border-amber-400 rounded-3xl p-6 text-center shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-3xl animate-bounce">
              📿
            </div>

            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-widest inline-block mb-2">
              Purna Ahuti &bull; 108 Chants
            </span>

            <h3 className="text-2xl font-black text-amber-200 mb-2">
              Maha Mala Completed!
            </h3>

            <p className="text-sm text-stone-200 mb-6 leading-relaxed">
              You have completed 1 full sacred 108-bead Japa Mala of <strong className="text-amber-300">{selectedMantra.name}</strong>. May supreme blessings, peace, and spiritual purity envelop your consciousness.
            </p>

            <div className="flex gap-3 justify-center">
              <button
                type="button"
                onClick={() => setShowCompletionModal(false)}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold text-sm shadow-md transition-all"
              >
                Chant Another Mala (108)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
