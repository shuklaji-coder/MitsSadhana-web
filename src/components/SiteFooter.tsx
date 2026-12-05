import Image from 'next/image';
import Link from 'next/link';
import {
  CO_FOUNDERS_LINE,
  CONTACT_EMAIL,
  LEGAL_NAME,
  PLAY_STORE_URL,
  REGISTERED_OFFICE,
  SUPPORT_PHONE_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/company';
import { MailIcon, MapPinIcon, WhatsAppIcon } from '@/components/Icons';
import { RevealOnScroll } from '@/components/RevealOnScroll';

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-b from-[#8A2C04] via-[#661E02] to-[#421201] text-white border-t border-[#FFD166]/45 pt-16 pb-10 px-6 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FFD166]/20">
        <RevealOnScroll delayMs={0}>
          <div className="flex items-center gap-3 mb-4 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#FFD166]/65 bg-[#9E3505] shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <Image src="/icon.png" alt="Mits Sadhana" width={40} height={40} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold text-[#FFD166] block leading-none">
                Mits Sadhana
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#FF8C1A] mt-1 block">
                Your Daily Path to the Divine
              </span>
            </div>
          </div>

          <p className="text-sm text-amber-100/75 mb-3 leading-relaxed">
            Making Vedic traditions accessible, authentic, and punctual for homes across India.
          </p>
          <p className="text-xs text-amber-100/65 mb-5">
            Co-founded by <span className="text-[#FFD166] font-semibold">{CO_FOUNDERS_LINE}</span>.
          </p>

          <div className="space-y-2 text-sm">
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 text-amber-100/80 hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">
              <MailIcon className="w-4 h-4 text-[#FF8C1A]" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-amber-200 hover:text-[#FFD166] hover:translate-x-1 font-medium transition-all duration-200"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp: {SUPPORT_PHONE_DISPLAY}</span>
            </a>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={80}>
          <h4 className="font-serif text-base font-bold text-[#FFD166] mb-4">Sacred Services</h4>
          <ul className="space-y-3 text-sm text-amber-100/75">
            <li><Link href="/#pandits" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Verified Pandit Booking</Link></li>
            <li><Link href="/#plans" className="inline-block text-[#FF8C1A] font-semibold hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Daily Flower Plans (From ₹299)</Link></li>
            <li><Link href="/#services" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Consecrated Puja Samagri</Link></li>
            <li><Link href="/#eco-pickup" className="inline-block text-emerald-300 font-semibold hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Eco Nirmalaya Pickup (Free)</Link></li>
            <li><Link href="/#services" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Aarti, Panchang &amp; Gita Wisdom</Link></li>
          </ul>
        </RevealOnScroll>

        <RevealOnScroll delayMs={160}>
          <h4 className="font-serif text-base font-bold text-[#FFD166] mb-4">Company &amp; App</h4>
          <ul className="space-y-3 text-sm text-amber-100/75">
            <li><Link href="/#founders" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Co-Founders &amp; Leadership</Link></li>
            <li><Link href="/vasai-virar-mumbai" className="inline-block text-amber-200 font-semibold hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Vasai-Virar &amp; Mumbai Guide</Link></li>
            <li><Link href="/#coverage" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Check Pincode Availability</Link></li>
            <li><Link href="/#faq" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">FAQs &amp; Support</Link></li>
            <li><Link href="/contact" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Contact Us</Link></li>
            <li>
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">
                Google Play Store
              </a>
            </li>
            <li><span className="text-amber-100/40">iOS App Store (Coming Soon)</span></li>
          </ul>
        </RevealOnScroll>

        <RevealOnScroll delayMs={240}>
          <h4 className="font-serif text-base font-bold text-[#FFD166] mb-4">Compliance &amp; Legal</h4>
          <ul className="space-y-3 text-sm text-amber-100/75 mb-5">
            <li><Link href="/privacy" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Privacy Policy</Link></li>
            <li><Link href="/terms" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Terms &amp; Conditions</Link></li>
            <li><Link href="/refund" className="inline-block hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Refund &amp; Cancellation</Link></li>
            <li><Link href="/delete-account" className="inline-block text-orange-300 font-semibold hover:text-[#FFD166] hover:translate-x-1 transition-all duration-200">Delete Account &amp; Data</Link></li>
          </ul>
          <p className="text-xs text-amber-100/60 flex items-start gap-2 leading-relaxed">
            <MapPinIcon className="w-4 h-4 text-[#FF8C1A] shrink-0 mt-0.5" />
            <span>{REGISTERED_OFFICE}</span>
          </p>
        </RevealOnScroll>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-100/55">
        <p>&copy; {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.</p>
        <p>Sanatana Tradition • Trusted Digital Seva</p>
      </div>
    </footer>
  );
}
