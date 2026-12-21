import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getWeatherData, readNumber } from '../src/weatherService.js';

const json = data => new Response(JSON.stringify(data), {status:200});
test('measurement parsing distinguishes missing from real zero', () => {
  for (const value of [null, undefined, '', ' ', -9999, '-9999', 'invalid', false, []]) assert.equal(readNumber(value), null);
  assert.equal(readNumber('0'), 0);
});
test('MGM missing measurements and unknown observation time are not fabricated', async t => {
  t.mock.method(globalThis, 'fetch', async url => String(url).includes('sondurumlar')
    ? json([{sicaklik:-9999, ruzgarHiz:0, karYukseklik:-9999}])
    : json([{tarihGun1:new Date().toISOString().slice(0,10), enDusukGun1:null, enYuksekGun1:0}]));
  const result = await getWeatherData(1, 2, 3, 4);
  assert.equal(result.success,true);
  assert.equal(result.data.temperature,null);
  assert.equal(result.data.windSpeed,'0.0');
  assert.equal(result.data.snowDepth,null);
  assert.equal(result.data.lastUpdated,null);
  assert.equal(result.data.liftWarning,false);
  assert.equal(result.data.forecast[0].minTemp,'—');
});
test('fallback labels model forecast; model snow depth is converted to cm and marked as model', async t => {
  t.mock.method(globalThis, 'fetch', async url => String(url).startsWith('https://api.open-meteo.com')
    ? json({current:{temperature_2m:0, wind_speed_10m:42, weather_code:0, snow_depth:0.655, time:'2026-12-16T14:30'}, daily:{time:['2026-12-16','2026-12-17'],weather_code:[71,71],temperature_2m_max:[0,1],temperature_2m_min:[-5,-4],snowfall_sum:[2,3.5]}, utc_offset_seconds:10800})
    : new Response('',{status:503}));
  const result = await getWeatherData(1,2,3,4);
  assert.equal(result.success,true);
  assert.equal(result.data.temperature,'0.0');
  assert.equal(result.data.snowDepth,66);
  assert.equal(result.data.snowSource,'Open-Meteo');
  assert.equal(result.data.forecast[0].snowfall,3.5);
  assert.equal(result.data.lastUpdated,'2026-12-16T11:30:00.000Z');
  assert.equal(result.data.liftWarning,true);
  assert.equal(result.data.forecastSource,'Open-Meteo');
});
test('both APIs unavailable returns a non-success response', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', {status:503}));
  const result = await getWeatherData(1,2,3,4);
  assert.equal(result.success,false);
  assert.equal(result.data,null);
});

test('batch model data is published before slow MGM and failed stations do not request forecasts', async t => {
  const { loadResortWeather } = await import('../src/weatherService.js');
  const resorts = [{id:'a',lat:40,lon:29,elevation:2000,mgm_ist_no:1},{id:'b',lat:38,lon:35,elevation:2200,mgm_ist_no:2}];
  let resolveStation;
  const station = new Promise(resolve => { resolveStation = resolve; });
  const requests = [];
  const data = n => ({current:{temperature_2m:n,wind_speed_10m:12,weather_code:1,time:'2026-12-16T12:00'},utc_offset_seconds:10800});
  t.mock.method(globalThis, 'fetch', async url => {
    requests.push(String(url));
    if (String(url).startsWith('https://api.open-meteo.com')) return json([data(-2),data(-5)]);
    await station;
    return new Response('',{status:404});
  });
  const updates = [];
  let resolveFirst;
  const first = new Promise(resolve => { resolveFirst = resolve; });
  const run = loadResortWeather(resorts,(id,result) => {
    updates.push([id,result.data?.temperature]); if(updates.length===2) resolveFirst();
  });
  await first;
  assert.deepEqual(updates,[['a','-2.0'],['b','-5.0']]);
  resolveStation();
  await run;
  assert.equal(requests.filter(url => url.includes('api.open-meteo')).length,1);
  assert.equal(requests.filter(url => url.includes('tahminler')).length,0);
  assert.equal(requests.length,3);
});

test('MGM station supersedes model while preserving a shared model forecast when needed', async t => {
  const { loadResortWeather } = await import('../src/weatherService.js');
  const resort = [{id:'a',lat:40,lon:29,elevation:2000,mgm_ist_no:1}];
  const updates=[];
  t.mock.method(globalThis,'fetch',async url=>{
    if(String(url).startsWith('https://api.open-meteo.com')) return json({current:{temperature_2m:-2,wind_speed_10m:1,weather_code:0,time:'2026-12-16T12:00'},utc_offset_seconds:10800,daily:{time:['2026-12-16','2026-12-17'],temperature_2m_min:[-3,-4],temperature_2m_max:[0,1],weather_code:[0,1]}});
    if(String(url).includes('sondurumlar')) return json([{sicaklik:-1,ruzgarHiz:0,karYukseklik:10,veriZamani:new Date().toISOString()}]);
    return new Response('',{status:404});
  });
  await loadResortWeather(resort,(id,result)=>updates.push(result.data));
  assert.equal(updates.at(-1).dataSource,'MGM İstasyon');
  assert.equal(updates.at(-1).snowDepth,10);
  assert.equal(updates.at(-1).forecastSource,'Open-Meteo');
  assert.equal(updates.at(-1).forecast.length,1);
});

test('a refresh keeps on-screen MGM data until the station answers, and falls back to the model only if it fails', async t => {
  const { loadResortWeather } = await import('../src/weatherService.js');
  const resorts = [{id:'a',lat:40,lon:29,elevation:2000,mgm_ist_no:1},{id:'b',lat:38,lon:35,elevation:2200,mgm_ist_no:2}];
  const model = n => ({current:{temperature_2m:n,wind_speed_10m:12,weather_code:1,time:'2026-12-16T12:00'},utc_offset_seconds:10800});
  let release;
  const stationGate = new Promise(resolve => { release = resolve; });
  t.mock.method(globalThis, 'fetch', async url => {
    const u = String(url);
    if (u.startsWith('https://api.open-meteo.com')) return json([model(-2), model(-5)]);
    await stationGate;
    if (u.includes('sondurumlar?istno=1')) return json([{sicaklik:-6, ruzgarHiz:10, karYukseklik:40, veriZamani:new Date().toISOString()}]);
    return new Response('', {status:503});
  });
  const updates = [];
  const run = loadResortWeather(resorts, (id, result) => updates.push([id, result.data?.dataSource]),
    { a: {dataSource:'MGM İstasyon'}, b: {dataSource:'MGM İstasyon'} });
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.deepEqual(updates, [], 'model data must not replace MGM data on screen while stations are pending');
  release();
  await run;
  assert.deepEqual(updates.find(([id]) => id === 'a'), ['a', 'MGM İstasyon']);
  assert.deepEqual(updates.filter(([id]) => id === 'b'), [['b', 'Open-Meteo (Model)']], 'failed station falls back to the model once');
});

test('an outdated MGM forecast (e.g. from 2017) is ignored in favour of the model forecast', async t => {
  t.mock.method(globalThis, 'fetch', async url => {
    const u = String(url);
    if (u.includes('sondurumlar')) return json([{sicaklik:1.3, ruzgarHiz:0.7, karYukseklik:60, hadiseKodu:'A', veriZamani:new Date().toISOString()}]);
    if (u.includes('tahminler')) return json([{tarihGun1:'2017-08-17T00:00:00.000Z', enDusukGun1:12, enYuksekGun1:25, hadiseGun1:'A'}]);
    return json({current:{temperature_2m:0, wind_speed_10m:5, weather_code:0, time:'2026-12-17T18:30'}, daily:{time:['2026-12-17','2026-12-18'],weather_code:[0,71],temperature_2m_max:[2,1],temperature_2m_min:[-4,-5],snowfall_sum:[0,2]}, utc_offset_seconds:10800});
  });
  const result = await getWeatherData(40.6, 30.1, 1320, 17630);
  assert.equal(result.data.snowDepth, 60);
  assert.equal(result.data.forecastSource, 'Open-Meteo');
  assert.equal(result.data.forecast[0].date, '2026-12-18');
});

test('a snow-only MGM station keeps its snow reading and takes missing temperature and wind from the model', async () => {
  const { mergeStationWithModel } = await import('../src/weatherService.js');
  const now = Date.parse('2026-12-21T12:00:00Z');
  const station = { temperature:null, windSpeed:null, weatherDescription:'Bilinmiyor', snowDepth:86, snowSource:'MGM', dataSource:'MGM İstasyon', lastUpdated:'2026-12-21T09:00:00Z', liftWarning:false };
  const model = { temperature:'-4.2', windSpeed:'45.0', weatherDescription:'Hafif Kar', weatherCode:71, snowDepth:50, snowSource:'Open-Meteo', liftWarning:true, warningMessage:'Rüzgar yüksek, liftler kapanabilir', dataSource:'Open-Meteo (Model)' };
  const merged = mergeStationWithModel(station, model, now);
  assert.equal(merged.dataSource, 'MGM İstasyon');
  assert.equal(merged.snowDepth, 86);
  assert.equal(merged.snowSource, 'MGM');
  assert.equal(merged.temperature, '-4.2');
  assert.equal(merged.windSpeed, '45.0');
  assert.equal(merged.liftWarning, true);
  assert.equal(merged.weatherDescription, 'Hafif Kar');
  assert.deepEqual(merged.modelFields, ['temperature','windSpeed','weatherDescription']);
});

test('a stale or undated MGM reading is replaced by the model instead of showing dashes', async () => {
  const { mergeStationWithModel } = await import('../src/weatherService.js');
  const now = Date.parse('2026-12-21T12:00:00Z');
  const model = { temperature:'-1.0', dataSource:'Open-Meteo (Model)' };
  assert.equal(mergeStationWithModel({ temperature:'2.0', lastUpdated:'2026-12-18T09:00:00Z' }, model, now), model);
  assert.equal(mergeStationWithModel({ temperature:'2.0', lastUpdated:null }, model, now), model);
  const full = { temperature:'2.0', windSpeed:'5.0', weatherDescription:'Açık', snowDepth:30, lastUpdated:'2026-12-21T11:00:00Z' };
  assert.equal(mergeStationWithModel(full, model, now).modelFields, undefined);
  assert.equal(mergeStationWithModel(full, undefined, now), full);
});
