'use client';

import { startTransition, useActionState, useEffect, useState } from 'react';

// The frame of every edit form: save button, message, and a warning before losing changes.
export default function EditForm({ action, children }) {
  const [dirty, setDirty] = useState(false);
  const [state, submit, pending] = useActionState(async (previous, formData) => {
    try {
      const result = await action(previous, formData);
      if (result?.ok) setDirty(false);
      return result;
    } catch (error) {
      if (String(error?.digest).startsWith('NEXT_')) throw error; // sent to the login page
      return { ok: false, message: 'Not saved. Check your connection and try again.' };
    }
  }, null);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  // Not <form action>: React would empty the fields when saving fails.
  function onSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => submit(formData));
  }

  return (
    <form className="admin-form" onSubmit={onSubmit} onInput={() => setDirty(true)}>
      {children}
      <div className="admin-save">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? 'Saving…' : 'Save'}
        </button>
        <p className={`admin-message ${state?.ok ? 'is-ok' : 'is-error'}`} role="status">
          {pending ? '' : dirty && state?.ok !== false ? 'Not saved yet' : state?.message}
        </p>
      </div>
    </form>
  );
}
