import assert from 'node:assert/strict';
import test from 'node:test';
import { getHomeData, getLanguageCodes } from './journal.js';
import { buildHomeMetadata, SITE_NAME } from './site.js';

test('builds shared language home metadata', () => {
  const data = getHomeData('ko', 1);
  const metadata = buildHomeMetadata({
    canonicalPath: '/ko',
    data,
    languageCodes: getLanguageCodes(),
    xDefaultPath: '/en',
  });

  assert.equal(metadata.alternates.canonical, 'https://ideaworldlab.com/ko');
  assert.equal(metadata.alternates.languages.ko, 'https://ideaworldlab.com/ko');
  assert.equal(metadata.alternates.languages['x-default'], 'https://ideaworldlab.com/en');
  assert.equal(metadata.description, data.homeEntries[0].excerpt);
  assert.equal(metadata.openGraph.url, 'https://ideaworldlab.com/ko');
  assert.equal(metadata.title, `${SITE_NAME} | ${data.copy.journal}`);
});

test('builds root metadata with the root x-default URL', () => {
  const metadata = buildHomeMetadata({
    canonicalPath: '/',
    data: getHomeData('en', 1),
    languageCodes: getLanguageCodes(),
    xDefaultPath: '/',
  });

  assert.equal(metadata.alternates.canonical, 'https://ideaworldlab.com/');
  assert.equal(metadata.alternates.languages['x-default'], 'https://ideaworldlab.com/');
});
