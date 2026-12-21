import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '../../../../components/Photo';
import StoryBlock from '../../../../components/story/StoryBlock';
import { richLines, richText } from '../../../../components/story/rich';
import { ArrowIcon } from '../../../../components/Icons';
import { company, ui } from '../../../../lib/content';
import { isCutout } from '../../../../lib/crop';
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
    image: isCutout(business.image) ? '/images/share.jpg' : business.image, // see-through pictures look bad when shared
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

  // A page with a headline uses the "editorial" layout (the Brand Gifts and T-shirt mockups):
  // a large headline with plain buttons, then the blocks, with no "More stories" cards at the end.
  const editorial = Boolean(business.headline);
  const jumpTo = blocks.find((b) => b.jump); // the second button at the top scrolls to this block
  const hasContact = blocks.some((b) => b.type === 'contact');
  const hasProducts = blocks.some((b) => b.type === 'products');
  const products = ui[lang].products
    .filter((p) => p.slug !== slug && others.some((o) => o.slug === p.slug))
    .map((p) => ({ ...p, short: others.find((o) => o.slug === p.slug).short }));
  const shortName = ui[lang].products.find((p) => p.slug === slug)?.label || business.title;
  // a long one-line headline (e.g. the Kinusaiga sentence) is set smaller
  const headlineClass = `story-headline hero-anim ${business.headline.replace(/\*/g, '').length > 28 && !business.headline.includes('\n') ? 'is-long' : ''}`;

  const heroCrop = isCutout(business.image) ? null : business.imageCrop; // a cut-out is not cropped here, it only has a size
  const heroSize = { '--size': business.imageCrop?.size ?? 1 };

  const actions = (
    <div className="story-split-actions hero-anim" style={{ '--d': '300ms' }}>
      {business.ctaUrl ? (
        <a className="btn btn-dark" href={business.ctaUrl} target="_blank" rel="noopener noreferrer">
          {business.cta || t.consult}
        </a>
      ) : hasContact ? (
        <a className="btn btn-dark" href="#contact-cta">
          {business.cta || t.consult}
        </a>
      ) : (
        <a className="btn btn-dark" href={company.links.zalo} target="_blank" rel="noopener noreferrer">
          {business.cta || t.consult}
        </a>
      )}
      {jumpTo && (
        <a className="btn btn-line" href="#jump">
          {jumpTo.jump}
        </a>
      )}
    </div>
  );

  return (
    <article className={`story-page story-color-${business.color} ${editorial ? 'is-editorial' : ''}`}>
      {editorial && business.heroLayout === 'wide' ? (
        <header className="story-hero sky story-wide">
          <div className="container">
            <p className="kicker hero-anim" style={{ '--d': '0ms' }}>
              Animot · {shortName}
            </p>
            <div className="story-wide-top">
              <h1 className={headlineClass} style={{ '--d': '100ms' }}>
                {richLines(business.headline)}
              </h1>
              <div className="story-wide-side">
                <div className="story-lead hero-anim" style={{ '--d': '200ms' }}>
                  {richText(business.lead || business.short)}
                </div>
                {actions}
              </div>
            </div>
            <div className="hero-anim" style={{ '--d': '250ms', ...heroSize }}>
              <Photo
                src={business.image}
                alt={business.title}
                crop={heroCrop}
                className="story-wide-photo"
                sizes="(max-width: 1200px) 100vw, 1200px"
                preload
              />
            </div>
          </div>
        </header>
      ) : editorial ? (
        <header className="story-hero sky story-split">
          <div className="container story-split-inner">
            <div className="story-split-text">
              <p className="kicker hero-anim" style={{ '--d': '0ms' }}>
                Animot · {shortName}
              </p>
              <h1 className={headlineClass} style={{ '--d': '100ms' }}>
                {richLines(business.headline)}
              </h1>
              <div className="story-lead hero-anim" style={{ '--d': '200ms' }}>
                {richText(business.lead || business.short)}
              </div>
              {actions}
            </div>
            <div className="hero-anim" style={{ '--d': '150ms', ...heroSize }}>
              <Photo
                src={business.image}
                alt={business.title}
                crop={heroCrop}
                className="story-split-photo"
                sizes={isCutout(business.image) ? '(max-width: 900px) 160vw, 75vw' : '(max-width: 900px) 100vw, 50vw'}
                preload
              />
            </div>
          </div>
        </header>
      ) : (
        <header className="story-hero sky">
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
              crop={heroCrop}
              className="story-hero-photo"
              sizes="(max-width: 1200px) 100vw, 1200px"
              preload
            />
          </div>
        </header>
      )}

      <div className="story-blocks">
        {blocks.map((block) => {
          const item = (
            <StoryBlock
              key={block.id}
              block={block}
              lang={lang}
              t={t}
              business={business}
              flip={block.type === 'photo_text' && photoBlocks++ % 2 === 1}
              editorial={editorial}
              products={products}
            />
          );
          return block === jumpTo ? (
            <div key={block.id} id="jump">
              {item}
            </div>
          ) : (
            item
          );
        })}
      </div>

      {others.length > 0 && !hasProducts && !editorial && (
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
