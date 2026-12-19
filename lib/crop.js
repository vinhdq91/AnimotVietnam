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
  beginning: [
    { label: 'Computer', ratio: '4 / 5', radius: '999px 999px 12px 12px' },
    { label: 'Phone', ratio: '1 / 1', radius: '999px 999px 12px 12px' },
  ],
  story: [
    { label: 'Homepage, big box (first in order)', ratio: '4 / 3', radius: '2px' },
    { label: 'Homepage card, computer', ratio: '1 / 1', radius: '2px' },
    { label: 'Homepage card, phone', ratio: '4 / 3', radius: '2px' },
    { label: 'Story page', ratio: '16 / 9', radius: '50% 50% 8px 8px / 40% 40% 8px 8px' },
    { label: 'Story page with a headline, photo beside', ratio: '4 / 3', radius: '2px' },
    { label: 'Story page with a headline, photo below', ratio: '16 / 7', radius: '2px' },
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
