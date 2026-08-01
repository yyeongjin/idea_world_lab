import {
  getEntryPages,
  getJournalData,
  getLanguageCodes,
  getTopicPages,
  isSearchIndexableCategory,
} from '../src/journal.js';
import { absoluteUrl, withDefaultLanguage } from '../src/site.js';

export default function sitemap() {
  const languages = getLanguageCodes();
  const pagesByLanguage = Object.fromEntries(
    languages.map((lang) => [
      lang,
      {
        dates: getJournalData(lang).dates,
        entries: getEntryPages(lang).filter((entry) => isSearchIndexableCategory(entry.category)),
        topics: getTopicPages(lang).filter((topic) => isSearchIndexableCategory(topic.category)),
      },
    ]),
  );
  const alternateLookups = buildAlternateLookups(languages, pagesByLanguage);
  const latestSiteDate = languages
    .map((lang) => pagesByLanguage[lang].dates[0]?.date)
    .filter(Boolean)
    .sort()
    .at(-1);
  const urls = [
    sitemapEntry('/', {
      alternates: Object.fromEntries([
        ...languages.map((lang) => [lang, absoluteUrl(`/${lang}`)]),
        ['x-default', absoluteUrl('/')],
      ]),
      changeFrequency: 'weekly',
      lastModified: latestSiteDate,
      priority: 1,
    }),
  ];

  for (const lang of languages) {
    const pages = pagesByLanguage[lang];
    const latestDate = pages.dates[0]?.date;
    urls.push(
      sitemapEntry(`/${lang}`, {
        alternates: staticAlternates(languages, ''),
        changeFrequency: 'weekly',
        lastModified: latestDate,
        priority: 0.9,
      }),
    );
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
    entries: new Map(),
    topics: new Map(),
  };

  for (const lang of languages) {
    const pages = pagesByLanguage[lang];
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
