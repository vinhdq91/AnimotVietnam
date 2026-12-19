import { hasPhoto, photoShapes } from '../crop';

// The kinds of blocks a story page can have, and what can be edited in each.
// Field types are the same as in fields.js, plus `items` (first line = name, next lines = text).

const title = { name: 'title', label: 'Title', type: 'text' };
const optionalTitle = { ...title, label: 'Title (optional)', optional: true };
const body = { name: 'body', label: 'Paragraphs (blank line between)', type: 'paragraphs' };

// Shown under "More settings", because only one section per page uses it
const jump = {
  name: 'jump',
  label: 'Second button at the top of the page, which scrolls down to this section. Type its text, e.g. "Xem Ba Phải", or leave empty',
  type: 'text',
  optional: true,
  advanced: true,
};

// group: 'section' = the current page design · 'simple' = plain blocks, also for journal posts ·
//        'old' = replaced by a newer section: can still be edited, but no longer added
export const blockTypes = {
  text: { name: 'Text', group: 'simple', fields: [optionalTitle, body] },
  values: {
    name: 'Values (old design)',
    group: 'old',
    values: true,
    fields: [title, { name: 'intro', label: 'Introduction (optional)', type: 'textarea', optional: true }],
  },
  pillars: {
    name: 'Numbered points on a dark band (I, II, III)',
    group: 'section',
    note: 'Three columns on a black band. Best right under the top of the page.',
    values: { label: 'Point', pictures: false, note: true, max: 6 },
    fields: [
      jump,
      { ...optionalTitle, label: 'Title above the points (optional)' },
    ],
  },
  strip: {
    name: 'Highlight line',
    group: 'section',
    note: 'One line in large italics between two thin rules, with a small note on the right.',
    fields: [
      { name: 'text', label: 'Line', type: 'text' },
      { name: 'note', label: 'Small note on the right (optional)', type: 'text', optional: true },
    ],
  },
  services: {
    name: 'Small photo cards, numbered',
    group: 'section',
    note: 'A photo, a number, a title and a text. Three or four per row.',
    values: { label: 'Card', max: 6, photoHint: 'Best: an upright or square photo.' },
    fields: [optionalTitle, { name: 'caption', label: 'Small caption on the right (optional)', type: 'text', optional: true }, jump],
  },
  collection: {
    name: 'Row of photos on a dark band',
    group: 'section',
    note: 'Tall photos with a short name under each, up to five per row.',
    values: { label: 'Item', max: 10, photoHint: 'Best: an upright photo (3:4).', textLabel: 'Short text under the name (optional)' },
    fields: [optionalTitle, { name: 'caption', label: 'Small caption on the right (optional)', type: 'text', optional: true }, jump],
  },
  audience: {
    name: 'Large photo cards',
    group: 'section',
    note: 'Two per row, each with a photo, a title and a text.',
    values: {
      label: 'Card',
      max: 4,
      photoHint: 'Best: a wide photo (4:3).',
      textLabel: 'Text (optional). One line = small capitals. Several lines = normal text: start a line with "- " for a bullet, **two stars** for bold',
    },
    fields: [optionalTitle, { name: 'intro', label: 'Text under the title (optional)', type: 'textarea', optional: true }, jump],
  },
  steps: {
    name: 'Steps (01, 02, 03, 04)',
    group: 'section',
    note: 'Numbered steps in a row between two thin rules. The title is shown small, above the steps.',
    fields: [
      optionalTitle,
      {
        name: 'items',
        label: 'Steps: first line is the name, next line is the text. Leave a blank line between steps.',
        type: 'items',
      },
      jump,
    ],
  },
  studio: {
    name: 'Studio: photo, address and buttons',
    group: 'section',
    note: 'A photo on the left; on the right a small label, a large title, a few lines of text, and the Chat Zalo and Call buttons.',
    image: [{ label: 'Studio photo', ratio: '4 / 3', radius: '2px' }],
    fields: [
      { name: 'kicker', label: 'Small label (optional), e.g. "Studio Quận 7"', type: 'text', optional: true },
      { name: 'title', label: 'Title: one line per row, *stars* for italics', type: 'lines' },
      { name: 'text', label: 'Text: address, hotline… one line per row (optional)', type: 'lines', optional: true },
      jump,
    ],
  },
  choices: {
    name: 'Large photo cards with a link',
    group: 'section',
    note: 'Two per row, each with a photo, a small label, a title, a text and a link to another site.',
    values: { label: 'Card', max: 4, photoHint: 'Best: a wide photo (4:3).', note: true, noteLabel: 'Small label above the title (optional)', link: true },
    fields: [optionalTitle, jump],
  },
  models: {
    name: 'Small text cards, numbered',
    group: 'section',
    note: 'Small numbered cards, four per row. The optional closing card is dark, with a button that opens Zalo.',
    fields: [
      title,
      { name: 'intro', label: 'Text beside the title (optional)', type: 'textarea', optional: true },
      {
        name: 'items',
        label: 'Cards: first line is the name, next line is the text. Leave a blank line between cards.',
        type: 'items',
      },
      { name: 'askTitle', label: 'Closing card text (optional), e.g. "Mô hình của bạn chưa có trong danh sách?"', type: 'text', optional: true },
      { name: 'askButton', label: 'Closing card button (optional)', type: 'text', optional: true },
      jump,
    ],
  },
  cta_band: {
    name: 'Dark band with a link button',
    group: 'section',
    note: 'A title, a text, a button to a web address and a Call button. The background photo is optional, and is darkened so the text stays readable.',
    photoOptional: true,
    url: { label: 'Button link (optional)', required: false, hint: 'e.g. https://www.kinusaigavietnam.com' },
    image: [
      { label: 'Background on a computer', ratio: '16 / 5', radius: '2px' },
      { label: 'Background on a phone', ratio: '3 / 4', radius: '2px' },
    ],
    fields: [
      { name: 'kicker', label: 'Small label (optional)', type: 'text', optional: true },
      title,
      { name: 'text', label: 'Text (optional)', type: 'textarea', optional: true },
      { name: 'button', label: 'Button text (optional)', type: 'text', optional: true },
      { name: 'call', label: 'Text before the phone number (optional), e.g. "Hợp tác sỉ: Gọi"', type: 'text', optional: true },
      jump,
    ],
  },
  products: {
    name: 'Links to the other products',
    group: 'section',
    note: 'A row of links to the other products, in the menu order. Only the title can be changed here.',
    fields: [optionalTitle],
  },
  photo_text: {
    name: 'Photo and text',
    group: 'simple',
    note: 'On the page, the photo switches sides from one photo block to the next.',
    image: photoShapes.storyPhoto,
    fields: [title, { ...body, optional: true }, { name: 'imageAlt', label: 'Photo description', type: 'text', optional: true }],
  },
  quote: {
    name: 'Quote',
    group: 'simple',
    fields: [
      { name: 'quote', label: 'Quote', type: 'textarea' },
      { name: 'author', label: 'Who said it (optional)', type: 'text', optional: true },
    ],
  },
  gallery: { name: 'Photo gallery', group: 'simple', gallery: true, fields: [optionalTitle] },
  video: {
    name: 'Video',
    group: 'simple',
    url: { label: 'YouTube link', required: true, hint: 'For example https://www.youtube.com/watch?v=…' },
    fields: [optionalTitle, { name: 'caption', label: 'Text under the video (optional)', type: 'textarea', optional: true }],
  },
  offer: {
    name: 'List of services (old design)',
    group: 'old',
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
    name: 'Closing: title and contact buttons',
    group: 'section',
    url: { label: 'Button link (leave empty for Zalo)', required: false, hint: 'Must start with https://' },
    fields: [
      { ...title, label: 'Title (put *stars* around words to show them in italics)' },
      { name: 'text', label: 'Text (optional)', type: 'textarea', optional: true },
      { name: 'button', label: 'Button', type: 'text' },
    ],
  },
};

const inGroup = (group) =>
  Object.entries(blockTypes)
    .filter(([, def]) => def.group === group)
    .map(([type, def]) => ({ type, name: def.name }));

// What can be added to a product page, and to a journal post
export const pageBlockGroups = [
  { name: 'Page sections', types: inGroup('section') },
  { name: 'Simple blocks', types: inGroup('simple') },
];
export const postBlockGroups = [
  { name: 'Blocks', types: [...inGroup('simple'), { type: 'contact', name: blockTypes.contact.name }] },
];

export const isUnfinished = (...values) => values.some((value) => /\[\s*(…|\.\.\.|điền)/.test(JSON.stringify(value ?? '')));

// What still needs attention in a block, e.g. ['3 photos missing', 'Text to fill in: […]']
export function blockIssues(row) {
  const def = blockTypes[row.type];
  if (!def) return [];
  const issues = [];
  let missing = 0;
  if (def.values && def.values.pictures !== false) {
    const items = Array.isArray(row.content_vi?.items) ? row.content_vi.items : [];
    missing += items.filter((_, i) => !hasPhoto(row.gallery?.[i])).length;
  }
  if (def.image && !def.photoOptional && !hasPhoto(row.image)) missing += 1;
  if (missing) issues.push(missing === 1 ? '1 photo missing' : `${missing} photos missing`);
  if (isUnfinished(row.content_vi, row.content_en)) issues.push('Text to fill in: […]');
  return issues;
}

// One row of the block list in Admin
export const blockRow = (row) => ({
  id: row.id,
  visible: row.visible,
  typeName: blockTypes[row.type]?.name ?? row.type,
  summary: blockSummary(row),
  issues: blockIssues(row),
});

// Short description of a block for the list in Admin
export function blockSummary(row) {
  const c = row.content_vi || {};
  const first = (Array.isArray(c.title) ? c.title.join(' ') : c.title) || c.quote || (Array.isArray(c.body) ? c.body[0] : '') || c.caption || '';
  const text = String(first).replace(/\*/g, '').trim();
  if (text) return text.length > 70 ? `${text.slice(0, 70)}…` : text;
  if (row.type === 'gallery') return `${Array.isArray(row.gallery) ? row.gallery.length : 0} photos`;
  if (row.type === 'values') return `${Array.isArray(c.items) ? c.items.length : 0} values`;
  if (c.text && typeof c.text === 'string') return c.text.slice(0, 70);
  const names = (Array.isArray(c.items) ? c.items : []).map((item) => item?.title).filter(Boolean);
  if (names.length) return names.join(' · ').slice(0, 90);
  if (row.type === 'products') return 'Links to the other product lines';
  return 'Empty';
}
