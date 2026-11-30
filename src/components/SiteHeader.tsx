'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PLAY_STORE_URL, WHATSAPP_URL } from '@/lib/company';
import { PlayStoreIcon, WhatsAppIcon } from '@/components/Icons';

const NAV_LINKS = [
  { href: '/#services', label: 'Services' },
  { href: '/#pandits', label: 'Pandit Ji' },
  { href: '/#plans', label: 'Flower Plans' },
  { href: '/#eco-pickup', label: 'Eco Pickup' },
  { href: '/#sadhana', label: 'Japa Mala' },
  { href: '/#samagri-temples', label: 'Samagri & Temples' },
  { href: '/#founders', label: 'Co-Founders' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-gradient-to-r from-[#240B03] via-[#3A1204] to-[#240B03] text-[#FFD166] text-xs font-medium py-2 px-4 text-center border-b border-[#FFD166]/25">
        <span className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF7B00] shadow-[0_0_8px_#FF7B00]" />
          <span>Fresh Puja Flowers Before 6:00 AM • 100% Verified Vedic Pandits</span>
        </span>
      </div>

      <header className="sticky top-0 z-50 bg-[#FFF8EE]/90 backdrop-blur-lg border-b border-[#F2D3A8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#FF8C1A]/60 shadow-sm shadow-orange-500/20 bg-[#240B03] shrink-0">
              <Image
                src="/icon.png"
                alt="Mits Sadhana Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#240B03] group-hover:text-[#E85D04] transition-colors block leading-none">
                Mits Sadhana
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B45309] mt-1 block leading-none">
                Est. 2026 • Sacred Saffron
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#4A2511]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#E85D04] transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] bg-orange-50 hover:bg-orange-100 border border-orange-200 px-3.5 py-2.5 rounded-full transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>WhatsApp</span>
            </a>

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] via-[#F48C06] to-[#E85D04] hover:from-[#DC2F02] hover:to-[#FF6B00] text-white px-4 sm:px-5 py-2.5 rounded-full font-bold shadow-md shadow-orange-500/25 transition-all hover:-translate-y-0.5 text-xs sm:text-sm"
            >
              <PlayStoreIcon className="w-3.5 h-3.5" />
              <span>Get App</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#F2D3A8] bg-white text-[#240B03]"
            >
              {menuOpen ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-[#F2D3A8] bg-[#FFF8EE] px-5 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-[#240B03] hover:bg-orange-100/70 hover:text-[#E85D04]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-[#9A3412] text-sm font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        )}
      </header>
    </>
  );
}
