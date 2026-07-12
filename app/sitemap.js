import { getEntryPages, getJournalData, getLanguageCodes, getTopicPages } from '../src/journal.js';

const SITE_URL = 'https://ideaworldlab.vercel.app';

export default function sitemap() {
  const now = new Date();
  const urls = [
    {
      changeFrequency: 'weekly',
      lastModified: now,
      priority: 1,
      url: SITE_URL,
    },
  ];

  for (const lang of getLanguageCodes()) {
    urls.push({
      changeFrequency: 'weekly',
      lastModified: now,
      priority: 0.8,
      url: absoluteUrl(`/${lang}/about`),
    });
    urls.push({
      changeFrequency: 'monthly',
      lastModified: now,
      priority: 0.5,
      url: absoluteUrl(`/${lang}/license`),
    });

    const data = getJournalData(lang);
    for (const date of data.dates) {
      urls.push({
        changeFrequency: 'weekly',
        lastModified: now,
        priority: 0.7,
        url: absoluteUrl(`/${lang}/${date.date}`),
      });
    }

    for (const topic of getTopicPages(lang)) {
      urls.push({
        changeFrequency: 'weekly',
        lastModified: now,
        priority: 0.7,
        url: absoluteUrl(topic.href),
      });
    }

    for (const entry of getEntryPages(lang)) {
      urls.push({
        changeFrequency: 'monthly',
        lastModified: now,
        priority: 0.85,
        url: absoluteUrl(entry.href),
      });
    }
  }

  return urls;
}

function absoluteUrl(path) {
  return new URL(path, SITE_URL).toString();
}
