import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';

const resources = [
  { title: 'First 30 Days checklist', to: '/frankfurt-first-30-days-checklist', text: 'Read or download the steps for housing, Anmeldung, tax ID, health insurance and banking. An account is only needed to save progress.' },
  { title: 'Frankfurt housing guide', to: '/apartments', text: 'Find links to rental portals and review what to check at a viewing before you pay a deposit.' },
  { title: 'English-speaking provider directory', to: '/directory', text: 'Browse local services and check each provider’s credentials, scope, fees and availability directly.' },
  { title: 'Free 2026 salary calculator', to: '/tools/german-tax-calculator-frankfurt', text: 'Estimate take-home pay for regular 2026 employment without an account. This is a budgeting estimate, not a payslip or 2027 forecast.' },
  { title: 'Other free planning tools', to: '/tools', text: 'A free account unlocks currency conversion, QR codes, password generation and saved checklist progress.' },
];

export default function FeaturesOverviewPage() {
  return (
    <>
      <SEOHead title="Frankfurt Relocation Resources | Frankfurt Expat Services"
        description="Find the public first-month checklist, rental guidance, provider directory and free salary calculator for Frankfurt." canonical="/features" />
      <div className="bg-[#f3f4ef] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-black text-[#122e2b]">Frankfurt relocation resources</h1>
          <p className="mt-4 max-w-2xl text-[#435c55]">Choose the resource for the task you’re working on.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {resources.map(({ title, to, text }) => (
              <article key={to} className="rounded-xl border border-[#dbe1d8] bg-white p-5">
                <h2 className="text-xl font-black text-[#122e2b]"><Link to={to} className="underline underline-offset-4">{title}</Link></h2>
                <p className="mt-2 text-sm leading-relaxed text-[#435c55]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
