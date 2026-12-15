import Link from 'next/link';
import Logo from './Logo';
import { FacebookIcon, InstagramIcon, TikTokIcon, ChatIcon } from './Icons';
import { company } from '../lib/content';
import NewsletterForm from './NewsletterForm';
import { localePath } from '../lib/i18n';

export default function Footer({ lang, t }) {
  const f = t.footer;

  return (
    <footer className="site-footer">
      <div className="container footer-newsletter reveal">
        <div>
          <h2 className="footer-newsletter-title">{f.newsletter.title}</h2>
          <p>{f.newsletter.text}</p>
        </div>
        <NewsletterForm lang={lang} t={f.newsletter} />
      </div>

      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo href={localePath(lang)} src={company.logoLight} className="logo-light" />
          <p>{f.blurb}</p>
        </div>

        <div>
          <h2 className="footer-title">{f.explore}</h2>
          <ul className="footer-links">
            {[...t.nav.slice(0, -1), { label: 'Journal', href: '/journal' }, t.nav.at(-1)].map((item) => (
              <li key={item.href}>
                <Link href={localePath(lang, item.href)}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-title">{f.contact}</h2>
          <ul className="footer-contact">
            <li>{company.address}</li>
            <li>
              {f.hotline}: <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
            </li>
            <li>
              {f.taxCode}: {company.taxCode}
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer-title">{f.follow}</h2>
          <div className="footer-social">
            <a href={company.links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href={company.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={company.links.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <TikTokIcon />
            </a>
            <a href={company.links.zalo} target="_blank" rel="noopener noreferrer" aria-label="Zalo">
              <ChatIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {company.legalName}. {f.rights}
        </p>
      </div>
    </footer>
  );
}