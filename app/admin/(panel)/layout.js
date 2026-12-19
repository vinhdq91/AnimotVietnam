import { Suspense } from 'react';
import Link from 'next/link';
import AdminNav from '../../../components/admin/AdminNav';
import { chapters } from '../../../lib/admin/fields';
import { createClient } from '../../../lib/supabase/server';
import { signOut } from '../actions';

async function Nav() {
  const supabase = await createClient();
  const { data: products } = await supabase.from('businesses').select('slug, title_vi').order('sort_order').order('slug');
  const groups = [
    {
      title: 'Homepage',
      links: chapters.filter((c) => !c.hidden).map((c) => ({ href: `/admin/home/${c.key}`, label: c.name })),
    },
    {
      title: 'Products',
      links: (products ?? []).map((p) => ({ href: `/admin/businesses/${p.slug}`, label: p.title_vi })),
    },
  ];
  return <AdminNav groups={groups.filter((group) => group.links.length)} />;
}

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
            <Nav />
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
