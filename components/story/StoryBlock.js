import Photo from '../Photo';
import { ChatIcon, PhoneIcon } from '../Icons';
import { company } from '../../lib/content';

// One block of a story page. The shapes of the data come from lib/stories.js.
export default function StoryBlock({ block, lang, t, business, flip }) {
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
      return (
        <section className="sb sb-contact">
          <div className="container">
            <div className="sb-contact-panel reveal">
              <div className="blob blob-invitation" aria-hidden="true" />
              {block.title && <h2 className="invitation-title">{block.title}</h2>}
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
