'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { uploadPhoto } from './upload';

// Photos of a gallery block: upload or pick from the library, change the order, remove.
export default function GalleryField({ value, photos }) {
  const [items, setItems] = useState(Array.isArray(value) ? value : []);
  const [library, setLibrary] = useState(photos);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const marker = useRef(null);
  const first = useRef(true);

  // Tell the form that something changed
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    marker.current?.dispatchEvent(new Event('input', { bubbles: true }));
  }, [items]);

  const toggle = (url) => setItems((list) => (list.includes(url) ? list.filter((u) => u !== url) : [...list, url]));
  const move = (index, step) =>
    setItems((list) => {
      const next = [...list];
      const to = index + step;
      if (to < 0 || to >= next.length) return list;
      [next[index], next[to]] = [next[to], next[index]];
      return next;
    });

  async function onFiles(event) {
    const input = event.target;
    const files = [...input.files];
    if (!files.length) return;
    setBusy(true);
    setError('');
    const problems = [];
    for (const file of files) {
      try {
        const photo = await uploadPhoto(file);
        setLibrary((list) => [photo, ...list]);
        setItems((list) => [...list, photo.url]);
      } catch (problem) {
        problems.push(`${file.name}: ${problem.message}`);
      }
    }
    input.value = '';
    setBusy(false);
    setError(problems.join(' '));
  }

  return (
    <div className="admin-gallery">
      <input ref={marker} type="hidden" name="gallery-changed" value={items.length} />
      {items.map((url) => (
        <input key={url} type="hidden" name="gallery" value={url} />
      ))}

      <h2>Photos ({items.length})</h2>
      {items.length === 0 && <p className="admin-muted">No photos yet.</p>}
      <ol className="admin-gallery-list">
        {items.map((url, i) => (
          <li key={url}>
            <img src={url} alt="" />
            <div className="admin-gallery-tools">
              <button type="button" aria-label="Move left" disabled={i === 0} onClick={() => move(i, -1)}>
                ←
              </button>
              <button type="button" aria-label="Move right" disabled={i === items.length - 1} onClick={() => move(i, 1)}>
                →
              </button>
              <button type="button" className="admin-link" onClick={() => toggle(url)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ol>

      <div className="admin-image-tools">
        <label className={`btn btn-outline btn-small ${busy ? 'is-busy' : ''}`}>
          {busy ? 'Uploading…' : 'Upload photos'}
          <input type="file" accept="image/*" multiple onChange={onFiles} disabled={busy} className="admin-file" />
        </label>
        {library.length > 0 && (
          <details>
            <summary>Add from the library</summary>
            <div className="admin-photos is-small">
              {library.map((photo) => (
                <button
                  key={photo.name}
                  type="button"
                  aria-label={photo.name}
                  aria-pressed={items.includes(photo.url)}
                  onClick={() => toggle(photo.url)}
                >
                  <img src={photo.url} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </details>
        )}
        <p className="admin-message is-error" role="alert">
          {error}
        </p>
      </div>
    </div>
  );
}
