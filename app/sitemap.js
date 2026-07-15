import { getEntryPages, getJournalData, getLanguageCodes, getTopicPages } from '../src/journal.js';
import { absoluteUrl } from '../src/site.js';

export default function sitemap() {
  const languages = getLanguageCodes();
  const pagesByLanguage = Object.fromEntries(
    languages.map((lang) => [
      lang,
      {
        dates: getJournalData(lang).dates,
        entries: getEntryPages(lang),
        topics: getTopicPages(lang),
      },
    ]),
  );
  const urls = [];

  for (const lang of languages) {
    const pages = pagesByLanguage[lang];
    const latestDate = pages.dates[0]?.date;
    urls.push(
      sitemapEntry(`/${lang}/about`, {
        alternates: staticAlternates(languages, '/about'),
        changeFrequency: 'weekly',
        lastModified: latestDate,
        priority: 0.8,
      }),
    );
    urls.push(
      sitemapEntry(`/${lang}/license`, {
        alternates: staticAlternates(languages, '/license'),
        changeFrequency: 'monthly',
        priority: 0.5,
      }),
    );

    for (const date of pages.dates) {
      urls.push(
        sitemapEntry(`/${lang}/${date.date}`, {
          alternates: dateAlternates(languages, pagesByLanguage, date.date),
          changeFrequency: 'weekly',
          lastModified: date.date,
          priority: 0.7,
        }),
      );
    }

    for (const topic of pages.topics) {
      urls.push(
        sitemapEntry(topic.href, {
          alternates: topicAlternates(languages, pagesByLanguage, topic.category),
          changeFrequency: 'weekly',
          lastModified: topic.lastModified,
          priority: 0.7,
        }),
      );
    }

    for (const entry of pages.entries) {
      urls.push(
        sitemapEntry(entry.href, {
          alternates: entryAlternates(languages, pagesByLanguage, entry),
          changeFrequency: 'monthly',
          lastModified: entry.date,
          priority: 0.85,
        }),
      );
    }
  }

  return urls;
}

function sitemapEntry(path, { alternates, changeFrequency, lastModified, priority }) {
  return {
    alternates: { languages: withDefaultLanguage(alternates) },
    changeFrequency,
    ...(lastModified ? { lastModified } : {}),
    priority,
    url: absoluteUrl(path),
  };
}

function staticAlternates(languages, suffix) {
  return Object.fromEntries(languages.map((lang) => [lang, absoluteUrl(`/${lang}${suffix}`)]));
}

function dateAlternates(languages, pagesByLanguage, date) {
  return Object.fromEntries(
    languages
      .filter((lang) => pagesByLanguage[lang].dates.some((candidate) => candidate.date === date))
      .map((lang) => [lang, absoluteUrl(`/${lang}/${date}`)]),
  );
}

function topicAlternates(languages, pagesByLanguage, category) {
  return Object.fromEntries(
    languages
      .filter((lang) =>
        pagesByLanguage[lang].topics.some((candidate) => candidate.category === category),
      )
      .map((lang) => [lang, absoluteUrl(`/${lang}/topics/${category}`)]),
  );
}

function entryAlternates(languages, pagesByLanguage, entry) {
  return Object.fromEntries(
    languages
      .map((lang) => {
        const match = pagesByLanguage[lang].entries.find(
          (candidate) =>
            candidate.category === entry.category &&
            candidate.date === entry.date &&
            candidate.sourceCanonicalRelative === entry.sourceCanonicalRelative,
        );
        return match ? [lang, absoluteUrl(match.href)] : null;
      })
      .filter(Boolean),
  );
}

function withDefaultLanguage(languages) {
  const fallback = languages.ko || Object.values(languages)[0];
  return fallback ? { ...languages, 'x-default': fallback } : languages;
}
