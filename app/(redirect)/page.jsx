import { cache } from 'react';
import JournalApp from '../../src/components/JournalApp.jsx';
import {
  getHomeData,
  getLanguageCodes,
  LANGUAGES,
} from '../../src/journal.js';
import { getRequestLanguage } from '../../src/request-language.js';
import {
  buildHomeMetadata,
  buildWebsiteStructuredData,
} from '../../src/site.js';

export const dynamic = 'force-dynamic';

const getRequestHomeData = cache(async () => {
  const language = await getRequestLanguage();
  return getHomeData(language);
});

export async function generateMetadata() {
  const data = await getRequestHomeData();
  return buildHomeMetadata({
    canonicalPath: '/',
    data,
    languageCodes: getLanguageCodes(),
    xDefaultPath: '/',
  });
}

export default async function HomePage() {
  const data = await getRequestHomeData();
  const structuredData = buildWebsiteStructuredData(LANGUAGES);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <JournalApp data={data} />
    </>
  );
}

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
