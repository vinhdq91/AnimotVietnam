'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/admin', label: 'Pages' },
  { href: '/admin/journal', label: 'Journal' },
  { href: '/admin/newsletter', label: 'Newsletter' },
];

// `groups`: the pages listed when the mouse is on "Pages": [{ title, links: [{ href, label }] }]
export default function AdminNav({ groups }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The homepage, product and photo screens all belong to "Pages"
  const active = items.slice(1).find((item) => pathname.startsWith(item.href)) ?? items[0];
  const close = () => setOpen(false);

  const links = items.map((item) => (
    <Link key={item.href} href={item.href} aria-current={item === active ? 'page' : undefined} onClick={close}>
      {item.label}
    </Link>
  ));

  return (
    <nav aria-label="Admin">
      {/* Mouse and keyboard only. On a phone, "Pages" opens the screen with the same list. */}
      <div
        className="admin-menu"
        onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
        onPointerLeave={close}
        onFocus={(event) => event.target.matches(':focus-visible') && setOpen(true)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
        onKeyDown={(event) => event.key === 'Escape' && close()}
      >
        {links[0]}
        {open && (
          <div className="admin-menu-panel">
            <div>
              {groups.map((group) => (
                <section key={group.title}>
                  <p>{group.title}</p>
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                      onClick={close}
                    >
                      {link.label}
                    </Link>
                  ))}
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
      {links.slice(1)}
      <a href="/" target="_blank" rel="noopener noreferrer">
        View website ↗
      </a>
    </nav>
  );
}
