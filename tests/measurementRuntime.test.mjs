import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { approvedFrankfurtCampaign, campaignPlacement } from '../src/utils/frankfurtCampaign.js';
import { analyticsAllowed, recordConversion, recordPageView, recentPlacement, disableAnalytics, sanitizedLocation, DEFAULT_GA_ID } from '../src/utils/measurementRuntime.js';
import { validatedConversion, conversionPage } from '../supabase/functions/track-conversion-event/policy.js';
import { createConversionHandler } from '../supabase/functions/track-conversion-event/handler.js';
const base = 'https://frankfurtexpatservices.com';
const legacy = '?utm_source=facebook&utm_medium=organic_social&utm_campaign=frankfurt_launch_dec26&utm_content=';
const future = '?utm_source=facebook&utm_medium=organic_social&utm_campaign=frankfurt_organic_social&utm_content=';
const origin = base;
const request = (body, options={}) => new Request('https://example.test/functions/v1/track-conversion-event',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...options.headers},body:typeof body==='string'?body:JSON.stringify(body)});
const storage = () => {const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};};
function fakeBrowser(path, search='', consent=null, origin=base) {
  const localStorage=storage(),sessionStorage=storage(),scripts=[],sent=[];
  if(consent!==null)localStorage.setItem('fes_cookie_consent',JSON.stringify(consent));
  globalThis.window={location:{pathname:path,search,origin,hostname:new URL(origin).hostname},localStorage,sessionStorage};
  globalThis.document={title:'Synthetic public page',referrer:'https://facebook.com/referral?hidden=secret',cookie:'',getElementById:id=>scripts.find(s=>s.id===id),createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}};
  globalThis.fetch=async (url,options)=>{sent.push({url,options});return {ok:true};};
  return {localStorage,sessionStorage,scripts,sent};
}
const allowedBody={event_name:'checklist_export',page:'first_30_days',placement:'ozprix_page',analytics_consent:true};
test('all known Dec campaign variants accepted only on their exact paths',()=>{
  const entries={
    '/blog/frankfurt-renter-packet-checklist-newcomers':['ozprix_page_flat_viewing','personal_profile_flat_viewing'],
    '/frankfurt-first-30-days-checklist':['ozprix_page_holiday_office_hours','personal_profile_holiday_office_hours'],
    '/tools/german-tax-calculator-frankfurt':['ozprix_page_2026_take_home_pay'],
    '/blog/open-german-bank-account-frankfurt-expats':['ozprix_page_bank_account'],
    '/germany-rental-application-kit/':['ozprix_page_rent_total','personal_profile_rent_total'],
  };
  for(const [path,tags] of Object.entries(entries))for(const tag of tags){
    assert.equal(approvedFrankfurtCampaign(path,legacy+tag+'&fbclid=DO_NOT_SEND'),legacy+tag);
    assert.equal(approvedFrankfurtCampaign('/blog/other-guide',legacy+tag),'');
  }
  assert.equal(approvedFrankfurtCampaign('/blog/example',future+'personal_profile&private_input=SECRET'),future+'personal_profile');
  for(const path of ['/login','/account','/budget/123/edit','/directory/provider/name'])assert.equal(approvedFrankfurtCampaign(path,future+'ozprix_page'),'');
  assert.equal(approvedFrankfurtCampaign('/blog/example',future+'user_email@example.com'),'');
  assert.equal(approvedFrankfurtCampaign('/blog/example',future+'ozprix_page&utm_content=personal_profile'),'');
});
test('strict opt-in and production origin required for any collection',async()=>{
  for(const consent of [null,{analytics:false},{analytics:'true'}]){
    const {sent,scripts,sessionStorage}=fakeBrowser('/frankfurt-first-30-days-checklist',future+'ozprix_page',consent);
    assert.equal(analyticsAllowed(),false);assert.equal(recordPageView(),false);assert.deepEqual(await recordConversion('checklist_export'),{skipped:true});
    assert.equal(sent.length,0);assert.equal(scripts.length,0);assert.equal(sessionStorage.getItem('fes_campaign_placement'),null);
  }
  const preview=fakeBrowser('/germany-rental-application-kit/',future+'personal_profile',{analytics:true},'http://localhost:4173');
  assert.equal(recordPageView(),false);await recordConversion('rental_kit_pdf_click');assert.equal(preview.sent.length,0);
});
test('one shared runtime sends sanitized URLs and minimal event fields',async()=>{
  const f=fakeBrowser('/germany-rental-application-kit/',legacy+'personal_profile_rent_total&amount=PRIVATE',{analytics:true});
  assert.equal(recordPageView(),true);assert.equal(f.scripts.length,1);
  const ga=window.dataLayer.map(v=>Array.from(v));
  assert.equal(ga.filter(v=>v[0]==='event'&&v[1]==='page_view').length,1);
  assert.ok(JSON.stringify(ga).includes('personal_profile_rent_total'));
  assert.doesNotMatch(JSON.stringify(ga),/PRIVATE|hidden=secret/);
  await recordConversion('rental_kit_pdf_click');
  assert.equal(f.sent.length,1);const call=f.sent[0].options;
  assert.equal(call.credentials,'omit');assert.equal(call.referrerPolicy,'no-referrer');
  assert.deepEqual(JSON.parse(call.body),{event_name:'rental_kit_pdf_click',page:'rental_kit',placement:'personal_profile',analytics_consent:true});
  assert.equal(window.dataLayer.map(v=>Array.from(v)).filter(v=>v[0]==='event'&&v[1]==='rental_kit_pdf_click').length,1);
  f.localStorage.setItem('fes_cookie_consent',JSON.stringify({analytics:false}));disableAnalytics();
  assert.equal(window['ga-disable-'+DEFAULT_GA_ID],true);assert.equal(f.sessionStorage.getItem('fes_campaign_placement'),null);
  await recordConversion('rental_kit_pdf_click');assert.equal(f.sent.length,1);
});
test('only consented fixed placement is carried across same-tab navigation for 30 minutes',()=>{
  const f=fakeBrowser('/blog/example',future+'ozprix_page',{analytics:true});
  assert.equal(recentPlacement('/blog/example',future+'ozprix_page',1000),'ozprix_page');
  assert.equal(recentPlacement('/frankfurt-first-30-days-checklist','',1000+29*60*1000),'ozprix_page');
  assert.equal(recentPlacement('/frankfurt-first-30-days-checklist','',1000+30*60*1000),'unattributed');
  assert.equal(f.sessionStorage.getItem('fes_campaign_placement'),null);
  assert.equal(sanitizedLocation('/budget/private-id/edit','?email=private',base),null);
  assert.equal(sanitizedLocation('/blog/example','?email=private',base),base+'/blog/example');
});
test('server validates consent, exact event/category/placement, origin and bounded payload; discards identifying extras',async()=>{
  assert.deepEqual(validatedConversion({...allowedBody,visitor_id:'ignored',page_path:'/private/email',metadata:{rent:123}}),{event_name:'checklist_export',page:'first_30_days',placement:'ozprix_page'});
  const stored=[];const handler=createConversionHandler({increment:async row=>{stored.push(row);return true;}});
  for(const body of [{...allowedBody,analytics_consent:false},{...allowedBody,event_name:'__proto__'},{...allowedBody,page:'signup'},{...allowedBody,placement:'private@email'},'not json']) assert.equal((await handler(request(body))).status,400);
  assert.equal((await handler(request({...allowedBody,metadata:'x'.repeat(2000)}))).status,413);
  assert.equal((await handler(request(allowedBody,{headers:{Origin:'https://other.example'}}))).status,403);
  assert.equal(stored.length,0);assert.equal((await handler(request({...allowedBody,user_id:'ignore-me'}))).status,204);
  assert.deepEqual(stored,[{event_name:'checklist_export',page:'first_30_days',placement:'ozprix_page'}]);
  assert.equal((await handler(new Request('https://example.test',{method:'OPTIONS',headers:{Origin:origin}}))).status,204);
  assert.equal((await createConversionHandler({increment:async()=>false})(request(allowedBody))).status,503);
});
test('migration has only aggregate columns, server roles and bounded buckets; old client insert not used',async()=>{
  const sql=await readFile(new URL('../src/database/conversion_daily_counts.sql',import.meta.url),'utf8');
  assert.match(sql,/PRIMARY KEY \(event_day,event_name,page,placement\)/);
  assert.match(sql,/REVOKE ALL ON TABLE public\.conversion_daily_counts FROM PUBLIC, anon, authenticated/);
  assert.match(sql,/REVOKE ALL ON FUNCTION public\.increment_conversion_daily\(text,text,text\) FROM PUBLIC, anon, authenticated/);
  assert.match(sql,/ENABLE ROW LEVEL SECURITY/);assert.match(sql,/LEAST\(counts.event_count \+ 1, 10000\)/);
  const columns=sql.split('CREATE TABLE')[1].split('PRIMARY KEY')[0];assert.doesNotMatch(columns,/(?:visitor|user|session|metadata|ip_address)_id/);
  const tracker=await readFile(new URL('../src/utils/conversionTracking.js',import.meta.url),'utf8');assert.doesNotMatch(tracker,/\.insert\(/);
});
