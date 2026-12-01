import type { Metadata } from 'next';
import {
  CO_FOUNDERS,
  CO_FOUNDERS_LINE,
  REGISTERED_OFFICE,
  SUPPORT_EMAIL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
  WHATSAPP_URL,
} from '@/lib/company';
import { FoundersPortrait } from '@/components/FoundersPortrait';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { TiltCard3D } from '@/components/TiltCard3D';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { SacredEmbers } from '@/components/SacredEmbers';
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Contact & Leadership | Mits Sadhana',
  description: `Get in touch with Mits Sadhana (co-founded by ${CO_FOUNDERS_LINE}) in Vasai East, Palghar, Maharashtra.`,
};

export default function ContactUs() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] text-[#1F0E04]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#240B03] via-[#3A1204] to-[#5E1E04] text-white py-16 px-6 border-b border-[#FFD166]/35 text-center">
        <SacredEmbers />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-diya-pulse absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#FF6B00]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-orbit-slow absolute -right-28 -top-28 w-72 h-72 rounded-full border border-dashed border-[#FFD166]/20"
        />
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="animate-hero-enter inline-block bg-[#FF6B00]/20 border border-[#FFD166]/45 text-[#FFD166] text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1 rounded-full mb-4">
            Support &amp; Leadership
          </span>
          <h1 className="animate-hero-enter animate-hero-delay-1 font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Contact Mits Sadhana
          </h1>
          <p className="animate-hero-enter animate-hero-delay-2 text-amber-100/85 text-base sm:text-lg max-w-2xl mx-auto">
            We&apos;re here to help you with Pandit bookings, daily flower subscriptions, and order support. Reach out anytime.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RevealOnScroll delayMs={0} direction="left">
            <TiltCard3D glowVariant="light" maxTilt={7} className="rounded-3xl h-full">
              <a
                href={SUPPORT_PHONE_TEL}
                className="group p-7 rounded-3xl bg-white border border-[#F2D3A8] hover:border-[#FF8C1A]/60 shadow-xs flex flex-col items-center text-center h-full transition-colors"
              >
                <div className="w-14 h-14 bg-[#FFF4E0] border border-[#F2D3A8] text-[#E85D04] rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <PhoneIcon className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-lg font-bold text-[#240B03] mb-1">Call Helpline</h2>
                <p className="text-sm font-semibold text-[#5E3A22]">{SUPPORT_PHONE_DISPLAY}</p>
                <span className="text-xs text-[#E85D04] font-semibold mt-2">Tap to call</span>
              </a>
            </TiltCard3D>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} direction="up">
            <TiltCard3D glowVariant="light" maxTilt={7} className="rounded-3xl h-full">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-7 rounded-3xl bg-white border border-[#F2D3A8] hover:border-[#16A34A]/50 shadow-xs flex flex-col items-center text-center h-full transition-colors"
              >
                <div className="w-14 h-14 bg-orange-50 border border-orange-200 text-[#15803D] rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-lg font-bold text-[#240B03] mb-1">WhatsApp Desk</h2>
                <p className="text-sm font-semibold text-[#5E3A22]">{SUPPORT_PHONE_DISPLAY}</p>
                <span className="text-xs text-[#15803D] font-semibold mt-2">Instant chat support</span>
              </a>
            </TiltCard3D>
          </RevealOnScroll>

          <RevealOnScroll delayMs={200} direction="right">
            <TiltCard3D glowVariant="light" maxTilt={7} className="rounded-3xl h-full">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="group p-7 rounded-3xl bg-white border border-[#F2D3A8] hover:border-[#FF8C1A]/60 shadow-xs flex flex-col items-center text-center h-full transition-colors"
              >
                <div className="w-14 h-14 bg-[#FFF4E0] border border-[#F2D3A8] text-[#9A4208] rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <MailIcon className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-lg font-bold text-[#240B03] mb-1">Email Support</h2>
                <p className="text-sm font-semibold text-[#5E3A22]">{SUPPORT_EMAIL}</p>
                <span className="text-xs text-[#9A4208] font-semibold mt-2">Send an email</span>
              </a>
            </TiltCard3D>
          </RevealOnScroll>
        </div>

        <RevealOnScroll direction="scale">
          <section className="p-8 sm:p-10 rounded-3xl bg-white border border-[#F2D3A8] shadow-xs text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#240B03] mb-2">
              Co-Founders &amp; Leadership
            </h2>
            <p className="text-[#5E3A22] text-sm sm:text-base mb-8 max-w-2xl mx-auto">
              Mits Sadhana is co-founded and led by{' '}
              <strong className="text-[#240B03]">{CO_FOUNDERS_LINE}</strong>.
            </p>
            <div className="max-w-3xl mx-auto mb-8">
              <FoundersPortrait />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CO_FOUNDERS.map((founder) => (
                <div
                  key={founder.name}
                  className="bg-[#FFF8EE] hover:bg-[#FFF3DE] rounded-2xl p-5 border border-[#F2D3A8] text-center transition-all duration-300 hover:-translate-y-1"
                >
                  <p className="font-serif font-bold text-[#240B03] text-lg">{founder.name}</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04] mt-1">
                    {founder.role}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll direction="up">
          <div className="animate-temple-glow p-9 sm:p-10 rounded-3xl bg-gradient-to-br from-[#240B03] to-[#3A1204] text-white border border-[#FFD166]/40 flex flex-col items-center text-center">
            <div className="animate-float-3d w-14 h-14 bg-[#FF6B00]/20 border border-[#FFD166]/45 text-[#FFD166] rounded-2xl flex items-center justify-center mb-4">
              <MapPinIcon className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#FFD166] mb-3">Registered Office</h2>
            <p className="text-amber-100/85 text-base sm:text-lg max-w-lg leading-relaxed">
              {REGISTERED_OFFICE}
            </p>
          </div>
        </RevealOnScroll>
      </main>

      <SiteFooter />
    </div>
  );
}
