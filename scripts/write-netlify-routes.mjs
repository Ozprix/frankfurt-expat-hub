import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createClient } from 'contentful';
import { loadEnv } from 'vite';
import { blogPosts } from '../src/data/blogPosts.js';
import { providerSlug } from '../src/utils/providerSlug.js';

const file = (name) => new URL(`../${name}`, import.meta.url);
const root = fileURLToPath(file(''));
const [app, sitemap, redirects] = await Promise.all([
  readFile(file('src/App.jsx'), 'utf8'),
  readFile(file('public/sitemap.xml'), 'utf8'),
  readFile(file('public/_redirects'), 'utf8'),
]);

// Only these routes depend on live records that aren't published in the sitemap.
// Known blog, tool and directory slugs get exact routes instead.
const liveRoutes = new Set([
  '/forum/post/:id', '/forum/:categorySlug', '/budget/:id/edit',
  '/tutorials/:id', '/apartments/:id',
]);
const exactSlugRoutes = new Set([
  '/blog/:slug', '/directory/:categorySlug', '/directory/provider/:providerSlug', '/tools/:toolSlug',
]);

const routes = new Set();
const appRoutes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)].map((match) => match[1]);
if (!appRoutes.includes('/') || !appRoutes.includes('/frankfurt-first-30-days-checklist')) {
  throw new Error('Unable to discover the application routes.');
}
for (const route of appRoutes) {
  if (route === '/' || route === '*' || exactSlugRoutes.has(route)) continue;
  if (!route.includes(':') || liveRoutes.has(route)) routes.add(route);
  else throw new Error(`Choose an explicit routing policy for ${route}.`);
}
for (const [, url] of sitemap.matchAll(/<loc>https:\/\/frankfurtexpatservices\.com([^<]*)<\/loc>/g)) {
  const route = url.replace(/\/$/, '');
  if (route && route !== '/germany-rental-application-kit') routes.add(route);
}
const isSlug = (slug) => typeof slug === 'string' && /^[a-z0-9][a-z0-9_-]*$/i.test(slug);
for (const { slug } of blogPosts) {
  if (isSlug(slug)) routes.add(`/blog/${slug}`);
}

const providers = JSON.parse(await readFile(file('src/data/scraped/directory.json'), 'utf8'));
for (const provider of providers) {
  const slug = providerSlug(provider);
  if (isSlug(slug)) routes.add(`/directory/provider/${slug}`);
}

const env = loadEnv('production', root, 'VITE_CONTENTFUL_');
// The rental kit is a standalone HTML route. Copy the identical shared runtime and policy
// rather than tracking it through the SPA or duplicating the allowlist.
await mkdir(file('dist/measurement'), {recursive:true});
await Promise.all([
  copyFile(file('src/utils/frankfurtCampaign.js'), file('dist/measurement/frankfurtCampaign.js')),
  copyFile(file('src/utils/measurementRuntime.js'), file('dist/measurement/measurementRuntime.js')),
  copyFile(file('supabase/functions/track-conversion-event/policy.js'), file('dist/measurement/conversion-policy.js')),
]);
const measurementEnv = loadEnv('production', root, ['VITE_GA_MEASUREMENT_ID', 'VITE_SUPABASE_URL']);
const measurementId = measurementEnv.VITE_GA_MEASUREMENT_ID || 'G-1V4VT4RGBT';
const conversionEndpoint = (measurementEnv.VITE_SUPABASE_URL || 'https://gvxnqqyaegfamcnjloqp.supabase.co').replace(/\/$/, '') + '/functions/v1/track-conversion-event';
await writeFile(file('dist/measurement/config.js'), 'export const measurementId = ' + JSON.stringify(measurementId) + ';\nexport const conversionEndpoint = ' + JSON.stringify(conversionEndpoint) + ';\n');
const { VITE_CONTENTFUL_SPACE_ID: space, VITE_CONTENTFUL_ACCESS_TOKEN: accessToken } = env;
if (space || accessToken) {
  if (!space || !accessToken) throw new Error('Contentful is only partially configured; refusing to build incomplete blog routes.');
  const client = createClient({ space, accessToken, timeout: 10000, retryLimit: 1 });
  for (let skip = 0; ; skip += 1000) {
    // Don't silently orphan already-published articles if Contentful is down.
    let response;
    try {
      response = await client.getEntries({ content_type: 'blogPost', select: ['fields.slug'], skip, limit: 1000 });
    } catch {
      throw new Error('Could not read published Contentful routes; retry the build before deploying.');
    }
    for (const { fields } of response.items) {
      if (isSlug(fields.slug)) routes.add(`/blog/${fields.slug}`);
    }
    if (skip + response.items.length >= response.total || !response.items.length) break;
  }
}

// Take a copy before prerendering overwrites index.html with the actual homepage.
// Keep rewrites non-forced so Netlify can serve prerendered pages/static assets first.
if (/^\s*\/\*\s+/m.test(redirects)) throw new Error('Remove the catch-all from public/_redirects.');
await copyFile(file('dist/index.html'), file('dist/spa-shell.html'));
const rewrites = [...routes].sort().map((route) => `${route}  /spa-shell.html  200`);
await writeFile(file('dist/_redirects'), `${redirects.trim()}\n\n# Generated from the app routes and published content.\n${rewrites.join('\n')}\n`);
console.log(`Generated ${rewrites.length} Netlify SPA routes. Other missing URLs use 404.html.`);
