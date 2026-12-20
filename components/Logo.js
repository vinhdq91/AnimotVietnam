'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Shows the logo file. Without a file, shows the name as text, with the icon on its left if given.
export default function Logo({ href, src, icon, name = 'Animot', tagline = 'Việt Nam', className = '' }) {
  const [failed, setFailed] = useState(!src);
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <Link href={href} className={`logo ${className}`} aria-label={`${name} ${tagline}`}>
      {failed ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {icon && <img className="logo-icon" src={icon} alt="" width="46" height="46" />}
          <span className="logo-text">
            <span className="logo-name">{name}</span>
            <span className="logo-tagline">{tagline}</span>
          </span>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={imgRef} src={src} alt={`${name} ${tagline}`} onError={() => setFailed(true)} />
      )}
    </Link>
  );
}