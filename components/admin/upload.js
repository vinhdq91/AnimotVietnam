import { createClient } from '../../lib/supabase/client';
import { imageBucket, photoUrl } from '../../lib/supabase/config';

const MAX_SIDE = 2400;
const MAX_BYTES = 5 * 1024 * 1024; // same limit as the storage bucket

const toBlob = (canvas, type) => new Promise((resolve) => canvas.toBlob(resolve, type, 0.85));

// Makes big photos smaller before uploading, so straight-from-camera files work.
async function shrink(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('This file cannot be read as a photo. Please use JPG, PNG or WebP.');
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  let canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const cutout = file.type !== 'image/jpeg' && isSeeThrough(canvas);
  if (cutout) canvas = trim(canvas);

  let blob = await toBlob(canvas, 'image/webp');
  // Some browsers cannot make WebP and return PNG, which is too heavy for photos
  if (blob && blob.type !== 'image/webp' && file.type === 'image/jpeg') blob = await toBlob(canvas, 'image/jpeg');
  if (!blob) throw new Error('This photo could not be prepared. Please try another one.');
  if (blob.size > MAX_BYTES) throw new Error('This photo is too big, even after making it smaller.');
  return { blob, cutout };
}

// Is a good part of the picture (over 10%) fully see-through? Checked on a small copy.
function isSeeThrough(canvas) {
  const small = document.createElement('canvas');
  small.width = small.height = 64;
  const context = small.getContext('2d');
  context.drawImage(canvas, 0, 0, 64, 64);
  const { data } = context.getImageData(0, 0, 64, 64);
  let clear = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 10) clear += 1;
  return clear > 64 * 64 * 0.1;
}

// Cuts off the empty see-through space around a cut-out, so the picture fills its place on the website
function trim(canvas) {
  const { width, height } = canvas;
  const { data } = canvas.getContext('2d').getImageData(0, 0, width, height);
  let left = width;
  let top = height;
  let right = -1;
  let bottom = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] < 10) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      bottom = y;
    }
  }
  if (right < 0) return canvas; // nothing visible at all
  const out = document.createElement('canvas');
  out.width = right - left + 1;
  out.height = bottom - top + 1;
  out.getContext('2d').drawImage(canvas, -left, -top);
  return out;
}

// Cut-outs get "-cutout" in their name: the website then shows them without a box (isCutout in lib/crop.js)
function fileName(original, type, cutout) {
  const base = original
    .replace(/\.[^.]*$/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-cutout$/, '')
    .slice(0, 60);
  const extension = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }[type];
  return `${base || 'photo'}${cutout ? '-cutout' : ''}-${crypto.randomUUID().slice(0, 8)}.${extension}`;
}

// Uploads one photo and returns { name, url }
export async function uploadPhoto(file) {
  const { blob, cutout } = await shrink(file);
  const name = fileName(file.name, blob.type, cutout);
  const { error } = await createClient()
    .storage.from(imageBucket)
    .upload(name, blob, { contentType: blob.type, cacheControl: '31536000' });
  if (error) {
    console.error(error);
    throw new Error('Upload failed. Check your connection, or log in again.');
  }
  return { name, url: photoUrl(name) };
}
