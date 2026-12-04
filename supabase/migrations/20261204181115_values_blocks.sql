-- "Values" blocks: a list of values, each with a title, a short text and an illustration.
-- The illustrations are stored in the block's gallery, in the same order as the values.

alter table public.story_blocks drop constraint story_blocks_type_check;
alter table public.story_blocks add constraint story_blocks_type_check
  check (type in ('text', 'photo_text', 'quote', 'gallery', 'video', 'offer', 'contact', 'values'));

-- Sample values, placed right after each page's first block. Runs only once per page.

insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, gallery)
select 'brand-gifts', 'values', 15, true, '{
  "title": "Giá trị chúng tôi mang lại",
  "intro": "Một món quà doanh nghiệp tốt không chỉ là món đồ được trao tay, mà là cách thương hiệu của bạn được ghi nhớ.",
  "items": [
    {
      "title": "Thêm giá trị cho khách hàng của bạn",
      "text": "Những món quà độc đáo giúp doanh nghiệp gửi lời cảm ơn, gắn kết khách hàng và đối tác theo cách đáng nhớ."
    },
    {
      "title": "Sáng tạo trong từng ý tưởng",
      "text": "Mỗi món quà được thiết kế riêng theo câu chuyện và hình ảnh thương hiệu, không rập khuôn."
    },
    {
      "title": "Chất lượng được chăm chút",
      "text": "Chất liệu được chọn kỹ lưỡng, từng sản phẩm được kiểm tra trước khi đến tay bạn."
    },
    {
      "title": "Đa dạng lựa chọn",
      "text": "Kỷ niệm chương, thẻ kim loại, quà sự kiện, bộ quà tặng: nhiều lựa chọn cho mọi dịp."
    },
    {
      "title": "Đồng hành từ ý tưởng đến thành phẩm",
      "text": "Tư vấn, thiết kế, sản xuất và giao hàng: một đầu mối cho cả quá trình."
    }
  ]
}'::jsonb, '{
  "title": "The value we bring",
  "intro": "A good company gift is more than an object handed over: it is how your brand is remembered.",
  "items": [
    {
      "title": "More value for your customers",
      "text": "Unique gifts help companies say thank you and build lasting ties with customers and partners."
    },
    {
      "title": "Creativity in every idea",
      "text": "Every gift is designed around your brand’s story and look, never off the shelf."
    },
    {
      "title": "Quality, carefully made",
      "text": "Materials are chosen with care, and every piece is checked before it reaches you."
    },
    {
      "title": "A wide choice",
      "text": "Medals, metal cards, event gifts, gift sets: many options for every occasion."
    },
    {
      "title": "With you from idea to finished gift",
      "text": "Advice, design, production and delivery: one partner for the whole process."
    }
  ]
}'::jsonb, '["","","","",""]'::jsonb
where not exists (select 1 from public.story_blocks where business_slug = 'brand-gifts' and type = 'values');

insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, gallery)
select 'kinusaiga', 'values', 15, true, '{
  "title": "Giá trị chúng tôi mang lại",
  "intro": "",
  "items": [
    {
      "title": "Sản xuất và phân phối KIT",
      "text": "Hợp tác với các trường học, trung tâm mỹ thuật thủ công và workshop."
    },
    {
      "title": "Gia công theo thiết kế độc quyền",
      "text": "Biến thiết kế riêng của bạn thành tranh Kinusaiga và bộ kit mang dấu ấn độc quyền."
    },
    {
      "title": "Giá trị nghệ thuật mới",
      "text": "Mang đến một trải nghiệm nghệ thuật mới, khơi dậy sự tự do sáng tạo và niềm đam mê nghệ thuật."
    }
  ]
}'::jsonb, '{
  "title": "The value we bring",
  "intro": "",
  "items": [
    {
      "title": "Making and distributing kits",
      "text": "We work with schools, craft and art centres, and workshops."
    },
    {
      "title": "Made to your exclusive design",
      "text": "We turn your own design into Kinusaiga pictures and kits that are yours alone."
    },
    {
      "title": "A new kind of art",
      "text": "A new art experience that sparks free creativity and a passion for art."
    }
  ]
}'::jsonb, '["","",""]'::jsonb
where not exists (select 1 from public.story_blocks where business_slug = 'kinusaiga' and type = 'values');

insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, gallery)
select 'photo-magnets', 'values', 15, true, '{
  "title": "Giá trị chúng tôi mang lại",
  "intro": "",
  "items": [
    {
      "title": "Ảnh nam châm quà tặng lâu năm",
      "text": "Nhiều năm cung cấp ảnh nam châm quà tặng cho công ty, cửa hàng và khách hàng cá nhân."
    },
    {
      "title": "Cung cấp phôi và nguyên liệu",
      "text": "Sản xuất trực tiếp phôi, cung cấp phôi và nguyên liệu cho các cửa hàng làm ảnh nam châm."
    }
  ]
}'::jsonb, '{
  "title": "The value we bring",
  "intro": "",
  "items": [
    {
      "title": "Long-time photo magnet gifts",
      "text": "For years we have made photo magnet gifts for companies, shops and individual customers."
    },
    {
      "title": "Blanks and materials",
      "text": "We make the magnet blanks ourselves and supply blanks and materials to shops that make photo magnets."
    }
  ]
}'::jsonb, '["",""]'::jsonb
where not exists (select 1 from public.story_blocks where business_slug = 'photo-magnets' and type = 'values');
