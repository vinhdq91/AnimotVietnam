import Image from 'next/image';
import Link from 'next/link';
import Photo from '../Photo';
import { ArrowIcon } from '../Icons';
import { localePath } from '../../lib/i18n';

// The businesses. The first one in the Admin order is the big box
// (text beside a photo); the others follow as three photo cards.
// `principle` ("Nguyên tắc 3 Phải") replaces the photo when Brand Gifts is the big box.
export default function OurStories({ t, lang }) {
  const [lead, ...others] = t.items;
  const { principle } = t;

  return (
    <section className="hm-stories" id="stories">
      <div className="container">
        <header className="hm-head reveal">
          <h2 className="sb-caps">{t.title}</h2>
          <p>{t.intro}</p>
        </header>

        {lead && (
          <Link href={localePath(lang, `/stories/${lead.slug}`)} className="hm-lead reveal">
            <div className="hm-lead-text">
              <h3>{lead.title}</h3>
              <p>{lead.text}</p>
              {principle && (
                <ul className="hm-lead-musts">
                  {principle.items.map(([start, accent]) => (
                    <li key={accent}>
                      {start} <span className="is-yellow">{accent}</span>
                    </li>
                  ))}
                </ul>
              )}
              <span className="hm-link">
                {t.linkLabel} <ArrowIcon />
              </span>
            </div>
            {principle ? (
              <div className="hm-number">
                <span className="hm-number-digit" aria-hidden="true">
                  {principle.items.length}
                </span>
                <span className="hm-number-word" aria-hidden="true">
                  {principle.before}
                </span>
                <span className="hm-number-word is-after" aria-hidden="true">
                  {principle.after}
                </span>
                <Image src="/images/gold-lotus.webp" alt="" width={860} height={500} sizes="(max-width: 760px) 430px, 570px" />
              </div>
            ) : (
              <Photo
                src={lead.image}
                alt={lead.title}
                crop={lead.imageCrop}
                className="hm-lead-photo"
                sizes="(max-width: 760px) 100vw, 640px"
              />
            )}
          </Link>
        )}

        {others.length > 0 && (
          <div className="hm-cards" data-count={Math.min(others.length, 3)}>
            {others.map((item) => (
              <Link key={item.slug} href={localePath(lang, `/stories/${item.slug}`)} className="hm-card reveal">
                <Photo
                  src={item.image}
                  alt={item.title}
                  crop={item.imageCrop}
                  className="hm-card-photo"
                  sizes="(max-width: 760px) 100vw, 380px"
                />
                <h3>{item.title}</h3>
                <div className="hm-card-foot">
                  <p>{item.text}</p>
                  <ArrowIcon />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
