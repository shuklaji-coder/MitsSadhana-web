'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import { PLAY_STORE_URL, WHATSAPP_URL } from '@/lib/company';
import { PlayStoreIcon, WhatsAppIcon } from '@/components/Icons';

const NAV_LINKS = [
  { href: '/#services', label: 'Services' },
  { href: '/#pandits', label: 'Pandit Ji' },
  { href: '/#plans', label: 'Flower Plans' },
  { href: '/#eco-pickup', label: 'Eco Pickup' },
  { href: '/#coverage', label: 'Service Areas' },
  { href: '/#founders', label: 'Co-Founders' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isScrolled = latest > 24;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  });

  return (
    <>
      <div className="bg-gradient-to-r from-[#B53D04] via-[#D85208] to-[#B53D04] text-[#FFFDF7] text-xs font-medium py-2 px-4 text-center border-b border-[#FFE8A3]/40 overflow-hidden">
        <motion.span
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2"
        >
          <motion.span
            animate={{ scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-[#FFD166] shadow-[0_0_8px_#FFD166]"
          />
          <span>Fresh Puja Flowers (6:00 AM – 8:00 AM) • 100% Verified Vedic Pandits</span>
        </motion.span>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#FFF8EE]/95 backdrop-blur-xl border-[#E9C28E] shadow-[0_10px_30px_rgba(36,11,3,0.08)]'
            : 'bg-[#FFF8EE]/85 backdrop-blur-lg border-[#F2D3A8]'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[3px] bg-[#F2D3A8]/35 overflow-hidden pointer-events-none"
        >
          <motion.div
            className="h-full w-full origin-left bg-gradient-to-r from-[#FF6B00] via-[#FFB703] to-[#FFD166] shadow-[0_0_12px_rgba(255,107,0,0.75)]"
            style={{ scaleX: smoothProgress }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
            <motion.div
              whileHover={{ scale: 1.08, rotate: 4 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className="w-10 h-10 rounded-xl overflow-hidden border border-[#FF8C1A]/60 shadow-sm shadow-orange-500/20 bg-[#240B03] shrink-0"
            >
              <Image
                src="/icon.png"
                alt="Mits Sadhana Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </motion.div>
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
                className="nav-link-animated hover:text-[#E85D04] transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] bg-orange-50 hover:bg-orange-100 border border-orange-200 px-3.5 py-2.5 rounded-full transition-colors hover:shadow-sm"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>WhatsApp</span>
            </motion.a>

            <motion.a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="btn-saffron-shine inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] via-[#F48C06] to-[#E85D04] hover:from-[#DC2F02] hover:to-[#FF6B00] text-white px-4 sm:px-5 py-2.5 rounded-full font-bold shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/35 text-xs sm:text-sm"
            >
              <PlayStoreIcon className="w-3.5 h-3.5" />
              <span>Get App</span>
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#F2D3A8] bg-white text-[#240B03] cursor-pointer"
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
            </motion.button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              key="mobile-nav-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-[#F2D3A8] bg-[#FFF8EE]"
            >
              <div className="px-5 py-4 space-y-1.5">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2.5 px-3 rounded-xl text-sm font-semibold text-[#240B03] hover:bg-orange-100/70 hover:text-[#E85D04] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.25 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-[#9A3412] text-sm font-semibold"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                  <span>Chat on WhatsApp</span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
