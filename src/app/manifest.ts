import type { MetadataRoute } from 'next';
import { BRAND_NAME } from '@/lib/company';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_NAME} — Verified Pandits & Daily Puja Flowers`,
    short_name: BRAND_NAME,
    description:
      'Book 100% verified Vedic Pandits with Razorpay PIN escrow, subscribe to 6:00 AM – 8:00 AM daily puja flowers, and schedule free Eco Nirmalaya pickup.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF8EE',
    theme_color: '#D85208',
    icons: [
      {
        src: '/favicon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '1024x1024',
        type: 'image/png',
      },
    ],
  };
}
