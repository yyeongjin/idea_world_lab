import JournalApp from '../../src/components/JournalApp.jsx';
import {
  getHomeData,
  getLanguageCodes,
  LANGUAGES,
} from '../../src/journal.js';
import { getRequestLanguage } from '../../src/request-language.js';
import {
  absoluteUrl,
  buildWebsiteStructuredData,
  SITE_NAME,
  SOCIAL_IMAGE,
} from '../../src/site.js';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const language = await getRequestLanguage();
  const data = getHomeData(language);
  const description = data.homeEntries[0]?.excerpt || data.copy.subtitle;
  const title = `${SITE_NAME} | ${data.copy.journal}`;

  return {
    alternates: {
      canonical: absoluteUrl('/'),
      languages: Object.fromEntries([
        ...getLanguageCodes().map((code) => [code, absoluteUrl(`/${code}`)]),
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
  const language = await getRequestLanguage();
  const structuredData = buildWebsiteStructuredData(LANGUAGES);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <JournalApp data={getHomeData(language)} />
    </>
  );
}

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
