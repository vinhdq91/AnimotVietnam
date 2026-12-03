-- Journal: posts, with the same blocks as the story pages for the body.
-- Same access as the rest: visitors read published posts, anyone logged in has all rights.

create table public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title_vi text not null default '',
  title_en text not null default '',
  kicker_vi text not null default '',
  kicker_en text not null default '',
  excerpt_vi text not null default '',
  excerpt_en text not null default '',
  cover text,
  cover_crop jsonb check (cover_crop is null or jsonb_typeof(cover_crop) = 'object'),
  thumb text, -- small second photo, used when the post is featured on the homepage
  business_slug text references public.businesses (slug) on update cascade on delete set null,
  published_at date not null default current_date,
  published boolean not null default false,
  featured boolean not null default false,
  updated_at timestamptz not null default now()
);

create index journal_posts_list on public.journal_posts (published, published_at desc);

create trigger journal_posts_touch before update on public.journal_posts
  for each row execute function private.touch_updated_at();

revoke all on public.journal_posts from anon, authenticated;
grant select on public.journal_posts to anon;
grant select, insert, update, delete on public.journal_posts to authenticated;
grant all on public.journal_posts to service_role;

alter table public.journal_posts enable row level security;

create policy "visitors read published" on public.journal_posts for select to anon using (published);
create policy "logged in: all rights" on public.journal_posts for all to authenticated
  using (true) with check (true);

-- Blocks now belong to a business page OR a journal post
alter table public.story_blocks alter column business_slug drop not null;
alter table public.story_blocks
  add column post_id uuid references public.journal_posts (id) on delete cascade;
alter table public.story_blocks
  add constraint story_blocks_one_parent check ((business_slug is null) <> (post_id is null));
create index story_blocks_post on public.story_blocks (post_id, sort_order);

drop policy "visitors read" on public.story_blocks;
create policy "visitors read" on public.story_blocks for select to anon
  using (
    visible and (
      exists (select 1 from public.businesses b where b.slug = business_slug and b.published)
      or exists (select 1 from public.journal_posts p where p.id = post_id and p.published)
    )
  );
