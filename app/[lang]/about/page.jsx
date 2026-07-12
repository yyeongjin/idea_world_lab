import { notFound } from 'next/navigation';
import JournalApp from '../../../src/components/JournalApp.jsx';
import { getJournalData, getLanguageCodes, isSupportedLanguage } from '../../../src/journal.js';

export function generateStaticParams() {
  return getLanguageCodes().map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isSupportedLanguage(lang)) {
    return {};
  }
  return {
    title: 'idea_world_lab',
    description: 'Idea World Lab',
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
  const data = getJournalData(lang);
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
