import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '../../../components/Photo';
import JournalList from '../../../components/journal/JournalList';
import PostCard from '../../../components/journal/PostCard';
import { ArrowIcon } from '../../../components/Icons';
import { ui } from '../../../lib/content';
import { getHome } from '../../../lib/home-data';
import { isLocale, localePath } from '../../../lib/i18n';
import { getPosts, pickFeatured } from '../../../lib/journal';
import { pageMetadata } from '../../../lib/seo';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { journal } = await getHome(lang);
  return pageMetadata({
    lang,
    path: '/journal',
    title: `Journal | Animot ${lang === 'vi' ? 'Việt Nam' : 'Vietnam'}`,
    description: journal.intro,
  });
}

export default async function JournalPage({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const [{ journal: chapter }, { posts, businesses }] = await Promise.all([getHome(lang), getPosts(lang)]);
  const t = ui[lang].journal;
  const { featured } = pickFeatured(posts);
  const rest = posts.filter((p) => p !== featured);

  return (
    <div className="journal-page">
      <header className="story-hero journal-hero">
        <div className="blob blob-story" aria-hidden="true" />
        <div className="container story-hero-text">
          <p className="kicker hero-anim">{chapter.label}</p>
          <h1 className="story-title hero-anim" style={{ '--d': '100ms' }}>
            {chapter.title}
          </h1>
          <p className="story-lead hero-anim" style={{ '--d': '200ms' }}>
            {chapter.intro}
          </p>
        </div>
      </header>

      <div className="container journal-page-body">
        {!featured && <p className="journal-empty">{t.empty}</p>}

        {featured && (
          <Link href={localePath(lang, `/journal/${featured.slug}`)} className="journal-featured hero-anim" style={{ '--d': '250ms' }}>
            <Photo src={featured.image} alt={featured.title} crop={featured.imageCrop} className="featured-photo" sizes="(max-width: 900px) 100vw, 60vw" preload />
            <div className="featured-panel no-thumb">
              <div className="featured-text">
                <p className="kicker kicker-light">
                  {featured.kicker}
                  {featured.dateText && ` · ${featured.dateText}`}
                </p>
                <h2>{featured.title}</h2>
                {featured.excerpt && <p>{featured.excerpt}</p>}
                <span className="text-link">
                  {chapter.readMore} <ArrowIcon />
                </span>
              </div>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <JournalList
            filters={businesses}
            postBusinesses={rest.map((p) => p.business?.slug ?? '')}
            allLabel={t.all}
            label={t.filter}
          >
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} lang={lang} readMore={chapter.readMore} />
            ))}
          </JournalList>
        )}
      </div>
    </div>
  );
}
