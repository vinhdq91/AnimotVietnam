import Link from 'next/link';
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
          <nav aria-label="Admin">
            <Link href="/admin">Content</Link>
            <Link href="/admin/journal">Journal</Link>
            <Link href="/admin/photos">Photos</Link>
            <Link href="/admin/newsletter">Newsletter</Link>
            <a href="/vi" target="_blank" rel="noopener noreferrer">
              View site
            </a>
          </nav>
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
