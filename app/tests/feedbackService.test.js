import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildFeedbackPayload, feedbackAvailable, sendFeedback, WEB3FORMS_ENDPOINT } from '../src/feedbackService.js';

const KEY = '00000000-0000-4000-8000-000000000000';
const json = (data, status = 200) => new Response(JSON.stringify(data), { status });

test('form is only available with a well-formed Web3Forms key', () => {
  assert.equal(feedbackAvailable(''), false);
  assert.equal(feedbackAvailable('ANAHTARIN'), false);
  assert.equal(feedbackAvailable(KEY), true);
});

test('payload carries only category, rating and message', () => {
  const payload = buildFeedbackPayload({ category: 'Performans', rating: 4, message: '  Sayfa çok yavaş yükleniyor.  ', email: 'x@y.z' }, KEY);
  assert.deepEqual(Object.keys(payload).sort(), ['Konu', 'Puan', 'access_key', 'from_name', 'message', 'subject'].sort());
  assert.equal(payload.message, 'Sayfa çok yavaş yükleniyor.');
  assert.equal(payload.Puan, '4/5');
  assert.equal(buildFeedbackPayload({ category: 'Diğer', rating: null, message: 'Yeterince uzun bir mesaj.' }, KEY).Puan, 'Belirtilmedi');
  for (const bad of [{ category: 'X', message: 'Yeterince uzun bir mesaj.' }, { category: 'Diğer', message: 'kısa' }, { category: 'Diğer', message: 'x'.repeat(801) }, { category: 'Diğer', rating: 9, message: 'Yeterince uzun bir mesaj.' }]) {
    assert.equal(buildFeedbackPayload(bad, KEY), null);
  }
});

test('success is reported only when Web3Forms confirms', async () => {
  const calls = [];
  const ok = await sendFeedback({ a: 1 }, async (url, options) => { calls.push([url, options.method]); return json({ success: true }); });
  assert.deepEqual(calls, [[WEB3FORMS_ENDPOINT, 'POST']]);
  assert.equal(ok.ok, true);
  assert.equal((await sendFeedback({}, async () => json({ success: false }))).ok, false);
  assert.equal((await sendFeedback({}, async () => json({ success: true }, 500))).ok, false);
  assert.equal((await sendFeedback({}, async () => new Response('not json'))).ok, false);
});
