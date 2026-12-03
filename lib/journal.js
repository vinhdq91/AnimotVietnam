// Journal posts from Supabase. If the database cannot be reached, the sample
// titles in lib/content.js are shown, so the Journal never looks broken.
import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { home as backup } from './content';
import { readCrop } from './crop';
import { STORY_TAG, toBlock } from './stories';
import { isAllowedImage, supabaseKey, supabaseUrl } from './supabase/config';

export const JOURNAL_TAG = 'journal';

async function read(path) {
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
        headers: { apikey: supabaseKey },
        // Only 'use cache' caches this. Without no-store, Next also keeps the answer
        // across builds and deploys, so changes made directly in Supabase would not show.
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
      return await res.json();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const photo = (src) => (isAllowedImage(src) ? src : '');

// '2026-12-03' -> '3 tháng 12, 2026' / '3 December 2026'
export function formatDate(value, lang) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return '';
  const [y, m, d] = value.split('-').map(Number);
  if (lang === 'vi') return `${d} tháng ${m}, ${y}`;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[m - 1]} ${y}`;
}

function toPost(row, lang, businesses) {
  const business = businesses.find((b) => b.slug === row.business_slug);
  return {
    id: row.id,
    slug: row.slug,
    title: row[`title_${lang}`] || row.title_vi,
    kicker: row[`kicker_${lang}`] || row.kicker_vi,
    excerpt: row[`excerpt_${lang}`] || row.excerpt_vi,
    date: row.published_at,
    dateText: formatDate(row.published_at, lang),
    image: photo(row.cover),
    imageCrop: readCrop(row.cover_crop),
    thumb: photo(row.thumb),
    featured: row.featured,
    business: business
      ? {
          slug: business.slug,
          title: business[`title_${lang}`],
          short: business[`short_${lang}`],
          color: business.color,
          image: photo(business.cover),
          imageCrop: readCrop(business.cover_crop),
        }
      : null,
  };
}

function backupPosts(lang) {
  const j = backup[lang].journal;
  return [j.featured, ...j.posts].map((p, i) => ({
    id: p.slug,
    slug: p.slug,
    title: p.title,
    kicker: p.kicker,
    excerpt: p.excerpt || '',
    date: '',
    dateText: '',
    image: p.image,
    imageCrop: null,
    thumb: i === 0 ? p.thumb : '',
    featured: i === 0,
    business: null,
  }));
}

// All published posts, newest first
export async function getPosts(lang) {
  'use cache';
  cacheTag(JOURNAL_TAG, STORY_TAG);
  try {
    const [rows, businesses] = await Promise.all([
      read('journal_posts?select=*&published=is.true&order=published_at.desc,updated_at.desc'),
      read('businesses?select=*&published=is.true&order=sort_order,slug'),
    ]);
    cacheLife('hours');
    return { posts: rows.map((row) => toPost(row, lang, businesses)), businesses: businesses.map((b) => ({ slug: b.slug, title: b[`title_${lang}`] })) };
  } catch (error) {
    console.error('Journal: using backup.', error);
    cacheLife('minutes');
    return { posts: backupPosts(lang), businesses: [] };
  }
}

// The featured post (ticked in Admin, else the newest) and the next ones
export function pickFeatured(posts, count = 3) {
  const featured = posts.find((p) => p.featured) || posts[0] || null;
  return { featured, rest: posts.filter((p) => p !== featured).slice(0, count) };
}

export async function getPost(lang, slug) {
  'use cache';
  cacheTag(JOURNAL_TAG, STORY_TAG);
  const { posts } = await getPosts(lang);
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;

  let blocks = [];
  if (post.id !== post.slug) {
    try {
      const rows = await read(`story_blocks?select=*&post_id=eq.${encodeURIComponent(post.id)}&order=sort_order,id`);
      blocks = rows.map((row) => toBlock(row, lang)).filter(Boolean);
      cacheLife('hours');
    } catch (error) {
      console.error('Journal post: blocks not loaded.', error);
      cacheLife('minutes');
    }
  }
  return { post, blocks, more: posts.filter((p) => p.slug !== slug).slice(0, 3) };
}

export async function getPostSlugs() {
  'use cache';
  cacheTag(JOURNAL_TAG);
  const { posts } = await getPosts('vi');
  return posts.length ? posts.map((p) => p.slug) : backupPosts('vi').map((p) => p.slug);
}
