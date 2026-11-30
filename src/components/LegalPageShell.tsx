import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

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

      <section className="relative overflow-hidden bg-gradient-to-br from-[#240B03] via-[#3A1204] to-[#5E1E04] text-white py-14 px-6 border-b border-[#FFD166]/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#FF6B00]/20 blur-3xl"
        />
        <div className="max-w-4xl mx-auto relative">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD166] hover:text-white mb-5 transition-colors"
          >
            <span>&larr;</span>
            <span>Back to Mits Sadhana Home</span>
          </Link>
          <div className="block w-fit bg-[#FF6B00]/20 border border-[#FFD166]/45 text-[#FFD166] text-[11px] font-bold uppercase tracking-[0.16em] px-3.5 py-1 rounded-full mb-4">
            {badge}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            {title}
          </h1>
          <p className="text-amber-100/85 text-sm sm:text-base max-w-2xl">{subtitle}</p>
          {updatedLabel && (
            <p className="mt-4 font-mono text-xs text-[#FFD166]">{updatedLabel}</p>
          )}
        </div>
      </section>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-6 -mt-6 mb-16 relative z-10">
        <div className="bg-white rounded-3xl p-7 sm:p-11 border border-[#F2D3A8] shadow-lg shadow-orange-950/5">
          {children}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
