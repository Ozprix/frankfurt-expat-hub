import puppeteer from 'puppeteer';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
const dist = resolve('dist'), origin='https://frankfurtexpatservices.com';
const browser=await puppeteer.launch({executablePath:process.env.PUPPETEER_EXECUTABLE_PATH || undefined,args:JSON.parse(process.env.FES_BROWSER_ARGS || '[]'),headless:true});
const errors=[];
const paths=[
 '/', '/apartments', '/frankfurt-first-30-days-checklist',
 '/blog/frankfurt-apartment-search-first-month', '/blog/frankfurt-renter-packet-checklist-newcomers',
 '/blog/frankfurt-apartment-viewing-checklist', '/blog/warm-rent-cold-rent-germany',
 '/blog/frankfurt-mietspiegel-rent-index-english', '/blog/apartment-handover-checklist-germany-frankfurt',
 '/blog/register-electricity-moving-in-frankfurt', '/germany-rental-application-kit/',
];
const kit = '/germany-rental-application-kit/';
const hasKit = new Set(paths.filter(p=> ![kit,'/blog/register-electricity-moving-in-frankfurt'].includes(p)));
const newGuides = new Map([
 ['/blog/frankfurt-mietspiegel-rent-index-english','mietspiegel-explained'],
 ['/blog/apartment-handover-checklist-germany-frankfurt','apartment-handover'],
 ['/blog/register-electricity-moving-in-frankfurt','electricity-move-in']
]);
try{
 for(const width of [360,390]){
  const context=await browser.createBrowserContext(), p=await context.newPage();
  let realRequest=0; const navigations=[], downloads=[];
  await p.setViewport({width,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.setRequestInterception(true);
  p.on('pageerror', e=>errors.push(String(e.message)));
  p.on('request', async r=>{
   try{
    const u=new URL(r.url());
    if(u.origin===origin){
     if(r.isNavigationRequest())navigations.push(u.pathname);
     let f=resolve(dist,'.'+u.pathname);
     if(!f.startsWith(dist+'/')&&f!==dist)return r.abort();
     try{if((await stat(f)).isDirectory())f=resolve(f,'index.html');await stat(f)}catch{f=resolve(dist,'spa-shell.html')}
     const ext=extname(f);
     if(ext==='.pdf')downloads.push(u.pathname);
     return r.respond({status:200,contentType:{'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.pdf':'application/pdf','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg'}[ext]||'application/octet-stream',body:await readFile(f)})
    }
    if(u.pathname.endsWith('/functions/v1/track-conversion-event')){realRequest++;return r.abort()}
    if(u.hostname.endsWith('.supabase.co'))return r.respond({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, x-client-info, content-type, x-supabase-api-version'},body:'[]'});
    // Every non-first-party request is blocked. Analytics and database write endpoints must never be reached.
    if(u.hostname==='www.googletagmanager.com'||u.pathname.endsWith('/functions/v1/track-conversion-event'))realRequest++;
    return r.abort();
   }catch{try{await r.abort()}catch{}}
  });
  const clickButton=async text=>{
    const h=await p.waitForFunction(t=>Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()===t&&!b.closest('[hidden]')),{},text);await h.asElement().click();await h.dispose();
  };
  await p.goto(origin+'/',{waitUntil:'networkidle0'});
  await clickButton('Necessary Only');
  // Opens the real standalone document, not a React Router fallback.
  await p.click('a[href="'+kit+'"]');
  await p.waitForSelector('#compare');
  assert.equal(new URL(p.url()).pathname,kit);assert.ok(navigations.includes(kit));
  await p.click('#copy'); // clipboard may not be granted in headless; both copy/fallback remain usable
  await p.waitForFunction(()=>/Copied|Selected/.test(document.querySelector('#status')?.textContent));
  assert.match(await p.$eval('#status',e=>e.textContent),/Copied|Selected/);
  for(const path of paths){
   await p.goto(origin+path,{waitUntil:'networkidle0'});
   await p.waitForSelector('h1');
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,path+' overflow at '+width);
   if(hasKit.has(path))assert.ok(await p.$('a[href^="'+kit+'"]'),path+' missing kit link');
   if(newGuides.has(path)){
    const name=newGuides.get(path);
    await p.waitForFunction(s=>document.querySelector('img[src="/guides/'+s+'.svg"]')?.complete && document.querySelector('img[src="/guides/'+s+'.svg"]')?.naturalWidth>0,{},name);
    assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),origin+path);
    assert.equal(await p.$eval('meta[property="og:image"]',e=>e.content),origin+'/guides/'+name+'.png');
   }
  }
  await p.goto(origin+'/blog/warm-rent-cold-rent-germany',{waitUntil:'networkidle0'});
  await p.click('a[href="'+kit+'#cost"]');
  await p.waitForSelector('#compare');
  assert.equal(new URL(p.url()).hash,'#cost');assert.match(await p.$eval('#result',e=>e.textContent),/1,080\.00.*1,065\.00/);
  await p.goto(origin+'/blog/apartment-handover-checklist-germany-frankfurt',{waitUntil:'networkidle0'});
  assert.ok(await p.$('a[download][href="/guides/apartment-handover-checklist.pdf"]'));
  const pdf=await p.evaluate(async()=>{const r=await fetch('/guides/apartment-handover-checklist.pdf');return {status:r.status,head:new TextDecoder().decode((new Uint8Array(await r.arrayBuffer())).slice(0,5))}});
  assert.equal(pdf.status,200);assert.equal(pdf.head,'%PDF-');
  assert.ok(downloads.includes('/guides/apartment-handover-checklist.pdf'));
  assert.equal(realRequest,0);
  await context.close();
  console.log(width+'px: '+paths.length+' routes, native kit links, figures, metadata, PDF, no horizontal overflow, no real requests');
 }
 assert.deepEqual(errors,[]);
 console.log('Q1 housing mobile checks passed with all external requests intercepted.');
}finally{await browser.close()}
