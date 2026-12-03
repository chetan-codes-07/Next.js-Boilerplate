import type { MetadataRoute } from 'next';
import { getBaseUrl } from '@/utils/Helpers';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const routes = ['', '/about', '/portfolio'];
  const portfolioRoutes = Array.from({ length: 6 }, (_, i) => `/portfolio/${i}`);

  return [...routes, ...portfolioRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
