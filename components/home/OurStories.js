import Link from 'next/link';
import Photo from '../Photo';
import { ArrowIcon } from '../Icons';
import { localePath } from '../../lib/i18n';

// Chapter 2: the 4 businesses, as arch cards (like "The Collections" in the reference)
export default function OurStories({ t, lang }) {
  return (
    <section className="section stories" id="stories">
      <div className="blob blob-stories" aria-hidden="true" />
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker">{t.label}</p>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-intro">{t.intro}</p>
        </header>

        <div className="story-grid">
          {t.items.map((item, i) => (
            <Link
              key={item.slug}
              href={localePath(lang, `/stories/${item.slug}`)}
              className={`story-card reveal story-${item.color} ${i % 2 ? 'arch-right' : 'arch-left'}`}
            >
              <Photo src={item.image} alt={item.title} crop={item.imageCrop} className="story-photo" sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" />
              <div className="story-panel">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="text-link">
                  {t.linkLabel} <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}