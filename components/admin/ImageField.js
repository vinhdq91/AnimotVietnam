'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { hasPhoto, isCutout, readCrop } from '../../lib/crop';
import CropEditor from './CropEditor';
import { uploadPhoto } from './upload';

// Choose the photo of a chapter or business (upload a new one, or pick from the library),
// then frame it in the shapes it has on the website.
export default function ImageField({ value, crop: savedCrop, photos, shapes, cutoutShapes, name = 'image', cropName = 'crop' }) {
  const [src, setSrc] = useState(hasPhoto(value) ? value : '');
  const [crop, setCrop] = useState(readCrop(savedCrop));
  const [library, setLibrary] = useState(photos);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const hidden = useRef(null);
  const previous = useRef({ src, crop });

  // Tell the form that something changed
  useEffect(() => {
    if (previous.current.src === src && previous.current.crop === crop) return;
    previous.current = { src, crop };
    hidden.current?.dispatchEvent(new Event('input', { bubbles: true }));
  }, [src, crop]);

  function choose(url) {
    setSrc(url);
    setCrop(null); // a new photo starts centred
  }

  async function onFile(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const photo = await uploadPhoto(file);
      setLibrary((list) => [photo, ...list]);
      choose(photo.url);
    } catch (problem) {
      setError(problem.message);
    }
    input.value = '';
    setBusy(false);
  }

  return (
    <div className="admin-image">
      <input ref={hidden} type="hidden" name={name} value={src} />
      {shapes && <input type="hidden" name={cropName} value={crop ? JSON.stringify(crop) : ''} />}

      {src && !shapes ? (
        <div className="admin-image-preview">
          <img src={src} alt="" />
        </div>
      ) : src ? (
        <CropEditor src={src} crop={crop} onChange={(next) => setCrop(readCrop(next))} shapes={isCutout(src) && cutoutShapes ? cutoutShapes : shapes} />
      ) : (
        <div className="admin-image-preview">
          <span>No photo</span>
        </div>
      )}

      <div className="admin-image-tools">
        <label className={`btn btn-outline btn-small ${busy ? 'is-busy' : ''}`}>
          {busy ? 'Uploading…' : src ? 'Upload another photo' : 'Upload a photo'}
          <input type="file" accept="image/*" onChange={onFile} disabled={busy} className="admin-file" />
        </label>
        {src && (
          <button type="button" className="admin-link" onClick={() => choose('')}>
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
                  onClick={() => choose(photo.url)}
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
