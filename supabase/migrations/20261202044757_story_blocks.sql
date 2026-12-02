-- Story pages: each business page is a list of blocks, edited in Admin.
-- Same access as the rest: visitors read, anyone logged in has all rights.

create table public.story_blocks (
  id uuid primary key default gen_random_uuid(),
  business_slug text not null references public.businesses (slug) on update cascade on delete cascade,
  type text not null check (type in ('text', 'photo_text', 'quote', 'gallery', 'video', 'offer', 'contact')),
  sort_order integer not null default 0,
  visible boolean not null default false,
  -- texts per language; what is inside depends on the type (see lib/admin/blocks.js)
  content_vi jsonb not null default '{}' check (jsonb_typeof(content_vi) = 'object'),
  content_en jsonb not null default '{}' check (jsonb_typeof(content_en) = 'object'),
  -- shared by both languages
  image text,
  image_crop jsonb check (image_crop is null or jsonb_typeof(image_crop) = 'object'),
  gallery jsonb not null default '[]' check (jsonb_typeof(gallery) = 'array'),
  url text,
  updated_at timestamptz not null default now()
);

create index story_blocks_page on public.story_blocks (business_slug, sort_order);

create trigger story_blocks_touch before update on public.story_blocks
  for each row execute function private.touch_updated_at();

revoke all on public.story_blocks from anon, authenticated;
grant select on public.story_blocks to anon;
grant select, insert, update, delete on public.story_blocks to authenticated;
grant all on public.story_blocks to service_role;

alter table public.story_blocks enable row level security;

-- Visitors see visible blocks of published businesses only
create policy "visitors read" on public.story_blocks for select to anon
  using (visible and exists (select 1 from public.businesses b where b.slug = business_slug and b.published));

create policy "logged in: all rights" on public.story_blocks for all to authenticated
  using (true) with check (true);
