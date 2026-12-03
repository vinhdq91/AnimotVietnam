import Link from 'next/link';
import NewPostButton from '../../../../components/admin/NewPostButton';
import { requireUser } from '../../../../lib/admin/auth';

export default async function JournalAdmin() {
  const { supabase } = await requireUser();
  const { data: posts, error } = await supabase
    .from('journal_posts')
    .select('id, slug, title_vi, title_en, published_at, published, featured')
    .order('published_at', { ascending: false })
    .order('updated_at', { ascending: false });
  if (error) throw error;

  return (
    <>
      <h1>Journal</h1>
      <p className="admin-muted">Newest first. A post shows on the website when “Published” is ticked.</p>
      <NewPostButton />
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ul className="admin-list">
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={`/admin/journal/${post.id}`}>
                <span className="admin-muted">{post.published_at}</span>
                {post.title_vi} <span className="admin-muted">{post.title_en}</span>
                {post.featured && <span className="admin-tag">Featured</span>}
                {!post.published && <span className="admin-tag is-warn">Draft</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
