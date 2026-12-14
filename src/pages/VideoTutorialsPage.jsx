import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';
import VideoCard from '@/components/VideoCard';
import { useVideoTutorials } from '@/hooks/useVideoTutorials';
import { publicVideoLink } from '@/utils/publicVideoLink';

export default function VideoTutorialsPage() {
  const { videos, loading, error } = useVideoTutorials();
  const [query, setQuery] = useState('');
  const published = videos
    .map((video) => ({ ...video, watchUrl: publicVideoLink(video.youtube_url) }))
    .filter((video) => video.watchUrl && video.title?.trim());
  const filtered = published.filter((v) =>
    [v.title, v.category, v.description].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <SEOHead title="Frankfurt Video Guides | Frankfurt Expat Services"
        description="Frankfurt newcomer videos, when available, and links to the written guides and first-month checklist."
        canonical="/tutorials" noindex={published.length === 0} />
      <div className="bg-[#f3f4ef] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-black text-[#122e2b]">Frankfurt video guides</h1>
          {published.length > 0 && (
            <label className="mt-6 block max-w-sm text-sm font-bold text-[#122e2b]">
              Search videos
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                className="mt-2 block w-full rounded-lg border border-[#dbe1d8] bg-white px-3 py-2" />
            </label>
          )}
          {loading && published.length === 0 ? <p className="mt-4" role="status">Loading video guides…</p> : null}
          {!loading && published.length === 0 && (
            <section className="mt-6 rounded-xl border border-[#dbe1d8] bg-white p-6">
              <h2 className="text-xl font-black">{error ? 'Videos are unavailable right now' : 'No video guides are published here yet'}</h2>
              <p className="mt-2">Use the written resources in the meantime.</p>
              <ul className="mt-4 grid gap-2 text-sm font-bold text-[#0f675b] underline underline-offset-4">
                <li><Link to="/frankfurt-first-30-days-checklist">First 30 Days checklist</Link></li>
                <li><Link to="/blog/anmeldung-frankfurt-checklist">How to prepare for Anmeldung in Frankfurt</Link></li>
              </ul>
            </section>
          )}
          {published.length > 0 && filtered.length === 0 && <p className="mt-4" role="status">No videos match that search.</p>}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((video) => <VideoCard key={video.id} video={video} />)}
          </div>
        </div>
      </div>
    </>
  );
}
