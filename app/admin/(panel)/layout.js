import { Suspense } from 'react';
import Link from 'next/link';
import AdminNav from '../../../components/admin/AdminNav';
import { signOut } from '../actions';

// Each page checks the login itself (requireUser). This is only the frame.
export default function PanelLayout({ children }) {
  return (
    <>
      <header className="admin-header">
        <div className="container admin-header-inner">
          <Link href="/admin" className="admin-brand">
            Animot Admin
          </Link>
          <Suspense fallback={<nav />}>
            <AdminNav />
          </Suspense>
          <form action={signOut}>
            <button type="submit" className="btn btn-outline btn-small">
              Log out
            </button>
          </form>
        </div>
      </header>
      <main className="container admin-main">{children}</main>
    </>
  );
}
