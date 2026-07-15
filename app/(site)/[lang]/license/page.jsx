import { notFound } from 'next/navigation';
import JournalApp from '../../../../src/components/JournalApp.jsx';
import { getLanguageCodes, getLicenseData, isSupportedLanguage } from '../../../../src/journal.js';
import { absoluteUrl, SITE_NAME, SOCIAL_IMAGE } from '../../../../src/site.js';

export function generateStaticParams() {
  return getLanguageCodes().map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isSupportedLanguage(lang)) {
    return {};
  }
  const data = getLicenseData(lang);
  return {
    alternates: {
      canonical: absoluteUrl(`/${lang}/license`),
      languages: Object.fromEntries([
        ...getLanguageCodes().map((code) => [code, absoluteUrl(`/${code}/license`)]),
        ['x-default', absoluteUrl('/ko/license')],
      ]),
    },
    title: `${data.copy.license} | ${SITE_NAME}`,
    description: 'Idea World Lab license terms.',
    openGraph: {
      description: 'Idea World Lab license terms.',
      images: [SOCIAL_IMAGE],
      siteName: SITE_NAME,
      title: `${data.copy.license} | ${SITE_NAME}`,
      type: 'website',
      url: absoluteUrl(`/${lang}/license`),
    },
  };
}

export default async function LicensePage({ params }) {
  const { lang } = await params;
  if (!isSupportedLanguage(lang)) {
    notFound();
  }

  return <JournalApp data={getLicenseData(lang)} />;
}
