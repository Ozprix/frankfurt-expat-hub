import React, { useState } from 'react';
import SEOHead from '@/components/SEOHead';
import { schemaFAQ } from '@/utils/structuredData';
import { ChevronDown } from '@/lib/icons';

const faqs = [
	  {
	    question: 'Are all tools on your website really free?',
	    answer:
	      'Yes. Read the guides, download the first-month checklist and use the salary calculator without an account. Sign in to use the other account tools or save checklist progress.',
	  },
	  {
	    question: 'Do I need an account to use the salary calculator?',
	    answer:
	      'No. The 2026 salary calculator works directly in your browser with no account and no optional analytics consent. The currency converter, QR and password generators remain free account tools.',
	  },
  {
    question: 'How accurate is the German wage tax calculator?',
    answer:
      'It estimates regular 2026 monthly wages using the Federal Ministry of Finance’s official 2026 payroll specification and employee social insurance rates. It is not a 2027 forecast, a payslip or binding tax advice.',
  },
  {
    question: 'How do you verify service providers?',
    answer:
      'The directory helps you find possible providers. Confirm their English support, professional credentials, fees and availability directly before hiring.',
  },
  {
    question: 'How can I list my business?',
    answer:
      'Use the provider application form. Tell us where you work, what you offer in English and which professional credentials apply. Submission does not guarantee inclusion.',
  },
  {
    question: 'What categories are you onboarding?',
    answer:
      'We are prioritizing tax and accounting, housing and relocation, banking and financial planning, legal and visa support, healthcare, and insurance providers serving Frankfurt expats.',
  },
  {
    question: 'Can I receive new Frankfurt guides?',
    answer:
      'Yes. The homepage includes a guide updates form for upcoming salary negotiation, apartment visit, healthcare, banking, and bureaucracy guides. Newsletter-style updates remain an explicit opt-in.',
  },
  {
    question: 'Do you provide tax or legal advice?',
    answer:
      'No. We provide tools and curated connections to professionals. We do not provide legal, tax, or investment advice directly.',
  },
  {
    question: 'Is my personal information safe?',
    answer:
      'We collect only the information needed to respond to inquiries, process listing requests, and operate account features. Review the Privacy Policy page for details on data rights, retention, and contact options.',
  },
  {
    question: 'Who is Frankfurt Expat Services for?',
    answer:
      'The platform is built for international professionals, students, families, digital nomads, and service providers navigating Frankfurt relocation, bureaucracy, housing, finance, and local setup.',
  },
  {
    question: 'Do you only support expats in Frankfurt?',
    answer:
      'The directory focuses on Frankfurt-based providers, while the public tools can help anyone planning a move to Germany. Expansion to other German cities depends on community demand and partner coverage.',
  },
  {
    question: 'How can I contact you?',
    answer:
      'Use the Contact page or email hello@frankfurtexpatservices.com.',
  },
  {
    question: 'How often do you update tools and directory listings?',
    answer:
      'Use the official sources linked from guides for current rules. If a listing is outdated or a guide needs correcting, tell us through the Contact page.',
  },
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <SEOHead
        title="FAQ | Frankfurt Expat Services"
        description="Answers about our free tools, service directory, verification process, and pricing for Frankfurt expats."
        canonical="/faq"
      >
        <script type="application/ld+json">{JSON.stringify(schemaFAQ(faqs))}</script>
      </SEOHead>

      <div className="bg-[#f3f4ef] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#dbe1d8] bg-white p-8 sm:p-12">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0f766e]">FAQ</p>
          <h1 className="mt-3 text-4xl font-black text-[#0f172a] sm:text-5xl">Frequently Asked Questions</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            What you can use without an account, how directory listings work, and how to contact us.
          </p>

          <div className="mt-8 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <article key={faq.question} className="rounded-2xl border border-[#e2e8f0] bg-[#fafaf7]">
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0f172a] sm:text-base">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-[#0f766e] transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <p className="px-5 pb-5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQPage;
