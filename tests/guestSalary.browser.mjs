import puppeteer from 'puppeteer';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
import { estimateMonthlyPayroll2026 } from '../src/utils/payroll2026.js';
import { formatEuro } from '../src/utils/publicTools.js';

// Built local files only. All browser networking is intercepted;
// fake salaries and account fixtures never reach production.
const origin = 'https://frankfurtexpatservices.com';
const dist = resolve('dist');
const salary = '/tools/german-tax-calculator-frankfurt';
const browser = await puppeteer.launch({
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
  args: JSON.parse(process.env.FES_BROWSER_ARGS || '[]'),
  headless: true,
});
const defaults = { gross: '3000', taxClass:'1', churchRate:'0', childAllowance:'0', saxon:'no', careStatus:'surcharge', careChildren:'0', healthExtra:'2.90' };
const testInputs = ['6432.17', '7421.29'];
const errors = [];
async function isolatedPage(width) {
  const ctx = await browser.createBrowserContext(), p = await ctx.newPage(), requests = [], writes = [];
  await p.setViewport({ width, height: 844, isMobile:width<600, hasTouch:width<600, deviceScaleFactor:1 });
  await p.setRequestInterception(true);
  p.on('pageerror', e => errors.push(e.message));
  p.on('request', async r => {
    try {
      const u = new URL(r.url());
      if (u.origin === origin) {
        let f = resolve(dist, '.' + u.pathname);
        if (!f.startsWith(dist + '/') && f !== dist) return r.abort();
        try { if ((await stat(f)).isDirectory()) f=resolve(f,'index.html'); await stat(f); }
        catch { f=resolve(dist,'spa-shell.html'); }
        return r.respond({status:200, contentType:{'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg'}[extname(f)] || 'application/octet-stream',body:await readFile(f)});
      }
      requests.push({url:r.url(),body:r.postData() || '',method:r.method()});
      if (r.method()==='POST' || r.method()==='PATCH' || r.method()==='PUT' || r.method()==='DELETE') writes.push(r.url());
      if (u.hostname==='www.googletagmanager.com') return r.respond({status:200,contentType:'application/javascript',body:'/* synthetic analytics stub */'});
      if (u.hostname.endsWith('.supabase.co')) return r.respond({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, x-client-info, content-type, x-supabase-api-version'},body:'[]'});
      return r.abort();
    } catch { try { await r.abort(); } catch {} }
  });
  const button = async text => {const h=await p.waitForFunction(t=>Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()===t&&!b.closest('[hidden]')),{},text); await h.asElement().click(); await h.dispose();};
  const edit = async value => {
    await p.$eval('#payroll-gross', (e,v)=>{ const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; set.call(e,v); e.dispatchEvent(new Event('input',{bubbles:true})); }, value);
  };
  return {ctx,p,requests,writes,button,edit};
}
try {
  for (const width of [360,390,1280]) {
    const {ctx,p,requests,writes,button,edit}=await isolatedPage(width);
    const taggedUrl = origin + salary + '?utm_source=facebook&utm_medium=organic_social&utm_campaign=frankfurt_organic_social&utm_content=ozprix_page';
    await p.goto(taggedUrl,{waitUntil:'networkidle0'});
    await p.waitForSelector('#payroll-gross');
    const netText = formatEuro(estimateMonthlyPayroll2026(defaults).net/100);
    assert.ok((await p.$eval('#tax',e=>e.textContent)).includes(netText));
    assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),origin+salary);
    assert.match(await p.title(),/2026 German Gross-to-Net/);
    assert.match(await p.$eval('meta[name=description]',e=>e.content),/No account needed/);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
    assert.ok(await p.$('a[href="#tax"]'));
    if (width < 600) {
      await p.click('a[href="#tax"]');
      await p.waitForFunction(()=>location.hash==='#tax'&&document.querySelector('#tax').getBoundingClientRect().top<140);
    }
    assert.equal(await p.evaluate(()=>document.querySelector('#payroll-gross').value),'3000');
    // No cookies need be accepted to calculate.
    const rejected=await p.$eval('body',e=>e.textContent.includes('Necessary Only'));
    if(rejected) await button('Necessary Only');
    await edit(testInputs[0]);
    const expected=formatEuro(estimateMonthlyPayroll2026({...defaults,gross:testInputs[0]}).net/100);
    await p.waitForFunction(e=>document.querySelector('#tax')?.textContent.includes(e),{},expected);
    assert.equal(requests.filter(r=>r.url.includes('googletagmanager')).length,0);
    assert.equal(writes.length,0);
    assert.equal(await p.evaluate(v=>JSON.stringify({...localStorage,...sessionStorage}).includes(v),testInputs[0]),false);
    await edit('1750');
    await p.waitForFunction(()=>document.querySelector('#tax')?.textContent.includes('Minijobs and Midijobs use different rules'));
    assert.doesNotMatch(await p.$eval('#tax',e=>e.textContent),/Estimated take-home pay/);
    await edit('3000');
    await p.waitForFunction(e=>document.querySelector('#tax')?.textContent.includes(e),{},netText);
    assert.match(await p.$eval('#tax',e=>e.textContent),/2027 tax year/);
    // Consent does not alter the calculation or disclose its values.
    await button('Cookie Settings');await button('Allow Analytics');
    await p.waitForFunction(()=>window.dataLayer?.length>0);
    await edit(testInputs[1]);
    const expected2=formatEuro(estimateMonthlyPayroll2026({...defaults,gross:testInputs[1]}).net/100);
    await p.waitForFunction(e=>document.querySelector('#tax')?.textContent.includes(e),{},expected2);
    const analytics=await p.evaluate(()=>JSON.stringify((window.dataLayer||[]).map(v=>Array.from(v))));
    for(const input of testInputs) {
      assert.ok(!JSON.stringify(requests).includes(input),'salary transmitted');
      assert.ok(!analytics.includes(input),'salary in analytics');
    }
    assert.ok(!analytics.includes(expected2));
    assert.equal(writes.length,0);
    await button('Cookie Settings');await button('Necessary Only');
    assert.equal(await p.evaluate(()=>window['ga-disable-G-1V4VT4RGBT']),true);
    await p.goto(origin+'/tools#tax',{waitUntil:'networkidle0'});
    await p.waitForSelector('#tax a[href="'+salary+'"]');
    assert.equal(await p.$('#payroll-gross'),null);
    assert.equal(await p.$('#currency'),null);
    await p.click('#tax a[href="'+salary+'"]');
    await p.waitForSelector('#payroll-gross');
    assert.equal(new URL(p.url()).pathname,salary);
    assert.equal(await p.$eval('#payroll-gross',e=>e.value),'3000');
    if(process.env.FES_GUEST_SCREENSHOTS) await p.screenshot({path:resolve('/tmp','frankfurt-guest-'+width+'.png'),fullPage:false});
    // Verify every non-public tool still points to signup and does not expose
    // the salary component, and protected dashboard still redirects.
    for(const slug of ['currency-converter-frankfurt','qr-code-generator','password-generator']){
      await p.goto(origin+'/tools/'+slug,{waitUntil:'networkidle0'});
      await p.waitForFunction(()=>document.querySelector('h1')?.textContent.length>0);
      assert.equal(await p.$('#payroll-gross'),null);
      assert.ok(await p.$('a[href="/signup"]'));
    }
    await p.goto(origin+'/dashboard',{waitUntil:'networkidle0'});
    await p.waitForFunction(()=>location.pathname==='/login');
    assert.equal(writes.length,0);
    await ctx.close();
    console.log(width+'px: guest access, official fixture result, validation, consent/no salary transmission, tools hub and protected routes passed.');
  }
  assert.deepEqual(errors,[]);
  console.log('All guest salary browser tests passed (isolated; no production requests).');
}finally{await browser.close();}
