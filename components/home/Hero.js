import Image from 'next/image';
import { ArrowIcon } from '../Icons';

// The opening: big title on the gradient, with one product floating on the right.
// The photo from Admin is shown whole, so a product cut out of its background (PNG) looks best.
// Without a photo, the gold drum is shown.
export default function Hero({ t }) {
  return (
    <section className="hm-hero sky">
      <div className="container hm-hero-inner">
        <div>
          <p className="sb-caps hero-anim" style={{ '--d': '0ms' }}>
            {t.kicker}
          </p>
          <h1 className="hm-hero-title">
            {t.titleLines.map((line, i) => (
              <span key={line} className="hero-anim" style={{ '--d': `${100 + i * 120}ms` }}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hm-hero-lead hero-anim" style={{ '--d': '340ms' }}>
            {t.text}
          </p>
          <a className="btn btn-primary hero-anim" style={{ '--d': '440ms' }} href="#stories">
            {t.cta} <ArrowIcon />
          </a>
        </div>
        <div className="hm-hero-product hero-anim" style={{ '--d': '260ms' }}>
          <Image
            src={t.image || '/images/gold-drum.webp'}
            alt={t.image ? t.imageAlt : ''}
            width={640}
            height={795}
            sizes="(max-width: 760px) 72vw, 430px"
            preload
          />
        </div>
      </div>
    </section>
  );
}
