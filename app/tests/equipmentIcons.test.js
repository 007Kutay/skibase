import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EQUIPMENT_ICONS, equipmentIconsFor } from '../src/equipmentIcons.js';
import { EQUIPMENT_PRODUCTS } from '../src/equipmentCatalog.js';

test('every ski/snowboard profile gets one icon per equipment group', () => {
  for (const sport of ['ski', 'snowboard']) {
    const icons = equipmentIconsFor(sport);
    assert.equal(icons.main, EQUIPMENT_ICONS[sport]);
    for (const key of ['main', 'footwear', 'protection', 'goggles', 'clothing']) assert.ok(icons[key]);
  }
  assert.equal(equipmentIconsFor('other'), null);
});

test('catalog products carry no copied product images; the product page holds the photo', () => {
  for (const product of EQUIPMENT_PRODUCTS) {
    assert.equal('image' in product, false);
    assert.equal(new URL(product.url).hostname, 'www.decathlon.com.tr');
  }
});
