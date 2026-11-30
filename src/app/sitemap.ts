import type { MetadataRoute } from 'next';
import { FOUNDERS_IMAGE, SITE_URL } from '@/lib/company';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const foundersImageUrl = `${SITE_URL}${FOUNDERS_IMAGE.src}`;
  const routes: Array<{
    path: string;
    changeFrequency: 'weekly' | 'monthly' | 'yearly';
    priority: number;
    images?: string[];
  }> = [
    { path: '', changeFrequency: 'weekly', priority: 1.0, images: [foundersImageUrl] },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8, images: [foundersImageUrl] },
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
