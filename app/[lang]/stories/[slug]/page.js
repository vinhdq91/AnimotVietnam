import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '../../../../components/Photo';
import StoryBlock from '../../../../components/story/StoryBlock';
import { ArrowIcon } from '../../../../components/Icons';
import { ui } from '../../../../lib/content';
import { isLocale, localePath } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';
import { getStory, getStorySlugs } from '../../../../lib/stories';

export async function generateStaticParams() {
  const slugs = await getStorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const story = await getStory(lang, slug);
  if (!story) return {};
  const { business } = story;
  return pageMetadata({
    lang,
    path: `/stories/${slug}`,
    title: `${business.title} | Animot ${lang === 'vi' ? 'Việt Nam' : 'Vietnam'}`,
    description: business.short,
    image: business.image,
  });
}

export default async function StoryPage({ params }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const story = await getStory(lang, slug);
  if (!story) notFound();

  const t = ui[lang].story;
  const { business, blocks, others } = story;
  let photoBlocks = 0;

  return (
    <article className={`story-page story-color-${business.color}`}>
      <header className="story-hero">
        <div className="blob blob-story" aria-hidden="true" />
        <div className="container story-hero-text">
          <Link href={localePath(lang, '#stories')} className="story-back hero-anim" style={{ '--d': '0ms' }}>
            ← {t.back}
          </Link>
          <p className="kicker hero-anim" style={{ '--d': '80ms' }}>
            {t.kicker} {String(business.number).padStart(2, '0')}
          </p>
          <h1 className="story-title hero-anim" style={{ '--d': '160ms' }}>
            {business.title}
          </h1>
          <p className="story-lead hero-anim" style={{ '--d': '260ms' }}>
            {business.short}
          </p>
        </div>
        <div className="container hero-anim" style={{ '--d': '200ms' }}>
          <Photo
            src={business.image}
            alt={business.title}
            crop={business.imageCrop}
            className="story-hero-photo"
            sizes="(max-width: 1200px) 100vw, 1200px"
            preload
          />
        </div>
      </header>

      <div className="story-blocks">
        {blocks.map((block) => (
          <StoryBlock
            key={block.id}
            block={block}
            lang={lang}
            t={t}
            business={business}
            flip={block.type === 'photo_text' && photoBlocks++ % 2 === 1}
          />
        ))}
      </div>

      {others.length > 0 && (
        <section className="section other-stories">
          <div className="container">
            <h2 className="section-title">{t.others}</h2>
            <div className="other-stories-grid">
              {others.map((other) => (
                <Link key={other.slug} href={localePath(lang, `/stories/${other.slug}`)} className={`other-story story-color-${other.color} reveal`}>
                  <Photo src={other.image} alt={other.title} crop={other.imageCrop} className="other-story-photo" sizes="(max-width: 700px) 100vw, 33vw" />
                  <h3>{other.title}</h3>
                  <span className="text-link">
                    {t.read} <ArrowIcon />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
