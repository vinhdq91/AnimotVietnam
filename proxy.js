// Addresses: Vietnamese has no language in the URL, English starts with /en.
// "/"            -> shows the Vietnamese homepage (served from app/[lang] with lang = "vi")
// "/journal/abc" -> shows /vi/journal/abc, but the address stays /journal/abc
// "/en/journal"  -> English
// "/vi/journal"  -> old address: moved permanently to "/journal"
//
// Next.js 16+ (this project): the file must be called proxy.js, in the main project folder.
import { NextResponse } from 'next/server';
import { defaultLocale } from './lib/i18n';
import { adminProxy } from './lib/supabase/proxy';

const startsWith = (pathname, segment) => pathname === segment || pathname.startsWith(`${segment}/`);

export default function proxy(request) {
  const { pathname } = request.nextUrl;

  // Admin has no language in its address, but needs a login
  if (startsWith(pathname, '/admin')) return adminProxy(request);

  if (startsWith(pathname, '/en')) return NextResponse.next();

  const url = request.nextUrl.clone();

  // Old Vietnamese addresses keep working for links already shared
  if (startsWith(pathname, `/${defaultLocale}`)) {
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }

  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, API routes and any file with an extension (images, favicon...)
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
