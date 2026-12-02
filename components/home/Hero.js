import Photo from '../Photo';

// Chapter 0: the opening
export default function Hero({ t }) {
  return (
    <section className="hero">
      <div className="blob blob-hero" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="kicker hero-anim" style={{ '--d': '0ms' }}>
            {t.kicker}
          </p>
          <h1 className="hero-title">
            {t.titleLines.map((line, i) => (
              <span key={line} className="hero-anim" style={{ '--d': `${120 + i * 120}ms` }}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-lead hero-anim" style={{ '--d': '380ms' }}>
            {t.text}
          </p>
          <a className="btn btn-primary hero-anim" style={{ '--d': '500ms' }} href="#stories">
            {t.cta}
          </a>
        </div>

        <div className="hero-media hero-anim" style={{ '--d': '200ms' }}>
          <Photo src={t.image} alt={t.imageAlt} crop={t.imageCrop} className="hero-photo" sizes="(max-width: 900px) 100vw, 55vw" preload />
        </div>
      </div>
    </section>
  );
}