'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  buildPincodeWaitlistWhatsAppUrl,
  PLAY_STORE_URL,
  SERVICEABLE_PINCODE_ZONES,
  SOCIETY_BULK_WHATSAPP_URL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
  UPCOMING_CORRIDORS,
  WHATSAPP_URL,
  type ServiceZone,
} from '@/lib/company';
import {
  ArrowRightIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  PlayStoreIcon,
  SparkleIcon,
  WhatsAppIcon,
} from '@/components/Icons';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { TiltCard3D } from '@/components/TiltCard3D';

const QUICK_PINCODES = [
  { code: '401208', label: 'Vasai East' },
  { code: '401201', label: 'Vasai West' },
  { code: '401203', label: 'Nalasopara West' },
  { code: '401209', label: 'Nalasopara East' },
  { code: '400001', label: 'South Mumbai' },
] as const;

type LookupResult =
  | { status: 'idle' }
  | { status: 'invalid'; message: string }
  | { status: 'serviceable'; pincode: string; zone: ServiceZone }
  | { status: 'waitlist'; pincode: string };

interface LocalCoverageSectionProps {
  showGuideLink?: boolean;
}

function findZoneByPincode(pin: string): ServiceZone | undefined {
  return SERVICEABLE_PINCODE_ZONES.find((zone) => zone.pincodes.includes(pin));
}

export function LocalCoverageSection({ showGuideLink = true }: LocalCoverageSectionProps) {
  const [pincodeInput, setPincodeInput] = useState('401208');
  const [result, setResult] = useState<LookupResult>(() => {
    const defaultZone = findZoneByPincode('401208');
    return defaultZone
      ? { status: 'serviceable', pincode: '401208', zone: defaultZone }
      : { status: 'idle' };
  });

  const evaluatePincode = (rawValue: string) => {
    const cleanPin = rawValue.replace(/\D/g, '').slice(0, 6);
    setPincodeInput(cleanPin);

    if (cleanPin.length !== 6) {
      setResult({
        status: 'invalid',
        message: 'Please enter a valid 6-digit Maharashtra pincode (e.g. 401208 or 401203).',
      });
      return;
    }

    const matchedZone = findZoneByPincode(cleanPin);
    if (matchedZone) {
      setResult({ status: 'serviceable', pincode: cleanPin, zone: matchedZone });
    } else {
      setResult({ status: 'waitlist', pincode: cleanPin });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    evaluatePincode(pincodeInput);
  };

  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      className="py-20 px-5 sm:px-8 bg-[#FFFDF8] border-y border-[#F2D3A8]"
    >
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9A3412] bg-orange-100 border border-orange-200 px-4 py-1.5 rounded-full mb-4">
            <MapPinIcon className="w-3.5 h-3.5 text-[#E85D04]" />
            <span>Hyperlocal Morning Network</span>
          </span>
          <h2 id="coverage-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#240B03] mb-3">
            Serving Vasai-Virar, Palghar &amp; South Mumbai
          </h2>
          <p className="text-[#5E3A22] text-sm sm:text-base leading-relaxed">
            Check instant doorstep availability for 6:00 AM – 8:00 AM fresh flower subscriptions, verified Vedic Pandits,
            and free Eco Nirmalaya pickup in your neighborhood.
          </p>
        </RevealOnScroll>

        {/* Interactive Pincode Checker Card */}
        <RevealOnScroll className="max-w-4xl mx-auto mb-12">
          <div className="rounded-3xl bg-white border border-[#E9C28E] shadow-lg shadow-orange-950/5 p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <label htmlFor="pincode-checker-input" className="sr-only">
                  Enter 6-digit pincode
                </label>
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B45309]">
                  <MapPinIcon className="w-5 h-5" />
                </span>
                <input
                  id="pincode-checker-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit pincode (e.g. 401208)"
                  className="w-full h-13 pl-11 pr-4 rounded-2xl border border-[#E5C18E] bg-[#FFFDF9] text-[#240B03] font-mono text-base font-semibold tracking-wider placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-[#9A7152] focus:outline-none focus:border-[#E85D04] focus:ring-2 focus:ring-[#FF6B00]/20 transition"
                />
              </div>
              <button
                type="submit"
                className="h-13 px-7 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#E85D04] hover:from-[#E85D04] hover:to-[#D9480F] text-white font-bold text-sm shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
              >
                <span>Check Availability</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Sample Pincodes */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[#6F4428] mr-1">Try active pincodes:</span>
              {QUICK_PINCODES.map((sample) => {
                const isSelected = pincodeInput === sample.code;
                return (
                  <button
                    key={sample.code}
                    type="button"
                    onClick={() => evaluatePincode(sample.code)}
                    className={`px-3 py-1 rounded-full border font-medium transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#240B03] text-[#FFD166] border-[#240B03]'
                        : 'bg-[#FFF6E8] text-[#5E3A22] border-[#F2D3A8] hover:border-[#FF8C1A]'
                    }`}
                  >
                    <span className="font-mono font-bold">{sample.code}</span> • {sample.label}
                  </button>
                );
              })}
            </div>

            {/* Checker Result Panel */}
            <div className="mt-5" aria-live="polite">
              <AnimatePresence mode="wait">
                {result.status === 'serviceable' && (
                  <motion.div
                    key={`ok-${result.pincode}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl bg-gradient-to-br from-emerald-50 to-[#F3FBF7] border border-emerald-200 p-5"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full shadow-xs">
                            <span className="relative flex h-2.5 w-2.5 shrink-0">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
                            </span>
                            <span>
                              Active in {result.pincode} • 6:00 AM Dawn Delivery &amp; Verified Pandits Available!
                            </span>
                          </span>
                          <span className="text-xs font-bold text-[#9A3412]">
                            {result.zone.region}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#1F0E04]">
                          Covered Localities: {result.zone.areas}
                        </p>
                        <p className="text-xs text-[#4B5563] mt-1 flex items-center gap-1.5">
                          <ClockIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>{result.zone.slotNote}</span>
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {result.zone.highlights.map((item) => (
                            <span
                              key={item}
                              className="text-[11px] font-semibold bg-white/90 text-emerald-900 border border-emerald-200/80 px-2.5 py-0.5 rounded-full"
                            >
                              ✓ {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap gap-2.5 shrink-0">
                        <a
                          href={PLAY_STORE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 bg-[#240B03] hover:bg-[#3A1407] text-[#FFD166] font-bold text-xs px-4 py-3 rounded-xl transition"
                        >
                          <PlayStoreIcon className="w-4 h-4" />
                          <span>Book in App</span>
                        </a>
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-100/70 text-emerald-900 border border-emerald-300 font-bold text-xs px-4 py-3 rounded-xl transition"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                          <span>WhatsApp Team</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}

                {result.status === 'waitlist' && (
                  <motion.div
                    key={`wait-${result.pincode}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl bg-[#FFF6E8] border border-[#F2D3A8] p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A3412] bg-orange-100 border border-orange-200 px-2.5 py-0.5 rounded-full mb-1.5">
                          <SparkleIcon className="w-3.5 h-3.5 text-[#E85D04]" />
                          <span>Expansion Queue ({result.pincode})</span>
                        </span>
                        <p className="text-sm font-semibold text-[#240B03]">
                          Kshama karein! Morning flower subscriptions are expanding to pincode {result.pincode} soon.
                        </p>
                        <p className="text-xs text-[#5E3A22] mt-1">
                          Tap WhatsApp to request priority launch or inquire for custom Pandit Puja &amp; Society bookings.
                        </p>
                      </div>
                      <a
                        href={buildPincodeWaitlistWhatsAppUrl(result.pincode)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs px-4 py-3 rounded-xl shadow-sm transition shrink-0"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Request Pincode Launch</span>
                      </a>
                    </div>
                  </motion.div>
                )}

                {result.status === 'invalid' && (
                  <motion.p
                    key="invalid-pin"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-semibold text-[#B45309] px-1"
                  >
                    {result.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </RevealOnScroll>

        {/* Active Pincode Zone Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {SERVICEABLE_PINCODE_ZONES.map((zone, idx) => (
            <RevealOnScroll key={zone.region} delayMs={idx * 90}>
              <TiltCard3D glowVariant="light" maxTilt={6} className="rounded-3xl h-full">
                <article className="h-full rounded-3xl bg-white border border-[#F2D3A8] p-7 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-serif text-xl font-bold text-[#240B03]">{zone.region}</h3>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        Active
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#5E3A22] leading-relaxed mb-4">
                      {zone.areas}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {zone.pincodes.map((pin) => (
                        <button
                          key={pin}
                          type="button"
                          onClick={() => evaluatePincode(pin)}
                          className="font-mono text-xs font-bold text-[#9A3412] bg-[#FFF4E0] hover:bg-[#FFE6BC] border border-[#F2D3A8] px-2.5 py-1 rounded-lg transition cursor-pointer"
                          title={`Check services for ${pin}`}
                        >
                          {pin}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-[#B45309] pt-3 border-t border-[#F7E3C6]">
                    {zone.slotNote}
                  </p>
                </article>
              </TiltCard3D>
            </RevealOnScroll>
          ))}
        </div>

        {/* Society Bulk Supply + Upcoming Expansion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <RevealOnScroll className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-gradient-to-br from-[#2A0D04] via-[#4A1705] to-[#6E2307] text-white border border-[#FFD166]/45 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFD166] bg-[#FF6B00]/20 border border-[#FFD166]/40 px-3 py-1 rounded-full mb-4">
                  Mandirs • Housing Societies • Festivals
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mb-2">
                  Bulk Daily Garlands &amp; Society Puja Management
                </h3>
                <p className="text-sm text-amber-100/85 leading-relaxed mb-5">
                  Planning daily mandir pushpa malas, Ganesh Chaturthi pandal pujas, Navratri Havan, or Satyanarayan Katha
                  for your residential complex? Connect directly with our Vasai East operations desk.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SOCIETY_BULK_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Society / Mandir Bulk Inquiry</span>
                </a>
                <a
                  href={SUPPORT_PHONE_TEL}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-[#FFD166] border border-[#FFD166]/40 font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl transition"
                >
                  <PhoneIcon className="w-4 h-4" />
                  <span>{SUPPORT_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-white border border-[#F2D3A8] p-7 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#240B03] mb-2">
                  Next Expansion Corridors
                </h3>
                <p className="text-xs text-[#5E3A22] mb-4">
                  Rolling out Mali &amp; Vedic Pandit routes across Mumbai Western Suburbs &amp; Thane:
                </p>
                <ul className="space-y-2.5 text-sm">
                  {UPCOMING_CORRIDORS.map((corridor) => (
                    <li
                      key={corridor.name}
                      className="flex items-center justify-between gap-2 text-xs sm:text-sm py-1.5 border-b border-[#FFF0DA] last:border-none"
                    >
                      <div>
                        <span className="font-semibold text-[#240B03] block">{corridor.name}</span>
                        <span className="font-mono text-[11px] text-[#8C5A38]">{corridor.pincodeHint}</span>
                      </div>
                      <span className="text-[11px] font-bold text-[#B45309] bg-[#FFF4E0] border border-[#F2D3A8] px-2.5 py-0.5 rounded-full shrink-0">
                        {corridor.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {showGuideLink && (
                <div className="pt-4 mt-4 border-t border-[#F2D3A8]">
                  <Link
                    href="/vasai-virar-mumbai"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#D9480F] hover:text-[#9A3412] transition"
                  >
                    <span>Explore Vasai-Virar, Nalasopara &amp; Mumbai Service Guide</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
