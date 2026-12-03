import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '../../../../components/Photo';
import PostCard from '../../../../components/journal/PostCard';
import StoryBlock from '../../../../components/story/StoryBlock';
import { ArrowIcon } from '../../../../components/Icons';
import { ui } from '../../../../lib/content';
import { getHome } from '../../../../lib/home-data';
import { isLocale, localePath } from '../../../../lib/i18n';
import { getPost, getPostSlugs } from '../../../../lib/journal';
import { pageMetadata } from '../../../../lib/seo';

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const data = await getPost(lang, slug);
  if (!data) return {};
  const { post } = data;
  const meta = pageMetadata({
    lang,
    path: `/journal/${slug}`,
    title: `${post.title} | Animot ${lang === 'vi' ? 'Việt Nam' : 'Vietnam'}`,
    description: post.excerpt,
    image: post.image,
  });
  meta.openGraph.type = 'article';
  if (post.date) meta.openGraph.publishedTime = post.date;
  return meta;
}

export default async function PostPage({ params }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const [data, { journal: chapter }] = await Promise.all([getPost(lang, slug), getHome(lang)]);
  if (!data) notFound();

  const t = { ...ui[lang].story, ...ui[lang].journal };
  const { post, blocks, more } = data;
  const color = post.business?.color ?? 'terracotta';
  let photoBlocks = 0;

  return (
    <article className={`story-page post-page story-color-${color}`}>
      <header className="story-hero">
        <div className="blob blob-story" aria-hidden="true" />
        <div className="container story-hero-text">
          <Link href={localePath(lang, '/journal')} className="story-back hero-anim">
            ← {t.back}
          </Link>
          <p className="kicker hero-anim" style={{ '--d': '80ms' }}>
            {post.kicker}
            {post.dateText && (
              <>
                {' · '}
                <time dateTime={post.date}>{post.dateText}</time>
              </>
            )}
          </p>
          <h1 className="story-title post-title hero-anim" style={{ '--d': '160ms' }}>
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="story-lead hero-anim" style={{ '--d': '260ms' }}>
              {post.excerpt}
            </p>
          )}
        </div>
        {post.image && (
          <div className="container hero-anim" style={{ '--d': '200ms' }}>
            <Photo src={post.image} alt={post.title} crop={post.imageCrop} className="post-hero-photo" sizes="(max-width: 1200px) 100vw, 1200px" preload />
          </div>
        )}
      </header>

      <div className="story-blocks">
        {blocks.map((block) => (
          <StoryBlock
            key={block.id}
            block={block}
            lang={lang}
            t={t}
            business={{ title: post.title }}
            flip={block.type === 'photo_text' && photoBlocks++ % 2 === 1}
          />
        ))}
      </div>

      {post.business && (
        <section className="sb post-related">
          <div className="container">
            <Link href={localePath(lang, `/stories/${post.business.slug}`)} className="post-related-card reveal">
              <Photo src={post.business.image} alt={post.business.title} crop={post.business.imageCrop} className="post-related-photo" sizes="240px" />
              <div>
                <p className="kicker">{t.related}</p>
                <h2>{post.business.title}</h2>
                <p>{post.business.short}</p>
                <span className="text-link">
                  {t.read} <ArrowIcon />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="section other-stories">
          <div className="container">
            <h2 className="section-title">{t.more}</h2>
            <div className="journal-grid">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} lang={lang} readMore={chapter.readMore} showExcerpt={false} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
