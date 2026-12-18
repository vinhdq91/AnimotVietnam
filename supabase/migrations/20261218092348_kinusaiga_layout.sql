-- Kinusaiga page, rebuilt from the mockup "Trang Tranh vải Kinusaiga".
-- 1. Businesses: the main button can open a web address (cta_url).
-- 2. Three new block types: choices (photo cards with a link), models (numbered cards), cta_band (band with a link).
-- 3. Kinusaiga content. The old sample blocks are hidden, not deleted.
-- Safe to run twice: it never overwrites edits made in Admin.

alter table public.businesses add column if not exists cta_url text;

alter table public.story_blocks drop constraint if exists story_blocks_type_check;
alter table public.story_blocks add constraint story_blocks_type_check
  check (type in ('text', 'photo_text', 'quote', 'gallery', 'video', 'offer', 'contact', 'values', 'pillars', 'products',
                  'strip', 'services', 'collection', 'audience', 'steps', 'studio', 'choices', 'models', 'cta_band'));

-- Top of the page
update public.businesses set
  headline_vi = 'Tranh vải Kinusaiga – món quà tặng ý nghĩa cho mọi dịp',
  headline_en = 'Kinusaiga fabric art – a meaningful gift for every occasion',
  lead_vi = 'Giữa vô số món quà công nghiệp na ná nhau, một bức tranh vải Kinusaiga mang đến điều hiếm có: vẻ đẹp thủ công của nghệ thuật Nhật Bản, câu chuyện văn hoá để kể, và với bộ kit là cả một trải nghiệm tự tay sáng tạo. Đó là lý do tranh Kinusaiga ngày càng được chọn làm quà tặng handmade, quà tặng doanh nghiệp và quà lưu niệm Việt Nam cao cấp.',
  lead_en = 'Among countless look-alike factory gifts, a Kinusaiga fabric picture offers something rare: the handmade beauty of a Japanese art, a cultural story to tell, and with a kit, a whole experience of making it yourself. That is why Kinusaiga is more and more often chosen as a handmade gift, a corporate gift and a premium Vietnamese souvenir.',
  cta_vi = 'Xem các mẫu tranh tại Kinusaiga Việt Nam →',
  cta_en = 'See the designs at Kinusaiga Vietnam →',
  cta_url = 'https://www.kinusaigavietnam.com/',
  hero_layout = 'split'
where slug = 'kinusaiga' and headline_vi is null and headline_en is null;

-- Hide the old sample blocks (only before the new content is added)
update public.story_blocks set visible = false
where business_slug = 'kinusaiga'
  and type in ('text', 'values', 'photo_text', 'quote', 'offer', 'contact')
  and not exists (select 1 from public.story_blocks where business_slug = 'kinusaiga' and type = 'cta_band');

-- The new blocks
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, gallery, url)
select 'kinusaiga', t.type, t.sort_order, true, t.vi, t.en, coalesce(t.gallery, '[]'::jsonb), t.url
from (values
  ('choices', 110,
   '{"title": "Hai hình thức phân phối sản phẩm tranh", "items": [
      {"note": "Trao tặng ngay", "title": "Quà tặng tranh hoàn thiện",
       "text": "Tranh đã ghép vải và đóng khung, trao tặng ngay, treo tường hoặc để bàn làm việc đều đẹp. Phù hợp quà tri ân, quà tân gia, quà tặng đối tác.",
       "link": "Xem tranh hoàn thiện tại Kinusaiga Việt Nam →", "url": "https://www.kinusaigavietnam.com/"},
      {"note": "Tự tay hoàn thiện", "title": "Quà tặng trải nghiệm (bộ kit DIY)",
       "text": "Người nhận tự tay hoàn thiện bức tranh, biến món quà thành một khoảng thời gian thư giãn, sáng tạo. Phù hợp quà cho bạn bè, gia đình, trẻ em, quà team building và quà tặng sự kiện.",
       "link": "Chọn bộ kit tại Kinusaiga Việt Nam →", "url": "https://www.kinusaigavietnam.com/"}]}'::jsonb,
   '{"title": "Two ways to give a Kinusaiga picture", "items": [
      {"note": "Ready to give", "title": "A finished picture",
       "text": "Fabric already pressed in and framed, ready to give, and just as beautiful on a wall or a desk. Right for thank-you gifts, housewarmings and gifts for partners.",
       "link": "See finished pictures at Kinusaiga Vietnam →", "url": "https://www.kinusaigavietnam.com/"},
      {"note": "Finish it yourself", "title": "An experience gift (DIY kit)",
       "text": "The recipient finishes the picture by hand, turning the gift into a relaxing, creative time. Right for friends, family, children, team building and event gifts.",
       "link": "Choose a kit at Kinusaiga Vietnam →", "url": "https://www.kinusaigavietnam.com/"}]}'::jsonb,
   '["", ""]'::jsonb, null),
  ('models', 120,
   '{"title": "Kinusaiga linh hoạt với nhiều mô hình hợp tác",
     "intro": "Nhiều người biết đến Kinusaiga như một món đồ thủ công để tự làm tại nhà. Thực tế, với năng lực sản xuất, quy trình và nguyên vật liệu được chuẩn bị kỹ lưỡng, Kinusaiga Việt Nam là sản phẩm Animot có thể cung ứng cho nhiều mô hình khác nhau.",
     "items": [
      {"title": "Trường học, trung tâm giáo dục", "text": "Giờ học mỹ thuật, STEAM, hoạt động trải nghiệm, câu lạc bộ thủ công. Bộ kit nhiều cấp độ, phù hợp trẻ từ 8 tuổi, rèn sự khéo tay, tập trung và cảm thụ màu sắc. Giáo viên không cần kỹ năng may vá vẫn tổ chức lớp được."},
      {"title": "Trung tâm mỹ thuật, thủ công", "text": "Bổ sung một bộ môn mới, dễ học, thành phẩm đẹp, có thể triển khai thành khoá học theo cấp độ."},
      {"title": "Workshop, café sáng tạo, studio", "text": "Phôi tranh đồng bộ số lượng lớn, thời gian hoàn thành vừa một buổi workshop, giá vốn tốt để đảm bảo biên lợi nhuận."},
      {"title": "Cửa hàng lưu niệm, nhà sách, gian hàng quà tặng", "text": "Tranh hoàn thiện và bộ kit đóng hộp sang trọng, gọn nhẹ, dễ trưng bày; có các mẫu mang dấu ấn Việt Nam, danh lam thắng cảnh, biểu tượng văn hoá Việt."},
      {"title": "Khu du lịch, khách sạn, resort, điểm tham quan", "text": "Hoạt động trải nghiệm văn hoá cho du khách, đồng thời là món quà lưu niệm “tự tay làm” mang về. Bao bì phù hợp để du khách nước ngoài mang theo hành lý hoặc gửi đi quốc tế."},
      {"title": "Doanh nghiệp, tổ chức", "text": "Quà tri ân khách hàng, quà nhân viên, team building, sự kiện kỷ niệm. Có thể thiết kế mẫu độc quyền mang hình ảnh, biểu tượng hoặc thông điệp riêng của doanh nghiệp."},
      {"title": "Khách hàng cá nhân", "text": "Tranh trang trí nhà, quà sinh nhật, kỷ niệm, quà cưới; tranh cá nhân hoá theo ảnh hoặc ý tưởng riêng."}],
     "askTitle": "Mô hình của bạn chưa có trong danh sách?",
     "askButton": "Nhắn Zalo cho Animot",
     "jump": "Tư vấn hợp tác"}'::jsonb,
   '{"title": "Kinusaiga fits many kinds of partnership",
     "intro": "Many people know Kinusaiga as a craft to make at home. In fact, with prepared production capacity, processes and materials, Kinusaiga Vietnam is a product Animot can supply to many different kinds of business.",
     "items": [
      {"title": "Schools and education centres", "text": "Art and STEAM lessons, hands-on activities, craft clubs. Kits at several levels, suitable from age 8, building dexterity, focus and a feel for colour. Teachers need no sewing skills to run a class."},
      {"title": "Art and craft centres", "text": "A new subject that is easy to learn with beautiful results, and can be run as a course by level."},
      {"title": "Workshops, creative cafés, studios", "text": "Matching picture blanks in large quantities, finished within one workshop session, at a cost that protects your margin."},
      {"title": "Souvenir shops, bookshops, gift stands", "text": "Finished pictures and boxed kits that look premium, are light and easy to display; with designs that carry Vietnam, its landmarks and cultural symbols."},
      {"title": "Tourist sites, hotels, resorts, attractions", "text": "A cultural activity for visitors, and a “made it myself” souvenir to take home. Packaging suits foreign visitors carrying it in their luggage or posting it abroad."},
      {"title": "Businesses and organisations", "text": "Thank-you gifts for customers, gifts for staff, team building, anniversary events. Exclusive designs with your own images, symbols or message are possible."},
      {"title": "Individual customers", "text": "Pictures to decorate a home, birthday, anniversary and wedding gifts; pictures personalised from a photo or your own idea."}],
     "askTitle": "Is your kind of business not on the list?",
     "askButton": "Message Animot on Zalo",
     "jump": "Talk to us about partnering"}'::jsonb,
   null::jsonb, null),
  ('cta_band', 130,
   '{"kicker": "kinusaigavietnam.com", "title": "Tìm hiểu kỹ hơn và chọn mẫu tranh bạn thích",
     "text": "Toàn bộ mẫu tranh, kích thước, cấp độ và cách đặt mua có trên trang riêng của thương hiệu Kinusaiga Việt Nam.",
     "button": "Đến Kinusaiga Việt Nam →", "call": "Hợp tác sỉ: Gọi"}'::jsonb,
   '{"kicker": "kinusaigavietnam.com", "title": "Learn more and choose the picture you like",
     "text": "Every design, size, level and how to order are on the Kinusaiga Vietnam brand site.",
     "button": "Go to Kinusaiga Vietnam →", "call": "Wholesale: call"}'::jsonb,
   null::jsonb, 'https://www.kinusaigavietnam.com/')
) as t(type, sort_order, vi, en, gallery, url)
where not exists (select 1 from public.story_blocks b where b.business_slug = 'kinusaiga' and b.type = t.type);
