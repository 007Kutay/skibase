import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

test('Explore and resort detail render shared snow validity; source label marks future data', async () => {
  const vite = await createServer({ server: { middlewareMode:true, watch:null }, appType:'custom' });
  try {
    const { default:Explore } = await vite.ssrLoadModule('/src/Explore.jsx');
    const { default:ResortDetail } = await vite.ssrLoadModule('/src/ResortDetail.jsx');
    const { WeatherSource } = await vite.ssrLoadModule('/src/ui.jsx');
    const resorts = JSON.parse(readFileSync(new URL('../src/resorts.json', import.meta.url)));
    const now = Date.now();
    const fresh = {data:{dataSource:'MGM İstasyon',snowSource:'MGM',snowDepth:0,lastUpdated:new Date(now).toISOString()}};
    const stale = {data:{...fresh.data,snowDepth:999,lastUpdated:new Date(now-48*3600000).toISOString()}};
    const entries = Object.fromEntries(resorts.map((r,i)=>[r.id,i===0?stale:fresh]));
    const explore = renderToStaticMarkup(React.createElement(Explore,{resorts,entries}));
    assert.match(explore,/24 saatten eski/);
    assert.match(explore,/>0 cm</);
    assert.doesNotMatch(explore,/>999 cm</);
    const detail = renderToStaticMarkup(React.createElement(ResortDetail,{selectedResort:resorts[0],entry:stale}));
    assert.match(detail,/24 saatten eski/);
    assert.doesNotMatch(detail,/>999 cm</);
    const future = renderToStaticMarkup(React.createElement(WeatherSource,{entry:{data:{...fresh.data,lastUpdated:new Date(now+3600000).toISOString()}},now}));
    assert.match(future,/Gelecek tarihli veri/);
  } finally {
    await vite.close();
  }
});
