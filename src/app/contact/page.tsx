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
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Contact & Leadership | Mits Sadhana',
  description: `Get in touch with Mits Sadhana (co-founded by ${CO_FOUNDERS_LINE}) in Vasai East, Palghar, Maharashtra.`,
};

export default function ContactUs() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#1B1612]">
      <SiteHeader />

      <section className="bg-gradient-to-b from-[#091E15] to-[#0E2B1E] text-white py-16 px-6 border-b border-[#D4A843]/30 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4A843]/15 border border-[#D4A843]/40 text-[#F6E3B4] text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1 rounded-full mb-4">
            Support &amp; Leadership
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Contact Mits Sadhana
          </h1>
          <p className="text-emerald-100/80 text-base sm:text-lg max-w-2xl mx-auto">
            We&apos;re here to help you with Pandit bookings, daily flower subscriptions, and order support. Reach out anytime.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href={SUPPORT_PHONE_TEL}
            className="p-7 rounded-3xl bg-white border border-[#EADBC8] hover:border-[#D4A843] shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 bg-[#FFF5E8] border border-[#EADBC8] text-[#D95D00] rounded-2xl flex items-center justify-center mb-4">
              <PhoneIcon className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-lg font-bold text-[#091E15] mb-1">Call Helpline</h2>
            <p className="text-sm font-semibold text-[#5C4C3E]">{SUPPORT_PHONE_DISPLAY}</p>
            <span className="text-xs text-[#D95D00] font-semibold mt-2">Tap to call</span>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-7 rounded-3xl bg-white border border-[#EADBC8] hover:border-emerald-400 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-[#15803D] rounded-2xl flex items-center justify-center mb-4">
              <WhatsAppIcon className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-lg font-bold text-[#091E15] mb-1">WhatsApp Desk</h2>
            <p className="text-sm font-semibold text-[#5C4C3E]">{SUPPORT_PHONE_DISPLAY}</p>
            <span className="text-xs text-[#15803D] font-semibold mt-2">Instant chat support</span>
          </a>

          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="p-7 rounded-3xl bg-white border border-[#EADBC8] hover:border-[#D4A843] shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 bg-[#FFF5E8] border border-[#EADBC8] text-[#9A5B13] rounded-2xl flex items-center justify-center mb-4">
              <MailIcon className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-lg font-bold text-[#091E15] mb-1">Email Support</h2>
            <p className="text-sm font-semibold text-[#5C4C3E]">{SUPPORT_EMAIL}</p>
            <span className="text-xs text-[#9A5B13] font-semibold mt-2">Send an email</span>
          </a>
        </div>

        <section className="p-8 sm:p-10 rounded-3xl bg-white border border-[#EADBC8] shadow-xs text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#091E15] mb-2">
            Co-Founders &amp; Leadership
          </h2>
          <p className="text-[#5C4C3E] text-sm sm:text-base mb-8 max-w-2xl mx-auto">
            Mits Sadhana is co-founded and led by{' '}
            <strong className="text-[#091E15]">{CO_FOUNDERS_LINE}</strong>.
          </p>
          <div className="max-w-3xl mx-auto mb-8">
            <FoundersPortrait />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CO_FOUNDERS.map((founder) => (
              <div
                key={founder.name}
                className="bg-[#FFFBF5] rounded-2xl p-5 border border-[#EADBC8] text-center"
              >
                <p className="font-serif font-bold text-[#091E15] text-lg">{founder.name}</p>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D95D00] mt-1">
                  {founder.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="p-9 sm:p-10 rounded-3xl bg-[#091E15] text-white border border-[#D4A843]/40 flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-[#D4A843]/15 border border-[#D4A843]/40 text-[#F6E3B4] rounded-2xl flex items-center justify-center mb-4">
            <MapPinIcon className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#F6E3B4] mb-3">Registered Office</h2>
          <p className="text-emerald-100/80 text-base sm:text-lg max-w-lg leading-relaxed">
            {REGISTERED_OFFICE}
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
