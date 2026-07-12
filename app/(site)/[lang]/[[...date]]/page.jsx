import { notFound, redirect } from 'next/navigation';
import JournalApp from '../../../../src/components/JournalApp.jsx';
import {
  getDateDescription,
  getDefaultDate,
  getEntryData,
  getEntryPages,
  getJournalData,
  getLanguageCodes,
  getTopicData,
  getTopicPages,
  isSupportedLanguage,
} from '../../../../src/journal.js';

const SITE_URL = 'https://ideaworldlab.vercel.app';

export function generateStaticParams() {
  return getLanguageCodes().flatMap((lang) => {
    const data = getJournalData(lang);
    const dateParams = data.dates.map((date) => ({ lang, date: [date.date] }));
    const topicParams = getTopicPages(lang).map((topic) => ({
      lang,
      date: ['topics', topic.category],
    }));
    const entryParams = getEntryPages(lang).map((entry) => ({
      lang,
      date: [entry.date, entry.slug],
    }));

    return [...dateParams, ...topicParams, ...entryParams];
  });
}

export async function generateMetadata({ params }) {
  const { lang, date } = await params;
  if (!isSupportedLanguage(lang)) {
    return {};
  }
  const segments = normalizeDateSegments(date);
  const activeDate = segments[0] || getDefaultDate(lang);

  if (segments[0] === 'topics') {
    if (segments.length !== 2) {
      return {};
    }
    const topicData = getTopicData(lang, segments[1]);
    if (!topicData) {
      return {};
    }
    return {
      alternates: {
        canonical: absoluteUrl(`/${lang}/topics/${topicData.activeTopic.category}`),
      },
      description: `${topicData.activeTopic.label} ${topicData.activeTopic.count} entries`,
      title: `${topicData.activeTopic.label} | idea_world_lab`,
    };
  }

  if (segments.length > 1) {
    if (segments.length !== 2) {
      return {};
    }
    const entryData = getEntryData(lang, segments[0], segments[1]);
    if (!entryData) {
      return {};
    }
    return {
      alternates: {
        canonical: absoluteUrl(entryData.currentEntry.href),
        languages: languageAlternates(entryData.entryAlternates),
      },
      description: entryData.currentEntry.excerpt,
      openGraph: {
        description: entryData.currentEntry.excerpt,
        title: `${entryData.currentEntry.title} | idea_world_lab`,
        type: 'article',
        url: absoluteUrl(entryData.currentEntry.href),
      },
      title: `${entryData.currentEntry.title} | idea_world_lab`,
    };
  }

  const data = getJournalData(lang, activeDate, { renderEntries: true });
  if (!data.activeDate) {
    return {
      title: 'idea_world_lab',
      description: data.copy.subtitle,
    };
  }
  return {
    alternates: {
      canonical: absoluteUrl(`/${lang}/${data.activeDate.date}`),
      languages: Object.fromEntries(
        getLanguageCodes().map((code) => [code, absoluteUrl(`/${code}/${data.activeDate.date}`)]),
      ),
    },
    description: getDateDescription(data),
    title: `${data.activeDate.fullLabel} | idea_world_lab`,
  };
}

export default async function JournalPage({ params }) {
  const { lang, date } = await params;
  if (!isSupportedLanguage(lang)) {
    notFound();
  }

  const segments = normalizeDateSegments(date);

  if (segments[0] === 'topics') {
    if (segments.length !== 2) {
      notFound();
    }
    const topicData = getTopicData(lang, segments[1]);
    if (!topicData) {
      notFound();
    }
    return <JournalApp data={topicData} />;
  }

  const activeDate = segments[0] || getDefaultDate(lang);

  if (segments.length > 1) {
    if (segments.length !== 2) {
      notFound();
    }
    const entryData = getEntryData(lang, segments[0], segments[1]);
    if (!entryData) {
      notFound();
    }
    return <JournalApp data={entryData} />;
  }

  const data = getJournalData(lang, activeDate);

  if (!data.activeDate || (segments[0] && data.activeDate.date !== activeDate)) {
    notFound();
  }

  if (!segments[0]) {
    redirect(`/${lang}/${data.activeDate.date}`);
  }

  return <JournalApp data={data} />;
}

function absoluteUrl(path) {
  return new URL(path, SITE_URL).toString();
}

function normalizeDateSegments(date) {
  if (Array.isArray(date)) {
    return date.map(decodeSegment);
  }
  if (typeof date === 'string') {
    return date.split('/').filter(Boolean).map(decodeSegment);
  }
  return [];
}

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function languageAlternates(alternates) {
  return Object.fromEntries(
    Object.entries(alternates).map(([code, href]) => [code, absoluteUrl(href)]),
  );
}
