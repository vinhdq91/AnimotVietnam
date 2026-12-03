import Link from 'next/link';
import { requireUser } from '../../../lib/admin/auth';
import { chapters } from '../../../lib/admin/fields';

export default async function AdminHome() {
  const { supabase, user } = await requireUser();
  const { data: businesses, error } = await supabase
    .from('businesses')
    .select('slug, title_vi, title_en, color, published')
    .order('sort_order')
    .order('slug');
  if (error) throw error;

  return (
    <>
      <h1>Content</h1>
      <p className="admin-muted">Logged in as {user.email}</p>

      <h2>Homepage</h2>
      <ul className="admin-list">
        {chapters.map((chapter) => (
          <li key={chapter.key}>
            <Link href={`/admin/home/${chapter.key}`}>{chapter.name}</Link>
          </li>
        ))}
      </ul>

      <h2>Businesses</h2>
      <p className="admin-muted">In the order of the website. The first one is shown large on the homepage. Change the order with the “Order” number on each business.</p>
      <ul className="admin-list">
        {businesses.map((b) => (
          <li key={b.slug}>
            <Link href={`/admin/businesses/${b.slug}`}>
              <span className={`admin-dot admin-dot-${b.color}`} aria-hidden="true" />
              {b.title_vi} <span className="admin-muted">{b.title_en}</span>
              {!b.published && <span className="admin-tag">Hidden</span>}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
