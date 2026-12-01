import 'server-only';
import { cookies } from 'next/headers';
import { connection } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { supabaseKey, supabaseUrl } from './config';

// Supabase for Admin pages and actions. Works with the rights of the logged-in person.
export async function createClient() {
  await connection(); // login checks use the current time, so never prerender them
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(list) {
        try {
          for (const { name, value, options } of list) cookieStore.set(name, value, options);
        } catch {
          // Pages cannot set cookies. proxy.js renews the login, so this is safe to ignore.
        }
      },
    },
  });
}
