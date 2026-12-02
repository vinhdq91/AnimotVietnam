'use server';

import { refresh, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from '../../lib/admin/auth';
import { blockTypes } from '../../lib/admin/blocks';
import { clean, colors, getChapter, languages, readContent } from '../../lib/admin/fields';
import { usedPhotos } from '../../lib/admin/photos';
import { readCrop } from '../../lib/crop';
import { HOME_TAG } from '../../lib/home-data';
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
    if (!row[`title_${code}`]) return fail(`${name}: please fill in the title.`);
  }

  row.color = formData.get('color');
  if (!colors.includes(row.color)) return fail('Please choose a colour.');
  row.sort_order = Number(formData.get('sort_order'));
  if (!Number.isInteger(row.sort_order) || row.sort_order < 0 || row.sort_order > 999) return fail('Order must be a number from 0 to 999.');
  row.published = formData.get('published') === 'on';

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

// ---------- Story page blocks ----------

export async function addBlock(slug, type) {
  const { supabase } = await requireUser();
  if (!blockTypes[type]) return fail('Unknown block type.');

  const { data: last } = await supabase
    .from('story_blocks')
    .select('sort_order')
    .eq('business_slug', String(slug))
    .order('sort_order', { ascending: false })
    .limit(1);
  const { data, error } = await supabase
    .from('story_blocks')
    .insert({ business_slug: String(slug), type, sort_order: (last?.[0]?.sort_order ?? 0) + 10, visible: false })
    .select('id')
    .single();
  if (error) {
    console.error('Add block:', error);
    return fail('Could not add the block. Please try again.');
  }
  redirect(`/admin/businesses/${slug}/blocks/${data.id}`);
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
  updateTag(STORY_TAG);
  return saved();
}

export async function moveBlock(id, direction) {
  const { supabase } = await requireUser();
  const { data: block } = await supabase.from('story_blocks').select('id, business_slug').eq('id', String(id)).maybeSingle();
  if (!block) return fail('This block no longer exists.');

  const { data: page, error } = await supabase
    .from('story_blocks')
    .select('id')
    .eq('business_slug', block.business_slug)
    .order('sort_order')
    .order('id');
  if (error) return fail('Could not move the block. Please try again.');

  // Renumber the whole page, so the order is always clean
  const ids = page.map((row) => row.id);
  const from = ids.indexOf(block.id);
  const to = from + (direction === 'up' ? -1 : 1);
  if (to < 0 || to >= ids.length) return { ok: true };
  [ids[from], ids[to]] = [ids[to], ids[from]];

  const results = await Promise.all(
    ids.map((blockId, i) => supabase.from('story_blocks').update({ sort_order: (i + 1) * 10 }).eq('id', blockId)),
  );
  if (results.some((result) => result.error)) return fail('Could not move the block. Please try again.');
  updateTag(STORY_TAG);
  refresh();
  return { ok: true };
}

export async function setBlockVisible(id, visible) {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from('story_blocks').update({ visible: Boolean(visible) }).eq('id', String(id)).select('id');
  if (error || data.length !== 1) return fail('Could not change the block. Please try again.');
  updateTag(STORY_TAG);
  refresh();
  return { ok: true };
}

export async function deleteBlock(id) {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.from('story_blocks').delete().eq('id', String(id)).select('id');
  if (error || data.length !== 1) return fail('Could not delete the block. Please try again.');
  updateTag(STORY_TAG);
  refresh();
  return { ok: true };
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
