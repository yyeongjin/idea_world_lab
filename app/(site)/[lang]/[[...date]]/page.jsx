import { notFound } from 'next/navigation';
import JournalApp from '../../../../src/components/JournalApp.jsx';
import {
  getDateDescription,
  getCollectionStructuredData,
  getDefaultDate,
  getEntryData,
  getEntryPages,
  getHomeData,
  getJournalData,
  getLanguageCodes,
  getTopicData,
  getTopicPages,
  isSupportedLanguage,
  LANGUAGES,
} from '../../../../src/journal.js';
import {
  absoluteUrl,
  buildEntryPageTitle,
  SITE_NAME,
  SOCIAL_IMAGE,
  SOCIAL_IMAGE_URL,
  withDefaultLanguage,
} from '../../../../src/site.js';

export function generateStaticParams() {
  return getLanguageCodes().flatMap((lang) => {
    const data = getJournalData(lang);
    const homeParam = { lang, date: [] };
    const dateParams = data.dates.map((date) => ({ lang, date: [date.date] }));
    const topicParams = getTopicPages(lang).map((topic) => ({
      lang,
      date: ['topics', topic.category],
    }));
    const entryParams = getEntryPages(lang).map((entry) => ({
      lang,
      date: [entry.date, entry.slug],
    }));

    return [homeParam, ...dateParams, ...topicParams, ...entryParams];
  });
}

export async function generateMetadata({ params }) {
  const { lang, date } = await params;
  if (!isSupportedLanguage(lang)) {
    return {};
  }
  const segments = normalizeDateSegments(date);

  if (segments.length === 0) {
    const data = getHomeData(lang);
    const description = data.homeEntries[0]?.excerpt || data.copy.subtitle;
    const title = `${SITE_NAME} | ${data.copy.journal}`;
    return {
      alternates: {
        canonical: absoluteUrl(`/${lang}`),
        languages: homeLanguageAlternates(),
      },
      description,
      openGraph: socialMetadata({
        description,
        lang,
        title,
        url: `/${lang}`,
      }),
      title,
      twitter: {
        card: 'summary_large_image',
        description,
        images: [SOCIAL_IMAGE_URL],
        title,
      },
    };
  }

  const activeDate = segments[0] || getDefaultDate(lang);

  if (segments[0] === 'topics') {
    if (segments.length !== 2) {
      return {};
    }
    const topicData = getTopicData(lang, segments[1]);
    if (!topicData) {
      return {};
    }
    const description = topicDescription(topicData);
    return {
      alternates: {
        canonical: absoluteUrl(`/${lang}/topics/${topicData.activeTopic.category}`),
        languages: topicLanguageAlternates(topicData.activeTopic.category),
      },
      description,
      openGraph: socialMetadata({
        description,
        lang,
        title: topicData.activeTopic.label,
        url: `/${lang}/topics/${topicData.activeTopic.category}`,
      }),
      title: `${topicData.activeTopic.label} | ${SITE_NAME}`,
      twitter: {
        card: 'summary_large_image',
        description,
        images: [SOCIAL_IMAGE_URL],
        title: `${topicData.activeTopic.label} | ${SITE_NAME}`,
      },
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
    const title = buildEntryPageTitle(entryData.currentEntry);
    return {
      alternates: {
        canonical: absoluteUrl(entryData.currentEntry.href),
        languages: languageAlternates(entryData.entryAlternates),
      },
      description: entryData.currentEntry.excerpt,
      openGraph: {
        description: entryData.currentEntry.excerpt,
        images: [SOCIAL_IMAGE],
        locale: languageLocale(lang),
        publishedTime: entryData.currentEntry.date,
        siteName: SITE_NAME,
        title,
        type: 'article',
        url: absoluteUrl(entryData.currentEntry.href),
      },
      title,
      twitter: {
        card: 'summary_large_image',
        description: entryData.currentEntry.excerpt,
        images: [SOCIAL_IMAGE_URL],
        title,
      },
    };
  }

  const data = getJournalData(lang, activeDate);
  if (!data.activeDate) {
    return {
      title: SITE_NAME,
      description: data.copy.subtitle,
    };
  }
  const description = getDateDescription(data);
  const title = `${data.activeDate.fullLabel} | ${SITE_NAME}`;
  return {
    alternates: {
      canonical: absoluteUrl(`/${lang}/${data.activeDate.date}`),
      languages: dateLanguageAlternates(data.activeDate.date),
    },
    description,
    openGraph: socialMetadata({
      description,
      lang,
      title,
      url: `/${lang}/${data.activeDate.date}`,
    }),
    robots: {
      follow: true,
      index: false,
    },
    title,
    twitter: {
      card: 'summary_large_image',
      description,
      images: [SOCIAL_IMAGE_URL],
      title,
    },
  };
}

export default async function JournalPage({ params }) {
  const { lang, date } = await params;
  if (!isSupportedLanguage(lang)) {
    notFound();
  }

  const segments = normalizeDateSegments(date);

  if (segments.length === 0) {
    return <JournalPageContent data={getHomeData(lang)} />;
  }

  if (segments[0] === 'topics') {
    if (segments.length !== 2) {
      notFound();
    }
    const topicData = getTopicData(lang, segments[1]);
    if (!topicData) {
      notFound();
    }
    const description = topicDescription(topicData);
    topicData.structuredData = getCollectionStructuredData({
      description,
      entries: topicData.topicEntries,
      lang,
      title: topicData.activeTopic.label,
      url: `/${lang}/topics/${topicData.activeTopic.category}`,
    });
    return <JournalPageContent data={topicData} />;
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
    return <JournalPageContent data={entryData} />;
  }

  const data = getJournalData(lang, activeDate, { renderEntries: true });

  if (!data.activeDate || (segments[0] && data.activeDate.date !== activeDate)) {
    notFound();
  }

  const description = getDateDescription(data);
  data.structuredData = getCollectionStructuredData({
    description,
    entries: data.entries,
    lang,
    title: data.activeDate.fullLabel,
    url: `/${lang}/${data.activeDate.date}`,
  });

  return <JournalPageContent data={data} />;
}

function JournalPageContent({ data }) {
  return (
    <>
      {data.structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(data.structuredData) }}
        />
      ) : null}
      <JournalApp data={data} />
    </>
  );
}

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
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
  const languages = Object.fromEntries(
    Object.entries(alternates).map(([code, href]) => [code, absoluteUrl(href)]),
  );
  return withDefaultLanguage(languages);
}

function homeLanguageAlternates() {
  const languages = Object.fromEntries(
    getLanguageCodes().map((code) => [code, absoluteUrl(`/${code}`)]),
  );
  return withDefaultLanguage(languages);
}

function dateLanguageAlternates(date) {
  const languages = Object.fromEntries(
    getLanguageCodes()
      .map((code) => {
        const data = getJournalData(code, date);
        return data.activeDate?.date === date ? [code, absoluteUrl(`/${code}/${date}`)] : null;
      })
      .filter(Boolean),
  );
  return withDefaultLanguage(languages);
}

function topicLanguageAlternates(category) {
  const languages = Object.fromEntries(
    getLanguageCodes()
      .map((code) =>
        getTopicData(code, category) ? [code, absoluteUrl(`/${code}/topics/${category}`)] : null,
      )
      .filter(Boolean),
  );
  return withDefaultLanguage(languages);
}

function languageLocale(lang) {
  return LANGUAGES.find((language) => language.code === lang)?.locale || lang;
}

function topicDescription(topicData) {
  const entryTitles = topicData.topicEntries.slice(0, 3).map((entry) => entry.title);
  return entryTitles.length
    ? entryTitles.join(' · ')
    : `${topicData.activeTopic.label} | ${SITE_NAME}`;
}

function socialMetadata({ description, lang, title, url }) {
  return {
    description,
    images: [SOCIAL_IMAGE],
    locale: languageLocale(lang),
    siteName: SITE_NAME,
    title,
    type: 'website',
    url: absoluteUrl(url),
  };
}
