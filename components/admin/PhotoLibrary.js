'use client';

/* eslint-disable @next/next/no-img-element */
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deletePhoto } from '../../app/admin/actions';
import { uploadPhoto } from './upload';

export default function PhotoLibrary({ photos }) {
  const router = useRouter();
  const [message, setMessage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, startDelete] = useTransition();

  async function onFiles(event) {
    const input = event.target;
    const files = [...input.files];
    if (!files.length) return;
    setUploading(true);
    setMessage(null);
    const problems = [];
    for (const file of files) {
      try {
        await uploadPhoto(file);
      } catch (error) {
        problems.push(`${file.name}: ${error.message}`);
      }
    }
    input.value = '';
    setUploading(false);
    setMessage(problems.length ? { ok: false, message: problems.join(' ') } : { ok: true, message: 'Uploaded.' });
    router.refresh();
  }

  function onDelete(photo) {
    if (!window.confirm(`Delete ${photo.name}? This cannot be undone.`)) return;
    startDelete(async () => {
      try {
        setMessage(await deletePhoto(photo.name));
      } catch (error) {
        if (String(error?.digest).startsWith('NEXT_')) throw error;
        setMessage({ ok: false, message: 'Not deleted. Check your connection and try again.' });
      }
    });
  }

  return (
    <>
      <p className="admin-muted">Photos are made smaller automatically. Photos used on the website cannot be deleted.</p>
      <label className={`btn btn-primary btn-small ${uploading ? 'is-busy' : ''}`}>
        {uploading ? 'Uploading…' : 'Upload photos'}
        <input type="file" accept="image/*" multiple onChange={onFiles} disabled={uploading} className="admin-file" />
      </label>
      <p className={`admin-message ${message?.ok ? 'is-ok' : 'is-error'}`} role="status">
        {message?.message}
      </p>

      {photos.length === 0 && <p>No photos yet.</p>}
      <div className="admin-photos">
        {photos.map((photo) => (
          <figure key={photo.name}>
            <img src={photo.url} alt="" loading="lazy" />
            <figcaption>
              <span title={photo.name}>{photo.name}</span>
              {photo.used ? (
                <span className="admin-tag">In use</span>
              ) : (
                <button type="button" className="admin-link" disabled={deleting} onClick={() => onDelete(photo)}>
                  Delete
                </button>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
