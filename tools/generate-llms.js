#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { blogPosts } from '../src/data/blogPosts.js';
import { directoryCategories } from '../src/data/directoryCategories.js';
import { toolLandingPages } from '../src/data/toolLandingPages.js';

const BASE_URL = 'https://frankfurtexpatservices.com';
const OUTPUT_DIR = path.join(process.cwd(), 'public');
const corePages = [
  {
    path: '/',
    title: 'Frankfurt Expat Services',
    description: 'A practical English-language starting point for Frankfurt housing, Anmeldung, and your first month.',
    lastmod: '2026-12-31',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/frankfurt-first-30-days-checklist',
    title: 'Frankfurt First 30 Days Checklist',
    description: 'Read or download a free first-month checklist for Frankfurt housing, Anmeldung, tax ID, healthcare, and banking.',
    lastmod: '2026-12-31',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/directory',
    title: 'Frankfurt Expat Service Directory',
    description: 'Curated English-speaking tax, housing, banking, immigration, insurance, and healthcare providers for Frankfurt newcomers.',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/jobs',
    title: 'Finding Work in Frankfurt: Job Search Resources',
    description: 'Official job search links for Frankfurt and Rhine-Main, with practical questions about language and location.',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    path: '/for-providers',
    title: 'Join the Frankfurt Expat Services Directory',
    description: 'Apply for directory review as an English-speaking professional serving Frankfurt newcomers.',
    changefreq: 'monthly',
    priority: '0.6',
  },
  {
    path: '/tools',
    title: 'Free Frankfurt Expat Tools',
    description: 'Free 2026 salary calculator and first-month checklist without an account; other tools and saved progress with a free account.',
    lastmod: '2026-12-31',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/germany-rental-application-kit/',
    title: 'German Rental Application Message and Cost Comparison',
    description: 'Free German viewing message, editable monthly cost comparison and sample PDF for apartment seekers.',
    lastmod: '2026-12-30',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    path: '/apartments',
    title: 'Frankfurt Housing Search Guide',
    description: 'A housing search hub with original portal links, neighborhood notes, and scam checks without copying third-party listings.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    path: '/forum',
    title: 'Frankfurt Expat Forum',
    description: 'Public Frankfurt expat discussions with signup required to post or reply.',
    changefreq: 'weekly',
    priority: '0.7',
  },
  {
    path: '/blog',
    title: 'Frankfurt Expat Guides',
    description: 'Practical relocation guides for Anmeldung, housing, tax, health insurance, banking, visa, and first-month setup.',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    path: '/pricing',
    title: 'Pricing',
    description: 'Free account access while Frankfurt Expat Services grows its tools, directory, forum, and guide library.',
    changefreq: 'monthly',
    priority: '0.4',
  },
  {
    path: '/faq',
    title: 'FAQ',
    description: 'Answers about free account tools, directory review, provider listings, data privacy, and Frankfurt newcomer support.',
    changefreq: 'monthly',
    priority: '0.6',
  },
  {
    path: '/about',
    title: 'About Frankfurt Expat Services',
    description: 'Why Frankfurt Expat Services exists and how it helps international residents settle with less confusion.',
    changefreq: 'monthly',
    priority: '0.5',
  },
  {
    path: '/contact',
    title: 'Contact',
    description: 'Contact Frankfurt Expat Services for provider submissions, feedback, corrections, and partnership questions.',
    changefreq: 'yearly',
    priority: '0.4',
  },
  {
    path: '/features',
    title: 'Features',
    description: 'Overview of Frankfurt Expat Services tools, forum, directory, apartment search hub, and dashboard features.',
    changefreq: 'monthly',
    priority: '0.5',
  },
];

const legalPages = [
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'Privacy information for Frankfurt Expat Services, including account data, cookies, processors, and user rights.',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    path: '/terms',
    title: 'Terms',
    description: 'Terms for using Frankfurt Expat Services, including forum moderation and user-submitted content.',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    path: '/imprint',
    title: 'Imprint',
    description: 'German legal notice for Frankfurt Expat Services.',
    changefreq: 'yearly',
    priority: '0.3',
  },
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizePath(urlPath) {
  return urlPath === '/' || urlPath === '/germany-rental-application-kit/' ? urlPath : `/${urlPath.replace(/^\/+|\/+$/g, '')}`;
}

function toAbsoluteUrl(urlPath) {
  const normalized = normalizePath(urlPath);
  return normalized === '/' ? `${BASE_URL}/` : `${BASE_URL}${normalized}`;
}

function getPublicPages() {
  const directoryPages = directoryCategories.map((category) => ({
    path: `/directory/${category.slug}`,
    title: category.heading || category.title,
    description: category.metaDescription || category.description,
    changefreq: 'weekly',
    priority: category.id === 'tax' || category.id === 'housing' || category.id === 'legal' ? '0.9' : '0.8',
  }));

  const toolPages = toolLandingPages.map((tool) => ({
    path: `/tools/${tool.slug}`,
    title: tool.heading || tool.title,
    description: tool.metaDescription || tool.tagline,
    ...(tool.lastmod ? { lastmod: tool.lastmod } : {}),
    changefreq: 'monthly',
    priority: tool.toolId === 'tax' ? '0.9' : '0.7',
  }));

  const blogPages = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    changefreq: 'monthly',
    priority: ['Bureaucracy', 'Housing', 'Tax', 'Healthcare', 'Visa', 'Banking'].includes(post.category) ? '0.8' : '0.7',
    lastmod: post.updatedAt || post.date,
  }));

  return [...corePages, ...directoryPages, ...toolPages, ...blogPages, ...legalPages];
}

function writeLlmsTxt(pages) {
  const priorityGroups = [
    {
      heading: 'Core Pages',
      pages: pages.filter((page) => ['/', '/frankfurt-first-30-days-checklist', '/directory', '/jobs', '/tools', '/germany-rental-application-kit/', '/blog', '/forum', '/apartments'].includes(page.path)),
    },
    {
      heading: 'Directory Categories',
      pages: pages.filter((page) => page.path.startsWith('/directory/')),
    },
    {
      heading: 'Tool Landing Pages',
      pages: pages.filter((page) => page.path.startsWith('/tools/')),
    },
    {
      heading: 'Guides',
      pages: pages.filter((page) => page.path.startsWith('/blog/')),
    },
    {
      heading: 'Legal',
      pages: pages.filter((page) => ['/privacy-policy', '/terms', '/imprint'].includes(page.path)),
    },
  ];

  const content = [
    '# Frankfurt Expat Services',
    '',
    'Frankfurt Expat Services helps international residents settle in Frankfurt with practical guides, free public and account tools, a curated provider directory, official job links, and public discussions. Commercial offers are clearly labelled when available.',
    '',
    ...priorityGroups.flatMap((group) => [
      `## ${group.heading}`,
      ...group.pages.map((page) => `- [${page.title}](${toAbsoluteUrl(page.path)}): ${page.description}`),
      '',
    ]),
  ].join('\n');

  fs.writeFileSync(path.join(OUTPUT_DIR, 'llms.txt'), content, 'utf8');
}

function writeSitemap(pages) {
  const urlEntries = pages.map((page) => {
    return [
      '  <url>',
      `    <loc>${escapeXml(toAbsoluteUrl(page.path))}</loc>`,
      ...(page.lastmod ? [`    <lastmod>${escapeXml(page.lastmod)}</lastmod>`] : []),
      `    <changefreq>${escapeXml(page.changefreq)}</changefreq>`,
      `    <priority>${escapeXml(page.priority)}</priority>`,
      '  </url>',
    ].join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap.xml'), xml, 'utf8');
}

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const pages = getPublicPages();

  writeLlmsTxt(pages);
  writeSitemap(pages);

  console.log(`Generated llms.txt and sitemap.xml for ${pages.length} public pages.`);
}

main();
