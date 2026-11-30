import Image from 'next/image';
import { FOUNDERS_IMAGE } from '@/lib/company';
import { TiltCard3D } from '@/components/TiltCard3D';

interface FoundersPortraitProps {
  priority?: boolean;
  className?: string;
}

/** Shared official portrait of the Mits Sadhana co-founders inside a 3D Saffron & Temple Gold frame. */
export function FoundersPortrait({ priority = false, className = '' }: FoundersPortraitProps) {
  return (
    <TiltCard3D glowVariant="dark" maxTilt={4} className="rounded-[2rem]">
      <figure
        className={`overflow-hidden rounded-[2rem] border border-[#FFD166]/55 bg-[#240B03] shadow-2xl shadow-[#FF6B00]/15 ${className}`.trim()}
      >
        <div className="p-2 sm:p-3 bg-gradient-to-br from-[#FFD166]/35 via-[#3B1304] to-[#FF6B00]/35">
          <div className="overflow-hidden rounded-2xl border border-[#FFD166]/25">
            <Image
              src={FOUNDERS_IMAGE.src}
              alt={FOUNDERS_IMAGE.alt}
              title={FOUNDERS_IMAGE.alt}
              width={FOUNDERS_IMAGE.width}
              height={FOUNDERS_IMAGE.height}
              priority={priority}
              sizes="(max-width: 768px) 100vw, 960px"
              className="w-full h-auto block object-cover"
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
