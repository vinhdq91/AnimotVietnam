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
  const [chapters, businesses, blocks, posts] = await Promise.all([
    supabase.from('home_chapters').select('image'),
    supabase.from('businesses').select('cover'),
    supabase.from('story_blocks').select('image, gallery'),
    supabase.from('journal_posts').select('cover, thumb'),
  ]);
  for (const result of [chapters, businesses, blocks, posts]) if (result.error) throw result.error;
  return new Set(
    [
      ...chapters.data.map((row) => row.image),
      ...businesses.data.map((row) => row.cover),
      ...blocks.data.flatMap((row) => [row.image, ...(Array.isArray(row.gallery) ? row.gallery : [])]),
      ...posts.data.flatMap((row) => [row.cover, row.thumb]),
    ].filter(Boolean),
  );
}
