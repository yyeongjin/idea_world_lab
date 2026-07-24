import assert from 'node:assert/strict';
import test from 'node:test';
import { getHomeData, getJournalData } from './journal.js';

test('home lists one journal card per date', () => {
  const data = getHomeData('ko');
  const dates = data.homeEntries.map((entry) => entry.date);

  assert.equal(data.homeEntries.length, 12);
  assert.equal(new Set(dates).size, data.homeEntries.length);
  assert.deepEqual(dates, data.dates.slice(0, 12).map((date) => date.date));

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
