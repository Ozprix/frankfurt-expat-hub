import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import { jobFocusAreas, trustedJobSources } from '@/data/jobsData';

export default function JobsPage() {
  return (
    <>
      <SEOHead title="Finding Work in Frankfurt: Job Search Resources" description="Where to look for Frankfurt and Rhine-Main jobs and what to check about working language, location and relocation support." canonical="/jobs" />
      <div className="bg-[#f3f4ef] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-black text-[#122e2b]">Where to look for work in Frankfurt</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#435c55]">
            This is a job search guide, not a live vacancy board. Use the official sources below and confirm working language, location and relocation support with each employer.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {trustedJobSources.map(({ name, description, url, label }) => (
              <article key={name} className="rounded-xl border border-[#dbe1d8] bg-white p-5">
                <h2 className="text-xl font-black">{name}</h2>
                <p className="mt-2 text-sm text-[#435c55]">{description}</p>
                <a href={url} className="mt-4 inline-block text-sm font-bold text-[#0f675b] underline underline-offset-4">{label}</a>
              </article>
            ))}
          </div>
          <section className="mt-8 rounded-xl border border-[#dbe1d8] bg-white p-5">
            <h2 className="text-xl font-black">Before you apply</h2>
            <ul className="ml-5 mt-3 list-disc space-y-2 text-sm text-[#435c55]">
              <li>Search both “Frankfurt am Main” and “Rhein-Main”; check the office address if the job is hybrid.</li>
              <li>Ask whether English is the working language for this team, not just for the interview.</li>
              <li>Apply on the employer’s own website where possible. If you need sponsorship or relocation help, ask whether this role offers it.</li>
            </ul>
            <Link to="/frankfurt-first-30-days-checklist" className="mt-5 inline-block text-sm font-bold text-[#0f675b] underline underline-offset-4">Plan your first month in Frankfurt</Link>
          </section>
          <section id="alerts" className="mt-8 scroll-mt-24">
            <LeadCaptureForm intent="job-alert" title="Ask about job updates" description="Tell us what kind of roles you’re looking for. This is not a recruitment service, and we don’t collect CVs here." submitLabel="Send job interests" messageLabel="What work are you looking for?" messagePlaceholder="For example: role, location and preferred working language." />
          </section>
          <section id="employers" className="mt-8 scroll-mt-24">
            <LeadCaptureForm intent="job-employer-submission" title="Suggest a Frankfurt vacancy" description="Send a direct application link and the role’s working-language requirements. A submission does not guarantee inclusion." submitLabel="Send vacancy details" showCompany showCategory companyLabel="Employer name" categoryLabel="Role area" categoryOptions={jobFocusAreas} messageLabel="Role details" messagePlaceholder="Include the job title, employer link, workplace and closing date." />
          </section>
        </div>
      </div>
    </>
  );
}
