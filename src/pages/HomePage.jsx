import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import { ArrowRight, FileCheck, Home } from '@/lib/icons';
import { schemaOrganization, schemaWebSite } from '@/utils/structuredData';

const checklistPath = '/frankfurt-first-30-days-checklist';
const essentials = [
  {
    label: '01 / Before you book',
    title: 'Temporary housing and Anmeldung',
    description: 'Know what to ask your accommodation provider before relying on an address for registration.',
    to: '/answers/temporary-housing-anmeldung',
  },
  {
    label: '02 / After you move in',
    title: 'Anmeldung in Frankfurt',
    description: 'Prepare for your appointment, check which documents to bring, and find the official city links.',
    to: '/blog/anmeldung-frankfurt-checklist',
  },
  {
    label: '03 / Once you’re registered',
    title: 'What happens after Anmeldung',
    description: 'Plan your next steps for tax ID, banking, and the rest of your Frankfurt setup.',
    to: '/blog/after-anmeldung-what-happens',
  },
];

const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#115e59]';
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#9fb5ad] bg-white px-5 py-3 text-sm font-bold text-[#124b43] transition hover:bg-[#eff7f3]';

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Moving to Frankfurt: First 30 Days | Frankfurt Expat Services"
        description="Moving to Frankfurt? Start with a free English checklist for housing, Anmeldung, tax ID, healthcare and banking, plus links to local help."
        canonical="/"
      >
        <script type="application/ld+json">{JSON.stringify(schemaWebSite())}</script>
        <script type="application/ld+json">{JSON.stringify(schemaOrganization())}</script>
      </SEOHead>

      <div className="bg-[#f3f4ef] text-[#122e2b]">
        <section className="px-4 pb-14 pt-14 sm:px-6 sm:pt-20 lg:px-8" aria-labelledby="frankfurt-intro">
          <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0f675b]">Frankfurt newcomer guide · in English</p>
              <h1 id="frankfurt-intro" className="mt-4 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">
                Moving to Frankfurt? <span className="text-[#0f766e]">Sort your first 30 days.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#435c55]">
                Find somewhere to live, prepare for Anmeldung, and get your tax ID, healthcare, and banking in order. Know what to do next, in plain English.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to={checklistPath} className={primary}>Open the free checklist <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
                <Link to="/directory" className={secondary}>Find English-speaking help</Link>
              </div>
              <p className="mt-3 text-sm text-[#435c55]">No account needed to read or download the checklist.</p>
            </div>

            <aside className="rounded-3xl bg-[#163d35] p-6 text-white sm:p-8" aria-label="Where to begin">
              <FileCheck aria-hidden="true" className="h-6 w-6 text-[#a2eed6]" />
              <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-[#a2eed6]">Before you arrive</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">Start with your address.</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#d3e6df]">
                Staying in a temporary flat or serviced apartment? Check what the provider can give you for registration before you book.
              </p>
              <a href="/answers/temporary-housing-anmeldung" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline underline-offset-4">
                Check temporary housing and Anmeldung <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </aside>
          </div>
        </section>

        <section className="border-y border-[#d7ddd3] bg-white px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="first-steps">
          <div className="mx-auto max-w-7xl">
            <h2 id="first-steps" className="text-3xl font-black">Three steps to get settled</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {essentials.map((step) => (
                <article key={step.to} className="rounded-2xl border border-[#dbe1d8] bg-[#f8faf8] p-5">
                  <p className="text-xs font-black uppercase tracking-wider text-[#0f675b]">{step.label}</p>
                  <h3 className="mt-2 text-xl font-black">
                    <a href={step.to} className="underline-offset-4 hover:underline">{step.title}</a>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435c55]">{step.description}</p>
                </article>
              ))}
            </div>
            <a href="/answers/" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0f675b] underline underline-offset-4">
              Browse source-linked Frankfurt answers <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#dbe1d8] bg-white p-6 sm:p-8">
              <Home aria-hidden="true" className="h-6 w-6 text-[#0f766e]" />
              <h2 className="mt-3 text-2xl font-black">Need local help?</h2>
              <p className="mb-4 mt-2 max-w-md text-sm leading-relaxed text-[#435c55]">
                Compare English-speaking housing and relocation services. Confirm the provider’s scope, availability, and fees before booking.
              </p>
              <Link to="/directory/housing-relocation-frankfurt" className={secondary}>Browse housing and relocation support</Link>
            </div>
            <LeadCaptureForm
              intent="guide-updates"
              title="Get Frankfurt guide updates"
              description="Occasional updates to our Frankfurt housing and first-month guides."
              submitLabel="Send me guide updates"
              compact
            />
          </div>
        </section>
      </div>
    </>
  );
}
