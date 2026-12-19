import Link from 'next/link';
import ProductList from '../../../components/admin/ProductList';
import { requireUser } from '../../../lib/admin/auth';
import { blockIssues, isUnfinished } from '../../../lib/admin/blocks';
import { chapters } from '../../../lib/admin/fields';
import { hasPhoto } from '../../../lib/crop';

// "3 photos missing", "Text to fill in": everything still open on one product page
function productIssues(business, blocks) {
  const all = blocks.filter((block) => block.business_slug === business.slug).flatMap(blockIssues);
  let photos = hasPhoto(business.cover) ? 0 : 1;
  for (const issue of all) photos += Number(issue.match(/^(\d+) photo/)?.[1] ?? 0);
  const text = all.some((issue) => issue.startsWith('Text')) || isUnfinished(business);
  return [photos && `${photos} ${photos === 1 ? 'photo' : 'photos'} missing`, text && 'Text to fill in'].filter(Boolean);
}

export default async function AdminHome() {
  const { supabase, user } = await requireUser();
  const [{ data: businesses, error }, { data: blocks, error: blocksError }] = await Promise.all([
    supabase.from('businesses').select('*').order('sort_order').order('slug'),
    supabase.from('story_blocks').select('business_slug, type, content_vi, content_en, image, gallery').eq('visible', true),
  ]);
  if (error) throw error;
  if (blocksError) throw blocksError;

  return (
    <>
      <h1>Pages</h1>
      <p className="admin-muted">Logged in as {user.email}</p>

      <h2>Homepage</h2>
      <ul className="admin-list">
        {chapters
          .filter((chapter) => !chapter.hidden)
          .map((chapter) => (
            <li key={chapter.key}>
              <Link href={`/admin/home/${chapter.key}`}>{chapter.name}</Link>
            </li>
          ))}
      </ul>

      <h2>Products</h2>
      <p className="admin-muted">Each product has a box on the homepage and its own page. Use the arrows to change the order on the homepage.</p>
      <ProductList
        products={businesses.map((b) => ({
          slug: b.slug,
          title: b.title_vi,
          cover: hasPhoto(b.cover) ? b.cover : '',
          published: b.published,
          issues: productIssues(b, blocks),
        }))}
      />

      <p className="admin-footnote">
        <Link href="/admin/photos" className="admin-link">
          See all uploaded photos and delete unused ones
        </Link>
      </p>
    </>
  );
}
