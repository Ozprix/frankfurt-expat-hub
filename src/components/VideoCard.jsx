import React from 'react';
import { Play } from '@/lib/icons';

export default function VideoCard({ video }) {
  return (
    <article className="rounded-xl border border-[#dbe1d8] bg-white p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-[#0f675b]">{video.category}</p>
      <h2 className="mt-2 text-xl font-black text-[#122e2b]">{video.title}</h2>
      {video.description && <p className="mt-2 text-sm leading-relaxed text-[#435c55]">{video.description}</p>}
      <a href={video.watchUrl} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0f675b] underline underline-offset-4">
        <Play aria-hidden="true" className="h-4 w-4" /> Watch on YouTube
      </a>
    </article>
  );
}
