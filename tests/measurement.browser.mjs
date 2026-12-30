import puppeteer from 'puppeteer';
// Run after npm run build. All requests are intercepted and answered from dist or synthetic fixtures. No production service is contacted.
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
const dist=resolve(process.cwd(),'dist'), origin='https://frankfurtexpatservices.com';
const browser=await puppeteer.launch({executablePath:process.env.PUPPETEER_EXECUTABLE_PATH || undefined,args:JSON.parse(process.env.FES_BROWSER_ARGS || '[]'),headless:true});
const ctx=await browser.createBrowserContext(), p=await ctx.newPage();
const sent=[], gaLoads=[], pdfs=[], errors=[];
await p.setRequestInterception(true);
p.on('pageerror', e=>errors.push(String(e.message)));
p.on('request', async r=>{
 try {
  const u=new URL(r.url());
  if(u.origin===origin){
    let file=resolve(dist,'.'+u.pathname);
    if(!file.startsWith(dist+'/')&&file!==dist)return r.abort();
    try { if((await stat(file)).isDirectory()) file=resolve(file,'index.html'); await stat(file); }
    catch{file=resolve(dist,'spa-shell.html');}
    const ext=extname(file);const type={'.html':'text/html','.js':'application/javascript','.css':'text/css','.pdf':'application/pdf','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'}[ext]||'application/octet-stream';
    if(ext==='.pdf') pdfs.push(u.pathname);
    return r.respond({status:200,contentType:type,body:await readFile(file)});
  }
  if(u.hostname==='www.googletagmanager.com'){gaLoads.push(u.pathname);return r.respond({status:200,contentType:'application/javascript',body:'/* synthetic stub: zero real analytics traffic */'});}
  if(u.pathname.endsWith('/functions/v1/track-conversion-event')){
    if(r.method()==='POST')sent.push(JSON.parse(r.postData()));
    return r.respond({status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type'}});
  }
  if(u.hostname.endsWith('.supabase.co'))return r.respond({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, x-client-info, content-type, x-supabase-api-version'},body:'[]'});
  return r.abort();
 }catch(e){try{await r.abort()}catch{}}
});
const buttons = async text => {const handle=await p.waitForFunction(t=>Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()===t&&!b.closest('[hidden]')),{},text);const el=handle.asElement();await el.click();await handle.dispose();};
const events = async name=>p.evaluate(n=>(window.dataLayer||[]).map(v=>Array.from(v)).filter(v=>v[0]==='event'&&v[1]===n),name);
const waitSent=async count=>{for(let i=0;i<80&&sent.length<count;i++)await new Promise(r=>setTimeout(r,50));assert.equal(sent.length,count);};
try{
 await p.evaluateOnNewDocument(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{}},configurable:true});});
 await p.goto(origin+'/germany-rental-application-kit/?utm_source=facebook&utm_medium=organic_social&utm_campaign=frankfurt_launch_dec26&utm_content=personal_profile_rent_total&secret=DO_NOT_SEND#cost',{waitUntil:'networkidle0'});
 await p.waitForSelector('#privacy-choices:not([hidden])');
 assert.match(await p.$eval('#result',e=>e.textContent),/1,080\.00.*1,065\.00/);
 assert.equal(gaLoads.length,0); assert.equal(sent.length,0);
 await buttons('Necessary Only');await buttons('Copy German message');assert.equal(await p.$eval('#status',e=>e.textContent),'Copied.');
 assert.equal(gaLoads.length,0);assert.equal(sent.length,0);
 await buttons('Cookie Settings');await buttons('Allow Analytics');
 await p.waitForFunction(()=>window.dataLayer?.length>0);await p.waitForFunction(()=>document.querySelector('#privacy-choices').hidden);
 assert.equal((await events('page_view')).length,1);assert.ok(JSON.stringify(await events('page_view')).includes('personal_profile_rent_total'));assert.doesNotMatch(JSON.stringify(await events('page_view')),/DO_NOT_SEND/);
 await buttons('Copy German message');await waitSent(1);
 assert.equal(sent[0].event_name,'rental_kit_message_copy');
 await p.click('a[download="Rental-Kit-Preview.pdf"]');await waitSent(2);assert.equal(sent[1].event_name,'rental_kit_pdf_click');
 await p.click('#compare input');await p.keyboard.press('ArrowUp');await waitSent(3);assert.equal(sent[2].event_name,'rental_kit_compare_used');
 assert.ok(sent.every(e=>e.placement==='personal_profile'&&e.analytics_consent===true&&Object.keys(e).sort().join(',')==='analytics_consent,event_name,page,placement'));
 await p.goto(origin+'/frankfurt-first-30-days-checklist',{waitUntil:'networkidle0'});
 await buttons('Download free PDF');await waitSent(4);assert.equal(sent[3].event_name,'checklist_export');assert.equal(sent[3].placement,'personal_profile');assert.equal((await events('checklist_export')).length,1);
 // Confirm consent sharing between SPA and kit and withdrawal leaves all functionality intact.
 await p.goto(origin+'/germany-rental-application-kit/',{waitUntil:'networkidle0'});await buttons('Cookie Settings');await buttons('Necessary Only');await buttons('Copy German message');assert.equal(sent.length,4);assert.equal(await p.evaluate(()=>window['ga-disable-G-1V4VT4RGBT']),true);
 console.log('Isolated Chromium passed: reject/accept/withdraw, exact campaign, PDF click, clipboard success, calculator interaction, guest checklist export, cross-page placement; no real external requests.');
 for (const [slug,expected] of [
 ['household-contents-insurance-hausrat-germany-expats','Home contents insurance in Germany'],
 ['altersvorsorgedepot-2027-private-pension-reform-germany','Altersvorsorgedepot 2027'],
 ['riester-ruerup-private-pension-germany-expats','Riester vs Rürup vs private pension'],
 ['anmeldung-frankfurt-checklist','Anmeldung Frankfurt: address registration checklist'],
 ['wohnungsgeberbestaetigung-explained','Wohnungsgeberbestätigung: Frankfurt landlord form'],
 ['buergeramt-appointment-frankfurt','Bürgeramt Frankfurt appointments']
 ]) {
  await p.goto(origin+'/blog/'+slug,{waitUntil:'networkidle0'});
  await p.waitForFunction(title=>document.querySelector('h1')?.textContent.includes(title),{},expected);
  assert.ok((await p.title()).includes(expected));
 }
 await p.goto(origin+'/partners',{waitUntil:'networkidle0'});
 await p.waitForFunction(()=>document.querySelector('meta[name=robots]')?.content.includes('noindex'));
 await p.goto(origin+'/germany-rental-application-kit/',{waitUntil:'networkidle0'});
 assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),origin+'/germany-rental-application-kit/');
 assert.equal(sent.length,4);
 console.log('Six revised guides render with updated titles, empty Partners noindex and rental canonical confirmed.');
 console.log('Browser page errors:',JSON.stringify(errors));assert.equal(errors.length,0);
} finally {await browser.close();}
