import { notFound } from 'next/navigation';
import { getEntryContentData, isSupportedLanguage } from '../../../../../../../src/journal.js';

export async function GET(_request, context) {
  const { date, id, lang } = await context.params;
  if (!isSupportedLanguage(lang)) {
    notFound();
  }

  const entry = getEntryContentData(lang, date, id);
  if (!entry) {
    notFound();
  }

  return Response.json(entry, {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
