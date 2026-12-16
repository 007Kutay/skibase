import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFeedbackHandler, validateFeedback } from '../server/feedback.js';

const valid = {requestId:'11111111-1111-4111-8111-111111111111',category:'Performans',rating:4,message:'  Sayfa çok yavaş yükleniyor.  ',website:''};
const env = {UPSTASH_REDIS_REST_URL:'https://example.upstash.io',UPSTASH_REDIS_REST_TOKEN:'test-only-token'};
const mockResponse = () => ({
  code:0, data:null, headers:{}, status(code){this.code=code; return this;}, json(data){this.data=data; return this;}, setHeader(key,value){this.headers[key]=value;},
});
const req = (body=valid) => ({method:'POST',headers:{host:'localhost','content-type':'application/json',origin:'https://localhost'},body});

test('feedback validates length, category and rating; removes unrequested identifiers', () => {
  assert.deepEqual(validateFeedback({...valid, email:'ignored', ip:'ignored', userAgent:'ignored'}),{
    id:valid.requestId,category:valid.category,rating:4,message:valid.message.trim(),
  });
  for (const body of [{...valid,message:'short'}, {...valid,message:'x'.repeat(801)}, {...valid,category:'invalid'}, {...valid,rating:9}, {...valid,website:'bot'}, {...valid,requestId:'invalid'}]) assert.equal(validateFeedback(body),null);
});
test('unconfigured server never confirms a saved message', async () => {
  const handler=createFeedbackHandler({env:{}});
  const health=mockResponse(); await handler({method:'GET'},health);
  assert.deepEqual(health.data,{available:false});
  const result=mockResponse(); await handler(req(),result);
  assert.equal(result.code,503); assert.deepEqual(result.data,{saved:false});
});
test('valid submission sends allowlisted anonymous record and confirms only storage success', async () => {
  let stored;
  const handler=createFeedbackHandler({env,request:async (url,options)=>{
    assert.equal(url,env.UPSTASH_REDIS_REST_URL);
    assert.equal(options.headers.Authorization,'Bearer test-only-token');
    const body=JSON.parse(options.body);
    assert.equal(body[0],'EVAL');
    stored=JSON.parse(body.at(-1));
    return new Response(JSON.stringify({result:1}),{status:200});
  },now:()=>Date.parse('2026-12-16T12:00:00Z')});
  const result=mockResponse();
  await handler(req({...valid,email:'ignored',ip:'ignored'}),result);
  assert.equal(result.code,201); assert.deepEqual(result.data,{saved:true});
  assert.deepEqual(Object.keys(stored).sort(),['category','createdAt','id','message','rating']);
});
test('cross-origin, invalid data, storage failure and global rate limit do not claim success', async () => {
  const handler=createFeedbackHandler({env,request:async ()=>new Response(JSON.stringify({result:0}),{status:200})});
  const cross=mockResponse(); await handler({...req(),headers:{...req().headers,origin:'https://example.com'}},cross); assert.equal(cross.code,403);
  const invalid=mockResponse(); await handler(req({...valid,message:'x'}),invalid); assert.equal(invalid.code,400);
  const limited=mockResponse(); await handler(req(),limited); assert.equal(limited.code,429);
  const failed=mockResponse(); await createFeedbackHandler({env,request:async()=>{throw Error('offline');}})(req(),failed); assert.equal(failed.code,503);
});
