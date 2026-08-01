/* eslint-disable no-console */

import sitemap from '../app/sitemap.js';
import { getEntryPages, getLanguageCodes, isSearchIndexableCategory } from '../src/journal.js';
import { absoluteUrl, buildEntryPageTitle } from '../src/site.js';

const errors = [];
const warnings = [];
const sitemapEntries = sitemap();
const sitemapUrls = new Set(sitemapEntries.map((entry) => entry.url));
const languages = getLanguageCodes();

check(sitemapUrls.has(absoluteUrl('/')), 'The canonical site root is missing from sitemap.xml.');

for (const lang of languages) {
  const entries = getEntryPages(lang);
  const titles = new Map();

  for (const entry of entries) {
    const title = buildEntryPageTitle(entry);
    const titleRoutes = titles.get(title) || [];
    titleRoutes.push(entry.href);
    titles.set(title, titleRoutes);

    if (isSearchIndexableCategory(entry.category)) {
      check(sitemapUrls.has(absoluteUrl(entry.href)), `Missing sitemap entry: ${entry.href}`);
    } else {
      check(
        !sitemapUrls.has(absoluteUrl(entry.href)),
        `Search-excluded entry is present in sitemap.xml: ${entry.href}`,
      );
    }
    check(Boolean(entry.excerpt), `Missing search description: ${entry.href}`);
    check(
      !/\b(?:undefined|null)\b/i.test(title),
      `Invalid search title placeholder "${title}": ${entry.href}`,
    );

    if (entry.excerpt.length > 160) {
      warnings.push(`Long description (${entry.excerpt.length}): ${entry.href}`);
    }
    if (title.length > 70) {
      warnings.push(`Long title (${title.length}): ${entry.href}`);
    }
  }

  for (const [title, routes] of titles) {
    check(routes.length === 1, `Duplicate ${lang} search title "${title}": ${routes.join(', ')}`);
  }
}

for (const entry of sitemapEntries) {
  const path = new URL(entry.url).pathname;
  const isDateArchive = languages.some((lang) =>
    new RegExp(`^/${escapeRegExp(lang)}/20\\d{2}-\\d{2}-\\d{2}$`).test(path),
  );
  check(!isDateArchive, `Date archive should not be indexed through sitemap.xml: ${path}`);
}

console.log(
  `Search metadata audit: ${sitemapEntries.length} indexed URLs, ${languages.length} languages`,
);
for (const warning of warnings.slice(0, 20)) {
  console.warn(`WARN ${warning}`);
}
if (warnings.length > 20) {
  console.warn(`WARN ${warnings.length - 20} additional length warnings omitted`);
}
if (errors.length > 0) {
  for (const error of errors) {
    console.error(`ERROR ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log('Search metadata audit passed.');
}

function check(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
