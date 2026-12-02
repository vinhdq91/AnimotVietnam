// Checks for links typed in Admin.

// YouTube link -> video id, or '' if it is not a YouTube video link
export function youtubeId(url) {
  if (typeof url !== 'string') return '';
  let parsed;
  try {
    parsed = new URL(url.trim());
  } catch {
    return '';
  }
  const host = parsed.hostname.replace(/^(www\.|m\.)/, '');
  let id = '';
  if (host === 'youtu.be') id = parsed.pathname.slice(1);
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = parsed.searchParams.get('v') || parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] || '';
  }
  return /^[\w-]{11}$/.test(id) ? id : '';
}

// Only normal https web addresses
export function safeLink(url) {
  if (typeof url !== 'string' || !url.trim()) return '';
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch {
    return '';
  }
}
