import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {blogPosts} from '../src/data/blogPosts.js';
import {q1HousingGuides} from '../src/data/q1HousingGuides.js';
import {RENTAL_KIT_PATH,rentalKitFor,rentalKitVariantForGuide,isNativeRentalKitLink} from '../src/utils/rentalKitLinks.js';

const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
test('three original guides are present once, source-linked, and discoverable in the sitemap',async()=>{
 const slugs=blogPosts.map(p=>p.slug);
 assert.equal(new Set(slugs).size,slugs.length);
 assert.equal(q1HousingGuides.length,3);
 const sitemap=await read('public/sitemap.xml');
 for(const p of q1HousingGuides) {
  assert.ok(slugs.includes(p.slug));
  assert.equal(p.category,'Housing');
  assert.ok(p.sections.length>=6);
  assert.ok(p.links.some(l=>l.href.startsWith('https://')));
  assert.equal(sitemap.split('https://frankfurtexpatservices.com/blog/'+p.slug+'</loc>').length,2,p.slug);
  for (const link of p.links.filter(l=>l.href.startsWith('/blog/'))) assert.ok(slugs.includes(link.href.slice(6)),link.href);
  assert.ok((await stat(new URL('../public'+p.imageUrl,import.meta.url))).size>1000);
  assert.ok((await stat(new URL('../public'+p.ogImage,import.meta.url))).size>1000);
 }
});
test('rental tool calls to action point to the real standalone route, never the SPA',async()=>{
 const page=await read('public/germany-rental-application-kit/index.html');
 for (const slug of ['frankfurt-apartment-search-first-month','frankfurt-renter-packet-checklist-newcomers','frankfurt-apartment-viewing-checklist','warm-rent-cold-rent-germany','frankfurt-mietspiegel-rent-index-english']){
  const variant=rentalKitVariantForGuide(slug);assert.ok(variant,slug);
  const href=rentalKitFor(variant).href;assert.ok(isNativeRentalKitLink(href));
  const fragment=href.split('#')[1];if(fragment)assert.ok(page.includes('id="'+fragment+'"'));
 }
 assert.equal(rentalKitVariantForGuide('eu-blue-card-frankfurt-guide'),null);
 assert.equal(isNativeRentalKitLink('/blog/fake'),false);
 assert.equal(isNativeRentalKitLink(RENTAL_KIT_PATH+'other'),false);
 const component=await read('src/components/RentalKitCallout.jsx');
 assert.match(component,/<a href=\{href\}/);
 assert.doesNotMatch(component,/<Link/);
});
test('handover PDF is a real two-page printable artifact, not a checkout or signup',async()=>{
 const p=q1HousingGuides.find(p=>p.slug==='apartment-handover-checklist-germany-frankfurt');
 assert.equal(p.download.href,'/guides/apartment-handover-checklist.pdf');
 const pdf=await readFile(new URL('../public'+p.download.href,import.meta.url));
 assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
 assert.ok(pdf.length>10000);
 assert.match(await read('src/pages/BlogPostPage.jsx'),/<a href=\{post.download.href\} download/);
});
