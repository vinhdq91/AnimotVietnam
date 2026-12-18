-- Photo magnets page, rebuilt from the owner's script (same editorial blocks as the T-shirt page).
-- The old sample blocks are hidden, not deleted. The price line starts hidden until the price is filled in.
-- Safe to run twice: it never overwrites edits made in Admin.

-- Top of the page
update public.businesses set
  headline_vi = E'Ảnh nam châm,\n*năm lớp, in sắc nét.*',
  headline_en = E'Photo magnets,\n*five layers, printed sharp.*',
  lead_vi = 'Ảnh 5 lớp cốt thép chắc chắn, in máy Epson 6 màu với mực và giấy chính hãng, nam châm từ tính mạnh. Animot sản xuất trực tiếp cho doanh nghiệp, cá nhân và các shop.',
  lead_en = 'Five-layer magnets with a solid steel core, printed on 6-colour Epson printers with genuine ink and paper, and a strong magnet. Animot makes them directly for businesses, individuals and shops.',
  cta_vi = 'Gửi ảnh qua Zalo',
  cta_en = 'Send photos on Zalo',
  hero_layout = 'split'
where slug = 'photo-magnets' and headline_vi is null and headline_en is null;

-- Hide the old sample blocks (only before the new content is added)
update public.story_blocks set visible = false
where business_slug = 'photo-magnets'
  and type in ('text', 'values', 'photo_text', 'quote', 'offer', 'contact')
  and not exists (select 1 from public.story_blocks where business_slug = 'photo-magnets' and type = 'studio');

-- The new blocks
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, gallery)
select 'photo-magnets', t.type, t.sort_order, t.visible, t.vi, t.en, coalesce(t.gallery, '[]'::jsonb)
from (values
  -- Price: hidden until the price is filled in
  ('strip', 110, false,
   '{"text": "Giá niêm yết: [điền giá]", "note": "Đã bao gồm VAT"}'::jsonb,
   '{"text": "List price: [add price]", "note": "VAT included"}'::jsonb,
   null::jsonb),
  ('services', 120, true,
   '{"title": "Chất lượng", "caption": "Ảnh 5 lớp · In Epson 6 màu", "items": [
      {"title": "Ảnh 5 lớp, cốt thép", "text": "Năm lớp ép quanh cốt thép chắc chắn, cầm chắc tay."},
      {"title": "In Epson 6 màu", "text": "100% in máy Epson Ecotank 6 màu, mực và giấy in chính hãng, cho ảnh sắc nét."},
      {"title": "Nam châm từ tính mạnh", "text": "Giữ chắc ảnh trên cửa tủ lạnh và các bề mặt kim loại."}]}'::jsonb,
   '{"title": "Quality", "caption": "Five layers · 6-colour Epson printing", "items": [
      {"title": "Five layers, steel core", "text": "Five layers pressed around a solid steel core, firm in the hand."},
      {"title": "6-colour Epson printing", "text": "Every magnet is printed on 6-colour Epson EcoTank printers with genuine ink and paper, for sharp photos."},
      {"title": "A strong magnet", "text": "Holds the photo firmly on a fridge door and other metal surfaces."}]}'::jsonb,
   '["", "", ""]'::jsonb),
  ('steps', 130, true,
   '{"title": "Bạn được xem trước mọi bước", "jump": "Cách đặt ảnh", "items": [
      {"title": "Gửi ảnh", "text": "Animot nhận ảnh qua Zalo hoặc email để giữ nét ảnh tốt hơn."},
      {"title": "Duyệt ảnh", "text": "Bạn xem lại ảnh đã được xử lý, biên tập trước khi in."},
      {"title": "Duyệt vận đơn", "text": "Bạn xem vận đơn nháp giao hàng trước khi đồng ý đặt đơn."},
      {"title": "Xem thành phẩm", "text": "Animot gửi hình chụp hoặc clip sản phẩm khi đã hoàn thành."}]}'::jsonb,
   '{"title": "You see every step first", "jump": "How to order", "items": [
      {"title": "Send your photos", "text": "Animot takes photos by Zalo or email, so they stay sharper."},
      {"title": "Approve the photos", "text": "You check the retouched, edited photos before anything is printed."},
      {"title": "Approve the delivery", "text": "You see a draft shipping note before you confirm the order."},
      {"title": "See the result", "text": "Animot sends photos or a clip of the finished magnets."}]}'::jsonb,
   null::jsonb),
  ('pillars', 140, true,
   '{"items": [
      {"title": "Xong trong 1–2 ngày", "text": "Sản xuất nhanh chóng, chỉ trong 1–2 ngày.", "note": ""},
      {"title": "Hoá đơn VAT đầy đủ", "text": "Hoá đơn VAT và chứng từ đầy đủ cho tất cả khách hàng doanh nghiệp và cá nhân.", "note": "Giá niêm yết đã bao gồm VAT"},
      {"title": "Giám sát giao hàng", "text": "Animot cập nhật vận đơn cho đến khi bạn nhận hàng đầy đủ.", "note": ""},
      {"title": "Từ 10 ảnh", "text": "Animot nhận đơn từ 10 ảnh trở lên.", "note": ""}]}'::jsonb,
   '{"items": [
      {"title": "Ready in 1–2 days", "text": "Made quickly, in just 1–2 days.", "note": ""},
      {"title": "Full VAT invoices", "text": "VAT invoices and full paperwork for every customer, business or individual.", "note": "List prices include VAT"},
      {"title": "Tracked delivery", "text": "Animot keeps the shipping status updated until everything has reached you.", "note": ""},
      {"title": "From 10 photos", "text": "Animot takes orders of 10 photos or more.", "note": ""}]}'::jsonb,
   null::jsonb),
  ('audience', 150, true,
   '{"title": "Dành cho", "items": [
      {"title": "Ảnh nam châm quà tặng", "text": "Doanh nghiệp · Shop · Khách hàng cá nhân"},
      {"title": "Phôi làm ảnh", "text": "Sản xuất trực tiếp · Cung cấp cho các shop"}]}'::jsonb,
   '{"title": "Made for", "items": [
      {"title": "Photo magnet gifts", "text": "Businesses · Shops · Individuals"},
      {"title": "Magnet blanks", "text": "Made directly · Supplied to shops"}]}'::jsonb,
   '["", ""]'::jsonb),
  ('studio', 160, true,
   '{"kicker": "Animot Việt Nam", "title": ["Gửi ảnh qua Zalo,", "*in xong trong 1–2 ngày.*"],
     "text": ["Sản xuất bởi Công ty TNHH TMDV Animot Việt Nam · MST 0316422008", "246 Đường số 8, Phường Tân Thuận, TP. Hồ Chí Minh (Quận 7 cũ)", "Zalo 093 409 59 43"]}'::jsonb,
   '{"kicker": "Animot Vietnam", "title": ["Send your photos on Zalo,", "*printed in 1–2 days.*"],
     "text": ["Made by Animot Vietnam Trading and Services Co., Ltd · Tax code 0316422008", "246 Street No. 8, Tan Thuan Ward, Ho Chi Minh City (former District 7)", "Zalo 093 409 59 43"]}'::jsonb,
   null::jsonb)
) as t(type, sort_order, visible, vi, en, gallery)
where not exists (select 1 from public.story_blocks b where b.business_slug = 'photo-magnets' and b.type = t.type and b.sort_order >= 100);
