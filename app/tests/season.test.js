import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newYearSeason } from '../src/season.js';

test('New Year theme runs from 15 December to 15 January, Istanbul time', () => {
  assert.equal(newYearSeason(Date.parse('2026-12-16T12:00:00+03:00')), 2027);
  assert.equal(newYearSeason(Date.parse('2027-01-01T00:30:00+03:00')), 2027);
  assert.equal(newYearSeason(Date.parse('2027-01-15T23:59:00+03:00')), 2027);
  assert.equal(newYearSeason(Date.parse('2027-01-16T00:01:00+03:00')), null);
  assert.equal(newYearSeason(Date.parse('2026-12-14T23:59:00+03:00')), null);
  // 14 Aralık 21:30 UTC, İstanbul'da 15 Aralık 00:30'dur.
  assert.equal(newYearSeason(Date.parse('2026-12-14T21:30:00Z')), 2027);
});

test('December says New Year is coming; the season label spans two years', async () => {
  const { beforeNewYear, seasonLabel } = await import('../src/season.js');
  assert.equal(beforeNewYear(Date.parse('2026-12-17T12:00:00Z')), true);
  assert.equal(beforeNewYear(Date.parse('2027-01-02T12:00:00Z')), false);
  assert.equal(beforeNewYear(Date.parse('2026-12-31T21:30:00Z')), false); // İstanbul'da 1 Ocak
  assert.equal(seasonLabel(2027), '2026/27');
});
