import { notFound } from 'next/navigation';
import JournalApp from '../../../../src/components/JournalApp.jsx';
import { getJournalData, getLanguageCodes, isSupportedLanguage } from '../../../../src/journal.js';
import { absoluteUrl, SITE_NAME, SOCIAL_IMAGE } from '../../../../src/site.js';

export function generateStaticParams() {
  return getLanguageCodes().map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isSupportedLanguage(lang)) {
    return {};
  }
  const data = getJournalData(lang);
  return {
    alternates: {
      canonical: absoluteUrl(`/${lang}/about`),
      languages: Object.fromEntries([
        ...getLanguageCodes().map((code) => [code, absoluteUrl(`/${code}/about`)]),
        ['x-default', absoluteUrl('/ko/about')],
      ]),
    },
    title: SITE_NAME,
    description: data.copy.subtitle,
    openGraph: {
      description: data.copy.subtitle,
      images: [SOCIAL_IMAGE],
      siteName: SITE_NAME,
      title: SITE_NAME,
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

function getOverviewData(lang) {
  const data = getJournalData(lang, undefined, { includeOverview: true });
  return {
    ...data,
    activeDate: null,
    activeIndex: -1,
    entries: [],
    nextDate: null,
    previousDate: null,
    tags: [],
    view: 'overview',
  };
}
