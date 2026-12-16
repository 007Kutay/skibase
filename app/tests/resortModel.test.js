import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { observedSnow, rankResorts, suggestEquipment } from '../src/resortModel.js';
const resorts = JSON.parse(readFileSync(new URL('../src/resorts.json', import.meta.url)));
const now = Date.parse('2026-12-16T12:00:00Z');
const profile = { level: 'beginner', sport: 'ski', priority: 'level' };
const entry = depth => ({ data: { snowDepth: depth, snowSource: 'MGM', lastUpdated: '2026-12-16T11:30:00Z' } });

test('level and distance rank using the shared reference data', () => {
  assert.equal(rankResorts(resorts, profile).results[0].resort.id, 'uludag');
  assert.equal(rankResorts(resorts, {...profile, priority: 'distance'}).results[0].resort.id, 'erciyes');
  assert.equal(rankResorts(resorts, profile).results.length, 4);
});
test('snow is used only when every resort has comparable recent measurements', () => {
  const entries = Object.fromEntries(resorts.map((r,i) => [r.id, entry(i === 3 ? 100 : 0)]));
  const ranked = rankResorts(resorts, {...profile, priority:'snow'}, entries, now);
  assert.equal(ranked.snowUsed, true);
  assert.equal(ranked.results[0].resort.id, 'kartalkaya');
  delete entries.kartalkaya;
  const missing = rankResorts(resorts, {...profile, priority:'snow'}, entries, now);
  assert.equal(missing.snowUsed, false);
  assert.equal(missing.results[0].resort.id, 'uludag');
});
test('zero depth is valid; errors, stale, model and timezone-ambiguous readings are not', () => {
  assert.equal(observedSnow(entry(0), now), 0);
  assert.equal(observedSnow(entry(null), now), null);
  assert.equal(observedSnow({...entry(10), error:'offline'}, now), null);
  assert.equal(observedSnow({...entry(10), loading:true}, now), null);
  assert.equal(observedSnow({data:{...entry(10).data, lastUpdated:'2026-12-13T00:00:00Z'}}, now), null);
  assert.equal(observedSnow({data:{...entry(10).data, lastUpdated:'2026-12-16T11:30:00'}}, now), null);
  assert.equal(observedSnow({data:{...entry(10).data, snowSource:'Open-Meteo'}}, now), null);
});
test('equipment recommendations change with sport and level', () => {
  assert.equal(suggestEquipment(profile).main.name, 'Boost 500');
  assert.equal(suggestEquipment({...profile, sport:'snowboard'}).main.id, '8996555');
  assert.notEqual(suggestEquipment(profile).main.id, suggestEquipment({...profile, level:'advanced'}).main.id);
});
