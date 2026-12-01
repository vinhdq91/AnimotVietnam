'use client';

import { useActionState } from 'react';
import { signIn } from '../../app/admin/actions';

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, null);

  return (
    <form action={action}>
      <label className="admin-field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="admin-field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? 'Logging in…' : 'Log in'}
      </button>
      <p className="admin-message is-error" role="alert">
        {!pending && state?.message}
      </p>
    </form>
  );
}
