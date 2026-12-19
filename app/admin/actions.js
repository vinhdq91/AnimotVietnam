'use server';

import { refresh, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from '../../lib/admin/auth';
import { blockTypes } from '../../lib/admin/blocks';
import { clean, colors, getChapter, languages, readContent } from '../../lib/admin/fields';
import { usedPhotos } from '../../lib/admin/photos';
import { readCrop } from '../../lib/crop';
import { HOME_TAG } from '../../lib/home-data';
import { JOURNAL_TAG } from '../../lib/journal';
import { safeLink, youtubeId } from '../../lib/links';
import { STORY_TAG } from '../../lib/stories';
import { imageBucket, isAllowedImage, photoUrl } from '../../lib/supabase/config';
import { createClient } from '../../lib/supabase/server';

const fail = (message) => ({ ok: false, message });
const saved = () => ({ ok: true, message: 'Saved. The website is updated.' });

export async function signIn(_state, formData) {
  const email = clean(formData.get('email'));
  const password = formData.get('password');
  if (!email || typeof password !== 'string' || !password) return fail('Please enter your email and password.');

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === 'invalid_credentials') return fail('Wrong email or password.');
    if (error.status === 429) return fail('Too many tries. Please wait a few minutes.');
    console.error('Admin login:', error);
    return fail('Could not log in. Please try again.');
  }
  redirect('/admin');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: 'local' });
  redirect('/admin/login');
}

function readImage(formData) {
  const image = clean(formData.get('image'));
  if (image && !isAllowedImage(image)) return { error: 'This photo address is not allowed. Please choose a photo again.' };
  // No photo = no framing
  return { image: image || null, crop: image ? readCrop(formData.get('crop')) : null };
}

export async function saveChapter(key, _state, formData) {
  const { supabase } = await requireUser();
  const chapter = getChapter(key);
  if (!chapter) return fail('Unknown chapter.');

  const row = {};
  for (const { code, name } of languages) {
    const { content, missing } = readContent(chapter, code, formData);
    if (missing) return fail(`${name}: please fill in "${missing}".`);
    row[`content_${code}`] = content;
  }
  if (chapter.image) {
    const { image, crop, error } = readImage(formData);
    if (error) return fail(error);
    row.image = image;
    row.image_crop = crop;
  }

  const { data, error } = await supabase.from('home_chapters').update(row).eq('key', chapter.key).select('key');
  if (error || data.length !== 1) {
    console.error('Save chapter:', error);
    return fail('Not saved. Please try again.');
  }
  updateTag(HOME_TAG);
  return saved();
}

export async function saveBusiness(slug, _state, formData) {
  const { supabase } = await requireUser();

  const row = {};
  for (const { code, name } of languages) {
    row[`title_${code}`] = clean(formData.get(`title_${code}`));
    row[`short_${code}`] = clean(formData.get(`short_${code}`));
    row[`headline_${code}`] = clean(formData.get(`headline_${code}`)) || null;
    row[`lead_${code}`] = clean(formData.get(`lead_${code}`)) || null;
    row[`cta_${code}`] = clean(formData.get(`cta_${code}`)) || null;
    if (!row[`title_${code}`]) return fail(`${name}: please fill in the title.`);
  }

  row.color = formData.get('color');
  if (!colors.includes(row.color)) return fail('Please choose a colour.');
  row.published = formData.get('published') === 'on';
  row.hero_layout = formData.get('hero_layout') === 'wide' ? 'wide' : 'split';
  const ctaUrl = clean(formData.get('cta_url'));
  if (ctaUrl && !safeLink(ctaUrl)) return fail('The main button link must be a full web address starting with https://');
  row.cta_url = ctaUrl || null;

  const { image, crop, error: imageError } = readImage(formData);
  if (imageError) return fail(imageError);
  row.cover = image;
  row.cover_crop = crop;

  const { data, error } = await supabase.from('businesses').update(row).eq('slug', String(slug)).select('slug');
  if (error || data.length !== 1) {
    console.error('Save business:', error);
    return fail('Not saved. Please try again.');
  }
  updateTag(HOME_TAG);
  updateTag(STORY_TAG);
  return saved();
}

// The first product is the big box on the homepage
export async function moveBusiness(slug, direction) {
  const { supabase } = await requireUser();
  const { data: list, error } = await supabase.from('businesses').select('slug').order('sort_order').order('slug');
  if (error) return fail('Could not change the order. Please try again.');

  const slugs = list.map((row) => row.slug);
  const from = slugs.indexOf(String(slug));
  const to = from + (direction === 'up' ? -1 : 1);
  if (from < 0 || to < 0 || to >= slugs.length) return { ok: true };
  [slugs[from], slugs[to]] = [slugs[to], slugs[from]];

  const results = await Promise.all(slugs.map((s, i) => supabase.from('businesses').update({ sort_order: i + 1 }).eq('slug', s)));
  updateTag(HOME_TAG);
  updateTag(STORY_TAG);
  refresh();
  return results.some((result) => result.error) ? fail('Could not change the order. Please try again.') : { ok: true };
}

// ---------- Blocks (story pages and journal posts) ----------

// A block belongs to a business page ('business:<slug>') or a journal post ('post:<id>')
function readParent(parent) {
  const [kind, ...rest] = String(parent).split(':');
  const id = rest.join(':');
  if (kind === 'business' && id) return { column: 'business_slug', id, page: `/admin/businesses/${id}` };
  if (kind === 'post' && id) return { column: 'post_id', id, page: `/admin/journal/${id}` };
  return null;
}

const parentOf = (block) =>
  block.post_id ? readParent(`post:${block.post_id}`) : readParent(`business:${block.business_slug}`);

function refreshPublic() {
  updateTag(HOME_TAG); // the homepage shows the Brand Gifts points
  updateTag(STORY_TAG);
  updateTag(JOURNAL_TAG);
}

export async function addBlock(parent, type) {
  const { supabase } = await requireUser();
  const owner = readParent(parent);
  if (!owner || !blockTypes[type]) return fail('Unknown block type.');

  const { data: last } = await supabase
    .from('story_blocks')
    .select('sort_order')
    .eq(owner.column, owner.id)
    .order('sort_order', { ascending: false })
    .limit(1);
  const { data, error } = await supabase
    .from('story_blocks')
    .insert({ [owner.column]: owner.id, type, sort_order: (last?.[0]?.sort_order ?? 0) + 10, visible: false })
    .select('id')
    .single();
  if (error) {
    console.error('Add block:', error);
    return fail('Could not add the block. Please try again.');
  }
  redirect(`${owner.page}/blocks/${data.id}`);
}

export async function saveBlock(id, _state, formData) {
  const { supabase } = await requireUser();
  const { data: block, error: readError } = await supabase.from('story_blocks').select('type').eq('id', String(id)).maybeSingle();
  if (readError || !block) return fail('This block no longer exists.');
  const def = blockTypes[block.type];

  const row = { visible: formData.get('visible') === 'on' };
  for (const { code, name } of languages) {
    const { content, missing } = readContent(def, code, formData);
    if (missing) return fail(`${name}: please fill in "${missing}".`);
    row[`content_${code}`] = content;
  }

  if (def.image) {
    const { image, crop, error } = readImage(formData);
    if (error) return fail(error);
    row.image = image;
    row.image_crop = crop;
  }

  if (def.gallery) {
    const gallery = formData.getAll('gallery').map(String);
    if (gallery.some((src) => !isAllowedImage(src))) return fail('One of the photos is not allowed. Please choose it again.');
    if (gallery.length > 30) return fail('A gallery can have up to 30 photos.');
    if (row.visible && !gallery.length) return fail('Add at least one photo, or untick "Show on the page".');
    row.gallery = gallery;
  }

  if (def.values) {
    // "values" blocks have pictures; "pillars" blocks have a small note instead
    const { label = 'Value', pictures: withPictures = true, note: withNote = false, link: withLink = false, max = 12 } = def.values === true ? {} : def.values;
    const count = Math.min(Number(formData.get('values-count')) || 0, max);
    const vi = [];
    const en = [];
    const pictures = [];
    for (let i = 0; i < count; i++) {
      const get = (name) => clean(formData.get(`values.${i}.${name}`));
      const item = { title_vi: get('title_vi'), text_vi: get('text_vi'), title_en: get('title_en'), text_en: get('text_en') };
      if (withNote) Object.assign(item, { note_vi: get('note_vi'), note_en: get('note_en') });
      if (withLink) Object.assign(item, { link_vi: get('link_vi'), url_vi: get('url_vi'), link_en: get('link_en'), url_en: get('url_en') });
      if (withPictures) item.image = get('image');
      if (!Object.values(item).some(Boolean)) continue; // an empty one is skipped
      if (!item.title_vi || !item.title_en) return fail(`${label} ${i + 1}: please fill in the title in both languages.`);
      if (item.image && !isAllowedImage(item.image)) return fail(`${label} ${i + 1}: this picture is not allowed. Please choose it again.`);
      for (const code of ['vi', 'en']) {
        if (item[`url_${code}`] && !safeLink(item[`url_${code}`])) return fail(`${label} ${i + 1}: the link must be a full web address starting with https://`);
      }
      const one = (code) => ({
        title: item[`title_${code}`],
        text: item[`text_${code}`],
        ...(withNote && { note: item[`note_${code}`] }),
        ...(withLink && { link: item[`link_${code}`], url: item[`url_${code}`] }),
      });
      vi.push(one('vi'));
      en.push(one('en'));
      pictures.push(item.image || '');
    }
    if (row.visible && !vi.length) return fail(`Add at least one ${label.toLowerCase()}, or untick "Show on the page".`);
    row.content_vi.items = vi;
    row.content_en.items = en;
    if (withPictures) row.gallery = pictures;
  }

  if (def.url) {
    const url = clean(formData.get('url'));
    if (block.type === 'video') {
      if (!youtubeId(url)) return fail('Please paste a YouTube video link.');
      row.url = url;
    } else {
      if (url && !safeLink(url)) return fail('The link must be a full web address starting with https://');
      row.url = url || null;
    }
  }

  const { data, error } = await supabase.from('story_blocks').update(row).eq('id', String(id)).select('id');
  if (error || data.length !== 1) {
    console.error('Save block:', error);
    return fail('Not saved. Please try again.');
  }
  refreshPublic();
  return saved();
}

export async function moveBlock(id, direction) {
  const { supabase } = await requireUser();
  const { data: block } = await supabase.from('story_blocks').select('id, business_slug, post_id').eq('id', String(id)).maybeSingle();
  if (!block) return fail('This block no longer exists.');
  const owner = parentOf(block);

  const { data: page, error } = await supabase
    .from('story_blocks')
    .select('id, visible')
    .eq(owner.column, owner.id)
    .order('sort_order')
    .order('id');
  if (error) return fail('Could not move the block. Please try again.');

  // Renumber the whole page, so the order is always clean
  const ids = page.map((row) => row.id);
  const from = ids.indexOf(block.id);
  const step = direction === 'up' ? -1 : 1;
  // Hidden blocks are listed apart in Admin, so step over them
  let to = from + step;
  while (page[to] && page[to].visible !== page[from].visible) to += step;
  if (!page[to]) return { ok: true };
  [ids[from], ids[to]] = [ids[to], ids[from]];

  const results = await Promise.all(
    ids.map((blockId, i) => supabase.from('story_blocks').update({ sort_order: (i + 1) * 10 }).eq('id', blockId)),
  );
  if (results.some((result) => result.error)) return fail('Could not move the block. Please try again.');
  refreshPublic();
  refresh();
  return { ok: true };
}

export async function setBlockVisible(id, visible) {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from('story_blocks').update({ visible: Boolean(visible) }).eq('id', String(id)).select('id');
  if (error || data.length !== 1) return fail('Could not change the block. Please try again.');
  refreshPublic();
  refresh();
  return { ok: true };
}

export async function deleteBlock(id) {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from('story_blocks').delete().eq('id', String(id)).select('id');
  if (error || data.length !== 1) return fail('Could not delete the block. Please try again.');
  refreshPublic();
  refresh();
  return { ok: true };
}

// ---------- Journal posts ----------

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export async function createPost() {
  const { supabase } = await requireUser();
  const { data, error } = await supabase
    .from('journal_posts')
    .insert({ slug: `bai-viet-moi-${crypto.randomUUID().slice(0, 6)}`, title_vi: 'Bài viết mới', title_en: 'New post' })
    .select('id')
    .single();
  if (error) {
    console.error('Create post:', error);
    return fail('Could not create the post. Please try again.');
  }
  redirect(`/admin/journal/${data.id}`);
}

export async function savePost(id, _state, formData) {
  const { supabase } = await requireUser();

  const row = {};
  for (const { code, name } of languages) {
    row[`title_${code}`] = clean(formData.get(`title_${code}`));
    row[`kicker_${code}`] = clean(formData.get(`kicker_${code}`));
    row[`excerpt_${code}`] = clean(formData.get(`excerpt_${code}`));
    if (!row[`title_${code}`]) return fail(`${name}: please fill in the title.`);
  }

  row.slug = clean(formData.get('slug')).toLowerCase();
  if (!SLUG.test(row.slug)) return fail('Address: use only small letters a–z, numbers and dashes, like "xuong-hoi-an".');

  row.published_at = clean(formData.get('published_at'));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(row.published_at) || Number.isNaN(Date.parse(row.published_at))) return fail('Please choose a date.');

  row.business_slug = clean(formData.get('business_slug')) || null;
  row.published = formData.get('published') === 'on';
  row.featured = formData.get('featured') === 'on';

  const { image, crop, error: imageError } = readImage(formData);
  if (imageError) return fail(imageError);
  row.cover = image;
  row.cover_crop = crop;
  // The small second photo was only used by the homepage Journal section, which is hidden:
  // it has no field in Admin now, and a saved one is left as it is.

  const { data, error } = await supabase.from('journal_posts').update(row).eq('id', String(id)).select('id');
  if (error?.code === '23505') return fail('Another post already uses this address. Please change it.');
  if (error?.code === '23503') return fail('Please choose the related story again.');
  if (error || data.length !== 1) {
    console.error('Save post:', error);
    return fail('Not saved. Please try again.');
  }
  // Only one featured post at a time
  if (row.featured) await supabase.from('journal_posts').update({ featured: false }).neq('id', String(id)).eq('featured', true);
  refreshPublic();
  return saved();
}

export async function deletePost(id) {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from('journal_posts').delete().eq('id', String(id)).select('id');
  if (error || data.length !== 1) return fail('Could not delete the post. Please try again.');
  refreshPublic();
  redirect('/admin/journal');
}

// ---------- Newsletter ----------

export async function deleteSubscriber(id) {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from('newsletter_subscribers').delete().eq('id', String(id)).select('id');
  if (error || data.length !== 1) return fail('Could not delete. Please try again.');
  refresh();
  return { ok: true };
}

export async function deletePhoto(name) {
  const { supabase } = await requireUser();
  if (typeof name !== 'string' || !name) return fail('Unknown photo.');

  try {
    const used = await usedPhotos(supabase);
    if (used.has(photoUrl(name))) return fail('This photo is used on the website. Change it there first.');

    const { data, error } = await supabase.storage.from(imageBucket).remove([name]);
    if (error) throw error;
    if (data.length !== 1) return fail('Photo not found.');
  } catch (error) {
    console.error('Delete photo:', error);
    return fail('Not deleted. Please try again.');
  }
  refresh();
  return { ok: true, message: 'Photo deleted.' };
}
