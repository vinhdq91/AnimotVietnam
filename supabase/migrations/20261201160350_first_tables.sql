-- Animot: first tables (homepage, businesses, newsletter, photo storage).
-- One role: anyone who can log in has all rights.
-- IMPORTANT: public sign-up and anonymous sign-in must stay OFF in Supabase Authentication,
-- otherwise any visitor could create an account and edit the site.

-- ---------- Content ----------

-- One row per homepage chapter. content_vi / content_en hold that chapter's texts.
create table public.home_chapters (
  key text primary key check (key in ('meta', 'hero', 'beginning', 'stories', 'journal', 'process', 'invitation')),
  content_vi jsonb not null check (jsonb_typeof(content_vi) = 'object'),
  content_en jsonb not null check (jsonb_typeof(content_en) = 'object'),
  image text,
  updated_at timestamptz not null default now()
);

create table public.businesses (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title_vi text not null,
  title_en text not null,
  short_vi text not null default '',
  short_en text not null default '',
  cover text,
  color text not null check (color in ('plum', 'terracotta', 'navy', 'mustard')),
  sort_order integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Keep updated_at correct on every edit
create schema if not exists private;
revoke all on schema private from public;

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end $$;

create trigger home_chapters_touch before update on public.home_chapters
  for each row execute function private.touch_updated_at();
create trigger businesses_touch before update on public.businesses
  for each row execute function private.touch_updated_at();

-- ---------- Newsletter ----------

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  lang text not null default 'vi' check (lang in ('vi', 'en')),
  created_at timestamptz not null default now()
);
create unique index newsletter_subscribers_email_key on public.newsletter_subscribers (lower(email));

-- The only way for visitors to add an email. A repeated email gives no error,
-- so nobody can use the form to find out who is subscribed.
create function public.subscribe_newsletter(p_email text, p_lang text default 'vi') returns void
language sql security definer set search_path = ''
as $$
  insert into public.newsletter_subscribers (email, lang)
  values (lower(trim(p_email)), p_lang)
  on conflict do nothing
$$;
revoke all on function public.subscribe_newsletter(text, text) from public;
grant execute on function public.subscribe_newsletter(text, text) to anon, authenticated;

-- ---------- Access rules ----------
-- anon = visitors. authenticated = logged in to Admin. service_role = server only (secret key).

revoke all on public.home_chapters, public.businesses, public.newsletter_subscribers from anon, authenticated;

grant select on public.home_chapters, public.businesses to anon;
grant select, insert, update, delete on public.home_chapters, public.businesses, public.newsletter_subscribers
  to authenticated;
grant all on public.home_chapters, public.businesses, public.newsletter_subscribers to service_role;

alter table public.home_chapters enable row level security;
alter table public.businesses enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "visitors read" on public.home_chapters for select to anon using (true);
create policy "visitors read published" on public.businesses for select to anon using (published);

create policy "logged in: all rights" on public.home_chapters for all to authenticated
  using (true) with check (true);
create policy "logged in: all rights" on public.businesses for all to authenticated
  using (true) with check (true);
create policy "logged in: all rights" on public.newsletter_subscribers for all to authenticated
  using (true) with check (true);

-- ---------- Photos ----------
-- Public bucket: anyone can view a photo by its link. Max 5 MB. No SVG (it can carry scripts).

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('images', 'images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

create policy "logged in: all rights on images" on storage.objects for all to authenticated
  using (bucket_id = 'images') with check (bucket_id = 'images');
