import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RENTAL_ITEMS, RENTAL_PRICES, breakEvenDays, rentalEstimate } from '../src/rentalPrices.js';
import resorts from '../src/resorts.json' with { type: 'json' };

test('researched resorts have sourced prices and ordered ranges', () => {
  assert.ok(Object.keys(RENTAL_PRICES).length >= 6);
  for (const resort of resorts.filter(r => RENTAL_PRICES[r.id])) {
    const data = RENTAL_PRICES[resort.id];
    assert.ok(data.sources.length >= 2 && data.sources.every(s => s.url.startsWith('https://')), resort.id);
    assert.ok(data.prices.skiSet && data.prices.boardSet, resort.id + ' needs set prices');
    for (const { id } of RENTAL_ITEMS) {
      const price = data.prices[id];
      if (price) assert.ok(price.min > 0 && price.max >= price.min, resort.id + ' ' + id);
    }
  }
});

test('estimate sums the chosen items, skips boots inside a set and reports missing prices', () => {
  const est = rentalEstimate('uludag', { set: 'skiSet', extras: ['boots', 'helmet', 'goggles'], days: 2 });
  assert.deepEqual([est.dayMin, est.dayMax], [800 + 200, 1800 + 600]);
  assert.deepEqual([est.totalMin, est.totalMax], [2000, 4800]);
  assert.deepEqual(est.missing, ['goggles']);
  const bootsOnly = rentalEstimate('erciyes', { set: null, extras: ['boots'], days: 1 });
  assert.equal(bootsOnly.dayMin, 1000);
});

test('break-even uses the cheapest and dearest daily rental', () => {
  const day = rentalEstimate('kartepe', { set: 'skiSet' });
  assert.deepEqual(breakEvenDays(18000, day), { earliest: 10, latest: 18 });
  assert.equal(breakEvenDays(0, day), null);
});
