// Company details, header and footer texts, and the BACKUP homepage texts.
// The live homepage texts are in Supabase and edited at /admin (see lib/home-data.js).
// Photos: put files in /public/images/... with the names below. Missing photos show a soft placeholder.

export const company = {
  legalName: 'CÔNG TY TNHH THƯƠNG MẠI VÀ DỊCH VỤ ANIMOT VIỆT NAM',
  shortName: 'Animot Việt Nam',
  taxCode: '0316422008',
  address: '246 Đường Số 8, KDC Nam Long, Phường Tân Thuận, TP. Hồ Chí Minh',
  phone: '0934095943',
  phoneDisplay: '093 409 59 43',
  siteUrl: 'https://animotvietnam.com',
  logo: '', // full logo picture (optional): replaces the icon and the name
  logoIcon: '/images/logo-icon.webp', // same drawing as the favicon
  logoLight: '/images/logo-light.png', // version for the dark footer (optional)
  links: {
    zalo: 'https://zalo.me/0934095943',
    messenger: 'https://m.me/animot.com.vn',
    facebook: 'https://www.facebook.com/animot.com.vn',
    instagram: 'https://www.instagram.com/animotvietnam/',
    tiktok: 'https://www.tiktok.com/@animotstore',
    kinusaiga: 'https://www.kinusaigavietnam.com',
  },
};

// The 4 product lines in the menu, with their short menu names. This order is the
// menu's order (it can differ from the homepage order, which is set in Admin).
const products = {
  vi: [
    { slug: 'brand-gifts', label: 'Quà tặng doanh nghiệp' },
    { slug: 'custom-printing', label: 'Áo thun' },
    { slug: 'photo-magnets', label: 'Ảnh nam châm' },
    { slug: 'kinusaiga', label: 'Tranh vải Kinusaiga' },
  ],
  en: [
    { slug: 'brand-gifts', label: 'Brand Gifts' },
    { slug: 'custom-printing', label: 'T-Shirts' },
    { slug: 'photo-magnets', label: 'Photo Magnets' },
    { slug: 'kinusaiga', label: 'Kinusaiga Fabric Art' },
  ],
};

const menu = (lang, contact) => [
  ...products[lang].map((p) => ({ label: p.label, href: `/stories/${p.slug}` })),
  { label: contact, href: '#contact' },
];

// Shared texts: header, footer
export const ui = {
  vi: {
    skip: 'Bỏ qua đến nội dung',
    products: products.vi,
    nav: menu('vi', 'Liên hệ'),
    zalo: 'Chat Zalo',
    language: 'Ngôn ngữ',
    footer: {
      blurb: 'Biến ý tưởng thành món quà, bằng bàn tay và tâm huyết của người Việt.',
      explore: 'Khám phá',
      contact: 'Liên hệ',
      follow: 'Theo dõi Animot',
      taxCode: 'MST',
      hotline: 'Hotline / Zalo',
      rights: 'Bảo lưu mọi quyền.',
      newsletter: {
        title: 'Nhận câu chuyện mới',
        text: 'Thỉnh thoảng, chúng tôi gửi những câu chuyện mới từ xưởng. Không spam.',
        email: 'Email của bạn',
        button: 'Đăng ký',
        sending: 'Đang gửi…',
        thanks: 'Cảm ơn bạn đã đăng ký!',
        invalid: 'Email này chưa đúng, bạn kiểm tra lại nhé.',
        error: 'Chưa gửi được, bạn thử lại sau nhé.',
      },
    },
    story: {
      back: 'Tất cả câu chuyện',
      kicker: 'Câu chuyện',
      others: 'Những câu chuyện khác',
      read: 'Đọc câu chuyện',
      call: 'Hoặc gọi',
      consult: 'Nhận tư vấn',
      callShort: 'Gọi',
    },
    journal: {
      back: 'Journal',
      all: 'Tất cả',
      filter: 'Lọc theo câu chuyện',
      related: 'Câu chuyện liên quan',
      more: 'Bài viết khác',
      empty: 'Những câu chuyện đầu tiên sắp ra mắt.',
    },
  },
  en: {
    skip: 'Skip to content',
    products: products.en,
    nav: menu('en', 'Contact'),
    zalo: 'Chat on Zalo',
    language: 'Language',
    footer: {
      blurb: 'Turning ideas into things you can hold, made with Vietnamese hands and heart.',
      explore: 'Explore',
      contact: 'Contact',
      follow: 'Follow Animot',
      taxCode: 'Tax code',
      hotline: 'Hotline / Zalo',
      rights: 'All rights reserved.',
      newsletter: {
        title: 'Get new stories',
        text: 'Now and then, we send new stories from the workshop. No spam.',
        email: 'Your email',
        button: 'Sign up',
        sending: 'Sending…',
        thanks: 'Thank you for signing up!',
        invalid: 'This email does not look right. Please check it.',
        error: 'Could not send. Please try again later.',
      },
    },
    story: {
      back: 'All stories',
      kicker: 'Story',
      others: 'More stories',
      read: 'Read the story',
      call: 'Or call',
      consult: 'Get advice',
      callShort: 'Call',
    },
    journal: {
      back: 'Journal',
      all: 'All',
      filter: 'Filter by story',
      related: 'Related story',
      more: 'More from the Journal',
      empty: 'The first stories are coming soon.',
    },
  },
};

// The 4 businesses. Colours follow the reference: plum, terracotta, navy, mustard.
const storyImages = {
  'custom-printing': '/images/home/story-printing.jpg',
  'photo-magnets': '/images/home/story-magnets.jpg',
  kinusaiga: '/images/home/story-kinusaiga.jpg',
  'brand-gifts': '/images/home/story-gifts.jpg',
};

const journalImages = {
  featured: '/images/journal/hoi-an-magnet-workshop.jpg',
  featuredThumb: '/images/journal/hoi-an-magnet-workshop-detail.jpg',
  'from-logo-to-medal': '/images/journal/from-logo-to-medal.jpg',
  'picture-to-fabric': '/images/journal/picture-to-fabric.jpg',
  'just-one-t-shirt': '/images/journal/just-one-t-shirt.jpg',
};

export const home = {
  vi: {
    meta: {
      title: 'Animot Việt Nam | Biến ý tưởng thành món quà',
      description:
        'In ấn theo yêu cầu, ảnh nam châm, quà tặng thương hiệu và tranh vải Kinusaiga. Làm bởi bàn tay người Việt, tại TP. Hồ Chí Minh và Hội An.',
    },
    hero: {
      kicker: 'In ấn · Quà tặng · Thủ công',
      titleLines: ['Biến ý tưởng', 'thành món quà'],
      text: 'Chúng tôi biến ý tưởng thành những món đồ cầm được trên tay: quà tặng thương hiệu, ảnh nam châm, áo in theo yêu cầu và tranh vải Kinusaiga, làm bởi bàn tay người Việt.',
      cta: 'Khám phá câu chuyện',
      image: '/images/home/hero.jpg',
      imageAlt: 'Bàn tay người thợ Animot đang hoàn thiện sản phẩm',
    },
    beginning: {
      label: 'Chương 01',
      title: 'Nơi mọi thứ bắt đầu',
      paragraphs: [
        'Animot bắt đầu từ một niềm tin giản dị: nghề thủ công Việt xứng đáng được cầm trên tay, được giữ gìn và sẻ chia.',
        'Chúng tôi làm việc cùng những người thợ và xưởng địa phương, từ Hội An đến Sài Gòn, để biến ý tưởng thành vật phẩm: món quà của một thương hiệu, tấm ảnh gia đình, chiếc áo in riêng cho một người, bức tranh vải khảm bằng tay. Mỗi sản phẩm mang theo một chút của nơi chốn và con người đã làm ra nó.',
      ],
      image: '/images/home/beginning.jpg',
      imageAlt: 'Xưởng làm việc của Animot',
    },
    stories: {
      label: 'Chương 02',
      title: 'Câu chuyện của chúng tôi',
      intro: 'Bốn nghề, một tinh thần: làm ra những món đồ có câu chuyện.',
      linkLabel: 'Đọc câu chuyện',
      items: [
        {
          slug: 'brand-gifts',
          color: 'mustard',
          title: 'Quà tặng thương hiệu',
          text: 'Kỷ niệm chương, thẻ kim loại và quà tặng mang niềm tự hào của thương hiệu.',
        },
        {
          slug: 'kinusaiga',
          color: 'navy',
          title: 'Tranh vải Kinusaiga',
          text: 'Nghệ thuật Nhật Bản, làm tại Việt Nam. Chậm rãi, tĩnh lặng, từng mảnh vải ấn bằng tay.',
        },
        {
          slug: 'photo-magnets',
          color: 'terracotta',
          title: 'Ảnh nam châm',
          text: 'Năm lớp, làm tại xưởng Hội An. Kỷ niệm luôn ở trên cánh tủ lạnh.',
        },
        {
          slug: 'custom-printing',
          color: 'plum',
          title: 'Áo thun đồng phục thiết kế & in ấn',
          text: 'Mọi chất liệu, mọi ý tưởng. In áo lấy nhanh, chỉ từ 1 chiếc.',
        },
      ],
    },
    journal: {
      label: 'Chương 03',
      title: 'Journal',
      intro: 'Những dự án thật, những con người thật, và những gì xảy ra phía sau.',
      readMore: 'Đọc tiếp',
      allLabel: 'Xem tất cả câu chuyện',
      featured: {
        slug: 'hoi-an-magnet-workshop',
        kicker: 'Hậu trường',
        title: 'Năm lớp kỷ niệm: bên trong xưởng Hội An',
        excerpt: 'Từ một tấm ảnh đến chiếc nam châm 5 lớp, và những bàn tay làm nên nó.',
        imageAlt: 'Người thợ tại xưởng Hội An',
        thumbAlt: 'Cận cảnh ảnh nam châm 5 lớp',
      },
      posts: [
        {
          slug: 'from-logo-to-medal',
          kicker: 'Dự án',
          title: 'Từ logo đến kỷ niệm chương: món quà ngày kỷ niệm',
          imageAlt: 'Kỷ niệm chương in logo doanh nghiệp',
        },
        {
          slug: 'picture-to-fabric',
          kicker: 'Thủ công',
          title: 'Một bức tranh, trăm mảnh vải',
          imageAlt: 'Tranh vải Kinusaiga đang hoàn thiện',
        },
        {
          slug: 'just-one-t-shirt',
          kicker: 'Câu chuyện khách hàng',
          title: '“Cho mình in đúng một chiếc áo”',
          imageAlt: 'Chiếc áo in theo yêu cầu',
        },
      ],
    },
    process: {
      label: 'Chương 04',
      title: 'Cách chúng tôi làm',
      steps: [
        { title: 'Ý tưởng', text: 'Kể cho chúng tôi nghe ý tưởng của bạn, dù chỉ là bản phác thảo hay một tấm ảnh.' },
        { title: 'Thiết kế', text: 'Chúng tôi lên bản thiết kế, gửi bạn bản mẫu và báo giá.' },
        { title: 'Sản xuất', text: 'Xưởng của chúng tôi in, cắt, ép và hoàn thiện từng sản phẩm.' },
        { title: 'Giao hàng', text: 'Đóng gói cẩn thận và giao tận nơi, kể cả đến sự kiện của bạn.' },
      ],
    },
    invitation: {
      title: 'Bạn có ý tưởng? Cùng biến nó thành hiện thực.',
      text: 'Gửi cho chúng tôi một bản phác thảo, một tấm ảnh hay chỉ vài dòng mô tả. Phần còn lại cứ để Animot lo.',
      zalo: 'Chat Zalo',
      messenger: 'Nhắn Messenger',
      call: 'Gọi',
    },
  },

  en: {
    meta: {
      title: 'Animot Vietnam | Ideas you can hold',
      description:
        'Custom printing, photo magnets, brand gifts and Kinusaiga fabric art. Made with Vietnamese hands in Ho Chi Minh City and Hội An.',
    },
    hero: {
      kicker: 'Printing · Gifts · Craft',
      titleLines: ['Ideas', 'you can hold'],
      text: 'We turn ideas into things you can hold: brand gifts, photo magnets, printed T-shirts and Kinusaiga fabric art, made with Vietnamese hands.',
      cta: 'Discover our stories',
      image: '/images/home/hero.jpg',
      imageAlt: 'An Animot maker finishing a product by hand',
    },
    beginning: {
      label: 'Chapter 01',
      title: 'Where it begins',
      paragraphs: [
        'Animot began with a simple belief: Vietnamese craft deserves to be held, kept and shared.',
        'We work with local makers and workshops, from Hội An to Saigon, to turn ideas into objects: a brand’s gift, a family photo, a T-shirt made for one person, a fabric artwork pieced together by hand. Every piece carries a little of the place and the people who made it.',
      ],
      image: '/images/home/beginning.jpg',
      imageAlt: 'The Animot workshop',
    },
    stories: {
      label: 'Chapter 02',
      title: 'Our stories',
      intro: 'Four crafts, one spirit: making things that carry a story.',
      linkLabel: 'Read the story',
      items: [
        {
          slug: 'brand-gifts',
          color: 'mustard',
          title: 'Brand Gifts',
          text: 'Medals, metal cards and keepsakes that carry a brand’s pride.',
        },
        {
          slug: 'kinusaiga',
          color: 'navy',
          title: 'Kinusaiga Fabric Art',
          text: 'A Japanese craft, made in Vietnam. Slow, calm, every piece of fabric pressed in by hand.',
        },
        {
          slug: 'photo-magnets',
          color: 'terracotta',
          title: 'Photo Magnets',
          text: 'Five layers, made in our Hội An workshop. Memories you keep on the fridge.',
        },
        {
          slug: 'custom-printing',
          color: 'plum',
          title: 'Custom Printing T-Shirt',
          text: 'Any material, any idea. T-shirts printed fast, even just one.',
        },
      ],
    },
    journal: {
      label: 'Chapter 03',
      title: 'Journal stories',
      intro: 'Real projects, real people, and what happens behind the scenes.',
      readMore: 'Read more',
      allLabel: 'Read all stories',
      featured: {
        slug: 'hoi-an-magnet-workshop',
        kicker: 'Behind the scenes',
        title: 'Five layers of memory: inside our Hội An workshop',
        excerpt: 'How a single photo becomes a 5-layer magnet, and the hands that make it.',
        imageAlt: 'A maker at the Hội An workshop',
        thumbAlt: 'Close-up of a 5-layer photo magnet',
      },
      posts: [
        {
          slug: 'from-logo-to-medal',
          kicker: 'Project',
          title: 'From logo to medal: a company’s anniversary gift',
          imageAlt: 'Medals with a company logo',
        },
        {
          slug: 'picture-to-fabric',
          kicker: 'Craft',
          title: 'One picture, a hundred pieces of fabric',
          imageAlt: 'A Kinusaiga fabric artwork in progress',
        },
        {
          slug: 'just-one-t-shirt',
          kicker: 'Customer story',
          title: '“Just one T-shirt, please”',
          imageAlt: 'A custom printed T-shirt',
        },
      ],
    },
    process: {
      label: 'Chapter 04',
      title: 'How we work',
      steps: [
        { title: 'Idea', text: 'Tell us what you have in mind, even a rough sketch or a photo.' },
        { title: 'Design', text: 'We draw it up and send you a mock-up and a quote.' },
        { title: 'Make', text: 'Our workshops print, cut, press and finish every piece.' },
        { title: 'Deliver', text: 'Packed with care and delivered to your door, or to your event.' },
      ],
    },
    invitation: {
      title: 'Have an idea? Let’s make it real.',
      text: 'Send us a sketch, a photo or just a few words. We’ll take it from there.',
      zalo: 'Chat on Zalo',
      messenger: 'Message on Messenger',
      call: 'Call',
    },
  },
};

// Photo paths are shared between languages
for (const lang of Object.keys(home)) {
  for (const item of home[lang].stories.items) item.image = storyImages[item.slug];
  const j = home[lang].journal;
  j.featured.image = journalImages.featured;
  j.featured.thumb = journalImages.featuredThumb;
  for (const post of j.posts) post.image = journalImages[post.slug];
}