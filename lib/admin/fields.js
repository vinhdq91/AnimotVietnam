// What can be edited in each homepage chapter.
// Types: text (one line) · textarea · lines (one per line) · paragraphs (blank line between) · steps (4 titles + texts)

const title = { name: 'title', label: 'Title', type: 'text' };
const intro = { name: 'intro', label: 'Introduction', type: 'textarea' };
const imageAlt = { name: 'imageAlt', label: 'What the photo shows (for Google and blind visitors)', type: 'text' };

export const chapters = [
  {
    key: 'hero',
    name: 'Top of the homepage',
    image: true, // shown whole, so there is nothing to frame
    note: 'Photo: best is one product cut out of its background (PNG without background, about 1,200 px). Without a photo, the gold drum is shown.',
    fields: [
      { name: 'kicker', label: 'Small text above the title', type: 'text' },
      { name: 'titleLines', label: 'Big title (one line of title per line, the last one is yellow)', type: 'lines' },
      { name: 'text', label: 'Text', type: 'textarea' },
      { name: 'cta', label: 'Button', type: 'text' },
      imageAlt,
    ],
  },
  {
    key: 'stories',
    name: 'Titles above the four products',
    note: 'The products themselves are edited under Products.',
    fields: [title, intro, { name: 'linkLabel', label: 'Link in the big box', type: 'text' }],
  },
  {
    key: 'journal',
    name: 'Journal section',
    hidden: true, // not on the homepage for now
    note: 'This section is hidden on the homepage for now. The Journal page itself still works.',
    fields: [
      title,
      intro,
      { name: 'readMore', label: 'Link on each post', type: 'text' },
      { name: 'allLabel', label: 'Button', type: 'text' },
    ],
  },
  { key: 'process', name: 'How we work', fields: [title, { name: 'steps', label: 'Steps', type: 'steps', count: 4 }] },
  {
    key: 'invitation',
    name: 'Contact box',
    fields: [
      title,
      { name: 'text', label: 'Text', type: 'textarea' },
      { name: 'zalo', label: 'Zalo button', type: 'text' },
      { name: 'messenger', label: 'Messenger button', type: 'text' },
      { name: 'call', label: 'Call link', type: 'text' },
    ],
  },
  {
    key: 'meta',
    name: 'Google and link sharing',
    note: 'Shown in Google results and when the link is shared.',
    fields: [title, { name: 'description', label: 'Description', type: 'textarea' }],
  },
];

export const languages = [
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'en', name: 'English' },
];

export const colors = ['plum', 'terracotta', 'navy', 'mustard'];

export function getChapter(key) {
  return chapters.find((chapter) => chapter.key === key);
}

const clean = (value) => (typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim().slice(0, 5000) : '');

// Saved value -> text shown in the form
export function toFormText(field, value) {
  if (field.type === 'lines') return Array.isArray(value) ? value.join('\n') : '';
  if (field.type === 'paragraphs') return Array.isArray(value) ? value.join('\n\n') : '';
  if (field.type === 'items') {
    return Array.isArray(value) ? value.map((item) => [item?.title, item?.text].filter(Boolean).join('\n')).join('\n\n') : '';
  }
  return typeof value === 'string' ? value : '';
}

// Form -> value to save. Returns { content } or { missing: 'field name' }
export function readContent(chapter, lang, formData) {
  const content = {};

  for (const field of chapter.fields) {
    const name = `${lang}.${field.name}`;

    if (field.type === 'steps') {
      const steps = Array.from({ length: field.count }, (_, i) => ({
        title: clean(formData.get(`${name}.${i}.title`)),
        text: clean(formData.get(`${name}.${i}.text`)),
      }));
      if (steps.some((step) => !step.title || !step.text)) return { missing: field.label };
      content[field.name] = steps;
      continue;
    }

    const text = clean(formData.get(name));
    if (!text && field.optional) {
      content[field.name] = ['lines', 'paragraphs', 'items'].includes(field.type) ? [] : '';
      continue;
    }
    if (!text) return { missing: field.label };

    if (field.type === 'lines') content[field.name] = text.split('\n').map((s) => s.trim()).filter(Boolean);
    else if (field.type === 'paragraphs') content[field.name] = text.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    else if (field.type === 'items') {
      content[field.name] = text
        .split(/\n\s*\n/)
        .map((chunk) => {
          const [first, ...rest] = chunk.split('\n');
          return { title: first.trim(), text: rest.join(' ').trim() };
        })
        .filter((item) => item.title);
    }
    else content[field.name] = text;
  }

  return { content };
}

export { clean };
