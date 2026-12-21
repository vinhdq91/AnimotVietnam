import Link from 'next/link';
import Photo from '../Photo';
import { ArrowIcon, ChatIcon, PhoneIcon } from '../Icons';
import { company } from '../../lib/content';
import { localePath } from '../../lib/i18n';
import { richLines, richText, withItalics } from './rich';

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

// Title on the left, small caption on the right (used by several "editorial" blocks)
function SplitHead({ block, as: Tag = 'h2' }) {
  if (!block.title && !block.caption) return null;
  return (
    <header className="sb-split-head reveal">
      {block.title && <Tag className="sb-split-title">{block.title}</Tag>}
      {block.caption && <p className="sb-caps">{block.caption}</p>}
      {block.intro && <p className="sb-split-intro">{block.intro}</p>}
    </header>
  );
}

// One block of a story page. The shapes of the data come from lib/stories.js.
// `editorial` is the "Ba Phải" page layout; `products` are the other product lines (for the products block);
import { PictureIcon, productIcon, stepIcon } from '../PictureIcons';

export default function StoryBlock({ block, lang, t, business, flip, editorial = false, products = [] }) {
  switch (block.type) {
    case 'text':
      return (
        <section className="sb sb-text reveal">
          <div className="container sb-narrow">
            {block.title && <h2 className="sb-title">{block.title}</h2>}
            {block.body.map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : ''}>
                {p}
              </p>
            ))}
          </div>
        </section>
      );

    case 'photo_text':
      return (
        <section className={`sb sb-photo-text ${flip ? 'is-flipped' : ''}`}>
          <div className="container sb-photo-text-inner">
            <Photo
              src={block.image}
              alt={block.imageAlt}
              crop={block.imageCrop}
              className="sb-photo reveal"
              sizes="(max-width: 900px) 100vw, 45vw"
            />
            <div className="sb-photo-text-body reveal">
              {block.title && <h2 className="sb-title">{block.title}</h2>}
              {block.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      );

    case 'quote':
      return (
        <section className="sb sb-quote reveal">
          <div className="container">
            <figure className="sb-quote-panel">
              <blockquote>
                <p>{block.quote}</p>
              </blockquote>
              {block.author && <figcaption>{block.author}</figcaption>}
            </figure>
          </div>
        </section>
      );

    case 'gallery':
      return (
        <section className="sb sb-gallery">
          <div className="container">
            {block.title && <h2 className="sb-title sb-center reveal">{block.title}</h2>}
            <div className="sb-gallery-grid">
              {block.images.map((src, i) => (
                <Photo key={src + i} src={src} alt="" className="sb-gallery-photo reveal" sizes="(max-width: 700px) 50vw, 33vw" />
              ))}
            </div>
          </div>
        </section>
      );

    case 'video':
      return (
        <section className="sb sb-video reveal">
          <div className="container sb-medium">
            {block.title && <h2 className="sb-title sb-center">{block.title}</h2>}
            <div className="sb-video-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${block.videoId}`}
                title={block.title || business.title}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            {block.caption && <p className="sb-caption">{block.caption}</p>}
          </div>
        </section>
      );

    case 'values':
      return (
        <section className="sb sb-values">
          <div className="container">
            <header className="sb-values-head reveal">
              {block.title && <h2 className="sb-title sb-center">{block.title}</h2>}
              {block.intro && <p className="sb-values-intro">{block.intro}</p>}
            </header>
            <ol className="sb-values-list">
              {block.items.map((item, i) => (
                <li key={i} className={`sb-value ${i % 2 ? 'is-flipped' : ''}`}>
                  <Photo src={item.image} alt={item.title} className="sb-value-photo reveal" sizes="(max-width: 760px) 100vw, 40vw" />
                  <div className="sb-value-text reveal">
                    <span className="sb-value-number" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3>{item.title}</h3>
                    {item.text && <p>{item.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case 'pillars':
      return (
        <section className="sb sb-pillars" aria-label={block.title || block.jump || undefined}>
          <div className="container">
            {block.title && <h2 className="sb-title reveal">{block.title}</h2>}
            <ol className="sb-pillars-grid" data-count={Math.min(block.items.length, 4)}>
              {block.items.map((item, i) => (
                <li key={i} className="sb-pillar reveal">
                  <span className="sb-pillar-number" aria-hidden="true">
                    {roman[i] || i + 1}
                  </span>
                  <h3>{item.title}</h3>
                  {item.text && richText(item.text)}
                  {item.note && <p className="sb-pillar-note">{item.note}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case 'strip':
      return (
        <section className="sb sb-strip">
          <div className="container">
            <div className="sb-strip-inner reveal">
              <p className="sb-strip-text">{withItalics(block.text)}</p>
              {block.note && <p className="sb-caps">{block.note}</p>}
            </div>
          </div>
        </section>
      );

    case 'services':
      return (
        <section className="sb sb-services">
          <div className="container">
            <SplitHead block={block} />
            <ol className="sb-card-grid" data-count={Math.min(block.items.length, 4)}>
              {block.items.map((item, i) => (
                <li key={i} className="sb-card reveal">
                  <Photo src={item.image} alt={item.title} className="sb-card-photo" sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="sb-card-number" aria-hidden="true">
                    {roman[i] || i + 1}
                  </span>
                  <h3>{item.title}</h3>
                  {item.text && <p>{item.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case 'collection':
      return (
        <section className="sb sb-collection">
          <div className="container">
            <SplitHead block={block} />
            <ul className="sb-collection-grid" data-count={Math.min(block.items.length, 5)}>
              {block.items.map((item, i) => (
                <li key={i} className="reveal">
                  <Photo src={item.image} alt={item.title} className="sb-collection-photo" sizes="(max-width: 760px) 50vw, 20vw" />
                  <h3 className="sb-caps">{item.title}</h3>
                  {item.text && <p className="sb-collection-text">{item.text}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case 'audience':
      return (
        <section className="sb sb-audience">
          <div className="container">
            <SplitHead block={block} />
            <ul className="sb-audience-grid">
              {block.items.map((item, i) => (
                <li key={i} className="reveal">
                  <Photo src={item.image} alt={item.title} className="sb-audience-photo" sizes="(max-width: 760px) 100vw, 50vw" />
                  <h3>{item.title}</h3>
                  {item.text &&
                    (/\n|^[-•]\s/.test(item.text) ? <div className="sb-audience-text">{richText(item.text)}</div> : <p className="sb-caps">{item.text}</p>)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case 'choices':
      return (
        <section className="sb sb-choices">
          <div className="container">
            {block.title && <h2 className="sb-split-title sb-choices-title reveal">{block.title}</h2>}
            <ul className="sb-audience-grid">
              {block.items.map((item, i) => (
                <li key={i} className="sb-choice reveal">
                  <Photo src={item.image} alt={item.title} className="sb-audience-photo" sizes="(max-width: 760px) 100vw, 50vw" />
                  {item.note && <p className="sb-choice-label">{item.note}</p>}
                  <h3>{item.title}</h3>
                  {item.text && <p>{item.text}</p>}
                  {item.link && item.url && (
                    <a className="sb-choice-link" href={item.url} target="_blank" rel="noopener noreferrer">
                      {item.link}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case 'models':
      return (
        <section className="sb sb-models">
          <div className="container">
            <header className="sb-models-head reveal">
              {block.title && <h2 className="sb-split-title">{block.title}</h2>}
              {block.intro && <p>{block.intro}</p>}
            </header>
            <ol className="sb-models-grid">
              {block.items.map((item, i) => (
                <li key={i} className="sb-model reveal">
                  <span className="sb-model-number" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  {item.text && <p>{item.text}</p>}
                </li>
              ))}
              {block.askTitle && (
                <li className="sb-model sb-model-ask reveal">
                  <h3>{block.askTitle}</h3>
                  <a className="btn btn-light btn-small" href={company.links.zalo} target="_blank" rel="noopener noreferrer">
                    {block.askButton || (lang === 'vi' ? 'Nhắn Zalo cho Animot' : 'Message Animot on Zalo')}
                  </a>
                </li>
              )}
            </ol>
          </div>
        </section>
      );

    case 'cta_band':
      return (
        <section className={`sb sb-band${block.image ? ' has-photo' : ''}`}>
          {block.image && <Photo src={block.image} alt="" crop={block.imageCrop} className="sb-band-photo" sizes="100vw" />}
          <div className="container sb-band-inner reveal">
            <div>
              {block.kicker && <p className="sb-caps sb-band-kicker">{block.kicker}</p>}
              <h2 className="sb-band-title">{withItalics(block.title)}</h2>
              {block.text && <p>{block.text}</p>}
            </div>
            <div className="sb-band-actions">
              {block.url && (
                <a className="btn btn-light" href={block.url} target="_blank" rel="noopener noreferrer">
                  {block.button || block.url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}
                </a>
              )}
              <a className="btn btn-outline-light" href={`tel:${company.phone}`}>
                {block.call || t.callShort} {company.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      );

    case 'steps':
      return (
        <section className="sb sb-steps">
          <div className="container">
            {block.title && <h2 className="sb-caps sb-steps-title reveal">{block.title}</h2>}
            <ol className="sb-steps-grid">
              {block.items.map((item, i) => (
                <li key={i} className="reveal">
                  <div className="step-head">
                    <span className="sb-steps-number" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <PictureIcon name={stepIcon(item.title, i)} className="step-icon" />
                  </div>
                  <h3>{item.title}</h3>
                  {item.text && <p>{item.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case 'studio':
      return (
        <section className="sb sb-studio">
          <div className="container sb-studio-inner">
            <Photo src={block.image} alt={block.kicker || ''} crop={block.imageCrop} className="sb-studio-photo reveal" sizes="(max-width: 900px) 100vw, 50vw" />
            <div className="sb-studio-text reveal">
              {block.kicker && <p className="sb-caps">{block.kicker}</p>}
              <h2 className="sb-studio-title">{richLines(block.lines)}</h2>
              {block.text.map((line, i) => (
                <p key={i} className="sb-studio-line">
                  {line}
                </p>
              ))}
              <div className="sb-studio-actions">
                <a className="btn btn-dark" href={company.links.zalo} target="_blank" rel="noopener noreferrer">
                  {lang === 'vi' ? 'Chat Zalo' : 'Chat on Zalo'}
                </a>
                <a className="btn btn-line" href={`tel:${company.phone}`}>
                  {t.callShort} {company.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>
      );

    case 'products':
      if (!products.length) return null;
      return (
        <section className="sb sb-products">
          <div className="container">
            {block.title && <h2 className="sb-products-title reveal">{block.title}</h2>}
            <ul className="sb-products-list">
              {products.map((p) => (
                <li key={p.slug} className="reveal">
                  <Link href={localePath(lang, `/stories/${p.slug}`)}>
                    <span className="sb-products-icon">
                      <PictureIcon name={productIcon[p.slug]} size={30} />
                    </span>
                    <span className="sb-products-name">{p.label}</span>
                    {p.short && <span className="sb-products-text">{p.short}</span>}
                    <span className="sb-products-arrow">
                      <ArrowIcon />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case 'offer':
      return (
        <section className="sb sb-offer">
          <div className="container">
            {block.title && <h2 className="sb-title sb-center reveal">{block.title}</h2>}
            <ol className="sb-offer-grid">
              {block.items.map((item, i) => (
                <li key={i} className="sb-offer-item reveal">
                  <span className="sb-offer-number">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  {item.text && <p>{item.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case 'contact': {
      const external = Boolean(block.url);
      if (editorial) {
        return (
          <section className="sb sb-closing" id="contact-cta">
            <div className="container sb-closing-inner reveal">
              <div>
                {block.title && <h2 className="sb-closing-title">{withItalics(block.title)}</h2>}
                {block.text && <p>{block.text}</p>}
              </div>
              <div className="sb-closing-actions">
                <a className="btn btn-dark" href={external ? block.url : company.links.zalo} target="_blank" rel="noopener noreferrer">
                  {block.button || (lang === 'vi' ? 'Chat Zalo' : 'Chat on Zalo')}
                </a>
                <a className="btn btn-line" href={`tel:${company.phone}`}>
                  {t.callShort} {company.phoneDisplay}
                </a>
              </div>
            </div>
          </section>
        );
      }
      return (
        <section className="sb sb-contact">
          <div className="container">
            <div className="sb-contact-panel reveal">
              {block.title && <h2 className="invitation-title">{withItalics(block.title)}</h2>}
              {block.text && <p>{block.text}</p>}
              <div className="invitation-actions">
                <a className="btn btn-light" href={external ? block.url : company.links.zalo} target="_blank" rel="noopener noreferrer">
                  {!external && <ChatIcon />} {block.button || (lang === 'vi' ? 'Chat Zalo' : 'Chat on Zalo')}
                </a>
                {!external && (
                  <a className="invitation-call" href={`tel:${company.phone}`}>
                    <PhoneIcon /> {t.call} {company.phoneDisplay}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      );
    }

    default:
      return null;
  }
}
