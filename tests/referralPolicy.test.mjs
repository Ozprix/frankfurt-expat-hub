import test from 'node:test';
import assert from 'node:assert/strict';
import { activeReferralUrl, buildReferralClick, cleanReferralSource, safeReferralUrl } from '../supabase/functions/track-referral-click/policy.js';
import { createReferralHandler } from '../supabase/functions/track-referral-click/handler.js';
const synthetic = { slug: 'approved-example', active: true, referral_url: 'https://example.com/offer?tag=sample' };
const send = (handler, body) => handler(new Request('https://example.test/track', { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } }));
const setup = (partner = synthetic, fail = false) => {
  const calls = [];
  const handler = createReferralHandler({
    findPartner: async () => partner,
    insertClick: async (row) => { calls.push(row); if (fail) throw new Error('test'); return true; },
  });
  return { calls, handler };
};
test('active approved HTTPS links retain exact campaign parameters', () => {
  assert.equal(activeReferralUrl(synthetic), synthetic.referral_url);
  assert.equal(activeReferralUrl({ ...synthetic, active: false }), null);
  assert.equal(activeReferralUrl({ ...synthetic, referral_url: 'javascript:alert(1)' }), null);
  assert.equal(safeReferralUrl('https://username:password@example.com'), null);
});
test('source removes query and fragments and rejects unknown and external URLs', () => {
  assert.equal(cleanReferralSource('/directory?category=banking'), '/directory');
  assert.equal(cleanReferralSource('/blog/some-guide?email=a@example.com#heading'), '/blog/some-guide');
  assert.equal(cleanReferralSource('/account/private'), null);
  assert.equal(cleanReferralSource('https://example.test/partners'), null);
});
test('no valid explicit analytics consent means no click payload', () => {
  for (const consent of [false, null, undefined, 'true', 1]) assert.equal(buildReferralClick(synthetic.slug, '/partners', consent), null);
  assert.deepEqual(buildReferralClick(synthetic.slug, '/partners', true), { partner_slug: synthetic.slug, source_page: '/partners', analytics_consent: true });
});
test('paused or nonexistent partner returns no URL and no click', async () => {
  for(const p of [{...synthetic,active:false},null]){
    const {calls,handler}=setup(p);
    const res=await send(handler,{partner_slug:synthetic.slug,source_page:'/partners',analytics_consent:true});
    assert.equal(res.status,404);
    assert.equal((await res.json()).url,undefined);
    assert.deepEqual(calls,[]);
  }
});
test('legacy client gets URL but no click, even with user and session identifiers', async () => {
  const {calls,handler}=setup();
  const res=await send(handler,{partner_slug:synthetic.slug,source_page:'/partners',session_id:'private-session',user_id:'private-user'});
  assert.deepEqual(await res.json(),{url:synthetic.referral_url,tracked:false});
  assert.deepEqual(calls,[]);
});
test('consented click stores only partner and clean source', async () => {
  const {calls,handler}=setup();
  const res=await send(handler,{partner_slug:synthetic.slug,source_page:'/blog/sample-guide?email=private#section',analytics_consent:true,session_id:'private',user_id:'private'});
  assert.equal((await res.json()).tracked,true);
  assert.deepEqual(calls,[{partner_slug:synthetic.slug,source_page:'/blog/sample-guide'}]);
});
test('tracking failure does not stop access to approved link', async () => {
  const {handler}=setup(synthetic,true);
  const res=await send(handler,{partner_slug:synthetic.slug,source_page:'/partners',analytics_consent:true});
  assert.deepEqual(await res.json(),{url:synthetic.referral_url,tracked:false});
});
test('malformed partner or unsafe url never opens', async () => {
  const {handler,calls}=setup({...synthetic,referral_url:'http://example.test'});
  assert.equal((await send(handler,{partner_slug:'../outside',source_page:'/partners',analytics_consent:true})).status,400);
  assert.equal((await send(handler,{partner_slug:synthetic.slug,source_page:'/partners',analytics_consent:true})).status,404);
  assert.deepEqual(calls,[]);
});
