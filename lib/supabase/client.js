import { createBrowserClient } from '@supabase/ssr';
import { supabaseKey, supabaseUrl } from './config';

// Supabase in the browser, used to upload photos from Admin.
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseKey);
}
