-- Photo framing chosen in Admin: { "x": 0-100, "y": 0-100, "zoom": 1-3 }. Empty = centred.
-- The existing access rules cover the new columns.
alter table public.home_chapters
  add column image_crop jsonb check (image_crop is null or jsonb_typeof(image_crop) = 'object');

alter table public.businesses
  add column cover_crop jsonb check (cover_crop is null or jsonb_typeof(cover_crop) = 'object');
