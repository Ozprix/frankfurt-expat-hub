# Frankfurt guest salary calculator — narrow release

Base: 080042e277aadddde20d8ef472c4d95122d12298 (December 31 housing release).

The canonical 2026 salary calculator is interactive for all visitors, including signed-out visitors who decline analytics. A prominent link on /tools leads to this public page; the old /tools#tax destination remains usable as a link for guests and the signed-in calculator section for accounts. The currency converter, QR generator, password generator, saved checklist progress, and protected routes remain account-only.

The existing 2026 calculation implementation is unchanged. No 2027 prediction or changed payroll assumptions. The calculator only computes in browser memory; no new tracking, input storage, account, payment, ad, or backend functionality was added. The CTA links to the already public First 30 Days checklist. FAQ, privacy, pricing, other tool descriptions, and stale 2025 references were aligned with actual access.

Verification:
- 42/42 existing Node tests, including the 20 payroll/official fixture and contribution cases.
- Vite production build and 154 SPA routes; 85 sitemap URLs with only two updated lastmod entries.
- Isolated Chromium: 360px, 390px, and 1280px, real guest interaction, default net estimate, synthetic updated input, invalid pay rejection, canonical/meta, mobile anchor, denied and accepted analytics, withdrawal, no salary data in analytics or external requests, no write requests, other tool signup gates, dashboard login redirect. All external traffic intercepted. Default build prerender could not find its pinned Chrome locally; verified actual built app with isolated Chromium instead.
- No live deployment as part of this preparation. Verify actual Netlify rendered HTML/canonical, signed-out calculation and unchanged protected route after a separately approved release. Do not send live test events.
- The Jan 7 official payroll-rules check remains a separate task, and the January 13 traffic review should distinguish salary landing sessions from calculator interactions (not separately tracked).
