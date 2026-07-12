import { notFound } from 'next/navigation';
import JournalApp from '../../../../src/components/JournalApp.jsx';
import { getLanguageCodes, getLicenseData, isSupportedLanguage } from '../../../../src/journal.js';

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
    title: `${data.copy.license} | idea_world_lab`,
    description: 'Idea World Lab license terms.',
  };
}

export default async function LicensePage({ params }) {
  const { lang } = await params;
  if (!isSupportedLanguage(lang)) {
    notFound();
  }

  return <JournalApp data={getLicenseData(lang)} />;
}
