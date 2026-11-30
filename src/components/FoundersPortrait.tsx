import Image from 'next/image';
import { FOUNDERS_IMAGE } from '@/lib/company';

interface FoundersPortraitProps {
  priority?: boolean;
  className?: string;
}

/** Shared official portrait of the Mits Sadhana co-founders for consistent SEO markup and alt/caption metadata. */
export function FoundersPortrait({ priority = false, className = '' }: FoundersPortraitProps) {
  return (
    <figure
      className={`overflow-hidden rounded-3xl border border-[#D4A843]/45 bg-[#091E15] shadow-2xl shadow-[#091E15]/15 ${className}`.trim()}
    >
      <div className="p-2 sm:p-2.5 bg-gradient-to-br from-[#D4A843]/25 via-[#0B2318] to-[#D4A843]/25">
        <div className="overflow-hidden rounded-2xl">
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
      <figcaption className="px-6 py-3.5 text-center text-xs sm:text-sm font-medium text-[#F6E3B4] bg-[#091E15] border-t border-[#D4A843]/25">
        {FOUNDERS_IMAGE.caption}
      </figcaption>
    </figure>
  );
}
