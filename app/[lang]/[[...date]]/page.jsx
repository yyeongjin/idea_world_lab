import { notFound, redirect } from 'next/navigation';
import JournalApp from '../../../src/components/JournalApp.jsx';
import {
  getDefaultDate,
  getJournalData,
  getLanguageCodes,
  isSupportedLanguage,
} from '../../../src/journal.js';

export function generateStaticParams() {
  return getLanguageCodes().flatMap((lang) => {
    const data = getJournalData(lang);
    return data.dates.map((date) => ({ lang, date: [date.date] }));
  });
}

export async function generateMetadata({ params }) {
  const { lang, date } = await params;
  if (!isSupportedLanguage(lang)) {
    return {};
  }
  const activeDate = date?.[0] || getDefaultDate(lang);
  const data = getJournalData(lang, activeDate);
  if (!data.activeDate) {
    return {
      title: 'idea_world_lab',
      description: data.copy.subtitle,
    };
  }
  return {
    title: `${data.activeDate.fullLabel} | idea_world_lab`,
    description: data.copy.subtitle,
  };
}

export default async function JournalPage({ params }) {
  const { lang, date } = await params;
  if (!isSupportedLanguage(lang)) {
    notFound();
  }

  const activeDate = date?.[0] || getDefaultDate(lang);
  const data = getJournalData(lang, activeDate);

  if (!data.activeDate || (date?.[0] && data.activeDate.date !== activeDate)) {
    notFound();
  }

  if (!date?.[0]) {
    redirect(`/${lang}/${data.activeDate.date}`);
  }

  return <JournalApp data={data} />;
}
