-- Starting content, copied from lib/content.js. Safe to run twice: it never overwrites edits.
-- The sample journal posts stay in the code until the Journal step.

insert into public.home_chapters (key, content_vi, content_en, image) values ('meta', '{
  "title": "Animot Việt Nam | Biến ý tưởng thành món quà",
  "description": "In ấn theo yêu cầu, ảnh nam châm, quà tặng thương hiệu và tranh vải Kinusaiga. Làm bởi bàn tay người Việt, tại TP. Hồ Chí Minh và Hội An."
}'::jsonb, '{
  "title": "Animot Vietnam | Ideas you can hold",
  "description": "Custom printing, photo magnets, brand gifts and Kinusaiga fabric art. Made with Vietnamese hands in Ho Chi Minh City and Hội An."
}'::jsonb, null)
on conflict (key) do nothing;

insert into public.home_chapters (key, content_vi, content_en, image) values ('hero', '{
  "kicker": "In ấn · Quà tặng · Thủ công",
  "titleLines": [
    "Biến ý tưởng",
    "thành món quà"
  ],
  "text": "Chúng tôi biến ý tưởng thành những món đồ cầm được trên tay: quà tặng thương hiệu, ảnh nam châm, áo in theo yêu cầu và tranh vải Kinusaiga, làm bởi bàn tay người Việt.",
  "cta": "Khám phá câu chuyện",
  "imageAlt": "Bàn tay người thợ Animot đang hoàn thiện sản phẩm"
}'::jsonb, '{
  "kicker": "Printing · Gifts · Craft",
  "titleLines": [
    "Ideas",
    "you can hold"
  ],
  "text": "We turn ideas into things you can hold: brand gifts, photo magnets, printed T-shirts and Kinusaiga fabric art, made with Vietnamese hands.",
  "cta": "Discover our stories",
  "imageAlt": "An Animot maker finishing a product by hand"
}'::jsonb, '/images/home/hero.jpg')
on conflict (key) do nothing;

insert into public.home_chapters (key, content_vi, content_en, image) values ('beginning', '{
  "label": "Chương 01",
  "title": "Nơi mọi thứ bắt đầu",
  "paragraphs": [
    "Animot bắt đầu từ một niềm tin giản dị: nghề thủ công Việt xứng đáng được cầm trên tay, được giữ gìn và sẻ chia.",
    "Chúng tôi làm việc cùng những người thợ và xưởng địa phương, từ Hội An đến Sài Gòn, để biến ý tưởng thành vật phẩm: món quà của một thương hiệu, tấm ảnh gia đình, chiếc áo in riêng cho một người, bức tranh vải khảm bằng tay. Mỗi sản phẩm mang theo một chút của nơi chốn và con người đã làm ra nó."
  ],
  "imageAlt": "Xưởng làm việc của Animot"
}'::jsonb, '{
  "label": "Chapter 01",
  "title": "Where it begins",
  "paragraphs": [
    "Animot began with a simple belief: Vietnamese craft deserves to be held, kept and shared.",
    "We work with local makers and workshops, from Hội An to Saigon, to turn ideas into objects: a brand’s gift, a family photo, a T-shirt made for one person, a fabric artwork pieced together by hand. Every piece carries a little of the place and the people who made it."
  ],
  "imageAlt": "The Animot workshop"
}'::jsonb, '/images/home/beginning.jpg')
on conflict (key) do nothing;

insert into public.home_chapters (key, content_vi, content_en, image) values ('stories', '{
  "label": "Chương 02",
  "title": "Câu chuyện của chúng tôi",
  "intro": "Bốn nghề, một tinh thần: làm ra những món đồ có câu chuyện.",
  "linkLabel": "Đọc câu chuyện"
}'::jsonb, '{
  "label": "Chapter 02",
  "title": "Our stories",
  "intro": "Four crafts, one spirit: making things that carry a story.",
  "linkLabel": "Read the story"
}'::jsonb, null)
on conflict (key) do nothing;

insert into public.home_chapters (key, content_vi, content_en, image) values ('journal', '{
  "label": "Chương 03",
  "title": "Journal",
  "intro": "Những dự án thật, những con người thật, và những gì xảy ra phía sau.",
  "readMore": "Đọc tiếp",
  "allLabel": "Xem tất cả câu chuyện"
}'::jsonb, '{
  "label": "Chapter 03",
  "title": "Journal stories",
  "intro": "Real projects, real people, and what happens behind the scenes.",
  "readMore": "Read more",
  "allLabel": "Read all stories"
}'::jsonb, null)
on conflict (key) do nothing;

insert into public.home_chapters (key, content_vi, content_en, image) values ('process', '{
  "label": "Chương 04",
  "title": "Cách chúng tôi làm",
  "steps": [
    {
      "title": "Ý tưởng",
      "text": "Kể cho chúng tôi nghe ý tưởng của bạn, dù chỉ là bản phác thảo hay một tấm ảnh."
    },
    {
      "title": "Thiết kế",
      "text": "Chúng tôi lên bản thiết kế, gửi bạn bản mẫu và báo giá."
    },
    {
      "title": "Sản xuất",
      "text": "Xưởng của chúng tôi in, cắt, ép và hoàn thiện từng sản phẩm."
    },
    {
      "title": "Giao hàng",
      "text": "Đóng gói cẩn thận và giao tận nơi, kể cả đến sự kiện của bạn."
    }
  ]
}'::jsonb, '{
  "label": "Chapter 04",
  "title": "How we work",
  "steps": [
    {
      "title": "Idea",
      "text": "Tell us what you have in mind, even a rough sketch or a photo."
    },
    {
      "title": "Design",
      "text": "We draw it up and send you a mock-up and a quote."
    },
    {
      "title": "Make",
      "text": "Our workshops print, cut, press and finish every piece."
    },
    {
      "title": "Deliver",
      "text": "Packed with care and delivered to your door, or to your event."
    }
  ]
}'::jsonb, null)
on conflict (key) do nothing;

insert into public.home_chapters (key, content_vi, content_en, image) values ('invitation', '{
  "title": "Bạn có ý tưởng? Cùng biến nó thành hiện thực.",
  "text": "Gửi cho chúng tôi một bản phác thảo, một tấm ảnh hay chỉ vài dòng mô tả. Phần còn lại cứ để Animot lo.",
  "zalo": "Chat Zalo",
  "messenger": "Nhắn Messenger",
  "call": "Gọi"
}'::jsonb, '{
  "title": "Have an idea? Let’s make it real.",
  "text": "Send us a sketch, a photo or just a few words. We’ll take it from there.",
  "zalo": "Chat on Zalo",
  "messenger": "Message on Messenger",
  "call": "Call"
}'::jsonb, null)
on conflict (key) do nothing;

insert into public.businesses (slug, title_vi, title_en, short_vi, short_en, cover, color, sort_order, published) values ('custom-printing', 'In ấn theo yêu cầu', 'Custom Printing', 'Mọi chất liệu, mọi ý tưởng. In áo lấy nhanh, chỉ từ 1 chiếc.', 'Any material, any idea. T-shirts printed fast, even just one.', '/images/home/story-printing.jpg', 'plum', 1, true)
on conflict (slug) do nothing;

insert into public.businesses (slug, title_vi, title_en, short_vi, short_en, cover, color, sort_order, published) values ('photo-magnets', 'Ảnh nam châm', 'Photo Magnets', 'Năm lớp, làm tại xưởng Hội An. Kỷ niệm luôn ở trên cánh tủ lạnh.', 'Five layers, made in our Hội An workshop. Memories you keep on the fridge.', '/images/home/story-magnets.jpg', 'terracotta', 2, true)
on conflict (slug) do nothing;

insert into public.businesses (slug, title_vi, title_en, short_vi, short_en, cover, color, sort_order, published) values ('kinusaiga', 'Tranh vải Kinusaiga', 'Kinusaiga Fabric Art', 'Nghệ thuật Nhật Bản, làm tại Việt Nam. Chậm rãi, tĩnh lặng, từng mảnh vải ấn bằng tay.', 'A Japanese craft, made in Vietnam. Slow, calm, every piece of fabric pressed in by hand.', '/images/home/story-kinusaiga.jpg', 'navy', 3, true)
on conflict (slug) do nothing;

insert into public.businesses (slug, title_vi, title_en, short_vi, short_en, cover, color, sort_order, published) values ('brand-gifts', 'Quà tặng thương hiệu', 'Brand Gifts', 'Kỷ niệm chương, thẻ kim loại và quà tặng mang niềm tự hào của thương hiệu.', 'Medals, metal cards and keepsakes that carry a brand’s pride.', '/images/home/story-gifts.jpg', 'mustard', 4, true)
on conflict (slug) do nothing;

