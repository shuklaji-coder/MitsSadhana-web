import type { MetadataRoute } from 'next';
import { FOUNDERS_IMAGE, SITE_URL } from '@/lib/company';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const foundersImageUrl = `${SITE_URL}${FOUNDERS_IMAGE.src}`;
  const homeImages = [
    foundersImageUrl,
    `${SITE_URL}/images/eco/step-1-pickup.jpg`,
    `${SITE_URL}/images/eco/step-2-upcycle.jpg`,
    `${SITE_URL}/images/eco/step-3-karma.jpg`,
    `${SITE_URL}/images/pandits/pandit-1.png`,
    `${SITE_URL}/images/pandits/pandit-2.png`,
    `${SITE_URL}/images/pandits/pandit-3.png`,
    `${SITE_URL}/images/pandits/acharya-ghat.jpg`,
    `${SITE_URL}/og-image.png`,
  ];
  const routes: Array<{
    path: string;
    changeFrequency: 'weekly' | 'monthly' | 'yearly';
    priority: number;
    images?: string[];
  }> = [
    { path: '', changeFrequency: 'weekly', priority: 1.0, images: homeImages },
    { path: '/vasai-virar-mumbai', changeFrequency: 'weekly', priority: 0.9, images: homeImages.slice(0, 5) },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.85, images: [foundersImageUrl] },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.5 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.5 },
    { path: '/refund', changeFrequency: 'yearly', priority: 0.5 },
    { path: '/delete-account', changeFrequency: 'yearly', priority: 0.4 },
  ];

  const lastModified = new Date();
  return routes.map(({ path, changeFrequency, priority, images }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images ? { images } : {}),
  }));
}
