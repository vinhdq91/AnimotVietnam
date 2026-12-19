// Homepage content from Supabase. If the database cannot be reached,
// the texts in lib/content.js are used, so the site never breaks.
import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { home as backup } from './content';
import { readCrop } from './crop';
import { isAllowedImage, supabaseKey, supabaseUrl } from './supabase/config';

export const HOME_TAG = 'home'; // Admin refreshes this after every save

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

// Takes the saved value, but keeps the shape the page expects.
function fit(shape, value) {
  if (typeof shape === 'string') return typeof value === 'string' ? value : shape;
  if (Array.isArray(shape)) {
    return Array.isArray(value) && value.length ? value.map((item) => fit(shape[0], item)) : shape;
  }
  const source = value && typeof value === 'object' ? value : {};
  return Object.fromEntries(Object.entries(shape).map(([key, part]) => [key, fit(part, source[key])]));
}

// "Nguyên tắc 3 Phải": the titles of the numbered points on the Brand Gifts page.
// "Phải khác biệt" -> ["Phải", "khác biệt"], so the second part can be yellow.
function readPrinciple(row, lang) {
  const saved = row?.[`content_${lang}`]?.items;
  const items = (Array.isArray(saved) ? saved : [])
    .map((item) => String(item?.title ?? '').trim().match(/^(phải|(?:it )?must(?: be)?)\s+(.+)$/i)?.slice(1))
    .filter(Boolean);
  if (items.length < 2 || items.length > 4) return null;
  return { items, ...(lang === 'vi' ? { before: 'Nguyên tắc', after: 'Phải' } : { before: 'Our', after: 'Musts' }) };
}

const photo = (src) => (isAllowedImage(src) ? src : '');

export async function getHome(lang) {
  'use cache';
  cacheTag(HOME_TAG);

  const texts = backup[lang];
  let chapters;
  let businesses;
  let points;

  try {
    [chapters, businesses, points] = await Promise.all([
      // select=* keeps working when new columns are added later
      read('home_chapters?select=*'),
      read('businesses?select=*&published=is.true&order=sort_order,slug'),
      read('story_blocks?select=*&business_slug=eq.brand-gifts&type=eq.pillars&visible=is.true&order=sort_order&limit=1'),
    ]);
  } catch (error) {
    console.error('Homepage: using backup texts.', error);
    cacheLife('minutes'); // try the database again soon
    return texts;
  }

  cacheLife('hours');
  const rows = Object.fromEntries(chapters.map((row) => [row.key, row]));
  const result = {};

  for (const [key, shape] of Object.entries(texts)) {
    const row = rows[key];
    if (!row) {
      result[key] = shape;
      continue;
    }
    // Story cards and sample journal posts are not part of the chapter text
    const { image, items, featured, posts, ...text } = shape;
    result[key] = { ...fit(text, row[`content_${lang}`]) };
    if (image !== undefined) {
      result[key].image = photo(row.image);
      result[key].imageCrop = readCrop(row.image_crop);
    }
    if (featured) Object.assign(result[key], { featured, posts });
    if (items) result[key].items = items;
  }

  result.stories = {
    ...result.stories,
    principle: businesses[0]?.slug === 'brand-gifts' ? readPrinciple(points[0], lang) : null,
    items: businesses.map((b) => ({
      slug: b.slug,
      color: b.color,
      title: b[`title_${lang}`],
      text: b[`short_${lang}`],
      image: photo(b.cover),
      imageCrop: readCrop(b.cover_crop),
    })),
  };

  return result;
}
