'use client';

import { useEffect, useRef, useState } from 'react';
import ImageField from './ImageField';

// The values of a "Values" block: each with a picture, and a title + text in both languages.
// Also used for the "Ba Phải" points: no picture, plus a small note under the text.
// Field names: values.<i>.image, values.<i>.title_vi, .text_vi, .note_vi, .title_en, .text_en, .note_en
export default function ValuesField({
  items,
  photos,
  label = 'Value',
  pictures = true,
  note = false,
  noteLabel = 'Small note (optional)',
  link = false,
  max = 12,
  showText = true,
  textLabel = 'Text',
}) {
  const empty = { image: '', title_vi: '', text_vi: '', note_vi: '', link_vi: '', url_vi: '', title_en: '', text_en: '', note_en: '', link_en: '', url_en: '' };
  const [rows, setRows] = useState(() => items.map((item, i) => ({ ...empty, ...item, key: `saved-${i}` })));
  const newRow = () => ({ ...empty, key: crypto.randomUUID() }); // only called from a click
  const marker = useRef(null);
  const first = useRef(true);

  // Tell the form that something changed (adding, removing, moving)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    marker.current?.dispatchEvent(new Event('input', { bubbles: true }));
  }, [rows.length, rows.map((r) => r.key).join()]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (index, step) =>
    setRows((list) => {
      const to = index + step;
      if (to < 0 || to >= list.length) return list;
      const copy = [...list];
      [copy[index], copy[to]] = [copy[to], copy[index]];
      return copy;
    });

  // Keep typed text when rows move: read the current values from the form before moving
  const sync = (event) => {
    const form = event.currentTarget.form;
    setRows((list) =>
      list.map((row, i) => {
        const read = (name) => form.elements.namedItem(`values.${i}.${name}`)?.value ?? row[name];
        const names = Object.keys(empty);
        return { ...row, ...Object.fromEntries(names.map((name) => [name, read(name)])) };
      }),
    );
  };

  return (
    <div className="admin-values">
      <input ref={marker} type="hidden" name="values-count" value={rows.length} />
      <h2>
        {label}s ({rows.length})
      </h2>
      <p className="admin-muted">
        {!pictures
          ? 'Each point shows its number (I, II, III…), title, text and an optional small note.'
          : label === 'Value'
            ? 'Each value shows its number, picture, title and text. The pictures switch sides from one value to the next.'
            : `Each ${label.toLowerCase()} has a picture and a title${showText ? ' and a short text' : ''}.`}
      </p>

      <ol className="admin-values-list">
        {rows.map((row, i) => (
          <li key={row.key} className="admin-value">
            <div className="admin-value-head">
              <strong>
                {label} {i + 1}
              </strong>
              <div className="admin-block-tools">
                <button type="button" aria-label="Move up" disabled={i === 0} onClick={(e) => { sync(e); move(i, -1); }}>
                  ↑
                </button>
                <button type="button" aria-label="Move down" disabled={i === rows.length - 1} onClick={(e) => { sync(e); move(i, 1); }}>
                  ↓
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    if (!window.confirm(`Remove ${label.toLowerCase()} ${i + 1}?`)) return;
                    sync(e);
                    setRows((list) => list.filter((r) => r.key !== row.key));
                  }}
                >
                  Remove
                </button>
              </div>
            </div>

            {pictures && <ImageField value={row.image} photos={photos} name={`values.${i}.image`} />}

            <div className="admin-languages">
              {[
                ['vi', 'Tiếng Việt'],
                ['en', 'English'],
              ].map(([code, name]) => (
                <fieldset key={code} lang={code}>
                  <legend>{name}</legend>
                  <label className="admin-field">
                    <span>Title</span>
                    <input name={`values.${i}.title_${code}`} defaultValue={row[`title_${code}`]} required />
                  </label>
                  {showText && (
                    <label className="admin-field">
                      <span>{textLabel}</span>
                      <textarea name={`values.${i}.text_${code}`} defaultValue={row[`text_${code}`]} rows={3} />
                    </label>
                  )}
                  {note && (
                    <label className="admin-field">
                      <span>{noteLabel}</span>
                      <input name={`values.${i}.note_${code}`} defaultValue={row[`note_${code}`]} />
                    </label>
                  )}
                  {link && (
                    <>
                      <label className="admin-field">
                        <span>Link text (optional)</span>
                        <input name={`values.${i}.link_${code}`} defaultValue={row[`link_${code}`]} />
                      </label>
                      <label className="admin-field">
                        <span>Link address (https://…)</span>
                        <input name={`values.${i}.url_${code}`} type="url" defaultValue={row[`url_${code}`]} />
                      </label>
                    </>
                  )}
                </fieldset>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <button
        type="button"
        className="btn btn-outline btn-small"
        disabled={rows.length >= max}
        onClick={(e) => {
          sync(e);
          setRows((list) => [...list, newRow()]);
        }}
      >
        Add a {label.toLowerCase()}
      </button>
    </div>
  );
}
