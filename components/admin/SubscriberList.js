'use client';

import { useState, useTransition } from 'react';
import { deleteSubscriber } from '../../app/admin/actions';

export default function SubscriberList({ rows }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState('');

  function remove(row) {
    if (!window.confirm(`Remove ${row.email} from the list?`)) return;
    setMessage('');
    start(async () => {
      try {
        const result = await deleteSubscriber(row.id);
        if (result?.ok === false) setMessage(result.message);
      } catch (error) {
        if (String(error?.digest).startsWith('NEXT_')) throw error;
        setMessage('Something went wrong. Check your connection and try again.');
      }
    });
  }

  if (!rows.length) return <p>No sign-ups yet.</p>;

  return (
    <>
      <p className="admin-message is-error" role="alert">
        {message}
      </p>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <caption className="visually-hidden">Newsletter sign-ups</caption>
          <thead>
            <tr>
              <th scope="col">Email</th>
              <th scope="col">Language</th>
              <th scope="col">Signed up</th>
              <th scope="col">
                <span className="visually-hidden">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.email}</td>
                <td>{row.lang.toUpperCase()}</td>
                <td>{row.date}</td>
                <td>
                  <button type="button" className="admin-link" disabled={pending} onClick={() => remove(row)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="admin-muted">{rows.length} people</p>
    </>
  );
}
