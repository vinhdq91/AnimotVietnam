// Supabase address and public key (from .env.local, and from Vercel when online).
// Both are safe in the browser: the database rules decide what each visitor may do.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const imageBucket = 'images';
const publicImageBase = `${supabaseUrl}/storage/v1/object/public/${imageBucket}/`;

export function photoUrl(name) {
  return publicImageBase + encodeURIComponent(name);
}

// Only our own photos may be used. Any other address would crash next/image.
export function isAllowedImage(src) {
  if (typeof src !== 'string' || src.includes('..') || /[\s?#\\]/.test(src)) return false;
  return src.startsWith('/images/') || (Boolean(supabaseUrl) && src.startsWith(publicImageBase));
}
