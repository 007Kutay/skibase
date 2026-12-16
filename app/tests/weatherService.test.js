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
    : json([{tarihGun1:'2026-12-16', enDusukGun1:null, enYuksekGun1:0}]));
  const result = await getWeatherData(1, 2, 3, 4);
  assert.equal(result.success,true);
  assert.equal(result.data.temperature,null);
  assert.equal(result.data.windSpeed,'0.0');
  assert.equal(result.data.snowDepth,null);
  assert.equal(result.data.lastUpdated,null);
  assert.equal(result.data.liftWarning,false);
  assert.equal(result.data.forecast[0].minTemp,'—');
});
test('fallback has no snow measurements and labels model forecast', async t => {
  t.mock.method(globalThis, 'fetch', async url => String(url).startsWith('https://api.open-meteo.com')
    ? json({current:{temperature_2m:0, wind_speed_10m:42, weather_code:0,time:'2026-12-16T14:30'}, utc_offset_seconds:10800})
    : new Response('',{status:503}));
  const result = await getWeatherData(1,2,3,4);
  assert.equal(result.success,true);
  assert.equal(result.data.temperature,'0.0');
  assert.equal(result.data.snowDepth,null);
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
