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
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#1B1612]">
      <SiteHeader />

      <section className="bg-gradient-to-b from-[#091E15] to-[#0E2B1E] text-white py-14 px-6 border-b border-[#D4A843]/30">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6E3B4] hover:text-white mb-5 transition-colors"
          >
            <span>&larr;</span>
            <span>Back to Mits Sadhana Home</span>
          </Link>
          <div className="inline-block bg-[#D4A843]/15 border border-[#D4A843]/40 text-[#F6E3B4] text-[11px] font-bold uppercase tracking-[0.16em] px-3.5 py-1 rounded-full mb-4 ml-4 sm:ml-0 sm:block sm:w-fit">
            {badge}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            {title}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base max-w-2xl">{subtitle}</p>
          {updatedLabel && (
            <p className="mt-4 font-mono text-xs text-[#D4A843]">{updatedLabel}</p>
          )}
        </div>
      </section>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-6 -mt-6 mb-16">
        <div className="bg-white rounded-3xl p-7 sm:p-11 border border-[#EADBC8] shadow-sm">
          {children}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
