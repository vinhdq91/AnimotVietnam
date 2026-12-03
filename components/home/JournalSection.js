import Link from 'next/link';
import Photo from '../Photo';
import PostCard from '../journal/PostCard';
import { ArrowIcon } from '../Icons';
import { localePath } from '../../lib/i18n';

// Chapter 3: Journal (the emphasized section). The featured post + the next 3.
// Texts come from the homepage chapter; posts from the Journal (lib/journal.js).
export default function JournalSection({ t, lang, featured, posts }) {
  return (
    <section className="section journal" id="journal">
      <div className="blob blob-journal" aria-hidden="true" />
      <div className="container">
        <header className="section-head reveal">
          <p className="kicker">{t.label}</p>
          <h2 className="section-title">{t.title}</h2>
          <p className="section-intro">{t.intro}</p>
        </header>

        {featured && (
          <Link href={localePath(lang, `/journal/${featured.slug}`)} className="journal-featured reveal">
            <Photo
              src={featured.image}
              alt={featured.title}
              crop={featured.imageCrop}
              className="featured-photo"
              sizes="(max-width: 900px) 100vw, 60vw"
            />
            <div className={`featured-panel ${featured.thumb ? '' : 'no-thumb'}`}>
              {featured.thumb && <Photo src={featured.thumb} alt="" className="featured-thumb" sizes="160px" />}
              <div className="featured-text">
                <p className="kicker kicker-light">{featured.kicker}</p>
                <h3>{featured.title}</h3>
                {featured.excerpt && <p>{featured.excerpt}</p>}
                <span className="text-link">
                  {t.readMore} <ArrowIcon />
                </span>
              </div>
            </div>
          </Link>
        )}

        {posts.length > 0 && (
          <div className="journal-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} lang={lang} readMore={t.readMore} showExcerpt={false} />
            ))}
          </div>
        )}

        <div className="journal-all reveal">
          <Link href={localePath(lang, '/journal')} className="btn btn-outline">
            {t.allLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
