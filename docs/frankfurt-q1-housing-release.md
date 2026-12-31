# Frankfurt Q1 housing content batch — review
Base: d3efc105b3bc9e9c7e8208cc38e4bea1ee33ab78 (last verified production before this patch).

## Scope
Three original source-checked articles:
- /blog/frankfurt-mietspiegel-rent-index-english — official local rent index, applicability, calculator's English option and illustrative arithmetic; no invented market rate or legal determination.
- /blog/apartment-handover-checklist-germany-frankfurt — bilingual move-in record, keys, defects, meter readings. Includes an original two-page printable PDF, no account, upload or checkout.
- /blog/register-electricity-moving-in-frankfurt — contract before first use, basic supply and later switches, meter evidence, transparent tariff comparisons. No promoted suppliers or commercial referrals.

Sources are linked in each guide: City of Frankfurt, official calculator, German Civil Code, Verbraucherzentrale Hessen, Bundesnetzagentur, StromGVV. New illustrations are local editorial SVGs and 1200×630 PNG social images. Dates are Dec 31, 2026 for this batch; if publication is deferred, use actual publication date. All example calculations use fictitious values.

Clear rental-kit links on homepage, Apartments and First 30 Days Checklist; contextual native links on the four existing high-intent housing articles and new rent index. No SPA routing for static kit or its fragments. Reciprocal checklist link in kit footer. The free kit sample, calculator and comparison remain free and the paid product is not enabled. New articles link to existing guides; existing relevant articles link back. Home now links to 19 guides; sitemap 85 URLs, 57 static articles. No GA, Supabase, event-schema, consent, salary-calculator, commerce, Sista Kyerewaa or billing changes.

## Checks
- Node test suite: 42 passing (39 existing, 3 new); no changes to route or measurement tests except intended home-link count.
- Vite build succeeds, exact generated Netlify routes 154 and sitemap 85. Local standard prerender skips because Puppeteer's expected installed Chrome is absent; standalone headless Chromium checks exercise built app with external requests intercepted, do not claim new prerender live before Netlify publishes.
- Mobile browser test (tests/q1Housing.browser.mjs): 360px and 390px, 11 routes per viewport. Verifies visible kit links, actual native-document navigation, cost anchor and output, new illustration loading, canonical and absolute social PNG metadata, real PDF bytes, no horizontal overflow or runtime errors. No genuine telemetry or service writes.
- Earlier measurement browser test repeated: reject/accept/withdraw, exact campaign, PDF click, clipboard, calculator and guest export, placement, six earlier guide headings, Partners noindex and rental canonical; mock interception only.
- Original PDF rendered and visually inspected at both pages. No user data; printable, not an interactive form. Optional source generator tools/generate-handover-template.py.
- Review patch includes binary files using git diff --binary. Do not stage node_modules or build output.

## Release gate
Confirm GitHub main still equals base, apply patch in isolated checkout, run Node tests, then push once only if explicitly approved. Wait for Netlify published commit and verify public 200s, new content and downloadable PDF, linked guides, sitemap/llms, legacy 301s + real 404s; no synthetic production events. January 13 follow-up remains scheduled.
