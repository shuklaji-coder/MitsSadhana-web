import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { SacredEmbers } from '@/components/SacredEmbers';

interface LegalPageShellProps {
  badge: string;
  title: string;
  subtitle: string;
  updatedLabel?: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  badge,
  title,
  subtitle,
  updatedLabel,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] text-[#1F0E04]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#7D2703] via-[#B84205] to-[#D95409] text-white py-14 px-6 border-b border-[#FFD166]/45">
        <SacredEmbers />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-diya-pulse absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#FF6B00]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-orbit-slow absolute -right-28 -bottom-28 w-72 h-72 rounded-full border border-dashed border-[#FFD166]/20"
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <Link
            href="/"
            className="animate-hero-enter group inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD166] hover:text-white mb-5 transition-colors"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">&larr;</span>
            <span>Back to Mits Sadhana Home</span>
          </Link>
          <div className="animate-hero-enter animate-hero-delay-1 block w-fit bg-[#FF6B00]/20 border border-[#FFD166]/45 text-[#FFD166] text-[11px] font-bold uppercase tracking-[0.16em] px-3.5 py-1 rounded-full mb-4">
            {badge}
          </div>
          <h1 className="animate-hero-enter animate-hero-delay-2 font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            {title}
          </h1>
          <p className="animate-hero-enter animate-hero-delay-3 text-amber-100/85 text-sm sm:text-base max-w-2xl">{subtitle}</p>
          {updatedLabel && (
            <p className="animate-hero-enter animate-hero-delay-3 mt-4 font-mono text-xs text-[#FFD166]">{updatedLabel}</p>
          )}
        </div>
      </section>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-6 -mt-6 mb-16 relative z-10">
        <RevealOnScroll direction="up">
          <div className="bg-white rounded-3xl p-7 sm:p-11 border border-[#F2D3A8] shadow-lg shadow-orange-950/5">
            {children}
          </div>
        </RevealOnScroll>
      </main>

      <SiteFooter />
    </div>
  );
}
