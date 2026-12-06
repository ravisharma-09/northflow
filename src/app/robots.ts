import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // /_next/ must stay crawlable so Google can render CSS and JS.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admin/', '/login/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
