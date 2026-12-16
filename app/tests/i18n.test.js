import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MESSAGES, phrase, translate } from '../src/i18n.js';
import { rankResorts, snowReading, weatherSourceText } from '../src/resortModel.js';
import { EQUIPMENT_PRODUCTS, localized, suggestEquipment } from '../src/equipmentCatalog.js';

test('every Turkish message has an English translation and vice versa', () => {
  const tr = Object.keys(MESSAGES.tr).sort(), en = Object.keys(MESSAGES.en).sort();
  assert.deepEqual(en, tr);
  for (const key of en) assert.ok(MESSAGES.en[key].trim(), key);
});

test('placeholders are filled and unknown phrases fall back to the original', () => {
  assert.equal(translate('en', 'compare.button', { count: 2 }), 'Compare (2)');
  assert.equal(translate('tr', 'compare.button', { count: 2 }), 'Karşılaştır (2)');
  assert.equal(phrase('Parçalı Bulutlu', 'en'), 'Partly cloudy');
  assert.equal(phrase('Parçalı Bulutlu', 'tr'), 'Parçalı Bulutlu');
  assert.equal(phrase('Uludağinfo · Pist haritası ve lift durumu', 'en'), 'Uludağinfo · Piste map and lift status');
  assert.equal(phrase('Bilinmeyen ifade', 'en'), 'Bilinmeyen ifade');
});

test('data labels and SkiMatch reasons follow the selected language', () => {
  const now = Date.parse('2026-12-16T12:00:00Z');
  const entry = { data: { dataSource: 'MGM İstasyon', snowSource: 'MGM', snowDepth: 40, lastUpdated: '2026-12-10T12:00:00Z' } };
  assert.equal(snowReading(entry, now, { lang: 'en' }).label, 'Older than 24 hours');
  assert.match(weatherSourceText(entry, now, 'en'), /^Data: MGM station · .* · Older than 24 hours$/);
  assert.match(weatherSourceText(entry, now), /^Veri: MGM İstasyon · .* · 24 saatten eski$/);
  const resorts = [{ id: 'a', name: 'A', slopes: { green_blue_percent: 50, red_percent: 30, black_percent: 20, total_km: 10 } }];
  const { results } = rankResorts(resorts, { level: 'beginner', priority: 'level' }, {}, now, 'en');
  assert.equal(results[0].reasons[0], 'Blue / green piste share: 50% (reference data)');
});

test('every catalogue product and category has English text', () => {
  for (const product of EQUIPMENT_PRODUCTS) {
    const en = localized(product, 'en');
    for (const field of ['type', 'reason', 'fit']) assert.ok(product.en?.[field], product.id + ' ' + field);
    assert.equal(en.specs.length, product.specs.length, product.id);
    assert.equal(en.url, product.url);
  }
  const guide = suggestEquipment({ sport: 'ski', level: 'beginner' });
  for (const key of ['mainCategory', 'footwear', 'helmetCategory', 'gogglesCategory', 'clothing']) assert.ok(localized(guide[key], 'en').name !== guide[key].name, key);
});

test('yüzde işareti dile göre yer değiştirir', async () => {
  const { percent } = await import('../src/i18n.js');
  assert.equal(percent('tr', 45), '%45');
  assert.equal(percent('en', 45), '45%');
});
