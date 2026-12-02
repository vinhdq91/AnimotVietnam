'use server';

import { ui } from '../../lib/content';
import { isLocale } from '../../lib/i18n';
import { supabaseKey, supabaseUrl } from '../../lib/supabase/config';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Footer newsletter sign-up
export async function subscribe(lang, _state, formData) {
  const t = ui[isLocale(lang) ? lang : 'vi'].footer.newsletter;
  const thanks = { ok: true, message: t.thanks };

  // Spam traps: bots fill every field and send at once. They get a "thank you" and nothing is saved.
  const elapsed = Number(formData.get('elapsed'));
  if (formData.get('website') || !(elapsed >= 1500)) return thanks;

  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return { ok: false, message: t.invalid };

  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/rpc/subscribe_newsletter`, {
      method: 'POST',
      headers: { apikey: supabaseKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_email: email, p_lang: isLocale(lang) ? lang : 'vi' }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return thanks;
    const body = await res.json().catch(() => ({}));
    if (body.code === '23514') return { ok: false, message: t.invalid };
    console.error('Newsletter:', res.status, body);
  } catch (error) {
    console.error('Newsletter:', error);
  }
  return { ok: false, message: t.error };
}
