import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (site.url || process.env.URL || '').replace(/\/$/, '');
  return url ? [{ url: `${url}/`, images: [`${url}/joseph-lanji-simbeye.jpg`] }] : [];
}
