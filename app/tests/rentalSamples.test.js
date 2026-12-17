import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceVsAverage, rentOrBuy, rentalPrice } from '../src/rentalSamples.js';
import resorts from '../src/resorts.json' with { type: 'json' };

test('every resort rental item gets a labelled sample price until a real price exists', () => {
  for (const resort of resorts) for (const item of resort.rentals) {
    const price = rentalPrice(resort.id, item);
    assert.equal(price.sample, true);
    assert.ok(price.value > 0 && price.value % 50 === 0);
  }
  assert.deepEqual(rentalPrice('uludag', { item: 'Kayak Seti', price_day: 1750 }), { value: 1750, sample: false });
});

test('rent or buy: few days favour renting, many days favour buying', () => {
  const few = rentOrBuy({ resortId: 'uludag', sport: 'ski', days: 3 });
  const many = rentOrBuy({ resortId: 'uludag', sport: 'ski', days: 40 });
  assert.equal(few.cheaper, 'rent');
  assert.equal(many.cheaper, 'buy');
  assert.equal(few.rentTotal, few.rentDay * 3);
  assert.ok(few.breakEven > 3 && few.breakEven < 40);
});

test('price level is compared with the average of all resorts', () => {
  assert.ok(priceVsAverage('kartalkaya') > 0);
  assert.ok(priceVsAverage('sarikamis') < 0);
});
