import Link from 'next/link';
import Photo from '../Photo';
import { ArrowIcon } from '../Icons';

// Chapter 3: Journal (the emphasized section). One featured story + 3 cards.
export default function JournalSection({ t, lang }) {
  const f = t.featured;

  return (
    <section className="section journal" id="journal">
      <div className="blob blob-journal" aria-hidden="true" />
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker">{t.label}</p>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-intro">{t.intro}</p>
        </header>

        <Link href={`/${lang}/journal/${f.slug}`} className="journal-featured reveal">
          <Photo src={f.image} alt={f.imageAlt} className="featured-photo" sizes="(max-width: 900px) 100vw, 60vw" />
          <div className="featured-panel">
            <Photo src={f.thumb} alt={f.thumbAlt} className="featured-thumb" sizes="160px" />
            <div className="featured-text">
              <p className="kicker kicker-light">{f.kicker}</p>
              <h3>{f.title}</h3>
              <p>{f.excerpt}</p>
              <span className="text-link">
                {t.readMore} <ArrowIcon />
              </span>
            </div>
          </div>
        </Link>

        <div className="journal-grid">
          {t.posts.map((post) => (
            <Link key={post.slug} href={`/${lang}/journal/${post.slug}`} className="journal-card reveal">
              <Photo src={post.image} alt={post.imageAlt} className="journal-photo" sizes="(max-width: 900px) 100vw, 33vw" />
              <p className="kicker">{post.kicker}</p>
              <h3>{post.title}</h3>
              <span className="text-link">
                {t.readMore} <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>

        <div className="journal-all reveal">
          <Link href={`/${lang}/journal`} className="btn btn-outline">
            {t.allLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}