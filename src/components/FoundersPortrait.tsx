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
      className={`overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-lg ${className}`.trim()}
    >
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
      <figcaption className="px-6 py-3.5 text-center text-xs sm:text-sm font-medium text-gray-600 bg-orange-50/70 border-t border-orange-100">
        {FOUNDERS_IMAGE.caption}
      </figcaption>
    </figure>
  );
}
