import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';

const privacySections = [
  {
    title: '1. Controller',
    body: [
      'Michael Kwame Adjei operates Frankfurt Expat Services as a sole proprietor. Postal contact: Lindigstraße 12, 63801 Kleinostheim, Germany.',
      'Privacy requests can be sent to privacy@frankfurtexpatservices.com.',
    ],
  },
  {
    title: '2. Data We Collect',
    body: [
      'We collect information you submit through contact, forum, directory, housing-resource, guide-update, account, and profile workflows. This may include name, email address, subject, message, business name, provider category, account profile details, and submitted listing information.',
      'We may process technical and usage data such as browser type, device information, pages viewed, referral sources, form source labels, product events, timestamps, and security logs.',
    ],
  },
  {
    title: '3. Purposes And Legal Bases',
    body: [
      'We use submitted data to respond to requests, operate accounts and forum features, review provider submissions, maintain fraud and abuse controls, improve reliability, and comply with legal obligations.',
      'We use information needed to provide an account or service you request under Article 6(1)(b) GDPR, where applicable. We use our legitimate interests under Article 6(1)(f) to respond to general inquiries and protect the site against abuse. Optional analytics are based on consent under Article 6(1)(a). We process data under Article 6(1)(c) where the law requires it.',
    ],
  },
  {
    title: '4. Forms, Forum, And Directory Submissions',
    body: [
      'Contact and lead forms are sent to us so we can reply. Do not submit confidential client details, special-category data, or documents unless we specifically request them.',
      'Forum posts and profile content may be visible to other users depending on the feature. Directory applicants confirm that submitted business details are accurate and may be prepared for public display after approval.',
    ],
  },
	  {
	    title: '5. Tools, Cookies, And Local Storage',
	    body: [
	      'You can read or download the First 30 Days checklist and use the salary calculator without an account. Currency conversion, QR code generation, password generation and saved checklist progress require a free account. Salary calculator inputs and generated passwords are processed in your browser. Checklist progress, onboarding answers, document checklist status, and reminder preferences may be saved to your account so they work across devices.',
	      'The currency converter loads exchange-rate data from an external API. The QR generator sends the entered QR content to an external QR-code service to create the preview image, so sensitive information should not be entered there.',
	      'We store your cookie choice in this browser (fes_cookie_consent). Necessary Only leaves optional analytics off. Allow Analytics enables Google Analytics 4 and lets the site record selected interactions such as checklist downloads. The rental kit uses the same choice; neither the rent amounts nor copied message contents are sent to analytics. After consent, we may remember a fixed Page or Profile campaign label in this tab for up to 30 minutes to connect a later action to that arrival. This label is not a visitor or session identifier. You can withdraw consent any time by choosing Necessary Only under Cookie Settings in the footer. This clears the legacy site analytics identifier and Google Analytics cookies for this site and stops future analytics; it does not delete data already collected.',
	    ],
  },
	  {
	    title: '6. Service Providers And Recipients',
	    body: [
	      'Netlify hosts and delivers the website. Supabase supports sign-in, account data, forms and site features. Hosting and security systems may receive technical request information such as IP addresses.',
	      'Where enabled, our email workflows use Resend to deliver messages such as requested checklists and reminders. Pages with externally hosted photos request those images from Unsplash; the image host receives the technical information needed to serve the image.',
	      'When analytics are on, we record selected interaction totals in Supabase by UTC day, action, public feature and fixed Facebook placement (where known). These totals do not contain account, visitor, session, or device identifiers. This is separate from records needed to provide your account and requested services.',
      'With analytics consent, we may record the partner name, source guide and time of an affiliate click in Supabase; we do not attach an account or session identifier to that click record. Without consent, the affiliate link remains usable and we do not record the click. External providers have their own tracking and privacy policies.',
      'Google Analytics receives site usage information only after you opt in to analytics. We do not serve display ads. Links to other websites can take you to services that operate under their own privacy notices.',
	      'We do not sell personal data. We may disclose data if required by law, to enforce our rights, to protect users, or as part of a business transfer with appropriate safeguards.',
	    ],
	  },
  {
    title: '7. Third-Party Links And Housing Portals',
    body: [
      'The apartment page links to third-party housing portals. Their listings, contact flows, cookies, and privacy practices are controlled by those portals, not by Frankfurt Expat Services.',
      'We do not copy or republish third-party apartment photos, descriptions, prices, or availability data.',
    ],
  },
  {
    title: '8. Retention',
    body: [
      'We keep personal data only as long as needed for the purpose collected, unless a longer period is required for legal, accounting, security, fraud-prevention, or dispute-resolution reasons.',
      'You can ask us to delete or correct personal data where applicable law gives you that right.',
    ],
  },
  {
    title: '9. International Transfers',
    body: [
      'Some providers may process data outside Germany or the European Economic Area. Where required, we use appropriate safeguards such as adequacy decisions, standard contractual clauses, or equivalent transfer protections.',
    ],
  },
  {
    title: '10. Your Rights',
    body: [
      'Where the GDPR applies, you may have rights to access, rectification, erasure, restriction, data portability, objection, and withdrawal of consent. Withdrawal does not affect processing that happened before withdrawal.',
      'You also have the right to lodge a complaint with a competent data protection supervisory authority.',
    ],
  },
  {
    title: '11. Security',
    body: [
      'We use technical and organizational measures designed to protect personal data from unauthorized access, loss, misuse, or alteration. No internet service can be guaranteed to be completely secure.',
    ],
  },
  {
    title: '12. Sponsored Content And Ads',
    body: [
      'Directory placements are editorial unless labelled otherwise. Sponsored placements and affiliate links are labelled where used.',
      'The analytics choice does not give permission for advertising cookies.',
    ],
  },
  {
    title: '13. Updates',
    body: [
      'We may update this policy as the platform changes. Material changes will be reflected by updating the date on this page.',
    ],
  },
];

const PrivacyPolicyPage = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Frankfurt Expat Services"
        description="How Frankfurt Expat Services collects, uses, and protects your personal data in line with GDPR."
        canonical="/privacy-policy"
      />

      <div className="bg-[#f3f4ef] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#dbe1d8] bg-white p-8 sm:p-12">
          <h1 className="text-4xl font-black text-[#0f172a]">Privacy Policy</h1>
          <p className="mt-3 text-sm text-[#64748b]">Last updated: December 30, 2026</p>

          <p className="mt-5 text-sm text-[#475569]">
            See the <Link className="underline underline-offset-2" to="/imprint">imprint</Link> for operator details, or{' '}
            <button type="button" className="underline underline-offset-2" onClick={() => window.dispatchEvent(new Event('fes:open-consent'))}>
              open Cookie Settings
            </button>.
          </p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#475569]">
            {privacySections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-black text-[#0f172a]">{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-2">{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
