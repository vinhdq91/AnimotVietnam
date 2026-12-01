'use client';

export default function AdminError() {
  return (
    <div className="admin-card">
      <h1>Something went wrong</h1>
      <p>The database could not be reached. Please wait a moment and try again.</p>
      <button type="button" className="btn btn-primary btn-small" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  );
}
