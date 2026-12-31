import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';

export default function PricingPage() {
  return (
    <>
      <SEOHead title="What Is Free? | Frankfurt Expat Services"
        description="Read the Frankfurt guides, download the checklist and browse the directory for free. Learn which features require an account." canonical="/pricing" />
      <div className="bg-[#f3f4ef] px-4 py-14 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl rounded-2xl border border-[#dbe1d8] bg-white p-6 text-[#122e2b] sm:p-10">
          <h1 className="text-4xl font-black">What you can use for free</h1>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <section>
              <h2 className="text-xl font-black">No account needed</h2>
              <ul className="ml-5 mt-3 list-disc space-y-2 text-sm text-[#435c55]">
                <li>Read the newcomer guides.</li>
                <li><Link className="underline underline-offset-4" to="/tools/german-tax-calculator-frankfurt">Use the 2026 salary calculator.</Link></li>
                <li>Open or download the First 30 Days checklist.</li>
                <li>Browse providers in the directory.</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-black">Free account needed</h2>
              <ul className="ml-5 mt-3 list-disc space-y-2 text-sm text-[#435c55]">
                <li>Save checklist progress in your dashboard.</li>
                <li>Use the currency converter, QR and password generators.</li>
                <li>Post questions in the forum.</li>
              </ul>
            </section>
          </div>
          <p className="mt-7 text-sm text-[#435c55]">The site does not charge a subscription. If you hire a provider, agree on their fees directly with them.</p>
          <Link to="/frankfurt-first-30-days-checklist" className="mt-5 inline-block rounded-lg bg-[#0f766e] px-4 py-3 text-sm font-bold text-white">Open the free checklist</Link>
        </article>
      </div>
    </>
  );
}
