import { notFound } from 'next/navigation';
import { buildLanguageRss, getPublishedLanguageCodes } from '../../../../src/discovery.js';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return getPublishedLanguageCodes().map((lang) => ({ lang }));
}

export async function GET(_request, { params }) {
  const { lang } = await params;
  const feed = buildLanguageRss(lang);
  if (!feed) {
    notFound();
  }

  return new Response(feed, {
    headers: {
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
    },
  });
}
