// How a photo sits in its frame: which point stays in view (x, y in %) and how much it is zoomed.
// Used by the website (Photo) and by Admin (CropEditor). The original photo is never changed.

export const defaultCrop = { x: 50, y: 50, zoom: 1 };
export const MAX_ZOOM = 3;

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
  return crop.x === 50 && crop.y === 50 && crop.zoom === 1 ? null : crop;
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
  hero: [
    { label: 'Computer (the title covers the left side)', ratio: '2 / 1', radius: '0' },
    { label: 'Phone', ratio: '4 / 3', radius: '0' },
  ],
  journal: [
    { label: 'Card', ratio: '4 / 3', radius: '20px' },
    { label: 'Featured', ratio: '16 / 10', radius: '28px 0 0 28px' },
    { label: 'Post page', ratio: '16 / 9', radius: '28px' },
  ],
  storyPhoto: [
    { label: 'Computer', ratio: '4 / 5', radius: '999px 999px 12px 12px' },
    { label: 'Phone', ratio: '4 / 3', radius: '999px 999px 12px 12px' },
  ],
};

// A product's photo, only in the shapes this product really has on the website now.
// `big` = first in the order, so it is the big box on the homepage.
export function productPhotoShapes({ big, headline, layout }) {
  const pageIsWide = Boolean(headline) && layout === 'wide';
  const page = !headline ? '16 / 9' : pageIsWide ? '16 / 7' : '4 / 3';
  const shapes = [];
  const add = (label, ratio) => {
    const same = shapes.find((shape) => shape.ratio === ratio);
    if (same) same.labels.push(label);
    else shapes.push({ ratio, radius: '2px', labels: [label] });
  };
  if (big) add('homepage', '4 / 3');
  else {
    add('homepage', '1 / 1');
    add('homepage on phones', '4 / 3');
  }
  add('product page', page);
  if (pageIsWide) add('product page on phones', '4 / 3');
  return shapes.map(({ labels, ...shape }) => {
    const text = [...new Set(labels)].join(' + ');
    return { ...shape, label: text[0].toUpperCase() + text.slice(1) };
  });
}

// The first version pointed to sample files (/images/home/…) that were never added
export const hasPhoto = (src) => Boolean(src) && !String(src).startsWith('/images/');
