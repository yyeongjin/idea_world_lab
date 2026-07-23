import { notFound } from 'next/navigation';
import JournalApp from '../../../../src/components/JournalApp.jsx';
import {
  getLanguageCodes,
  getOverviewData,
  getOverviewDescription,
  isSupportedLanguage,
} from '../../../../src/journal.js';
import { absoluteUrl, SITE_NAME, SOCIAL_IMAGE, withDefaultLanguage } from '../../../../src/site.js';

export function generateStaticParams() {
  return getLanguageCodes().map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isSupportedLanguage(lang)) {
    return {};
  }
  const data = getOverviewData(lang);
  const description = getOverviewDescription(lang);
  const title = `${SITE_NAME} | ${data.copy.overview}`;
  return {
    alternates: {
      canonical: absoluteUrl(`/${lang}/about`),
      languages: withDefaultLanguage(
        Object.fromEntries(getLanguageCodes().map((code) => [code, absoluteUrl(`/${code}/about`)])),
      ),
    },
    title,
    description,
    openGraph: {
      description,
      images: [SOCIAL_IMAGE],
      siteName: SITE_NAME,
      title,
      type: 'website',
      url: absoluteUrl(`/${lang}/about`),
    },
  };
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  if (!isSupportedLanguage(lang)) {
    notFound();
  }

  return <JournalApp data={getOverviewData(lang)} />;
}
