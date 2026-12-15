'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { ChatIcon, CloseIcon, MenuIcon } from './Icons';
import { company } from '../lib/content';
import { localePath, locales } from '../lib/i18n';

export default function Header({ lang, t }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || localePath(lang);

  // Same page in the other language: /journal <-> /en/journal
  const rest = pathname.replace(/^\/(vi|en)(?=\/|$)/, '').replace(/^\/$/, '');

  return (
    <header className={`site-header ${open ? 'is-open' : ''}`}>
      <div className="container header-inner">
        <Logo href={localePath(lang)} src={company.logo} />

        <nav className="main-nav" aria-label="Main">
          {t.nav.map((item) => {
            const current = item.href.startsWith('/') && (rest === item.href || rest.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={localePath(lang, item.href)}
                className={current ? 'is-active' : ''}
                aria-current={current ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label={t.language}>
            {locales.map((l) => (
              <Link
                key={l}
                href={localePath(l, rest)}
                className={l === lang ? 'is-active' : ''}
                aria-current={l === lang ? 'true' : undefined}
                hrefLang={l}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>

          <a className="btn btn-outline btn-small header-zalo" href={company.links.zalo} target="_blank" rel="noopener noreferrer">
            <ChatIcon />
            <span>{t.zalo}</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}