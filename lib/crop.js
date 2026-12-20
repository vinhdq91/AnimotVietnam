// How a photo sits in its frame: which point stays in view (x, y in %) and how much it is zoomed.
// Used by the website (Photo) and by Admin (CropEditor). The original photo is never changed.

export const defaultCrop = { x: 50, y: 50, zoom: 1 };
export const MAX_ZOOM = 3;
export const MAX_SIZE = 1.6; // `size`: how big a cut-out is at the top of its product page (1 = fits its place; over 1.6 it would cover the text)

const clamp = (value, min, max, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, Math.round(number * 10) / 10)) : fallback;
};

// Anything -> a valid crop, or null when it is the normal centred view
export function readCrop(value) {
  let source = value;
  if (typeof source === 'string') {
    try {
      source = JSON.parse(source);
    } catch {
      return null;
    }
  }
  if (!source || typeof source !== 'object') return null;
  const crop = {
    x: clamp(source.x, 0, 100, 50),
    y: clamp(source.y, 0, 100, 50),
    zoom: clamp(source.zoom, 1, MAX_ZOOM, 1),
  };
  const size = clamp(source.size, 1, MAX_SIZE, 1);
  if (size !== 1) crop.size = size;
  return crop.x === 50 && crop.y === 50 && crop.zoom === 1 && size === 1 ? null : crop;
}

// Style for an <img> that uses object-fit: cover
export function cropStyle(crop) {
  if (!crop) return undefined;
  const point = `${crop.x}% ${crop.y}%`;
  return { objectPosition: point, transformOrigin: point, scale: String(crop.zoom) };
}

// The frames each photo appears in on the website, for the Admin previews.
// Ratios and corners match app/globals.css.
export const photoShapes = {
  journal: [
    { label: 'Card', ratio: '4 / 3', radius: '4px' },
    { label: 'Featured', ratio: '16 / 10', radius: '4px 0 0 4px' },
    { label: 'Post page', ratio: '16 / 9', radius: '4px' },
  ],
  storyPhoto: [
    { label: 'Computer', ratio: '4 / 5', radius: '4px' },
    { label: 'Phone', ratio: '4 / 3', radius: '4px' },
  ],
};

// A product's photo, only in the shapes this product really has on the website now.
// `big` = first in the order, so it is the big box on the homepage.
// `noHome`: the homepage shows "3 Phải" instead of this photo.
// `cutout`: the product page always shows a cut-out whole, so the crop only changes the homepage box
// (its `size` changes the product page).
export function productPhotoShapes({ big, noHome, headline, layout, cutout = false }) {
  const pageIsWide = Boolean(headline) && layout === 'wide';
  const page = !headline ? '16 / 9' : pageIsWide ? '16 / 7' : '4 / 3';
  const shapes = [];
  const add = (label, ratio) => {
    const same = shapes.find((shape) => shape.ratio === ratio);
    if (same) same.labels.push(label);
    else shapes.push({ ratio, radius: '4px', labels: [label] });
  };
  if (big && !noHome) add('homepage', '4 / 3');
  if (!big) {
    add('homepage', '1 / 1');
    add('homepage on phones', '4 / 3');
  }
  if (cutout) shapes.push({ ratio: headline && !pageIsWide ? '4 / 3' : '2 / 1', radius: '4px', labels: ['product page'], whole: true });
  else add('product page', page);
  if (pageIsWide && !cutout) add('product page on phones', '4 / 3');
  return shapes.map(({ labels, ...shape }) => {
    const text = [...new Set(labels)].join(' + ');
    return { ...shape, label: text[0].toUpperCase() + text.slice(1) };
  });
}

// A cut-out: a picture with a see-through background. Admin puts "cutout" in its file name when it is uploaded
// (see components/admin/upload.js). The website shows it without a box, straight on the page colour.
export const isCutout = (src) => /-cutout-[0-9a-f]{8}\.(webp|png)$/i.test(String(src ?? ''));

// The first version pointed to sample files (/images/home/…) that were never added
export const hasPhoto = (src) => Boolean(src) && !String(src).startsWith('/images/');
