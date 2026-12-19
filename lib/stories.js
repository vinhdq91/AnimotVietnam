// Story pages from Supabase. If the database cannot be reached, a short page
// is built from the business cards in lib/content.js, so links never break.
import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { home as backup } from './content';
import { readCrop } from './crop';
import { safeLink, youtubeId } from './links';
import { isAllowedImage, supabaseKey, supabaseUrl } from './supabase/config';

export const STORY_TAG = 'stories'; // Admin refreshes this after every save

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
const text = (value) => (typeof value === 'string' ? value.trim() : '');
const list = (value) => (Array.isArray(value) ? value.map(text).filter(Boolean) : []);

// One saved block -> what the page shows. Returns null when the block has nothing to show.
export function toBlock(row, lang) {
  const c = row[`content_${lang}`] || {};
  // `jump`: text of the second button at the top of the page, which scrolls to this block
  const base = { id: row.id, type: row.type, title: text(c.title), jump: text(c.jump) };
  // items with a picture each (pictures are in the gallery, in the same order)
  const pictureItems = () => {
    const pictures = Array.isArray(row.gallery) ? row.gallery : [];
    return (Array.isArray(c.items) ? c.items : [])
      .map((item, i) => ({
        title: text(item?.title),
        text: text(item?.text),
        note: text(item?.note),
        link: text(item?.link),
        url: safeLink(item?.url),
        image: photo(pictures[i]),
      }))
      .filter((item) => item.title);
  };

  switch (row.type) {
    case 'text': {
      const body = list(c.body);
      return body.length ? { ...base, body } : null;
    }
    case 'photo_text': {
      const body = list(c.body);
      if (!base.title && !body.length) return null;
      return { ...base, body, image: photo(row.image), imageCrop: readCrop(row.image_crop), imageAlt: text(c.imageAlt) };
    }
    case 'quote':
      return text(c.quote) ? { ...base, quote: text(c.quote), author: text(c.author) } : null;
    case 'gallery': {
      const images = (Array.isArray(row.gallery) ? row.gallery : []).filter(isAllowedImage);
      return images.length ? { ...base, images } : null;
    }
    case 'video': {
      const id = youtubeId(row.url);
      return id ? { ...base, videoId: id, caption: text(c.caption) } : null;
    }
    case 'values': {
      // pictures are in the gallery, in the same order as the values
      const pictures = Array.isArray(row.gallery) ? row.gallery : [];
      const items = (Array.isArray(c.items) ? c.items : [])
        .map((item, i) => ({ title: text(item?.title), text: text(item?.text), image: photo(pictures[i]) }))
        .filter((item) => item.title);
      return items.length ? { ...base, intro: text(c.intro), items } : null;
    }
    case 'pillars': {
      // "Ba Phải": numbered points on a dark band, each with a title, text and a small note
      const items = (Array.isArray(c.items) ? c.items : [])
        .map((item) => ({ title: text(item?.title), text: text(item?.text), note: text(item?.note) }))
        .filter((item) => item.title);
      return items.length ? { ...base, jump: base.jump || text(c.button), items } : null;
    }
    case 'strip':
      // one highlighted line, with a small note on the right
      return text(c.text) ? { ...base, text: text(c.text), note: text(c.note) } : null;
    case 'services':
    case 'collection':
    case 'audience':
    case 'choices': {
      const items = pictureItems();
      return items.length ? { ...base, caption: text(c.caption), intro: text(c.intro), items } : null;
    }
    case 'models': {
      // numbered cards, with an optional closing card that opens Zalo
      const items = (Array.isArray(c.items) ? c.items : [])
        .map((item) => ({ title: text(item?.title), text: text(item?.text) }))
        .filter((item) => item.title);
      return items.length ? { ...base, intro: text(c.intro), items, askTitle: text(c.askTitle), askButton: text(c.askButton) } : null;
    }
    case 'cta_band': {
      const url = safeLink(row.url);
      return base.title
        ? { ...base, kicker: text(c.kicker), text: text(c.text), button: text(c.button), url, call: text(c.call), image: photo(row.image), imageCrop: readCrop(row.image_crop) }
        : null;
    }
    case 'steps': {
      const items = (Array.isArray(c.items) ? c.items : [])
        .map((item) => ({ title: text(item?.title), text: text(item?.text) }))
        .filter((item) => item.title);
      return items.length ? { ...base, items } : null;
    }
    case 'studio': {
      const lines = list(c.title);
      return lines.length
        ? { ...base, kicker: text(c.kicker), lines, text: list(c.text), image: photo(row.image), imageCrop: readCrop(row.image_crop) }
        : null;
    }
    case 'products':
      // the list itself is the other product lines, filled in by the page
      return { ...base };
    case 'offer': {
      const items = (Array.isArray(c.items) ? c.items : [])
        .map((item) => ({ title: text(item?.title), text: text(item?.text) }))
        .filter((item) => item.title);
      return items.length ? { ...base, items } : null;
    }
    case 'contact':
      return base.title || text(c.button)
        ? { ...base, text: text(c.text), button: text(c.button), url: safeLink(row.url) }
        : null;
    default:
      return null;
  }
}

function toBusiness(row, lang, index) {
  return {
    slug: row.slug,
    number: index + 1,
    color: row.color,
    title: row[`title_${lang}`],
    short: row[`short_${lang}`],
    // Optional big headline and text for the top of the story page (the "Ba Phải" layout)
    headline: text(row[`headline_${lang}`]),
    lead: text(row[`lead_${lang}`]),
    cta: text(row[`cta_${lang}`]),
    ctaUrl: safeLink(row.cta_url), // main button opens this address instead of Zalo
    heroLayout: row.hero_layout === 'wide' ? 'wide' : 'split',
    image: photo(row.cover),
    imageCrop: readCrop(row.cover_crop),
  };
}

function backupStory(lang, slug) {
  const items = backup[lang].stories.items;
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) return null;
  const all = items.map((item, i) => ({ ...item, short: item.text, number: i + 1, imageCrop: null, headline: '', lead: '', cta: '', ctaUrl: '', heroLayout: 'split' }));
  return {
    business: all[index],
    blocks: [{ id: 'contact', type: 'contact', title: backup[lang].invitation.title, text: backup[lang].invitation.text, button: backup[lang].invitation.zalo, url: '' }],
    others: all.filter((item) => item.slug !== slug),
  };
}

export async function getStory(lang, slug) {
  'use cache';
  cacheTag(STORY_TAG);

  let businesses;
  let rows;
  try {
    [businesses, rows] = await Promise.all([
      read('businesses?select=*&published=is.true&order=sort_order,slug'),
      read(`story_blocks?select=*&business_slug=eq.${encodeURIComponent(slug)}&order=sort_order,id`),
    ]);
  } catch (error) {
    console.error('Story page: using backup.', error);
    cacheLife('minutes');
    return backupStory(lang, slug);
  }

  cacheLife('hours');
  const all = businesses.map((row, i) => toBusiness(row, lang, i));
  const business = all.find((b) => b.slug === slug);
  if (!business) return null;

  return {
    business,
    blocks: rows.map((row) => toBlock(row, lang)).filter(Boolean),
    others: all.filter((b) => b.slug !== slug),
  };
}

export async function getStorySlugs() {
  'use cache';
  cacheTag(STORY_TAG);
  try {
    const rows = await read('businesses?select=slug&published=is.true');
    cacheLife('hours');
    if (rows.length) return rows.map((row) => row.slug);
  } catch (error) {
    console.error('Story pages: using backup list.', error);
    cacheLife('minutes');
  }
  return backup.vi.stories.items.map((item) => item.slug);
}
