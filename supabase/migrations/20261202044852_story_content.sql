-- Sample story page content (written as placeholders, to be replaced in Admin).
-- Runs only once: it skips any page that already has blocks.

-- custom-printing
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, url)
select * from (values
  ('custom-printing', 'text', 10, true, '{
  "title": "Mọi ý tưởng đều bắt đầu từ một bản in",
  "body": [
    "Có những ý tưởng chỉ cần một chiếc áo: một câu nói vui cho nhóm bạn, logo của quán cà phê vừa mở, hay món quà sinh nhật không giống ai.",
    "Tại Animot, chúng tôi in theo yêu cầu trên nhiều chất liệu khác nhau và không đặt số lượng tối thiểu. Một chiếc hay một nghìn chiếc, mỗi bản in đều được làm cẩn thận như nhau."
  ]
}'::jsonb, '{
  "title": "Every idea starts with a single print",
  "body": [
    "Some ideas only need one T-shirt: an inside joke for your friends, the logo of a café that just opened, or a birthday gift like no other.",
    "At Animot we print to order on many different materials, with no minimum quantity. One piece or a thousand, every print gets the same care."
  ]
}'::jsonb, null),
  ('custom-printing', 'photo_text', 20, true, '{
  "title": "Chất liệu nào cũng được",
  "body": [
    "Vải cotton, túi canvas, ly sứ, gỗ hay giấy: mỗi chất liệu có cách in riêng. Chúng tôi chọn kỹ thuật phù hợp để màu lên đẹp và bền theo thời gian.",
    "Bạn chỉ cần mang đến ý tưởng. Việc chọn chất liệu và cách in, cứ để chúng tôi tư vấn."
  ],
  "imageAlt": "Các chất liệu in khác nhau"
}'::jsonb, '{
  "title": "Any material",
  "body": [
    "Cotton, canvas bags, ceramic mugs, wood or paper: every material needs its own way of printing. We choose the right technique so colours look good and last.",
    "Just bring the idea. We will help you choose the material and the printing method."
  ],
  "imageAlt": "Different printing materials"
}'::jsonb, null),
  ('custom-printing', 'photo_text', 30, true, '{
  "title": "Chỉ từ 1 chiếc áo",
  "body": [
    "Không cần đặt hàng trăm chiếc mới được in. Bạn có thể in đúng một chiếc áo, cho một người, cho một dịp.",
    "Áo được in nhanh, phù hợp cả với những dịp cần gấp như sinh nhật, họp lớp hay sự kiện cuối tuần."
  ],
  "imageAlt": "Một chiếc áo in theo yêu cầu"
}'::jsonb, '{
  "title": "From just one T-shirt",
  "body": [
    "You do not need to order hundreds to get something printed. You can print exactly one T-shirt, for one person, for one occasion.",
    "T-shirts are printed fast, so they also work for last-minute occasions like birthdays, reunions or a weekend event."
  ],
  "imageAlt": "A custom printed T-shirt"
}'::jsonb, null),
  ('custom-printing', 'offer', 40, true, '{
  "title": "Chúng tôi in gì",
  "items": [
    {
      "title": "Áo thun & đồng phục",
      "text": "In từ 1 chiếc, cho cá nhân, nhóm bạn và doanh nghiệp."
    },
    {
      "title": "Túi vải & phụ kiện",
      "text": "Túi canvas, mũ và những món đồ dùng hằng ngày."
    },
    {
      "title": "Ly, cốc & quà tặng",
      "text": "Ly sứ và những món quà mang dấu ấn riêng."
    },
    {
      "title": "Sticker & tem nhãn",
      "text": "Cho cửa hàng, sản phẩm và sự kiện của bạn."
    }
  ]
}'::jsonb, '{
  "title": "What we print",
  "items": [
    {
      "title": "T-shirts & uniforms",
      "text": "From one piece, for individuals, groups and companies."
    },
    {
      "title": "Bags & accessories",
      "text": "Canvas bags, caps and everyday items."
    },
    {
      "title": "Mugs & gifts",
      "text": "Ceramic mugs and gifts with your own touch."
    },
    {
      "title": "Stickers & labels",
      "text": "For your shop, your products and your events."
    }
  ]
}'::jsonb, null),
  ('custom-printing', 'quote', 50, true, '{
  "quote": "Một ý tưởng nhỏ cũng xứng đáng được làm thật đẹp.",
  "author": "Animot Việt Nam"
}'::jsonb, '{
  "quote": "A small idea deserves to be made beautifully.",
  "author": "Animot Vietnam"
}'::jsonb, null),
  ('custom-printing', 'contact', 60, true, '{
  "title": "Bạn muốn in gì?",
  "text": "Gửi cho chúng tôi hình ảnh hoặc ý tưởng qua Zalo. Chúng tôi sẽ gửi lại bản mẫu và báo giá.",
  "button": "Chat Zalo"
}'::jsonb, '{
  "title": "What would you like to print?",
  "text": "Send us a picture or an idea on Zalo. We will send back a mock-up and a quote.",
  "button": "Chat on Zalo"
}'::jsonb, null)
) as v (business_slug, type, sort_order, visible, content_vi, content_en, url)
where not exists (select 1 from public.story_blocks where business_slug = 'custom-printing');

-- photo-magnets
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, url)
select * from (values
  ('photo-magnets', 'text', 10, true, '{
  "title": "Kỷ niệm có thể cầm trên tay",
  "body": [
    "Một tấm ảnh trong điện thoại rất dễ bị quên. Một tấm ảnh trên cánh tủ lạnh thì được nhìn thấy mỗi ngày.",
    "Ảnh nam châm của Animot được làm thủ công tại xưởng ở Hội An, từ chính những tấm ảnh bạn gửi: ảnh gia đình, ảnh chuyến đi, ảnh ngày cưới hay khoảnh khắc bên người thân."
  ]
}'::jsonb, '{
  "title": "Memories you can hold",
  "body": [
    "A photo on your phone is easy to forget. A photo on the fridge door is seen every day.",
    "Animot photo magnets are handmade in our Hội An workshop, from the photos you send us: family pictures, travel moments, wedding days or time with the people you love."
  ]
}'::jsonb, null),
  ('photo-magnets', 'photo_text', 20, true, '{
  "title": "Năm lớp, một kỷ niệm",
  "body": [
    "Mỗi chiếc nam châm gồm năm lớp ghép lại với nhau, để tấm ảnh có độ dày, đứng vững và bền màu.",
    "Từng lớp được cắt và ép bằng tay, nên mỗi chiếc nam châm là một món đồ nhỏ được làm cẩn thận."
  ],
  "imageAlt": "Cận cảnh ảnh nam châm 5 lớp"
}'::jsonb, '{
  "title": "Five layers, one memory",
  "body": [
    "Each magnet is made of five layers put together, so the photo has depth, stays firm and keeps its colours.",
    "Every layer is cut and pressed by hand, so each magnet is a small object made with care."
  ],
  "imageAlt": "Close-up of a 5-layer photo magnet"
}'::jsonb, null),
  ('photo-magnets', 'photo_text', 30, true, '{
  "title": "Từ xưởng nhỏ ở Hội An",
  "body": [
    "Xưởng ảnh nam châm của Animot nằm ở Hội An, thành phố của những con phố cổ và đèn lồng.",
    "Đây là nơi những tấm ảnh của bạn trở thành món quà, và cũng là nơi du khách có thể mang về một kỷ niệm của chuyến đi."
  ],
  "imageAlt": "Xưởng ảnh nam châm ở Hội An"
}'::jsonb, '{
  "title": "From a small workshop in Hội An",
  "body": [
    "The Animot photo magnet workshop is in Hội An, the town of old streets and lanterns.",
    "It is where your photos become gifts, and where travellers can take home a memory of their trip."
  ],
  "imageAlt": "The photo magnet workshop in Hội An"
}'::jsonb, null),
  ('photo-magnets', 'offer', 40, true, '{
  "title": "Dành cho những dịp nào?",
  "items": [
    {
      "title": "Ảnh gia đình",
      "text": "Những khoảnh khắc bên nhau, luôn ở nơi cả nhà nhìn thấy."
    },
    {
      "title": "Kỷ niệm du lịch",
      "text": "Mang chuyến đi Hội An về nhà, hoặc tặng người thân."
    },
    {
      "title": "Cưới hỏi & sự kiện",
      "text": "Quà cảm ơn khách mời mang hình ảnh ngày vui."
    },
    {
      "title": "Quà tặng doanh nghiệp",
      "text": "Ảnh nam châm in logo hoặc hình ảnh thương hiệu."
    }
  ]
}'::jsonb, '{
  "title": "For which moments?",
  "items": [
    {
      "title": "Family photos",
      "text": "Moments together, always where the whole family can see them."
    },
    {
      "title": "Travel memories",
      "text": "Take your Hội An trip home, or give it to someone you love."
    },
    {
      "title": "Weddings & events",
      "text": "A thank-you gift for guests, with pictures of the day."
    },
    {
      "title": "Company gifts",
      "text": "Photo magnets with your logo or brand images."
    }
  ]
}'::jsonb, null),
  ('photo-magnets', 'quote', 50, true, '{
  "quote": "Có những tấm ảnh xứng đáng được nhìn thấy mỗi ngày.",
  "author": "Animot Việt Nam"
}'::jsonb, '{
  "quote": "Some photos deserve to be seen every day.",
  "author": "Animot Vietnam"
}'::jsonb, null),
  ('photo-magnets', 'contact', 60, true, '{
  "title": "Gửi ảnh cho chúng tôi",
  "text": "Chọn những tấm ảnh bạn yêu thích và gửi qua Zalo. Chúng tôi sẽ tư vấn kích thước và số lượng.",
  "button": "Gửi ảnh qua Zalo"
}'::jsonb, '{
  "title": "Send us your photos",
  "text": "Choose the photos you love and send them on Zalo. We will help with sizes and quantities.",
  "button": "Send photos on Zalo"
}'::jsonb, null)
) as v (business_slug, type, sort_order, visible, content_vi, content_en, url)
where not exists (select 1 from public.story_blocks where business_slug = 'photo-magnets');

-- kinusaiga
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, url)
select * from (values
  ('kinusaiga', 'text', 10, true, '{
  "title": "Nghệ thuật của sự chậm rãi",
  "body": [
    "Kinusaiga là một nghệ thuật thủ công của Nhật Bản: những mảnh vải nhỏ được ấn vào các rãnh trên tấm nền đã khắc sẵn hình, không cần kim, không cần chỉ.",
    "Từng mảnh vải ghép lại thành một bức tranh, như một bức khảm làm bằng vải."
  ]
}'::jsonb, '{
  "title": "The art of slowness",
  "body": [
    "Kinusaiga is a Japanese craft: small pieces of fabric are pressed into grooves cut into a board with the picture already drawn. No needle, no thread.",
    "Piece by piece, the fabric becomes a picture, like a mosaic made of cloth."
  ]
}'::jsonb, null),
  ('kinusaiga', 'photo_text', 20, true, '{
  "title": "Làm tại Việt Nam",
  "body": [
    "Animot mang Kinusaiga đến Việt Nam, với những bộ kit được chuẩn bị sẵn để ai cũng có thể bắt đầu.",
    "Mỗi bộ kit được chuẩn bị để bạn có thể làm ngay tại nhà, kể cả khi chưa từng thử bao giờ."
  ],
  "imageAlt": "Bộ kit tranh vải Kinusaiga"
}'::jsonb, '{
  "title": "Made in Vietnam",
  "body": [
    "Animot brings Kinusaiga to Vietnam, with kits prepared so that anyone can begin.",
    "Each kit is prepared so you can make it at home, even if you have never tried before."
  ],
  "imageAlt": "A Kinusaiga fabric art kit"
}'::jsonb, null),
  ('kinusaiga', 'photo_text', 30, true, '{
  "title": "Một khoảng lặng cho riêng bạn",
  "body": [
    "Không cần kinh nghiệm, chỉ cần một buổi chiều rảnh rỗi. Ấn từng mảnh vải và nhìn bức tranh dần hiện ra.",
    "Nhiều người tìm đến Kinusaiga như một cách thư giãn: rời xa màn hình và tập trung vào đôi bàn tay."
  ],
  "imageAlt": "Bàn tay đang ấn vải vào tranh"
}'::jsonb, '{
  "title": "A quiet moment of your own",
  "body": [
    "No experience needed, just a free afternoon. Press in one piece of fabric at a time and watch the picture appear.",
    "Many people come to Kinusaiga as a way to relax: away from screens, focused on their hands."
  ],
  "imageAlt": "Hands pressing fabric into a picture"
}'::jsonb, null),
  ('kinusaiga', 'quote', 40, true, '{
  "quote": "Mỗi mảnh vải là một hơi thở chậm.",
  "author": "Animot Việt Nam"
}'::jsonb, '{
  "quote": "Every piece of fabric is a slow breath.",
  "author": "Animot Vietnam"
}'::jsonb, null),
  ('kinusaiga', 'contact', 50, true, '{
  "title": "Khám phá các bộ kit Kinusaiga",
  "text": "Xem các mẫu tranh và đặt mua bộ kit tại trang web Kinusaiga Việt Nam.",
  "button": "Đến Kinusaiga Việt Nam"
}'::jsonb, '{
  "title": "Discover the Kinusaiga kits",
  "text": "See the designs and order a kit on the Kinusaiga Vietnam website.",
  "button": "Visit Kinusaiga Vietnam"
}'::jsonb, 'https://www.kinusaigavietnam.com')
) as v (business_slug, type, sort_order, visible, content_vi, content_en, url)
where not exists (select 1 from public.story_blocks where business_slug = 'kinusaiga');

-- brand-gifts
insert into public.story_blocks (business_slug, type, sort_order, visible, content_vi, content_en, url)
select * from (values
  ('brand-gifts', 'text', 10, true, '{
  "title": "Món quà mang niềm tự hào",
  "body": [
    "Một món quà thương hiệu tốt không chỉ để tặng. Đó là cách doanh nghiệp nói lời cảm ơn, ghi nhận một chặng đường hay chào đón một thành viên mới.",
    "Animot thiết kế và sản xuất quà tặng thương hiệu theo yêu cầu, từ ý tưởng đến thành phẩm."
  ]
}'::jsonb, '{
  "title": "Gifts that carry pride",
  "body": [
    "A good brand gift is more than a gift. It is how a company says thank you, marks a milestone or welcomes someone new.",
    "Animot designs and makes custom brand gifts, from the first idea to the finished piece."
  ]
}'::jsonb, null),
  ('brand-gifts', 'photo_text', 20, true, '{
  "title": "Kỷ niệm chương",
  "body": [
    "Dành cho những cột mốc đáng nhớ: giải chạy, ngày thành lập, vinh danh nhân viên.",
    "Mỗi kỷ niệm chương được thiết kế riêng theo logo và câu chuyện của bạn."
  ],
  "imageAlt": "Kỷ niệm chương in logo doanh nghiệp"
}'::jsonb, '{
  "title": "Medals",
  "body": [
    "For moments worth remembering: a race, a company anniversary, an award for your team.",
    "Every medal is designed around your logo and your story."
  ],
  "imageAlt": "Medals with a company logo"
}'::jsonb, null),
  ('brand-gifts', 'photo_text', 30, true, '{
  "title": "Thẻ kim loại",
  "body": [
    "Danh thiếp, thẻ thành viên hay thẻ VIP bằng kim loại tạo ấn tượng ngay từ lần chạm đầu tiên.",
    "Logo, tên và thông tin được khắc hoặc in theo thiết kế của bạn."
  ],
  "imageAlt": "Thẻ kim loại khắc logo"
}'::jsonb, '{
  "title": "Metal cards",
  "body": [
    "Metal business cards, membership or VIP cards make an impression from the first touch.",
    "Your logo, names and details are engraved or printed to your design."
  ],
  "imageAlt": "Metal cards with an engraved logo"
}'::jsonb, null),
  ('brand-gifts', 'offer', 40, true, '{
  "title": "Chúng tôi làm gì",
  "items": [
    {
      "title": "Kỷ niệm chương",
      "text": "Cho giải đấu, sự kiện và những cột mốc của doanh nghiệp."
    },
    {
      "title": "Thẻ kim loại",
      "text": "Danh thiếp, thẻ thành viên và thẻ VIP."
    },
    {
      "title": "Quà sự kiện",
      "text": "Quà tặng khách mời, hội nghị và ngày hội."
    },
    {
      "title": "Bộ quà tặng",
      "text": "Cho nhân viên, đối tác và khách hàng thân thiết."
    }
  ]
}'::jsonb, '{
  "title": "What we make",
  "items": [
    {
      "title": "Medals",
      "text": "For tournaments, events and company milestones."
    },
    {
      "title": "Metal cards",
      "text": "Business cards, membership and VIP cards."
    },
    {
      "title": "Event gifts",
      "text": "Gifts for guests, conferences and festivals."
    },
    {
      "title": "Gift sets",
      "text": "For your team, partners and loyal customers."
    }
  ]
}'::jsonb, null),
  ('brand-gifts', 'quote', 50, true, '{
  "quote": "Món quà đẹp nhất là món quà kể được câu chuyện của bạn.",
  "author": "Animot Việt Nam"
}'::jsonb, '{
  "quote": "The best gift is one that tells your story.",
  "author": "Animot Vietnam"
}'::jsonb, null),
  ('brand-gifts', 'contact', 60, true, '{
  "title": "Cùng thiết kế món quà cho thương hiệu",
  "text": "Kể cho chúng tôi về dịp tặng quà, số lượng và thời gian. Chúng tôi sẽ gửi ý tưởng và báo giá.",
  "button": "Chat Zalo"
}'::jsonb, '{
  "title": "Let’s design your brand gift",
  "text": "Tell us about the occasion, the quantity and the timing. We will send ideas and a quote.",
  "button": "Chat on Zalo"
}'::jsonb, null)
) as v (business_slug, type, sort_order, visible, content_vi, content_en, url)
where not exists (select 1 from public.story_blocks where business_slug = 'brand-gifts');

