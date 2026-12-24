import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Frankfurt Expat Services"
        description="Who runs Frankfurt Expat Services, how we write our English-language newcomer guides, and how to report a correction."
        canonical="/about"
      />
      <div className="bg-[#f3f4ef] px-4 py-14 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl rounded-2xl border border-[#dbe1d8] bg-white p-6 text-[#122e2b] sm:p-10">
          <h1 className="text-4xl font-black">About Frankfurt Expat Services</h1>
          <p className="mt-4 leading-relaxed text-[#435c55]">
            An independent English-language site for people moving to Frankfurt. Start with finding a place to live, then work through registration, tax ID, health insurance and banking in the first-month checklist.
          </p>
          <h2 className="mt-8 text-2xl font-black">Who runs the site?</h2>
          <p className="mt-2 leading-relaxed text-[#435c55]">
            Frankfurt Expat Services is a small, independently run project. It is not part of the City of Frankfurt, an insurance broker, or a government advice service. Our <Link to="/imprint" className="underline underline-offset-4">imprint</Link> identifies the operator.
          </p>
          <h2 className="mt-8 text-2xl font-black">How to use the guides</h2>
          <p className="mt-2 leading-relaxed text-[#435c55]">
            Use the guides to work out your next step, then confirm current rules with the linked authority or a qualified adviser. Directory entries are starting points, not endorsements.
          </p>
          <h2 className="mt-8 text-2xl font-black">How we check our guides</h2>
          <p className="mt-2 leading-relaxed text-[#435c55]">
            We look for answers in this order: government offices, laws and statutory sources first; then official forms and service portals; then written confirmation from a provider, labelled as such. Community experience is never presented as an official rule. Guides show the date they were last updated.
          </p>
          <h2 className="mt-8 text-2xl font-black">Corrections and independence</h2>
          <p className="mt-2 leading-relaxed text-[#435c55]">
            If something is wrong or out of date, tell us through the contact page. Partner and referral links are labelled, and payment does not change what our guides say. The guides are general information, not individual legal, tax, insurance or medical advice.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/frankfurt-first-30-days-checklist" className="rounded-lg bg-[#0f766e] px-4 py-3 text-sm font-bold text-white">Open the first-month checklist</Link>
            <Link to="/contact" className="rounded-lg border border-[#dbe1d8] px-4 py-3 text-sm font-bold text-[#0f675b]">Report a correction</Link>
          </div>
        </article>
      </div>
    </>
  );
}
