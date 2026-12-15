import { photoShapes } from '../crop';

// The kinds of blocks a story page can have, and what can be edited in each.
// Field types are the same as in fields.js, plus `items` (first line = name, next lines = text).

const title = { name: 'title', label: 'Title', type: 'text' };
const optionalTitle = { ...title, label: 'Title (optional)', optional: true };
const body = { name: 'body', label: 'Paragraphs (blank line between)', type: 'paragraphs' };

export const blockTypes = {
  text: { name: 'Text', fields: [optionalTitle, body] },
  values: {
    name: 'Values (with pictures)',
    values: true,
    fields: [title, { name: 'intro', label: 'Introduction (optional)', type: 'textarea', optional: true }],
  },
  pillars: {
    name: 'Numbered points on a dark band ("Ba Phải")',
    note: 'Points numbered I, II, III… in three columns on a black band. Best used as the first block, right under the top of the page.',
    values: { label: 'Point', pictures: false, note: true, max: 6 },
    fields: [
      { name: 'button', label: 'Button at the top of the page (optional), e.g. "Xem Ba Phải"', type: 'text', optional: true },
      { ...optionalTitle, label: 'Title above the points (optional)' },
    ],
  },
  products: {
    name: 'Other product lines (links)',
    note: 'A row of links to the other product lines, in the menu order. When a page has this block, the "More stories" cards at the bottom are not shown.',
    fields: [optionalTitle],
  },
  photo_text: {
    name: 'Photo and text',
    note: 'On the page, the photo switches sides from one photo block to the next.',
    image: photoShapes.storyPhoto,
    fields: [title, { ...body, optional: true }, { name: 'imageAlt', label: 'Photo description', type: 'text', optional: true }],
  },
  quote: {
    name: 'Quote',
    fields: [
      { name: 'quote', label: 'Quote', type: 'textarea' },
      { name: 'author', label: 'Who said it (optional)', type: 'text', optional: true },
    ],
  },
  gallery: { name: 'Photo gallery', gallery: true, fields: [optionalTitle] },
  video: {
    name: 'Video',
    url: { label: 'YouTube link', required: true, hint: 'For example https://www.youtube.com/watch?v=…' },
    fields: [optionalTitle, { name: 'caption', label: 'Text under the video (optional)', type: 'textarea', optional: true }],
  },
  offer: {
    name: 'What we offer',
    fields: [
      title,
      {
        name: 'items',
        label: 'Items: first line is the name, next line is the text. Leave a blank line between items.',
        type: 'items',
      },
    ],
  },
  contact: {
    name: 'Contact button',
    url: { label: 'Button link (leave empty for Zalo)', required: false, hint: 'Must start with https://' },
    fields: [
      { ...title, label: 'Title (put *stars* around words to show them in italics)' },
      { name: 'text', label: 'Text (optional)', type: 'textarea', optional: true },
      { name: 'button', label: 'Button', type: 'text' },
    ],
  },
};

export const blockTypeList = Object.entries(blockTypes).map(([type, def]) => ({ type, name: def.name }));

// Short description of a block for the list in Admin
export function blockSummary(row) {
  const c = row.content_vi || {};
  const first = c.title || c.quote || (Array.isArray(c.body) ? c.body[0] : '') || c.caption || '';
  const text = String(first).trim();
  if (text) return text.length > 70 ? `${text.slice(0, 70)}…` : text;
  if (row.type === 'gallery') return `${Array.isArray(row.gallery) ? row.gallery.length : 0} photos`;
  if (row.type === 'values') return `${Array.isArray(c.items) ? c.items.length : 0} values`;
  if (row.type === 'pillars') return `${Array.isArray(c.items) ? c.items.length : 0} points`;
  if (row.type === 'products') return 'Links to the other product lines';
  return 'Empty';
}
