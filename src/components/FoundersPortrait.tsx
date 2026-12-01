import Image from 'next/image';
import { CO_FOUNDERS, FOUNDERS_IMAGE } from '@/lib/company';
import { TiltCard3D } from '@/components/TiltCard3D';
import { RevealOnScroll } from '@/components/RevealOnScroll';

interface FoundersPortraitProps {
  priority?: boolean;
  className?: string;
}

/** Shared official portrait of the Mits Sadhana co-founders inside a 3D Saffron & Temple Gold frame. */
export function FoundersPortrait({ priority = false, className = '' }: FoundersPortraitProps) {
  return (
    <TiltCard3D glowVariant="dark" maxTilt={4} className="rounded-[2rem]">
      <figure
        className={`group animate-temple-glow overflow-hidden rounded-[2rem] border border-[#FFD166]/55 bg-[#240B03] shadow-2xl shadow-[#FF6B00]/15 ${className}`.trim()}
      >
        <div className="p-2 sm:p-3 bg-gradient-to-br from-[#FFD166]/35 via-[#3B1304] to-[#FF6B00]/35">
          <div className="relative overflow-hidden rounded-2xl border border-[#FFD166]/25">
            <Image
              src={FOUNDERS_IMAGE.src}
              alt={FOUNDERS_IMAGE.alt}
              title={FOUNDERS_IMAGE.alt}
              width={FOUNDERS_IMAGE.width}
              height={FOUNDERS_IMAGE.height}
              priority={priority}
              sizes="(max-width: 768px) 100vw, 960px"
              className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
            />
          </div>
        </div>
        <figcaption className="px-6 py-4 text-center text-xs sm:text-sm font-medium text-[#FFD166] bg-[#1E0802] border-t border-[#FFD166]/25">
          {FOUNDERS_IMAGE.caption}
        </figcaption>
      </figure>
    </TiltCard3D>
  );
}

/** Shared 3-column detail cards matching left, center, and right co-founders in the official portrait. */
export function CoFoundersGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {CO_FOUNDERS.map((founder, idx) => (
        <RevealOnScroll
          key={founder.name}
          delayMs={idx * 100}
          direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
          className="h-full"
        >
          <TiltCard3D glowVariant="light" maxTilt={8} className="h-full rounded-3xl">
            <article className="group h-full bg-white rounded-3xl p-7 sm:p-8 border border-[#F2D3A8] hover:border-[#FF8C1A]/70 shadow-xs text-center flex flex-col justify-between transition-colors duration-300">
              <div>
                <div className="flex items-center justify-center mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A4208] bg-[#FFF4E0] border border-[#F2D3A8] px-3 py-1 rounded-full">
                    {founder.positionLabel}
                  </span>
                </div>

                <div className="w-15 h-15 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#B45309] border border-[#FFD166]/60 text-white font-serif font-bold text-lg flex items-center justify-center mx-auto mb-5 shadow-md shadow-orange-500/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-orange-500/35">
                  {founder.initials}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#240B03] group-hover:text-[#C2410C] transition-colors">
                  {founder.name}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04] mt-1">
                  {founder.role}
                </p>
                <p className="text-xs font-semibold text-[#9A4208] mt-1 mb-3">
                  {founder.roleBadge}
                </p>
                <p className="text-sm text-[#5E3A22] leading-relaxed">{founder.summary}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F2D3A8]/60">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {founder.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="text-[11px] font-semibold text-[#7C2D12] bg-[#FFF8EE] border border-[#F2D3A8] px-2.5 py-1 rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="mt-4 mx-auto h-0.5 w-0 group-hover:w-16 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFD166] transition-all duration-500"
                />
              </div>
            </article>
          </TiltCard3D>
        </RevealOnScroll>
      ))}
    </div>
  );
}
