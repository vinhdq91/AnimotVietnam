import Link from 'next/link';
import Photo from '../Photo';
import { ArrowIcon } from '../Icons';
import { localePath } from '../../lib/i18n';

// Chapter 2: the businesses. The first one in the Admin order is shown large
// (photo and panel side by side); the others follow as arch cards.
export default function OurStories({ t, lang }) {
  const [lead, ...others] = t.items;

  return (
    <section className="section stories" id="stories">
      <div className="blob blob-stories" aria-hidden="true" />
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker">{t.label}</p>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-intro">{t.intro}</p>
        </header>

        {lead && (
          <Link href={localePath(lang, `/stories/${lead.slug}`)} className={`story-lead-card reveal story-${lead.color}`}>
            <Photo
              src={lead.image}
              alt={lead.title}
              crop={lead.imageCrop}
              className="story-lead-photo"
              sizes="(max-width: 760px) 100vw, 60vw"
            />
            <div className="story-panel story-lead-panel">
              <span className="story-number" aria-hidden="true">
                01
              </span>
              <h3>{lead.title}</h3>
              <p>{lead.text}</p>
              <span className="story-lead-button">
                {t.linkLabel} <ArrowIcon />
              </span>
            </div>
          </Link>
        )}

        {others.length > 0 && (
          <div className={`story-grid story-grid-${Math.min(others.length, 3)}`}>
            {others.map((item, i) => (
              <Link
                key={item.slug}
                href={localePath(lang, `/stories/${item.slug}`)}
                className={`story-card reveal story-${item.color} ${i % 2 ? 'arch-right' : 'arch-left'}`}
              >
                <Photo
                  src={item.image}
                  alt={item.title}
                  crop={item.imageCrop}
                  className="story-photo"
                  sizes="(max-width: 600px) 100vw, 33vw"
                />
                <div className="story-panel">
                  <span className="story-number" aria-hidden="true">
                    {String(i + 2).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="text-link">
                    {t.linkLabel} <ArrowIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
