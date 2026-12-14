import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-20">
      <Helmet>
        <title>Page not found | Frankfurt Expat Services</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <p className="text-xs font-black uppercase tracking-wider text-[#0f675b]">Frankfurt Expat Services · 404</p>
      <h1 className="mt-3 text-4xl font-black text-[#122e2b]">Page not found</h1>
      <p className="mt-4 text-[#435c55]">That address may have changed, or the page may no longer be available.</p>
      <ul className="mt-6 grid gap-3 text-sm font-bold text-[#0f675b] underline underline-offset-4">
        <li><Link to="/frankfurt-first-30-days-checklist">Open the free First 30 Days checklist</Link></li>
        <li><Link to="/blog">Browse the Frankfurt guides</Link></li>
        <li><Link to="/contact">Report a broken link</Link></li>
      </ul>
    </section>
  );
}
