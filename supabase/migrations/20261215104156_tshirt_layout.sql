-- T-shirt page layout (mockup "Trang Áo thun").
-- 1. Businesses: a main button label and a choice of top layout (photo beside or below the text).
-- 2. Six new block types: strip, services, collection, audience, steps, studio.
-- 3. The "Ba Phải" button becomes the general "jump" field (the second button at the top of a page).
-- 4. T-shirt content from the mockup. The old sample blocks are hidden, not deleted.
-- Safe to run twice: it never overwrites edits made in Admin.

alter table public.businesses
  add column if not exists cta_vi text,
  add column if not exists cta_en text,
  add column if not exists hero_layout text;

alter table public.businesses drop constraint if exists businesses_hero_layout_check;
alter table public.businesses add constraint businesses_hero_layout_check
  check (hero_layout is null or hero_layout in ('split', 'wide'));

alter table public.story_blocks drop constraint if exists story_blocks_type_check;
alter table public.story_blocks add constraint story_blocks_type_check
  check (type in ('text', 'photo_text', 'quote', 'gallery', 'video', 'offer', 'contact', 'values', 'pillars', 'products',
                  'strip', 'services', 'collection', 'audience', 'steps', 'studio'));

-- "Ba Phải" button -> jump
update public.story_blocks set
  content_vi = (content_vi - 'button') || jsonb_build_object('jump', content_vi->'button'),
  content_en = (content_en - 'button') || jsonb_build_object('jump', content_en->'button')
where type = 'pillars' and content_vi ? 'button';

-- T-shirt page: top of the page
update public.businesses set
  headline_vi = E'Áo thun,\n*may cho riêng bạn.*',
  headline_en = E'T-shirts,\n*made just for you.*',
  lead_vi = 'Animot thiết kế và sản xuất trực tiếp áo thun đồng phục, cùng túi, nón, quần áo và đồ bảo hộ lao động.',
  lead_en = 'Animot designs and makes uniform T-shirts directly, along with bags, caps, clothing and workwear.',
  cta_vi = 'Nhận báo giá',
  cta_en = 'Get a quote',
  hero_layout = 'wide'
where slug = 'custom-printing' and headline_vi is null and headline_en is null;

-- T-shirt page: hide the old sample blocks (only before the new content is added)
update public.story_blocks set visible = false
where business_slug = 'custom-printing'
  and type in ('text', 'photo_text', 'quote', 'offer', 'contact')
  and not exists (select 1 from public.story_blocks where business_slug = 'custom-printing' and type = 'studio');

-- T-shirt page: the new blocks
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, gallery)
select 'custom-printing', t.type, t.sort_order, true, t.vi, t.en, coalesce(t.gallery, '[]'::jsonb)
from (values
  ('strip', 110,
   '{"text": "In lấy ngay trong ngày.", "note": "Tại văn phòng Animot, Quận 7, TP. Hồ Chí Minh"}'::jsonb,
   '{"text": "Printed the same day, while you wait.", "note": "At the Animot office, District 7, Ho Chi Minh City"}'::jsonb,
   null::jsonb),
  ('services', 120,
   '{"title": "Dịch vụ", "caption": "Từ bản vẽ đến chiếc áo", "items": [
      {"title": "Thiết kế", "text": "Từ logo, câu chữ đến bảng màu, đội ngũ Animot dựng mẫu áo mang đúng tinh thần của bạn."},
      {"title": "In áo, từ 1 chiếc", "text": "Một chiếc cho riêng bạn hay vài chiếc cho cả nhóm, in và nhận ngay trong ngày."},
      {"title": "May hàng loạt", "text": "Đơn số lượng lớn may trực tiếp tại xưởng, đều tay từ chiếc đầu đến chiếc cuối."}]}'::jsonb,
   '{"title": "Services", "caption": "From sketch to shirt", "items": [
      {"title": "Design", "text": "From your logo and words to the colour palette, the Animot team builds a design that carries your spirit."},
      {"title": "Printing, from 1 shirt", "text": "One shirt just for you or a few for the whole group, printed and ready the same day."},
      {"title": "Bulk production", "text": "Large orders sewn directly in our workshop, consistent from the first shirt to the last."}]}'::jsonb,
   '["", "", ""]'::jsonb),
  ('collection', 130,
   '{"title": "Bộ sưu tập", "caption": "Thiết kế và sản xuất trực tiếp", "items": [
      {"title": "Áo thun đồng phục", "text": ""}, {"title": "Túi", "text": ""}, {"title": "Nón", "text": ""},
      {"title": "Quần áo", "text": ""}, {"title": "Đồ bảo hộ lao động", "text": ""}]}'::jsonb,
   '{"title": "Collection", "caption": "Designed and made directly", "items": [
      {"title": "Uniform T-shirts", "text": ""}, {"title": "Bags", "text": ""}, {"title": "Caps", "text": ""},
      {"title": "Clothing", "text": ""}, {"title": "Workwear", "text": ""}]}'::jsonb,
   '["", "", "", "", ""]'::jsonb),
  ('audience', 140,
   '{"title": "Dành cho", "items": [
      {"title": "Đồng phục", "text": "Doanh nghiệp · Công ty · Trường học · Đội nhóm"},
      {"title": "Khoảnh khắc", "text": "Áo thun sự kiện · Kỷ niệm · Du lịch"}]}'::jsonb,
   '{"title": "Made for", "items": [
      {"title": "Uniforms", "text": "Businesses · Companies · Schools · Teams"},
      {"title": "Moments", "text": "Event T-shirts · Keepsakes · Travel"}]}'::jsonb,
   '["", ""]'::jsonb),
  ('steps', 150,
   '{"title": "Cách chúng tôi làm", "items": [
      {"title": "Ý tưởng", "text": "Bạn kể về đội nhóm, dịp mặc, số lượng."},
      {"title": "Thiết kế", "text": "Chúng tôi dựng mẫu và gửi bạn duyệt."},
      {"title": "Sản xuất", "text": "In trong ngày, hoặc may hàng loạt tại xưởng."},
      {"title": "Giao hàng", "text": "Nhận tại studio hoặc giao tận nơi."}]}'::jsonb,
   '{"title": "How we work", "items": [
      {"title": "Idea", "text": "You tell us about your team, the occasion and how many you need."},
      {"title": "Design", "text": "We build a design and send it to you for approval."},
      {"title": "Production", "text": "Printed the same day, or sewn in bulk at our workshop."},
      {"title": "Delivery", "text": "Pick up at the studio or have it delivered."}]}'::jsonb,
   null::jsonb),
  ('studio', 160,
   '{"kicker": "Studio Quận 7", "title": ["Bắt đầu với", "*một chiếc áo.*"],
     "text": ["246 Đường Số 8, KDC Nam Long, P. Tân Thuận (Quận 7 cũ), TP. Hồ Chí Minh", "Hotline/Zalo 093 409 59 43"],
     "jump": "Ghé studio"}'::jsonb,
   '{"kicker": "District 7 studio", "title": ["Start with", "*a single shirt.*"],
     "text": ["246 Street No. 8, Nam Long Residential Area, Tan Thuan Ward (former District 7), Ho Chi Minh City", "Hotline/Zalo 093 409 59 43"],
     "jump": "Visit the studio"}'::jsonb,
   null::jsonb)
) as t(type, sort_order, vi, en, gallery)
where not exists (select 1 from public.story_blocks b where b.business_slug = 'custom-printing' and b.type = t.type);
