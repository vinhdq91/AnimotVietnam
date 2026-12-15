-- "Ba Phải" layout for story pages.
-- 1. An optional page headline and text per business. A page with a headline uses the new layout.
-- 2. Two new block types: "pillars" (numbered points on a dark band) and "products" (links to the other product lines).
-- 3. Brand Gifts content from the mockup. Safe to run twice: it never overwrites edits made in Admin.

alter table public.businesses
  add column if not exists headline_vi text,
  add column if not exists headline_en text,
  add column if not exists lead_vi text,
  add column if not exists lead_en text;

alter table public.story_blocks drop constraint if exists story_blocks_type_check;
alter table public.story_blocks add constraint story_blocks_type_check
  check (type in ('text', 'photo_text', 'quote', 'gallery', 'video', 'offer', 'contact', 'values', 'pillars', 'products'));

-- Brand Gifts: headline and text at the top of the page
update public.businesses set
  headline_vi = 'Ba Phải.',
  headline_en = 'Three Musts.',
  lead_vi = 'Một món quà doanh nghiệp phải có đủ ba điều. Animot làm quà theo đúng ba điều ấy, không bỏ qua điều nào.',
  lead_en = 'A corporate gift has to get three things right. Animot makes gifts by exactly those three, and never skips one.'
where slug = 'brand-gifts' and headline_vi is null and headline_en is null;

-- Brand Gifts: the three points, right under the top of the page
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en)
select 'brand-gifts', 'pillars', 5, true,
'{
  "button": "Xem Ba Phải",
  "items": [
    {"title": "Phải khác biệt", "text": "Món quà được thiết kế riêng, để thương hiệu của bạn nổi bật thay vì lẫn vào hàng trăm món quà giống nhau.", "note": "Mẫu độc quyền theo logo, hình ảnh, thông điệp của bạn"},
    {"title": "Phải đúng tiến độ", "text": "Quà doanh nghiệp là cho sự kiện, và nó phải sẵn sàng trước ngày đó. Sản xuất tại xưởng giúp Animot giữ đúng lịch giao.", "note": "Tiến độ tiêu chuẩn: [… ngày] cho đơn [… sản phẩm]"},
    {"title": "Phải hợp lý về giá", "text": "Điều quan trọng sau cùng. Làm trực tiếp, không qua trung gian, báo giá rõ ràng từ đầu và có hoá đơn VAT.", "note": "Một mức giá công khai, đã gồm VAT"}
  ]
}'::jsonb,
'{
  "button": "See the Three Musts",
  "items": [
    {"title": "It must stand out", "text": "Designed only for you, so your brand stands out instead of blending into hundreds of identical gifts.", "note": "Exclusive designs from your logo, images and message"},
    {"title": "It must be on time", "text": "Corporate gifts are for an event, and they have to be ready before that day. Making them in our own workshop lets Animot keep to the delivery date.", "note": "Standard lead time: [… days] for an order of [… pieces]"},
    {"title": "It must be fairly priced", "text": "The last thing that matters. Made directly with no middlemen, with a clear quote from the start and a VAT invoice.", "note": "One price, stated upfront, VAT included"}
  ]
}'::jsonb
where not exists (select 1 from public.story_blocks where business_slug = 'brand-gifts' and type = 'pillars');

-- Brand Gifts: links to the other product lines, just before the closing
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en)
select 'brand-gifts', 'products', 55, true,
  '{"title": "Quà làm từ các dòng sản phẩm của Animot"}'::jsonb,
  '{"title": "Gifts made from Animot''s product lines"}'::jsonb
where not exists (select 1 from public.story_blocks where business_slug = 'brand-gifts' and type = 'products');

-- Brand Gifts: the closing from the mockup (only the Zalo contact block, and only once)
update public.story_blocks set
  content_vi = content_vi || '{"title": "Khác biệt. Đúng hẹn. *Hợp lý.*", "text": "Cho chúng tôi biết sự kiện, ngày cần quà và ngân sách. Animot sẽ đề xuất món quà phù hợp.", "button": "Chat Zalo"}'::jsonb,
  content_en = content_en || '{"title": "Different. On time. *Fair.*", "text": "Tell us about the event, the date you need the gifts and your budget. Animot will suggest the right gift.", "button": "Chat on Zalo"}'::jsonb
where business_slug = 'brand-gifts' and type = 'contact' and url is null
  and content_vi->>'title' = 'Cùng thiết kế món quà cho thương hiệu';
