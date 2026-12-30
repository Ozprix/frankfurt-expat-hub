import React from 'react';
import SEOHead from '@/components/SEOHead';

// Read analytics at the authoritative source instead of presenting invented chart data.
// This admin route does not expose database access or personal records.
const reports = [
  {title:'Search visibility', description:'Google impressions, clicks, average search position and indexing coverage.', href:'https://search.google.com/search-console?resource_id=sc-domain%3Afrankfurtexpatservices.com', action:'Open Search Console'},
  {title:'Traffic and engagement', description:'Measured sessions, landing pages, consented events and acquisition channels.', href:'https://analytics.google.com/analytics/web/#/p506474305/reports/intelligenthome', action:'Open Google Analytics'},
  {title:'Conversion action counts', description:'Daily aggregate counts by action, feature and known Facebook placement. Does not count unique visitors or verify sales.', href:'https://supabase.com/dashboard/project/gvxnqqyaegfamcnjloqp/editor', action:'Open Supabase dashboard'},
];
export default function AnalyticsDashboardPage() {
  return <>
    <SEOHead title="Analytics Overview | Frankfurt Expat Services" noindex />
    <main className="min-h-screen bg-[#f3f4ef] px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-black text-[#0f172a]">Analytics overview</h1>
        <p className="mt-3 text-[#475569]">Use the reports below for verified data. Each requires your authorized dashboard sign-in. Missing or unavailable measurements should not be treated as zero.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reports.map(report => <article key={report.title} className="flex flex-col rounded-xl border border-[#dbe1d8] bg-white p-6">
            <h2 className="text-lg font-black text-[#0f172a]">{report.title}</h2>
            <p className="mt-3 grow text-sm leading-relaxed text-[#475569]">{report.description}</p>
            <a className="mt-5 inline-flex min-h-11 items-center font-bold text-[#0f675b] underline underline-offset-4" href={report.href} target="_blank" rel="noopener noreferrer">{report.action}</a>
          </article>)}
        </div>
      </div>
    </main>
  </>;
}
