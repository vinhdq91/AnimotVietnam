'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cropStyle, isCutout } from '../lib/crop';

// A photo that fills its box. If the file is missing, a soft placeholder shows instead,
// so the page still looks right before the real photos are added.
// The parent decides the size and shape (see .photo in globals.css).
// `crop` (set in Admin) decides which part of the photo stays in view.
export default function Photo({ src, alt = '', className = '', sizes = '100vw', preload = false, crop = null }) {
  const [failed, setFailed] = useState(!src);
  const imgRef = useRef(null);

  // Catch images that failed before React was ready
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={`photo ${isCutout(src) ? 'is-cutout' : ''} ${className}`}>
      {failed ? (
        <div className="photo-placeholder" role="img" aria-label={alt}>
          <span>{alt}</span>
        </div>
      ) : (
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          style={cropStyle(crop)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
