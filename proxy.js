// Sends visitors without a language in the URL to the Vietnamese version.
// "/"            -> "/vi"
// "/journal/abc" -> "/vi/journal/abc"
//
// Next.js 16+ (this project): the file must be called proxy.js, in the main project folder.
import { NextResponse } from 'next/server';
import { locales, defaultLocale } from './lib/i18n';
import { adminProxy } from './lib/supabase/proxy';

export default function proxy(request) {
  const { pathname } = request.nextUrl;

  // Admin has no language in its address, but needs a login
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return adminProxy(request);

  const hasLocale = locales.some(
    (lang) => pathname === `/${lang}` || pathname.startsWith(`/${lang}/`)
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next.js internals, API routes and any file with an extension (images, favicon...)
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};