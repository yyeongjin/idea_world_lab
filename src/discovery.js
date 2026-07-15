import {
  getEntryPages,
  getJournalData,
  getLanguageCodes,
  getTopicPages,
  LANGUAGES,
} from './journal.js';
import { absoluteUrl, GITHUB_URL, SITE_NAME, SITE_ORIGIN } from './site.js';

const MAX_FEED_ITEMS = 50;

export function buildLlmsIndex() {
  const lines = [
    `# ${SITE_NAME}`,
    '',
    '> A multilingual development journal generated from the repository README and docs.',
    '',
    `- Website: ${SITE_ORIGIN}`,
    `- Source: ${GITHUB_URL}`,
    `- Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    `- Full content index: ${absoluteUrl('/llms-full.txt')}`,
    '',
    '## Languages',
    '',
  ];

  for (const language of LANGUAGES) {
    lines.push(
      `- [${language.label}](${absoluteUrl(`/${language.code}/about`)}): [RSS](${absoluteUrl(`/${language.code}/feed.xml`)})`,
    );
  }

  lines.push('', '## Topic indexes', '');
  for (const language of LANGUAGES) {
    const topics = getTopicPages(language.code);
    lines.push(`### ${language.label}`);
    for (const topic of topics) {
      lines.push(`- [${singleLine(topic.label)}](${absoluteUrl(topic.href)})`);
    }
    lines.push('');
  }

  return `${lines.join('\n').trim()}\n`;
}

export function buildLlmsFullIndex() {
  const lines = [
    `# ${SITE_NAME} Full Content Index`,
    '',
    '> Automatically generated from every currently published README and docs entry.',
    '',
  ];

  for (const language of LANGUAGES) {
    const data = getJournalData(language.code);
    const entries = getEntryPages(language.code);
    lines.push(
      `## ${language.label}`,
      '',
      `- Overview: ${absoluteUrl(`/${language.code}/about`)}`,
      `- RSS: ${absoluteUrl(`/${language.code}/feed.xml`)}`,
      '',
      '### Dates',
      '',
    );
    for (const date of data.dates) {
      lines.push(
        `- [${singleLine(date.fullLabel)}](${absoluteUrl(`/${language.code}/${date.date}`)})`,
      );
    }
    lines.push('', '### Entries', '');
    for (const entry of entries) {
      lines.push(
        `- [${singleLine(entry.title)}](${absoluteUrl(entry.href)}): ${singleLine(entry.excerpt)}`,
      );
    }
    lines.push('');
  }

  return `${lines.join('\n').trim()}\n`;
}

export function buildLanguageRss(lang) {
  const language = LANGUAGES.find((candidate) => candidate.code === lang);
  if (!language) {
    return null;
  }

  const entries = getEntryPages(lang).slice(0, MAX_FEED_ITEMS);
  const selfUrl = absoluteUrl(`/${lang}/feed.xml`);
  const latestDate = entries[0]?.date;
  const items = entries
    .map(
      (entry) => `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${escapeXml(absoluteUrl(entry.href))}</link>
      <guid isPermaLink="true">${escapeXml(absoluteUrl(entry.href))}</guid>
      <pubDate>${rssDate(entry.date)}</pubDate>
      <description>${escapeXml(entry.excerpt)}</description>
      <category>${escapeXml(entry.label)}</category>
    </item>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_NAME} Dev Journal - ${language.label}`)}</title>
    <link>${escapeXml(absoluteUrl(`/${lang}/about`))}</link>
    <description>${escapeXml('A multilingual development journal generated from README and docs.')}</description>
    <language>${escapeXml(language.locale)}</language>
    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />
    ${latestDate ? `<lastBuildDate>${rssDate(latestDate)}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>
`;
}

export function getPublishedLanguageCodes() {
  return getLanguageCodes().filter((lang) => getEntryPages(lang).length > 0);
}

function singleLine(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeXml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function rssDate(date) {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}
