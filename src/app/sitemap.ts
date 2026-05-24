import type { MetadataRoute } from 'next';

const SITE = 'https://www.dramritkoirala.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/expertise',
    '/achievements',
    '/publications',
    '/media',
    '/patient-education',
    '/contact',
  ];

  return routes.map((r) => ({
    url: `${SITE}${r}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: r === '' ? 1 : 0.8,
  }));
}
