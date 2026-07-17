import { getEntryPages, getJournalData, getLanguageCodes, getTopicPages } from '../src/journal.js';
import { absoluteUrl, withDefaultLanguage } from '../src/site.js';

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
  const alternateLookups = buildAlternateLookups(languages, pagesByLanguage);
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
          alternates: alternateLookups.dates.get(date.date) || {},
          changeFrequency: 'weekly',
          lastModified: date.date,
          priority: 0.7,
        }),
      );
    }

    for (const topic of pages.topics) {
      urls.push(
        sitemapEntry(topic.href, {
          alternates: alternateLookups.topics.get(topic.category) || {},
          changeFrequency: 'weekly',
          lastModified: topic.lastModified,
          priority: 0.7,
        }),
      );
    }

    for (const entry of pages.entries) {
      urls.push(
        sitemapEntry(entry.href, {
          alternates: alternateLookups.entries.get(entryKey(entry)) || {},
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

function buildAlternateLookups(languages, pagesByLanguage) {
  const lookups = {
    dates: new Map(),
    entries: new Map(),
    topics: new Map(),
  };

  for (const lang of languages) {
    const pages = pagesByLanguage[lang];
    for (const date of pages.dates) {
      addAlternate(lookups.dates, date.date, lang, `/${lang}/${date.date}`);
    }
    for (const topic of pages.topics) {
      addAlternate(lookups.topics, topic.category, lang, topic.href);
    }
    for (const entry of pages.entries) {
      addAlternate(lookups.entries, entryKey(entry), lang, entry.href);
    }
  }

  return lookups;
}

function addAlternate(lookup, key, lang, href) {
  const alternates = lookup.get(key) || {};
  alternates[lang] = absoluteUrl(href);
  lookup.set(key, alternates);
}

function entryKey(entry) {
  return `${entry.category}\u0000${entry.date}\u0000${entry.sourceCanonicalRelative}`;
}
