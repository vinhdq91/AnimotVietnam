import { ChatIcon } from '../Icons';
import { company } from '../../lib/content';

// The invitation to get in touch
export default function Invitation({ t }) {
  return (
    <section className="hm-invite" id="contact">
      <div className="container">
        <div className="hm-invite-box reveal">
          <div>
            <h2>{t.title}</h2>
            <p>{t.text}</p>
          </div>
          <div className="hm-invite-actions">
            <a className="btn btn-light" href={company.links.zalo} target="_blank" rel="noopener noreferrer">
              <ChatIcon /> {t.zalo}
            </a>
            <a className="btn btn-outline-light" href={company.links.messenger} target="_blank" rel="noopener noreferrer">
              {t.messenger}
            </a>
            <a className="btn btn-outline-light" href={`tel:${company.phone}`}>
              {t.call} {company.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
