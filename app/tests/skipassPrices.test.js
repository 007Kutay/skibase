import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SKIPASS_PRICES } from '../src/skipassPrices.js';

const resorts = JSON.parse(readFileSync(new URL('../src/resorts.json', import.meta.url)));
const ids = new Set((Array.isArray(resorts) ? resorts : resorts.resorts).map(r => r.id));

test('every ski pass entry belongs to a resort, is sourced and well formed', () => {
  for (const [id, entry] of Object.entries(SKIPASS_PRICES)) {
    assert.ok(ids.has(id), id + ' is a known resort');
    assert.match(entry.season, /^20\d\d\/\d\d$/);
    assert.ok(['day', 'rides'].includes(entry.kind), id + ' kind');
    if (entry.kind === 'rides') assert.ok(Number.isInteger(entry.rides) && entry.rides > 0, id + ' rides');
    assert.ok(entry.price.min > 0 && entry.price.min <= entry.price.max, id + ' price range');
    assert.ok(entry.note && entry.noteEn, id + ' notes');
    assert.ok(entry.sources.length >= 2, id + ' has at least two sources');
    for (const s of entry.sources) assert.match(s.url, /^https:\/\//);
  }
});
