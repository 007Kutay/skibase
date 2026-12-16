import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EQUIPMENT_VISUALS, equipmentVisualsFor } from '../src/equipmentVisuals.js';
import { EQUIPMENT_PRODUCTS, suggestEquipment } from '../src/equipmentCatalog.js';

test('licensed equipment category photographs have real local compressed files, source attribution and distinct scope', () => {
  const visuals = Object.values(EQUIPMENT_VISUALS);
  assert.equal(visuals.length, 6);
  let totalBytes = 0;
  for (const photo of visuals) {
    assert.equal(photo.kind, 'category');
    assert.match(photo.src, /^\/equipment\/[a-z-]+\.webp$/);
    assert.ok(photo.alt && photo.author && photo.modified);
    assert.match(photo.reviewedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(photo.width > 0 && photo.height > 0);
    assert.equal(new URL(photo.source).origin, 'https://commons.wikimedia.org');
    assert.equal(new URL(photo.licenseUrl).origin, 'https://creativecommons.org');
    assert.match(photo.license, /^CC BY(?:-SA)? [234]\.[05]$/);
    const bytes = readFileSync(new URL('../public' + photo.src, import.meta.url));
    assert.equal(bytes.subarray(0,4).toString(), 'RIFF');
    assert.equal(bytes.subarray(8,12).toString(), 'WEBP');
    assert.ok(bytes.length < 50_000);
    totalBytes += bytes.length;
  }
  assert.ok(totalBytes < 150_000, 'all six category images are below 150 KB');
});

test('every ski/snowboard profile shows appropriate photo groups while exact model imagery is linked at Decathlon', () => {
  for (const sport of ['ski','snowboard']) {
    for (const level of ['beginner','intermediate','advanced']) {
      const guide = suggestEquipment({sport,level});
      const photos = equipmentVisualsFor(sport);
      assert.equal(photos.main, EQUIPMENT_VISUALS[sport]);
      assert.equal(photos.footwear, sport === 'ski' ? EQUIPMENT_VISUALS.skiBoot : EQUIPMENT_VISUALS.snowboardBoot);
      assert.equal(photos.helmet, EQUIPMENT_VISUALS.helmet);
      assert.equal(photos.goggles, EQUIPMENT_VISUALS.goggles);
      assert.ok(guide.main.url.endsWith('m'+guide.main.id));
    }
  }
  assert.equal(equipmentVisualsFor('other'), null);
  for (const product of EQUIPMENT_PRODUCTS) {
    assert.equal(new URL(product.url).hostname, 'www.decathlon.com.tr');
    assert.equal('image' in product, false, 'do not present category imagery as a model photo');
  }
});
