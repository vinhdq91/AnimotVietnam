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
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  let blob = await toBlob(canvas, 'image/webp');
  // Some browsers cannot make WebP and return PNG, which is too heavy for photos
  if (blob && blob.type !== 'image/webp' && file.type === 'image/jpeg') blob = await toBlob(canvas, 'image/jpeg');
  if (!blob) throw new Error('This photo could not be prepared. Please try another one.');
  if (blob.size > MAX_BYTES) throw new Error('This photo is too big, even after making it smaller.');
  return blob;
}

function fileName(original, type) {
  const base = original
    .replace(/\.[^.]*$/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  const extension = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }[type];
  return `${base || 'photo'}-${crypto.randomUUID().slice(0, 8)}.${extension}`;
}

// Uploads one photo and returns { name, url }
export async function uploadPhoto(file) {
  const blob = await shrink(file);
  const name = fileName(file.name, blob.type);
  const { error } = await createClient()
    .storage.from(imageBucket)
    .upload(name, blob, { contentType: blob.type, cacheControl: '31536000' });
  if (error) {
    console.error(error);
    throw new Error('Upload failed. Check your connection, or log in again.');
  }
  return { name, url: photoUrl(name) };
}
