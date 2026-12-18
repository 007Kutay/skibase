import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { observedSnow, observationTimeStatus, rankResorts, snowReading, sortedResorts, suggestEquipment, weatherSourceText } from '../src/resortModel.js';
const resorts = JSON.parse(readFileSync(new URL('../src/resorts.json', import.meta.url)));
const now = Date.parse('2026-12-16T12:00:00Z');
const profile = { level: 'beginner', sport: 'ski', priority: 'level' };
const entry = depth => ({ data: { snowDepth: depth, snowSource: 'MGM', lastUpdated: '2026-12-16T11:30:00Z' } });

test('level and distance rank using the shared reference data', () => {
  assert.equal(rankResorts(resorts, profile).results[0].resort.id, 'uludag');
  assert.equal(rankResorts(resorts, {...profile, priority: 'distance'}).results[0].resort.id, 'erciyes');
  assert.equal(rankResorts(resorts, profile).results.length, resorts.filter(r => r.slopes).length);
  assert.ok(resorts.length >= 6);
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
test('zero depth and model estimates are valid; errors, stale and timezone-ambiguous readings are not', () => {
  assert.equal(observedSnow(entry(0), now), 0);
  assert.equal(observedSnow(entry(null), now), null);
  assert.equal(observedSnow({...entry(10), error:'offline'}, now), null);
  assert.equal(observedSnow({...entry(10), loading:true}, now), null);
  assert.equal(observedSnow({data:{...entry(10).data, lastUpdated:'2026-12-13T00:00:00Z'}}, now), null);
  assert.equal(observedSnow({data:{...entry(10).data, lastUpdated:'2026-12-16T11:30:00'}}, now), null);
  assert.equal(observedSnow({data:{...entry(10).data, snowSource:'Open-Meteo'}}, now), 10);
  assert.equal(observedSnow({data:{...entry(10).data, snowSource:'bilinmeyen'}}, now), null);
});
test('observation timestamp boundaries are inclusive and timezone-independent', () => {
  const timestamped = time => ({ data: { ...entry(10).data, lastUpdated: time } });
  for (const time of ['2026-12-15T12:00:00Z', '2026-12-16T15:10:00+03:00', '2026-12-16T15:10:00+0300']) {
    assert.equal(observationTimeStatus(time, now).status, 'fresh');
    assert.equal(observedSnow(timestamped(time), now), 10);
  }
  for (const [time, status] of [
    ['2026-12-15T11:59:59.999Z', 'stale'],
    ['2026-12-16T12:10:00.001Z', 'future'],
    ['2026-12-16T11:30:00', 'ambiguous'],
    ['2026-02-30T11:00:00Z', 'invalid'],
    ['2026-12-16T25:00:00Z', 'invalid'],
    ['not a timestamp', 'invalid'],
    [null, 'missing'],
  ]) {
    assert.equal(observationTimeStatus(time, now).status, status);
    assert.equal(observedSnow(timestamped(time), now), null);
  }
});
test('Explore snow sort puts fresh readings (including zero) before invalid readings', () => {
  const list = ['failed', 'old', 'fresh', 'zero', 'future', 'ambiguous', 'model', 'negative', 'missing'].map(id => ({ id }));
  const entries = {
    failed: { ...entry(250), error: 'offline' },
    old: { data: { ...entry(180).data, lastUpdated: '2026-12-12T11:30:00Z' } },
    fresh: entry(40),
    zero: entry(0),
    future: { data: { ...entry(500).data, lastUpdated: '2026-12-16T13:00:00Z' } },
    ambiguous: { data: { ...entry(600).data, lastUpdated: '2026-12-16T11:30:00' } },
    model: { data: { ...entry(700).data, snowSource: 'Open-Meteo' } },
    negative: entry(-1),
  };
  assert.deepEqual(sortedResorts(list, entries, 'snowDepth', now).map(r => r.id),
    ['model', 'fresh', 'zero', 'failed', 'old', 'future', 'ambiguous', 'negative', 'missing']);
  assert.deepEqual(sortedResorts(list, {}, 'snowDepth', now), list);
  assert.equal(list[0].id, 'failed'); // sorting never mutates the source list
});
test('snow detail and comparison expose the same unavailable reason, not fake zero', () => {
  assert.deepEqual(snowReading(entry(0), now), {value:0, label:'MGM', source:'mgm'});
  assert.deepEqual(snowReading({data:{...entry(30).data, snowSource:'Open-Meteo'}}, now), {value:30, label:'Model tahmini', source:'model'});
  assert.deepEqual(snowReading(entry(null), now), {value:null, label:'Ölçüm yok'});
  for (const value of [Infinity, -1, NaN, '40']) {
    assert.deepEqual(snowReading(entry(value), now), {value:null, label:'Geçersiz ölçüm'});
  }
  assert.equal(snowReading({...entry(20), loading:true}, now).label, 'Yenileniyor');
  assert.equal(snowReading({...entry(20), error:'offline'}, now).label, 'Yenileme başarısız');
  assert.equal(snowReading({data:{...entry(20).data, snowSource:'bilinmeyen'}}, now).label, 'Kaynak doğrulanmadı');
});
test('shared source text identifies each freshness failure and refresh state', () => {
  const station = (lastUpdated, state = {}) => ({ ...state, data: { dataSource:'MGM İstasyon', snowSource:'MGM', snowDepth:5, lastUpdated } });
  const cases = [
    ['2026-12-15T11:59:59Z', '24 saatten eski'],
    ['2026-12-16T13:00:00Z', 'Gelecek tarihli veri'],
    ['2026-12-16T11:30:00', 'Saat dilimi belirsiz'],
    ['2026-02-30T11:00:00Z', 'Geçersiz zaman'],
    [null, 'Zaman bilgisi yok'],
  ];
  for (const [time, label] of cases) {
    const data = station(time);
    assert.match(weatherSourceText(data, now), /^Veri: MGM İstasyon/);
    assert.ok(weatherSourceText(data, now).includes(label));
    assert.equal(snowReading(data, now).label, label);
  }
  const failed = weatherSourceText(station(cases[0][0], {error:'offline'}), now);
  assert.match(failed, /24 saatten eski.*Yenileme başarısız/);
  assert.match(weatherSourceText(station('2026-12-16T11:30:00Z', {loading:true}), now), /Yenileniyor/);
  assert.equal(weatherSourceText({error:'offline'}, now), 'Veri alınamadı');
  assert.equal(weatherSourceText({loading:false}, now), 'Veri yok');
  assert.equal(weatherSourceText(undefined, now), 'Veri yükleniyor…');
  assert.match(weatherSourceText({data:{dataSource:'Open-Meteo (Model)',lastUpdated:'2026-12-16T11:30:00Z'}}, now), /^Veri: Open-Meteo \(Model\)/);
});
test('equal SkiMatch scores are deterministic and explicitly marked', () => {
  const equal = [
    {id:'b', slopes:{green_blue_percent:40,total_km:20}},
    {id:'a', slopes:{green_blue_percent:40,total_km:20}},
    {id:'c', slopes:{green_blue_percent:10,total_km:10}},
  ];
  const {results} = rankResorts(equal, profile, {}, now);
  assert.deepEqual(results.map(r=>r.resort.id), ['a','b','c']);
  assert.equal(results[0].score, results[1].score);
  assert.ok(results[0].reasons.includes('Aynı puanda başka merkez var'));
  assert.ok(results[1].reasons.includes('Aynı puanda başka merkez var'));
  assert.ok(!results[2].reasons.includes('Aynı puanda başka merkez var'));
});
test('temperature and wind sort retain finite numeric-string values and leave missing last', () => {
  const list = ['a','b','c','d'].map(id=>({id}));
  const entries = {a:{data:{temperature:'1.0',windSpeed:'10.0'}}, b:{data:{temperature:'-1.0',windSpeed:'0.0'}}, c:{data:{temperature:'',windSpeed:Infinity}}, d:{data:{temperature:null,windSpeed:null}}};
  for(const sort of ['temperature','windSpeed']) assert.deepEqual(sortedResorts(list,entries,sort,now).map(r=>r.id), ['b','a','c','d']);
});
test('equipment recommendations change with sport and level', () => {
  assert.equal(suggestEquipment(profile).main.name, 'Boost 500');
  assert.equal(suggestEquipment({...profile, sport:'snowboard'}).main.id, '8996555');
  assert.notEqual(suggestEquipment(profile).main.id, suggestEquipment({...profile, level:'advanced'}).main.id);
});
test('screens keep showing a fresh MGM reading during refresh, ranking does not use it', () => {
  assert.deepEqual(snowReading({...entry(20), loading:true}, now, {keepWhileLoading:true}), {value:20, label:'MGM · yenileniyor', source:'mgm'});
  assert.equal(observedSnow({...entry(20), loading:true}, now), null);
  assert.equal(snowReading({...entry(20), loading:true, data:{...entry(20).data, lastUpdated:'2026-12-10T10:00:00Z'}}, now, {keepWhileLoading:true}).value, null);
});

test('snow ranking uses model estimates only when every resort has the same kind of data', () => {
  const model = depth => ({ data: { snowDepth: depth, snowSource: 'Open-Meteo', lastUpdated: '2026-12-16T11:30:00Z' } });
  const entries = Object.fromEntries(resorts.map(r => [r.id, model(r.id === 'kartepe' ? 300 : 10)]));
  const ranked = rankResorts(resorts, {...profile, priority:'snow'}, entries, now);
  assert.equal(ranked.snowUsed, true);
  assert.equal(ranked.results[0].resort.id, 'kartepe');
  assert.ok(ranked.results[0].reasons.includes('Model kar tahmini: 300 cm'));
  entries.uludag = entry(500);
  assert.equal(rankResorts(resorts, {...profile, priority:'snow'}, entries, now).snowUsed, false);
});

test('resorts without piste data are left out of the ranking and listed separately', () => {
  const unknown = { id: 'yeni', name: 'Yeni Kayak Merkezi', city: 'Test', slopes: null };
  const ranked = rankResorts([...resorts, unknown], profile);
  assert.ok(ranked.results.every(({ resort }) => resort.slopes));
  assert.ok(ranked.unranked.some(resort => resort.id === 'yeni'));
  assert.equal(ranked.results.length + ranked.unranked.length, resorts.length + 1);
});

test('every resort has an MGM station and coordinates', () => {
  for (const resort of resorts) {
    assert.ok(Number.isInteger(resort.mgm_ist_no), resort.id);
    assert.ok(resort.lat > 35 && resort.lat < 43 && resort.lon > 25 && resort.lon < 45, resort.id);
  }
  assert.equal(new Set(resorts.map(r => r.id)).size, resorts.length);
});
