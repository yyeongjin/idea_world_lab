import { headers } from 'next/headers';
import JournalApp from '../../src/components/JournalApp.jsx';
import {
  getLanguageCodes,
  getOverviewData,
  getOverviewDescription,
  LANGUAGES,
} from '../../src/journal.js';
import { selectPreferredLanguage } from '../../src/locale.js';
import {
  absoluteUrl,
  buildWebsiteStructuredData,
  SITE_NAME,
  SOCIAL_IMAGE,
} from '../../src/site.js';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const language = await preferredLanguage();
  const data = getOverviewData(language);
  const description = getOverviewDescription(language);
  const title = `${SITE_NAME} | ${data.copy.journal}`;

  return {
    alternates: {
      canonical: absoluteUrl('/'),
      languages: Object.fromEntries([
        ...getLanguageCodes().map((code) => [code, absoluteUrl(`/${code}/about`)]),
        ['x-default', absoluteUrl('/')],
      ]),
    },
    description,
    openGraph: {
      description,
      images: [SOCIAL_IMAGE],
      siteName: SITE_NAME,
      title,
      type: 'website',
      url: absoluteUrl('/'),
    },
    title,
  };
}

export default async function HomePage() {
  const language = await preferredLanguage();
  const structuredData = buildWebsiteStructuredData(LANGUAGES);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <JournalApp data={getOverviewData(language)} />
    </>
  );
}

async function preferredLanguage() {
  const acceptLanguage = (await headers()).get('accept-language');
  return selectPreferredLanguage(acceptLanguage, LANGUAGES);
}

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
