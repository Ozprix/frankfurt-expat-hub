import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { blogPosts } from '../src/data/blogPosts.js';
import { providerSlug } from '../src/utils/providerSlug.js';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const slugs = new Set(blogPosts.map(p => p.slug));
test('all 16 homepage guide links resolve to published local guide slugs', async () => {
  const home = await read('src/pages/HomePage.jsx');
  const links = [...home.matchAll(/\['[^']+', '([^']+)'\]/g)].map(m=>m[1]);
  assert.equal(links.length, 16);
  for (const slug of links) assert.ok(slugs.has(slug), slug);
});
test('legacy Answers redirect only exact known paths to accessible destinations', async () => {
  const redirects = (await read('public/_redirects')).split('\n').filter(l=>l.startsWith('/answers'));
  assert.equal(redirects.length,11);
  for (const line of redirects) {
    const [from,to,status] = line.trim().split(/\s+/);
    assert.ok(!from.includes('*') && !from.includes(':'));
    assert.equal(status,'301!');
    assert.ok(to === '/about' || to === '/blog' || slugs.has(to.replace('/blog/','')), to);
  }
});
test('provider slugs are unique and sitemap excludes thin provider and retired Answer pages', async () => {
  const providers = JSON.parse(await read('src/data/scraped/directory.json'));
  const paths = providers.map(providerSlug);
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(paths.every(p => /^[a-z0-9][a-z0-9_-]*$/.test(p)));
  assert.doesNotMatch(await read('public/sitemap.xml'), /\/answers\b|\/directory\/provider\//);
  assert.match(await read('netlify.toml'), /for = "\/directory\/provider\/\*"[\s\S]*?X-Robots-Tag = "noindex"/);
});
