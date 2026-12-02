import Photo from '../Photo';

// Chapter 1: how Animot started
export default function Beginning({ t }) {
  return (
    <section className="section beginning" id="beginning">
      <div className="container beginning-inner">
        <Photo src={t.image} alt={t.imageAlt} crop={t.imageCrop} className="beginning-photo reveal" sizes="(max-width: 900px) 100vw, 40vw" />
        <div className="beginning-text reveal">
          <p className="kicker">{t.label}</p>
          <h2 className="section-title section-title-left">{t.title}</h2>
          {t.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? 'lead' : ''}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}