'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/admin', label: 'Pages' },
  { href: '/admin/journal', label: 'Journal' },
  { href: '/admin/photos', label: 'Photos' },
  { href: '/admin/newsletter', label: 'Newsletter' },
];

export default function AdminNav() {
  const pathname = usePathname();
  // The homepage and product screens all belong to "Pages"
  const active = items.slice(1).find((item) => pathname.startsWith(item.href)) ?? items[0];

  return (
    <nav aria-label="Admin">
      {items.map((item) => (
        <Link key={item.href} href={item.href} aria-current={item === active ? 'page' : undefined}>
          {item.label}
        </Link>
      ))}
      <a href="/" target="_blank" rel="noopener noreferrer">
        View website ↗
      </a>
    </nav>
  );
}
