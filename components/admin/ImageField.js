'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { uploadPhoto } from './upload';

// Choose the photo of a chapter or business: upload a new one, or pick from the library.
export default function ImageField({ value, photos }) {
  const [src, setSrc] = useState(value ?? '');
  const [library, setLibrary] = useState(photos);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const hidden = useRef(null);
  const previous = useRef(src);

  // Tell the form that something changed
  useEffect(() => {
    if (previous.current === src) return;
    previous.current = src;
    hidden.current?.dispatchEvent(new Event('input', { bubbles: true }));
  }, [src]);

  async function onFile(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const photo = await uploadPhoto(file);
      setLibrary((list) => [photo, ...list]);
      setSrc(photo.url);
    } catch (problem) {
      setError(problem.message);
    }
    input.value = '';
    setBusy(false);
  }

  return (
    <div className="admin-image">
      <input ref={hidden} type="hidden" name="image" value={src} />
      <div className="admin-image-preview">
        {src ? <img key={src} src={src} alt="" /> : <span>No photo</span>}
      </div>
      <div className="admin-image-tools">
        <label className={`btn btn-outline btn-small ${busy ? 'is-busy' : ''}`}>
          {busy ? 'Uploading…' : 'Upload a photo'}
          <input type="file" accept="image/*" onChange={onFile} disabled={busy} className="admin-file" />
        </label>
        {src && (
          <button type="button" className="admin-link" onClick={() => setSrc('')}>
            Remove photo
          </button>
        )}
        {library.length > 0 && (
          <details>
            <summary>Choose from the library</summary>
            <div className="admin-photos is-small">
              {library.map((photo) => (
                <button
                  key={photo.name}
                  type="button"
                  aria-label={photo.name}
                  aria-pressed={photo.url === src}
                  onClick={() => setSrc(photo.url)}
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
