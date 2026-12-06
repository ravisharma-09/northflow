import { MetadataRoute } from 'next';
import { demoSites } from '@/data/demo-sites';
import { services, SHOW_GROVER_CASE_STUDY, SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  });

  return [
    page('', 1.0, 'weekly'),
    ...services.map((s) => page(`/${s.slug}`, 0.9)),
    page('/start', 0.8),
    page('/systems/automation', 0.6),
    page('/systems/dashboards', 0.6),
    ...(SHOW_GROVER_CASE_STUDY ? [page('/work/dr-namita-grover', 0.8)] : []),
    page('/demos', 0.7),
    ...demoSites.map((demo) => page(`/demos/${demo.slug}`, 0.5)),
  ];
}
