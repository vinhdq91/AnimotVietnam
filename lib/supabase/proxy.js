import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { supabaseKey, supabaseUrl } from './config';

// Runs before every /admin page: renews the login, and sends people who are not logged in to the login page.
// The real protection is requireUser() in each page and action, plus the database rules.
export async function adminProxy(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list, headers) {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list) response.cookies.set(name, value, options);
        for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const loggedIn = Boolean(data?.claims) && !data.claims.is_anonymous;
  const onLoginPage = request.nextUrl.pathname === '/admin/login';

  // Saving is checked inside the action itself
  if (request.headers.has('next-action') || loggedIn !== onLoginPage) return response;

  const url = request.nextUrl.clone();
  url.pathname = loggedIn ? '/admin' : '/admin/login';
  url.search = '';
  const redirect = NextResponse.redirect(url);
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  redirect.headers.set('Cache-Control', 'private, no-store');
  return redirect;
}
