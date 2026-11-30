import Image from 'next/image';
import Link from 'next/link';
import {
  CO_FOUNDERS_LINE,
  CONTACT_EMAIL,
  PLAY_STORE_URL,
  REGISTERED_OFFICE,
  SUPPORT_PHONE_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/company';
import { MailIcon, MapPinIcon, WhatsAppIcon } from '@/components/Icons';

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-b from-[#240B03] via-[#1A0702] to-[#110401] text-white border-t border-[#FFD166]/35 pt-16 pb-10 px-6 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FFD166]/15">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#FFD166]/55 bg-[#3B1304] shrink-0">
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
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 text-amber-100/80 hover:text-[#FFD166] transition-colors">
              <MailIcon className="w-4 h-4 text-[#FF8C1A]" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-amber-200 hover:text-[#FFD166] font-medium transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp: {SUPPORT_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-base font-bold text-[#FFD166] mb-4">Sacred Services</h4>
          <ul className="space-y-3 text-sm text-amber-100/75">
            <li><Link href="/#pandits" className="hover:text-[#FFD166] transition-colors">Verified Pandit Booking</Link></li>
            <li><Link href="/#plans" className="text-[#FF8C1A] font-semibold hover:text-[#FFD166] transition-colors">Daily Flower Plans (From ₹299)</Link></li>
            <li><Link href="/#samagri-temples" className="hover:text-[#FFD166] transition-colors">Consecrated Puja Samagri &amp; Kits</Link></li>
            <li><Link href="/#eco-pickup" className="text-emerald-300 font-semibold hover:text-[#FFD166] transition-colors">Eco Nirmalaya Pickup (Free)</Link></li>
            <li><Link href="/#sadhana" className="text-amber-300 font-medium hover:text-[#FFD166] transition-colors">3D 108 Japa Mala &amp; Panchang</Link></li>
            <li><Link href="/#samagri-temples" className="hover:text-[#FFD166] transition-colors">VVIP Temple Darshan Portals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-base font-bold text-[#FFD166] mb-4">Company &amp; App</h4>
          <ul className="space-y-3 text-sm text-amber-100/75">
            <li><Link href="/#founders" className="hover:text-[#FFD166] transition-colors">Co-Founders &amp; Leadership</Link></li>
            <li><Link href="/contact" className="hover:text-[#FFD166] transition-colors">Contact Us</Link></li>
            <li>
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD166] transition-colors">
                Google Play Store
              </a>
            </li>
            <li><span className="text-amber-100/40">iOS App Store (Coming Soon)</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-base font-bold text-[#FFD166] mb-4">Compliance &amp; Legal</h4>
          <ul className="space-y-3 text-sm text-amber-100/75 mb-5">
            <li><Link href="/privacy" className="hover:text-[#FFD166] transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[#FFD166] transition-colors">Terms &amp; Conditions</Link></li>
            <li><Link href="/refund" className="hover:text-[#FFD166] transition-colors">Refund &amp; Cancellation</Link></li>
            <li><Link href="/delete-account" className="text-orange-300 font-semibold hover:text-[#FFD166] transition-colors">Delete Account &amp; Data</Link></li>
          </ul>
          <p className="text-xs text-amber-100/60 flex items-start gap-2 leading-relaxed">
            <MapPinIcon className="w-4 h-4 text-[#FF8C1A] shrink-0 mt-0.5" />
            <span>{REGISTERED_OFFICE}</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-100/55">
        <p>&copy; {new Date().getFullYear()} Mits Sadhana Services Pvt. Ltd. All rights reserved.</p>
        <p>Sanatana Tradition • Trusted Digital Seva</p>
      </div>
    </footer>
  );
}
