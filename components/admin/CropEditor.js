'use client';

/* eslint-disable @next/next/no-img-element */
import { useRef } from 'react';
import { cropStyle, defaultCrop, isCutout, MAX_SIZE, MAX_ZOOM } from '../../lib/crop';

// Drag the photo (or use the sliders) to choose what stays in view.
// The previews use the same shapes as the website.
export default function CropEditor({ src, crop, onChange, shapes }) {
  const value = crop ?? defaultCrop;
  const drag = useRef(null);
  const size = value.size ?? 1;
  const canCrop = shapes.some((shape) => !shape.whole);

  const update = (patch) => onChange({ ...value, ...patch });

  function onPointerDown(event) {
    const frame = event.currentTarget;
    const img = frame.querySelector('img');
    if (!img?.naturalWidth) return;
    frame.setPointerCapture(event.pointerId);
    // How far the photo sticks out of the frame, to move it exactly with the pointer
    const box = frame.getBoundingClientRect();
    const cover = Math.max(box.width / img.naturalWidth, box.height / img.naturalHeight) * value.zoom;
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      from: value,
      spanX: Math.max(img.naturalWidth * cover - box.width, box.width * 0.25),
      spanY: Math.max(img.naturalHeight * cover - box.height, box.height * 0.25),
    };
  }

  function onPointerMove(event) {
    const d = drag.current;
    if (!d) return;
    const clamp = (n) => Math.min(100, Math.max(0, Math.round(n * 10) / 10));
    onChange({
      ...d.from,
      x: clamp(d.from.x - ((event.clientX - d.startX) / d.spanX) * 100),
      y: clamp(d.from.y - ((event.clientY - d.startY) / d.spanY) * 100),
    });
  }

  const stop = () => {
    drag.current = null;
  };

  return (
    <div className="admin-crop">
      <div className="admin-crop-frames" data-count={shapes.length}>
        {shapes.map((shape) => (
          <figure key={shape.label}>
            <div
              className={`admin-crop-frame ${isCutout(src) ? 'is-cutout' : ''} ${shape.whole ? 'is-whole' : ''}`}
              style={{ aspectRatio: shape.ratio, borderRadius: shape.radius }}
              onPointerDown={shape.whole ? undefined : onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={stop}
              onPointerCancel={stop}
            >
              <img src={src} alt="" draggable={false} style={shape.whole ? { scale: String(size / MAX_SIZE) } : cropStyle(value)} />
            </div>
            <figcaption>{shape.label}</figcaption>
          </figure>
        ))}
      </div>

      <div className="admin-crop-controls">
        {shapes.some((shape) => shape.whole) && (
          <label className="admin-range">
            <span>Size on the product page: {Math.round(size * 100)}%</span>
            <input type="range" min="1" max={MAX_SIZE} step="0.1" value={size} onChange={(e) => update({ size: Number(e.target.value) })} />
          </label>
        )}
        {canCrop && (
          <>
            <p className="admin-muted">
              {shapes.some((shape) => shape.whole)
                ? 'For the homepage box: '
                : shapes.length > 1
                  ? 'These are the shapes on the website. '
                  : 'This is the shape on the website. '}
              Drag the photo to choose what stays in view.
            </p>
            <label className="admin-range">
              <span>{shapes.some((shape) => shape.whole) ? 'Zoom in the homepage box' : 'Zoom'}</span>
              <input type="range" min="1" max={MAX_ZOOM} step="0.05" value={value.zoom} onChange={(e) => update({ zoom: Number(e.target.value) })} />
            </label>
            <details>
              <summary>Move with sliders instead</summary>
              <label className="admin-range">
                <span>Left · right</span>
                <input type="range" min="0" max="100" step="1" value={value.x} onChange={(e) => update({ x: Number(e.target.value) })} />
              </label>
              <label className="admin-range">
                <span>Top · bottom</span>
                <input type="range" min="0" max="100" step="1" value={value.y} onChange={(e) => update({ y: Number(e.target.value) })} />
              </label>
            </details>
            <button type="button" className="admin-link" onClick={() => update(defaultCrop)}>
              Centre the photo
            </button>
          </>
        )}
      </div>
    </div>
  );
}
