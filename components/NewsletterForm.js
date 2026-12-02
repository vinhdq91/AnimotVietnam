'use client';

import { useActionState, useEffect, useRef } from 'react';
import { subscribe } from '../app/[lang]/actions';

// Email sign-up in the footer. Two simple traps stop most spam bots:
// a hidden field people never fill in, and the time spent on the page before sending.
export default function NewsletterForm({ lang, t }) {
  const [state, action, pending] = useActionState(subscribe.bind(null, lang), null);
  const shownAt = useRef(0);
  const elapsed = useRef(null);

  useEffect(() => {
    shownAt.current = performance.now();
  }, []);

  return (
    <form
      className="newsletter-form"
      action={action}
      onSubmit={() => {
        elapsed.current.value = String(Math.round(performance.now() - shownAt.current));
      }}
    >
      <div className="newsletter-row">
        <label className="visually-hidden" htmlFor={`newsletter-${lang}`}>
          {t.email}
        </label>
        <input
          id={`newsletter-${lang}`}
          name="email"
          type="email"
          placeholder={t.email}
          autoComplete="email"
          maxLength={254}
          required
        />
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? t.sending : t.button}
        </button>
      </div>
      <div className="newsletter-trap" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={elapsed} type="hidden" name="elapsed" />
      <p className={`newsletter-message ${state?.ok ? 'is-ok' : ''}`} role="status">
        {!pending && state?.message}
      </p>
    </form>
  );
}
