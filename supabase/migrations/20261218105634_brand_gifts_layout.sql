-- Brand Gifts page, rebuilt from the owner's layout "Quà tặng doanh nghiệp".
-- Keeps the "Ba Phải" band (texts updated), replaces the old sample blocks under it.
-- The old blocks are hidden, not deleted. No table changes: only existing block types are used.
-- Safe to run twice: it never overwrites edits made in Admin.

-- 1. Top of the page (only if the text is still the first sample)
update public.businesses set
  lead_vi = E'Bình thường, "ba phải" không phải lời khen. Với một món quà thì có: **phải khác biệt, phải đúng hẹn, phải hợp lý về giá.**\nAnimot thiết kế và sản xuất tại xưởng, cho doanh nghiệp cần quà mang thương hiệu và cho người muốn tặng một món quà riêng.',
  lead_en = E'Normally, a "yes to everything" attitude is no compliment. For a gift it is: **it must stand out, it must be on time, it must be fairly priced.**\nAnimot designs and makes in its own workshop, for companies that need branded gifts and for people who want to give something personal.'
where slug = 'brand-gifts'
  and lead_vi = 'Một món quà doanh nghiệp phải có đủ ba điều. Animot làm quà theo đúng ba điều ấy, không bỏ qua điều nào.';

-- 2. Ba Phải (only if the points are still the first sample)
update public.story_blocks set
  content_vi = '{"jump": "Xem Ba Phải", "items": [
    {"title": "Phải khác biệt", "note": "",
     "text": "Mẫu được thiết kế riêng theo logo, hình ảnh, cái tên hoặc thông điệp của bạn.\n*Bạn nhận được:* món quà người nhận biết ngay là dành cho mình, và nhớ ai đã tặng."},
    {"title": "Phải đúng hẹn", "note": "Tiến độ tiêu chuẩn: [… ngày] cho đơn [… sản phẩm]",
     "text": "Ngày sự kiện không dời được, nên chúng tôi lên lịch từ ngày bạn cần quà. Làm tại xưởng giúp Animot chủ động từng công đoạn và rút ngắn thời gian chờ.\n*Bạn nhận được:* quà sẵn sàng trước ngày trao."},
    {"title": "Phải hợp lý về giá", "note": "",
     "text": "Bạn làm việc trực tiếp với nơi sản xuất, không qua trung gian. Báo giá rõ ràng từ đầu, đã gồm VAT, có hoá đơn.\n*Bạn nhận được:* ngân sách nằm ở món quà, không nằm ở khâu trung gian."}]}'::jsonb,
  content_en = '{"jump": "See the Three Musts", "items": [
    {"title": "It must stand out", "note": "",
     "text": "Designed only for you, from your logo, images, a name or your message.\n*What you get:* a gift the recipient knows at once was made for them, and remembers who gave it."},
    {"title": "It must be on time", "note": "Standard lead time: [… days] for an order of [… pieces]",
     "text": "An event date cannot move, so we plan back from the day you need the gifts. Making them in our own workshop lets Animot control every step and shorten the wait.\n*What you get:* gifts ready before the day you give them."},
    {"title": "It must be fairly priced", "note": "",
     "text": "You deal directly with the maker, with no middlemen. A clear quote from the start, VAT included, with an invoice.\n*What you get:* your budget goes into the gift, not into the middle of the chain."}]}'::jsonb
where business_slug = 'brand-gifts' and type = 'pillars'
  and content_vi->'items'->1->>'title' = 'Phải đúng tiến độ';

-- 3. Hide the old sample blocks (only before the new content is added)
update public.story_blocks set visible = false
where business_slug = 'brand-gifts'
  and type in ('text', 'values', 'photo_text', 'offer', 'quote')
  and not exists (select 1 from public.story_blocks where business_slug = 'brand-gifts' and type = 'services');

-- 4. Other product lines: after the gift choices, with a new title (only if unchanged)
update public.story_blocks set sort_order = 135,
  content_vi = '{"title": "Có thể kết hợp với các dòng sản phẩm khác của Animot"}'::jsonb,
  content_en = '{"title": "Can be combined with Animot''s other product lines"}'::jsonb
where business_slug = 'brand-gifts' and type = 'products'
  and content_vi->>'title' = 'Quà làm từ các dòng sản phẩm của Animot';

-- 5. Closing (only if the text is still the first sample)
update public.story_blocks set sort_order = 150,
  content_vi = content_vi || '{"text": "Cho chúng tôi biết bạn tặng ai, vào ngày nào và ngân sách bao nhiêu. Phần còn lại, Animot lo."}'::jsonb,
  content_en = content_en || '{"text": "Tell us who the gifts are for, the date and your budget. Animot takes care of the rest."}'::jsonb
where business_slug = 'brand-gifts' and type = 'contact'
  and content_vi->>'text' = 'Cho chúng tôi biết sự kiện, ngày cần quà và ngân sách. Animot sẽ đề xuất món quà phù hợp.';

-- 6. The new blocks
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, gallery)
select 'brand-gifts', t.type, t.sort_order, true, t.vi, t.en, t.gallery
from (values
  ('audience', 110,
   '{"title": "Món quà ở lại sau buổi trao tặng",
     "intro": "Sự kiện rồi sẽ kết thúc. Món quà thì ở lại trên bàn làm việc, trong ví, trên kệ nhà, và nhắc người nhận nhớ đến bạn.",
     "items": [
      {"title": "Cho doanh nghiệp", "text": "- **Khách hàng và đối tác:** một lời cảm ơn mang dấu ấn thương hiệu.\n- **Nhân viên:** sự ghi nhận có thể cầm trên tay.\n- **Sự kiện:** một kỷ niệm để khách mời mang về."},
      {"title": "Cho cá nhân", "text": "- **Người thân, bạn bè:** món quà mang tên, hình ảnh hoặc câu chuyện của hai người.\n- **Dịp đáng nhớ:** sinh nhật, tốt nghiệp, kỷ niệm, tri ân thầy cô.\n- **Số lượng:** nhận từ [… sản phẩm]."}]}'::jsonb,
   '{"title": "The gift that stays after the ceremony",
     "intro": "The event will end. The gift stays on a desk, in a wallet, on a shelf at home, and reminds the recipient of you.",
     "items": [
      {"title": "For companies", "text": "- **Customers and partners:** a thank-you that carries your brand.\n- **Staff:** recognition they can hold in their hands.\n- **Events:** a keepsake for guests to take home."},
      {"title": "For individuals", "text": "- **Family and friends:** a gift with a name, a picture or a story you share.\n- **Moments to remember:** birthdays, graduations, anniversaries, thanking teachers.\n- **Quantity:** from [… pieces]."}]}'::jsonb,
   '["", ""]'::jsonb),
  ('services', 120,
   '{"title": "Vì sao chọn Animot", "items": [
      {"title": "Xưởng sản xuất trực tiếp", "text": "Người tư vấn cho bạn làm việc cùng người làm ra món quà."},
      {"title": "Cá nhân hóa theo yêu cầu", "text": "Logo, tên, hình ảnh và lời nhắn đều có thể đưa vào thiết kế."},
      {"title": "Một đầu mối", "text": "Tư vấn, thiết kế, sản xuất và giao hàng."},
      {"title": "Kiểm tra từng sản phẩm", "text": "Trước khi quà đến tay bạn."}]}'::jsonb,
   '{"title": "Why Animot", "items": [
      {"title": "Our own workshop", "text": "The person advising you works side by side with the people who make your gift."},
      {"title": "Personalised to order", "text": "Logos, names, pictures and messages can all go into the design."},
      {"title": "One point of contact", "text": "Advice, design, production and delivery."},
      {"title": "Every piece checked", "text": "Before the gifts reach you."}]}'::jsonb,
   '["", "", "", ""]'::jsonb),
  ('collection', 130,
   '{"title": "Chọn món quà của bạn", "items": [
      {"title": "Kỷ niệm chương", "text": "Cho giải chạy, ngày thành lập, lễ vinh danh."},
      {"title": "Thẻ kim loại", "text": "Danh thiếp, thẻ thành viên, thẻ VIP khắc hoặc in theo thiết kế."},
      {"title": "Quà sự kiện", "text": "Cho khách mời, hội nghị, ngày hội."},
      {"title": "Bộ quà tặng", "text": "Cho nhân viên, đối tác, khách hàng thân thiết và người thân."}]}'::jsonb,
   '{"title": "Choose your gift", "items": [
      {"title": "Medals", "text": "For races, founding days and award ceremonies."},
      {"title": "Metal cards", "text": "Business, membership and VIP cards, engraved or printed to your design."},
      {"title": "Event gifts", "text": "For guests, conferences and festivals."},
      {"title": "Gift sets", "text": "For staff, partners, loyal customers and family."}]}'::jsonb,
   '["", "", "", ""]'::jsonb),
  ('steps', 140,
   '{"title": "Bốn bước để có quà", "items": [
      {"title": "Kể nhu cầu", "text": "Dịp tặng, ngày cần, số lượng, ngân sách."},
      {"title": "Nhận đề xuất", "text": "Ý tưởng kèm báo giá."},
      {"title": "Duyệt thiết kế", "text": "Bạn đồng ý, xưởng mới sản xuất."},
      {"title": "Nhận quà", "text": "Kiểm tra, đóng gói, giao đúng hẹn."}]}'::jsonb,
   '{"title": "Four steps to your gifts", "items": [
      {"title": "Tell us what you need", "text": "The occasion, the date, the quantity, the budget."},
      {"title": "Get a proposal", "text": "Ideas with a quote."},
      {"title": "Approve the design", "text": "Production starts only once you agree."},
      {"title": "Receive your gifts", "text": "Checked, packed and delivered on time."}]}'::jsonb,
   '[]'::jsonb)
) as t(type, sort_order, vi, en, gallery)
where not exists (select 1 from public.story_blocks b where b.business_slug = 'brand-gifts' and b.type = t.type);
