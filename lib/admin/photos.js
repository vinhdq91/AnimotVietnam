import 'server-only';
import { imageBucket, photoUrl } from '../supabase/config';

// All uploaded photos, newest first
export async function listPhotos(supabase) {
  const { data, error } = await supabase.storage
    .from(imageBucket)
    .list('', { limit: 1000, sortBy: { column: 'created_at', order: 'desc' } });
  if (error) throw error;
  return data
    .filter((file) => file.id) // folders have no id
    .map((file) => ({ name: file.name, url: photoUrl(file.name) }));
}

// Photos shown somewhere on the site
export async function usedPhotos(supabase) {
  const [chapters, businesses] = await Promise.all([
    supabase.from('home_chapters').select('image'),
    supabase.from('businesses').select('cover'),
  ]);
  if (chapters.error) throw chapters.error;
  if (businesses.error) throw businesses.error;
  return new Set([...chapters.data.map((row) => row.image), ...businesses.data.map((row) => row.cover)].filter(Boolean));
}
