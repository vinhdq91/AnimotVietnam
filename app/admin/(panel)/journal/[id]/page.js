import Link from 'next/link';
import { notFound } from 'next/navigation';
import BlockList from '../../../../../components/admin/BlockList';
import EditForm from '../../../../../components/admin/EditForm';
import ImageField from '../../../../../components/admin/ImageField';
import { DeletePostButton } from '../../../../../components/admin/NewPostButton';
import { requireUser } from '../../../../../lib/admin/auth';
import { blockSummary, blockTypeList, blockTypes } from '../../../../../lib/admin/blocks';
import { languages } from '../../../../../lib/admin/fields';
import { listPhotos } from '../../../../../lib/admin/photos';
import { photoShapes } from '../../../../../lib/crop';
import { savePost } from '../../../actions';

// Journal posts use the story blocks, minus the ones that only make sense on a business page
const postBlockTypes = blockTypeList.filter((t) => !['offer', 'pillars', 'products', 'strip', 'services', 'collection', 'audience', 'steps', 'studio', 'choices', 'models', 'cta_band'].includes(t.type));

export default async function EditPost({ params }) {
  const { id } = await params;
  const { supabase } = await requireUser();

  const [{ data: post, error }, photos, { data: businesses }, { data: blocks }] = await Promise.all([
    supabase.from('journal_posts').select('*').eq('id', id).maybeSingle(),
    listPhotos(supabase),
    supabase.from('businesses').select('slug, title_vi').order('sort_order'),
    supabase.from('story_blocks').select('*').eq('post_id', id).order('sort_order').order('id'),
  ]);
  if (error && error.code !== '22P02') throw error;
  if (!post) notFound();

  return (
    <>
      <Link href="/admin/journal" className="admin-back">
        ← Journal
      </Link>
      <h1>{post.title_vi}</h1>
      <p className="admin-muted">
        {post.published ? (
          <a href={`/journal/${post.slug}`} target="_blank" rel="noopener noreferrer">
            View the post
          </a>
        ) : (
          'Draft: not on the website yet.'
        )}
      </p>

      <EditForm action={savePost.bind(null, post.id)}>
        <div className="admin-row">
          <label className="admin-check">
            <input name="published" type="checkbox" defaultChecked={post.published} /> Published
          </label>
          <label className="admin-check">
            <input name="featured" type="checkbox" defaultChecked={post.featured} /> Featured on the homepage
          </label>
        </div>

        <h2>Cover photo</h2>
        <ImageField value={post.cover} crop={post.cover_crop} photos={photos} shapes={photoShapes.journal} />

        <div className="admin-languages">
          {languages.map(({ code, name }) => (
            <fieldset key={code} lang={code}>
              <legend>{name}</legend>
              <label className="admin-field">
                <span>Title</span>
                <input name={`title_${code}`} defaultValue={post[`title_${code}`]} required />
              </label>
              <label className="admin-field">
                <span>Small label, e.g. “Behind the scenes”</span>
                <input name={`kicker_${code}`} defaultValue={post[`kicker_${code}`]} />
              </label>
              <label className="admin-field">
                <span>Short intro (shown in lists and on Google)</span>
                <textarea name={`excerpt_${code}`} defaultValue={post[`excerpt_${code}`]} rows={3} />
              </label>
            </fieldset>
          ))}
        </div>

        <div className="admin-row">
          <label className="admin-field">
            <span>Date</span>
            <input name="published_at" type="date" defaultValue={post.published_at} required />
          </label>
          <label className="admin-field">
            <span>Related story</span>
            <select name="business_slug" defaultValue={post.business_slug ?? ''}>
              <option value="">None</option>
              {(businesses ?? []).map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.title_vi}
                </option>
              ))}
            </select>
          </label>
          <label className="admin-field admin-field-wide">
            <span>Address: /journal/…</span>
            <input name="slug" defaultValue={post.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*" required />
          </label>
        </div>
        <p className="admin-muted">Changing the address of a published post breaks links that were already shared.</p>

        <details>
          <summary>Small second photo (only when featured on the homepage)</summary>
          <ImageField value={post.thumb} photos={photos} name="thumb" />
        </details>
      </EditForm>

      <h2 id="blocks">Post content</h2>
      <p className="admin-muted">The blocks of the post, in this order. New blocks start hidden.</p>
      <BlockList
        parent={`post:${post.id}`}
        editBase={`/admin/journal/${post.id}/blocks`}
        types={postBlockTypes}
        blocks={(blocks ?? []).map((block) => ({
          id: block.id,
          visible: block.visible,
          typeName: blockTypes[block.type]?.name ?? block.type,
          summary: blockSummary(block),
        }))}
      />

      <DeletePostButton id={post.id} title={post.title_vi} />
    </>
  );
}
