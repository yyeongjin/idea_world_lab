import { absoluteUrl, SITE_ORIGIN } from '../src/site.js';

export default function robots() {
  return {
    host: SITE_ORIGIN,
    rules: {
      allow: '/',
      userAgent: '*',
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
