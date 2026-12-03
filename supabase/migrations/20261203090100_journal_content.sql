-- Sample journal posts (placeholders to replace in Admin). General pieces, no invented customers.
-- Runs only once: it skips a post whose address already exists.

-- hoi-an-magnet-workshop
insert into public.journal_posts (slug, title_vi, title_en, kicker_vi, kicker_en, excerpt_vi, excerpt_en, business_slug, published_at, published, featured)
values ('hoi-an-magnet-workshop', 'Năm lớp kỷ niệm: bên trong xưởng Hội An', 'Five layers of memory: inside our Hội An workshop', 'Hậu trường', 'Behind the scenes', 'Từ một tấm ảnh đến chiếc nam châm 5 lớp, và những bàn tay làm nên nó.', 'How a single photo becomes a 5-layer magnet, and the hands that make it.', 'photo-magnets', '2026-12-03', true, true)
on conflict (slug) do nothing;

insert into public.story_blocks (post_id, type, sort_order, visible, content_vi, content_en)
select p.id, v.type, v.sort_order, true, v.content_vi, v.content_en
from public.journal_posts p, (values
  ('text', 10, '{
  "title": "",
  "body": [
    "Mỗi chiếc ảnh nam châm của Animot bắt đầu bằng một tấm ảnh được gửi đến xưởng nhỏ của chúng tôi ở Hội An.",
    "Bài viết này đưa bạn đi qua từng bước, từ lúc nhận ảnh đến khi chiếc nam châm được đóng gói và gửi đi."
  ]
}'::jsonb, '{
  "title": "",
  "body": [
    "Every Animot photo magnet begins with a photo sent to our small workshop in Hội An.",
    "This post walks you through each step, from receiving the photo to packing the finished magnet."
  ]
}'::jsonb),
  ('photo_text', 20, '{
  "title": "Chọn và chỉnh ảnh",
  "body": [
    "Trước khi in, chúng tôi xem lại từng tấm ảnh: cắt khung cho vừa, chỉnh sáng và màu để hình lên đẹp nhất."
  ],
  "imageAlt": "Chỉnh ảnh trước khi in"
}'::jsonb, '{
  "title": "Choosing and preparing the photo",
  "body": [
    "Before printing, we check every photo: cropping it to fit, adjusting light and colour so it looks its best."
  ],
  "imageAlt": "Preparing a photo before printing"
}'::jsonb),
  ('photo_text', 30, '{
  "title": "Ghép năm lớp",
  "body": [
    "Các lớp được cắt và ép lại với nhau bằng tay. Đây là bước cần nhiều sự tỉ mỉ nhất."
  ],
  "imageAlt": "Ghép các lớp nam châm bằng tay"
}'::jsonb, '{
  "title": "Putting the five layers together",
  "body": [
    "The layers are cut and pressed together by hand. This is the step that needs the most care."
  ],
  "imageAlt": "Pressing the magnet layers by hand"
}'::jsonb),
  ('quote', 40, '{
  "quote": "Mỗi chiếc nam châm nhỏ đều mang một câu chuyện của ai đó.",
  "author": "Xưởng Animot, Hội An"
}'::jsonb, '{
  "quote": "Every small magnet carries someone’s story.",
  "author": "Animot workshop, Hội An"
}'::jsonb)
) as v (type, sort_order, content_vi, content_en)
where p.slug = 'hoi-an-magnet-workshop' and not exists (select 1 from public.story_blocks b where b.post_id = p.id);

-- from-logo-to-medal
insert into public.journal_posts (slug, title_vi, title_en, kicker_vi, kicker_en, excerpt_vi, excerpt_en, business_slug, published_at, published, featured)
values ('from-logo-to-medal', 'Từ logo đến kỷ niệm chương', 'From logo to medal', 'Quy trình', 'Process', 'Một chiếc kỷ niệm chương được thiết kế và làm ra như thế nào, từng bước một.', 'How a medal is designed and made, step by step.', 'brand-gifts', '2026-11-30', true, false)
on conflict (slug) do nothing;

insert into public.story_blocks (post_id, type, sort_order, visible, content_vi, content_en)
select p.id, v.type, v.sort_order, true, v.content_vi, v.content_en
from public.journal_posts p, (values
  ('text', 10, '{
  "title": "",
  "body": [
    "Một chiếc kỷ niệm chương đẹp bắt đầu từ câu chuyện: dịp gì, dành cho ai, và doanh nghiệp muốn người nhận cảm thấy điều gì.",
    "Từ đó, chúng tôi biến logo và ý tưởng thành một thiết kế có thể cầm trên tay."
  ]
}'::jsonb, '{
  "title": "",
  "body": [
    "A good medal starts with a story: what the occasion is, who it is for, and how the company wants people to feel.",
    "From there, we turn the logo and the idea into a design you can hold."
  ]
}'::jsonb),
  ('offer', 20, '{
  "title": "Bốn bước",
  "items": [
    {
      "title": "Lắng nghe",
      "text": "Bạn kể về dịp tặng, số lượng và thời gian."
    },
    {
      "title": "Thiết kế",
      "text": "Chúng tôi gửi bản vẽ để bạn xem và góp ý."
    },
    {
      "title": "Sản xuất",
      "text": "Kỷ niệm chương được làm theo bản thiết kế đã duyệt."
    },
    {
      "title": "Hoàn thiện",
      "text": "Kiểm tra, đóng gói và giao đến bạn."
    }
  ]
}'::jsonb, '{
  "title": "Four steps",
  "items": [
    {
      "title": "Listen",
      "text": "You tell us about the occasion, the quantity and the timing."
    },
    {
      "title": "Design",
      "text": "We send a drawing for you to review."
    },
    {
      "title": "Make",
      "text": "The medals are made from the approved design."
    },
    {
      "title": "Finish",
      "text": "Checked, packed and delivered to you."
    }
  ]
}'::jsonb),
  ('photo_text', 30, '{
  "title": "Những chi tiết nhỏ",
  "body": [
    "Màu sắc, dây đeo, hộp đựng: mỗi chi tiết đều có thể chọn theo thương hiệu của bạn."
  ],
  "imageAlt": "Chi tiết kỷ niệm chương"
}'::jsonb, '{
  "title": "The small details",
  "body": [
    "Colours, ribbons, boxes: every detail can follow your brand."
  ],
  "imageAlt": "Details of a medal"
}'::jsonb)
) as v (type, sort_order, content_vi, content_en)
where p.slug = 'from-logo-to-medal' and not exists (select 1 from public.story_blocks b where b.post_id = p.id);

-- picture-to-fabric
insert into public.journal_posts (slug, title_vi, title_en, kicker_vi, kicker_en, excerpt_vi, excerpt_en, business_slug, published_at, published, featured)
values ('picture-to-fabric', 'Một bức tranh, trăm mảnh vải', 'One picture, a hundred pieces of fabric', 'Thủ công', 'Craft', 'Tranh vải Kinusaiga được làm nên từ những mảnh vải nhỏ và rất nhiều kiên nhẫn.', 'A Kinusaiga picture is made of small pieces of fabric and a lot of patience.', 'kinusaiga', '2026-11-26', true, false)
on conflict (slug) do nothing;

insert into public.story_blocks (post_id, type, sort_order, visible, content_vi, content_en)
select p.id, v.type, v.sort_order, true, v.content_vi, v.content_en
from public.journal_posts p, (values
  ('text', 10, '{
  "title": "",
  "body": [
    "Nhìn từ xa, một bức tranh Kinusaiga giống như một bức tranh vẽ. Lại gần, bạn sẽ thấy từng mảnh vải nhỏ được ấn khít vào nhau.",
    "Không có kim, không có chỉ: chỉ có tấm nền đã khắc rãnh, những mảnh vải và đôi bàn tay."
  ]
}'::jsonb, '{
  "title": "",
  "body": [
    "From a distance, a Kinusaiga picture looks painted. Up close, you see every small piece of fabric pressed tightly into place.",
    "No needle, no thread: just a carved board, pieces of fabric and a pair of hands."
  ]
}'::jsonb),
  ('photo_text', 20, '{
  "title": "Chọn vải",
  "body": [
    "Màu và hoa văn của vải quyết định cảm giác của bức tranh. Đây là phần nhiều người thích nhất."
  ],
  "imageAlt": "Những mảnh vải để làm tranh"
}'::jsonb, '{
  "title": "Choosing the fabric",
  "body": [
    "The colours and patterns of the fabric decide how the picture feels. Many people find this the most enjoyable part."
  ],
  "imageAlt": "Pieces of fabric for a picture"
}'::jsonb),
  ('quote', 30, '{
  "quote": "Chậm lại một chút, và để bức tranh tự hiện ra.",
  "author": "Animot Việt Nam"
}'::jsonb, '{
  "quote": "Slow down a little, and let the picture appear.",
  "author": "Animot Vietnam"
}'::jsonb)
) as v (type, sort_order, content_vi, content_en)
where p.slug = 'picture-to-fabric' and not exists (select 1 from public.story_blocks b where b.post_id = p.id);

-- just-one-t-shirt
insert into public.journal_posts (slug, title_vi, title_en, kicker_vi, kicker_en, excerpt_vi, excerpt_en, business_slug, published_at, published, featured)
values ('just-one-t-shirt', '“Cho mình in đúng một chiếc áo được không?”', '“Can I print just one T-shirt?”', 'Câu hỏi thường gặp', 'Common question', 'Câu trả lời là được. Đây là cách một chiếc áo in riêng được làm ra.', 'The answer is yes. Here is how a one-off printed T-shirt is made.', 'custom-printing', '2026-11-22', true, false)
on conflict (slug) do nothing;

insert into public.story_blocks (post_id, type, sort_order, visible, content_vi, content_en)
select p.id, v.type, v.sort_order, true, v.content_vi, v.content_en
from public.journal_posts p, (values
  ('text', 10, '{
  "title": "",
  "body": [
    "Đây là câu hỏi chúng tôi nhận được nhiều nhất. Và câu trả lời luôn là: được.",
    "Một chiếc áo cho sinh nhật bạn thân, cho một chuyến đi, hay chỉ vì bạn thích một câu nói: chúng tôi in từ 1 chiếc."
  ]
}'::jsonb, '{
  "title": "",
  "body": [
    "This is the question we hear most often. And the answer is always yes.",
    "One T-shirt for a best friend’s birthday, for a trip, or just because you like a phrase: we print from one piece."
  ]
}'::jsonb),
  ('offer', 20, '{
  "title": "Bạn cần chuẩn bị gì?",
  "items": [
    {
      "title": "Hình hoặc chữ",
      "text": "Một tấm ảnh, một logo hay chỉ vài dòng chữ."
    },
    {
      "title": "Màu và cỡ áo",
      "text": "Cho chúng tôi biết màu áo và kích cỡ bạn muốn."
    },
    {
      "title": "Thời gian",
      "text": "Bạn cần nhận áo khi nào, để chúng tôi sắp xếp."
    }
  ]
}'::jsonb, '{
  "title": "What do you need?",
  "items": [
    {
      "title": "A picture or words",
      "text": "A photo, a logo or just a few words."
    },
    {
      "title": "Colour and size",
      "text": "Tell us the T-shirt colour and size you want."
    },
    {
      "title": "Timing",
      "text": "When you need it, so we can plan."
    }
  ]
}'::jsonb),
  ('contact', 30, '{
  "title": "Bắt đầu với một chiếc áo",
  "text": "Gửi ý tưởng qua Zalo, chúng tôi sẽ gửi lại bản mẫu.",
  "button": "Chat Zalo"
}'::jsonb, '{
  "title": "Start with one T-shirt",
  "text": "Send your idea on Zalo and we will send back a mock-up.",
  "button": "Chat on Zalo"
}'::jsonb)
) as v (type, sort_order, content_vi, content_en)
where p.slug = 'just-one-t-shirt' and not exists (select 1 from public.story_blocks b where b.post_id = p.id);

