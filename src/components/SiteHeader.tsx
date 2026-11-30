'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PLAY_STORE_URL, WHATSAPP_URL } from '@/lib/company';
import { PlayStoreIcon, WhatsAppIcon } from '@/components/Icons';

const NAV_LINKS = [
  { href: '/#services', label: 'Services' },
  { href: '/#plans', label: 'Flower Plans' },
  { href: '/#features', label: 'Why Mits Sadhana' },
  { href: '/#founders', label: 'Co-Founders' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-[#091E15] text-[#F6E3B4] text-xs font-medium py-2 px-4 text-center border-b border-[#D4A843]/25">
        <span className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]" />
          <span>Fresh Puja Flowers Delivered Before 6:00 AM • 100% Verified Vedic Pandits</span>
        </span>
      </div>

      <header className="sticky top-0 z-50 bg-[#FFFBF5]/90 backdrop-blur-md border-b border-[#EADBC8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#D4A843]/50 shadow-sm bg-[#091E15] shrink-0">
              <Image
                src="/icon.png"
                alt="Mits Sadhana Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#091E15] group-hover:text-[#D95D00] transition-colors block leading-none">
                Mits Sadhana
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A6B2F] mt-1 block leading-none">
                Est. 2026 • Sacred Portal
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#3B3026]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#D95D00] transition-colors py-1"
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
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#115E3B] bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] px-3.5 py-2.5 rounded-full transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E85D04] to-[#F48C06] hover:from-[#DC2F02] hover:to-[#E85D04] text-white px-4 sm:px-5 py-2.5 rounded-full font-semibold shadow-sm shadow-orange-500/20 transition-all text-xs sm:text-sm"
            >
              <PlayStoreIcon className="w-3.5 h-3.5" />
              <span>Get App</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#EADBC8] bg-white text-[#091E15]"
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
          <div className="lg:hidden border-t border-[#EADBC8] bg-[#FFFBF5] px-5 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-[#1B1612] hover:bg-orange-50 hover:text-[#D95D00]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#115E3B] text-sm font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        )}
      </header>
    </>
  );
}
