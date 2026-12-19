import Photo from '../Photo';
import { ArrowIcon } from '../Icons';

// The opening: a full-width photo with the title over its left side.
// A soft cream wash keeps the text readable on any photo.
export default function Hero({ t }) {
  return (
    <section className="hm-hero">
      <Photo src={t.image} alt={t.imageAlt} crop={t.imageCrop} className="hm-hero-photo" sizes="100vw" preload />
      <div className="container hm-hero-text">
        <h1 className="hm-hero-title">
          {t.titleLines.map((line, i) => (
            <span key={line} className="hero-anim" style={{ '--d': `${i * 120}ms` }}>
              {line}
            </span>
          ))}
        </h1>
        <p className="sb-caps hero-anim" style={{ '--d': '260ms' }}>
          {t.kicker}
        </p>
        <p className="hm-hero-lead hero-anim" style={{ '--d': '360ms' }}>
          {t.text}
        </p>
        <a className="hm-link hero-anim" style={{ '--d': '480ms' }} href="#stories">
          {t.cta} <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
