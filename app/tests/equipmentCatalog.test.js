import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EQUIPMENT_PRODUCTS, EQUIPMENT_SOURCE, RETAIL_CATEGORIES, suggestEquipment } from '../src/equipmentCatalog.js';

test('all six sport/level combinations resolve verified profile-specific primary product examples',()=>{
  const seen = new Set();
  for (const sport of ['ski','snowboard']) for(const level of ['beginner','intermediate','advanced']){
    const guide=suggestEquipment({sport,level});
    assert.equal(guide.main.sport,sport);
    assert.ok(guide.main.levels.includes(level));
    assert.equal(guide.main.preferredLevel,level);
    assert.ok(!seen.has(guide.main.id));
    seen.add(guide.main.id);
    if(guide.alternative){assert.equal(guide.alternative.sport,sport);assert.ok(guide.alternative.levels.includes(level));}
    assert.ok(guide.helmet);
    assert.equal(guide.goggles.length,2);
    assert.ok(guide.footwear.url.includes(sport==='ski'?'kayak-ayakkabisi':'snowboard-botu'));
  }
  assert.equal(seen.size,6);
});
test('catalogue links use actual Decathlon Türkiye source format and no price or stock is claimed',()=>{
  const refs = new Set();
  for(const p of EQUIPMENT_PRODUCTS){
    assert.equal(new URL(p.url).origin,'https://www.decathlon.com.tr');
    assert.ok(p.url.includes('/p/'));
    assert.ok(p.url.endsWith('m'+p.id));
    assert.ok(p.specs.length);
    assert.ok(!refs.has(p.id));refs.add(p.id);
    assert.equal('price' in p,false);assert.equal('stock' in p,false);
  }
  for(const cat of RETAIL_CATEGORIES)assert.equal(new URL(cat.url).origin,'https://www.decathlon.com.tr');
  assert.match(EQUIPMENT_SOURCE.reviewedOn,/^\d{4}-\d{2}-\d{2}$/);
});
test('unsupported profiles produce no recommendations, snow preference does not imply low-light goggles',()=>{
  assert.equal(suggestEquipment({sport:'other',level:'beginner'}),null);
  assert.equal(suggestEquipment({sport:'ski',level:'expert'}),null);
  assert.equal(suggestEquipment(),null);
  const a=suggestEquipment({sport:'snowboard',level:'intermediate',priority:'snow'});
  const b=suggestEquipment({sport:'snowboard',level:'intermediate',priority:'distance'});
  assert.equal(a.main.id,b.main.id);assert.deepEqual(a.goggles,b.goggles);
  assert.ok(a.goggles.some(p=>p.specs.some(s=>s.includes('S1'))));
  assert.ok(a.goggles.some(p=>p.specs.some(s=>s.includes('S3'))));
});
