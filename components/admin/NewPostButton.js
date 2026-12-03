'use client';

import { useState, useTransition } from 'react';
import { createPost, deletePost } from '../../app/admin/actions';

function useAction() {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState('');
  const run = (task) => {
    setMessage('');
    start(async () => {
      try {
        const result = await task();
        if (result?.ok === false) setMessage(result.message);
      } catch (error) {
        if (String(error?.digest).startsWith('NEXT_')) throw error; // goes to the new page
        setMessage('Something went wrong. Check your connection and try again.');
      }
    });
  };
  return { pending, message, run };
}

export default function NewPostButton() {
  const { pending, message, run } = useAction();
  return (
    <p>
      <button type="button" className="btn btn-primary btn-small" disabled={pending} onClick={() => run(createPost)}>
        {pending ? 'Creating…' : 'New post'}
      </button>
      <span className="admin-message is-error" role="alert">
        {' '}
        {message}
      </span>
    </p>
  );
}

export function DeletePostButton({ id, title }) {
  const { pending, message, run } = useAction();
  return (
    <p>
      <button
        type="button"
        className="admin-link"
        disabled={pending}
        onClick={() => {
          if (window.confirm(`Delete “${title}” and all its blocks? This cannot be undone.`)) run(() => deletePost(id));
        }}
      >
        Delete this post
      </button>
      <span className="admin-message is-error" role="alert">
        {' '}
        {message}
      </span>
    </p>
  );
}
