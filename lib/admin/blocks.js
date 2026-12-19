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
      { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Xem Ba Phải"', type: 'text', optional: true },
      { ...optionalTitle, label: 'Title above the points (optional)' },
    ],
  },
  strip: {
    name: 'Highlight line',
    note: 'One line in large italics between two thin rules, with a small note on the right.',
    fields: [
      { name: 'text', label: 'Line (put *stars* around words for italics; the whole line is already italic)', type: 'text' },
      { name: 'note', label: 'Small note on the right (optional)', type: 'text', optional: true },
    ],
  },
  services: {
    name: 'Numbered photo cards (I, II, III)',
    note: 'Cards with a photo, a number, a title and a text, three per row (four when there are four cards).',
    values: { label: 'Card', max: 6 },
    fields: [{ ...optionalTitle }, { name: 'caption', label: 'Small caption on the right (optional)', type: 'text', optional: true }, { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Ghé studio"', type: 'text', optional: true }],
  },
  collection: {
    name: 'Collection on a dark band',
    note: 'Tall photos with a short name under each, up to five per row, on a black band. A short text under the name is optional.',
    values: { label: 'Item', max: 10, textLabel: 'Short text under the name (optional)' },
    fields: [{ ...optionalTitle }, { name: 'caption', label: 'Small caption on the right (optional)', type: 'text', optional: true }, { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Ghé studio"', type: 'text', optional: true }],
  },
  audience: {
    name: 'Two large photo cards',
    note: 'Large photos, two per row, each with a title and a short line in small capitals (e.g. "Doanh nghiệp · Công ty · Trường học"). Text with several lines is shown as normal text: start a line with "- " for a bullet, **stars** for bold.',
    values: { label: 'Card', max: 4, textLabel: 'Text (optional): one short line, or several lines / "- " bullets' },
    fields: [{ ...optionalTitle }, { name: 'intro', label: 'Text under the title (optional)', type: 'textarea', optional: true }, { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Ghé studio"', type: 'text', optional: true }],
  },
  steps: {
    name: 'Steps (01, 02, 03, 04)',
    note: 'Numbered steps in a row between two thin rules. The title is shown small, above the steps.',
    fields: [
      optionalTitle,
      {
        name: 'items',
        label: 'Steps: first line is the name, next line is the text. Leave a blank line between steps.',
        type: 'items',
      },
      { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Cách đặt ảnh"', type: 'text', optional: true },
    ],
  },
  studio: {
    name: 'Studio (photo, address and buttons)',
    note: 'A photo on the left; on the right a small label, a large title, a few lines of text, and the Chat Zalo and Call buttons.',
    image: [{ label: 'Studio photo', ratio: '4 / 3', radius: '2px' }],
    fields: [
      { name: 'kicker', label: 'Small label (optional), e.g. "Studio Quận 7"', type: 'text', optional: true },
      { name: 'title', label: 'Title: one line per row, *stars* for italics', type: 'lines' },
      { name: 'text', label: 'Text: address, hotline… one line per row (optional)', type: 'lines', optional: true },
      { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Ghé studio"', type: 'text', optional: true },
    ],
  },
  choices: {
    name: 'Photo cards with a link',
    note: 'Large photos, two per row, each with a small label, a title, a text and a link (e.g. to kinusaigavietnam.com).',
    values: { label: 'Card', max: 4, note: true, noteLabel: 'Small label above the title (optional)', link: true },
    fields: [{ ...optionalTitle }, { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Tư vấn hợp tác"', type: 'text', optional: true }],
  },
  models: {
    name: 'Numbered cards (01, 02…) with a closing card',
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
      { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Tư vấn hợp tác"', type: 'text', optional: true },
    ],
  },
  cta_band: {
    name: 'Band with a link to another site',
    note: 'A dark band with a title, a text, a button to a web address and a Call button. Add a background photo if you like: it is darkened so the text stays readable.',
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
      { name: 'jump', label: 'Button at the top of the page that scrolls here (optional), e.g. "Tư vấn hợp tác"', type: 'text', optional: true },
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
  if (Array.isArray(c.title) && c.title.length) return String(c.title.join(' ')).slice(0, 70);
  if (c.text && typeof c.text === 'string') return c.text.slice(0, 70);
  if (row.type === 'pillars') return `${Array.isArray(c.items) ? c.items.length : 0} points`;
  if (row.type === 'products') return 'Links to the other product lines';
  return 'Empty';
}
