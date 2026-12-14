const placeholderIds = new Set(['dQw4w9WgXcQ']);

export function publicVideoLink(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    const youtubeHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com'];
    const id = url.hostname === 'youtu.be'
      ? url.pathname.slice(1)
      : youtubeHosts.includes(url.hostname)
        ? url.pathname === '/watch' ? url.searchParams.get('v') : url.pathname.match(/^\/(?:shorts|embed)\/([\w-]{11})$/)?.[1]
        : null;
    if (!id || !/^[\w-]{11}$/.test(id) || placeholderIds.has(id)) return null;
    return `https://www.youtube.com/watch?v=${id}`;
  } catch {
    return null;
  }
}
