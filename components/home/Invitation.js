import { ChatIcon, PhoneIcon } from '../Icons';
import { company } from '../../lib/content';

// Last chapter: the invitation to get in touch
export default function Invitation({ t }) {
  return (
    <section className="section invitation" id="contact">
      <div className="container">
        <div className="invitation-panel reveal">
          <div className="blob blob-invitation" aria-hidden="true" />
          <h2 className="invitation-title">{t.title}</h2>
          <p>{t.text}</p>
          <div className="invitation-actions">
            <a className="btn btn-light" href={company.links.zalo} target="_blank" rel="noopener noreferrer">
              <ChatIcon /> {t.zalo}
            </a>
            <a className="btn btn-outline-light" href={company.links.messenger} target="_blank" rel="noopener noreferrer">
              {t.messenger}
            </a>
            <a className="invitation-call" href={`tel:${company.phone}`}>
              <PhoneIcon /> {t.call} {company.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}