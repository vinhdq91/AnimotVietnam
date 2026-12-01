import 'server-only';
import { redirect } from 'next/navigation';
import { createClient } from '../supabase/server';

// Every Admin page and action starts here. Not logged in = sent to the login page.
export async function requireUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user || data.user.is_anonymous) redirect('/admin/login');
  return { supabase, user: data.user };
}
