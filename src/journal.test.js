import assert from 'node:assert/strict';
import test from 'node:test';
import entryRouteRegistry from './entry-route-registry.json' with { type: 'json' };
import {
  getEntryPages,
  getHomeData,
  getJournalData,
  getLanguageCodes,
  isSearchIndexableCategory,
} from './journal.js';

test('home lists one journal card per date', () => {
  const data = getHomeData('ko');
  const dates = data.homeEntries.map((entry) => entry.date);

  assert.equal(data.homeEntries.length, 12);
  assert.equal(new Set(dates).size, data.homeEntries.length);
  assert.deepEqual(
    dates,
    data.dates.slice(0, 12).map((date) => date.date),
  );

  for (const entry of data.homeEntries) {
    const dateData = getJournalData('ko', entry.date);
    assert.equal(entry.href, `/ko/${entry.date}`);
    assert.equal(entry.excerpt, dateData.entries[0].excerpt);
    assert.ok(entry.excerpt);
    assert.equal('category' in entry, false);
  }
});

test('home date links follow the selected language', () => {
  const data = getHomeData('ja', 3);

  assert.equal(data.homeEntries.length, 3);
  assert.ok(data.homeEntries.every((entry) => entry.href.startsWith('/ja/')));
});

test('keeps story entries available while excluding them from search indexing', () => {
  const entries = getEntryPages('en');
  const storyEntries = entries.filter((entry) => entry.category === 'story');

  assert.ok(storyEntries.length > 0);
  assert.ok(storyEntries.every((entry) => entry.href));
  assert.equal(isSearchIndexableCategory('story'), false);
  assert.equal(isSearchIndexableCategory('observations'), true);
  assert.equal(isSearchIndexableCategory('retrospectives'), true);
});

test('registered entry routes preserve every existing public slug and content id', () => {
  const seenRoutes = new Set();

  for (const lang of getLanguageCodes()) {
    for (const date of getJournalData(lang).dates) {
      for (const entry of getJournalData(lang, date.date).entries) {
        const routeKey = [lang, entry.category, entry.date, entry.sourceCanonicalRelative].join(
          '\0',
        );
        const registered = entryRouteRegistry[routeKey];

        assert.ok(registered, `missing route registry entry: ${routeKey}`);
        assert.equal(entry.id, registered.id);
        assert.equal(entry.slug, registered.slug);
        assert.equal(seenRoutes.has(`${lang}\0${entry.date}\0${entry.slug}`), false);
        seenRoutes.add(`${lang}\0${entry.date}\0${entry.slug}`);
      }
    }
  }

  assert.equal(seenRoutes.size, Object.keys(entryRouteRegistry).length);
});
