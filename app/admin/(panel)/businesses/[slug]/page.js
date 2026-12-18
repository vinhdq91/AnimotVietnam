import Link from 'next/link';
import { notFound } from 'next/navigation';
import BlockList from '../../../../../components/admin/BlockList';
import EditForm from '../../../../../components/admin/EditForm';
import ImageField from '../../../../../components/admin/ImageField';
import { requireUser } from '../../../../../lib/admin/auth';
import { blockSummary, blockTypeList, blockTypes } from '../../../../../lib/admin/blocks';
import { colors, languages } from '../../../../../lib/admin/fields';
import { photoShapes } from '../../../../../lib/crop';
import { listPhotos } from '../../../../../lib/admin/photos';
import { saveBusiness } from '../../../actions';

export default async function EditBusiness({ params }) {
  const { slug } = await params;
  const { supabase } = await requireUser();

  const [{ data: row, error }, photos, { data: blocks, error: blocksError }] = await Promise.all([
    supabase.from('businesses').select('*').eq('slug', slug).maybeSingle(),
    listPhotos(supabase),
    supabase.from('story_blocks').select('*').eq('business_slug', slug).order('sort_order').order('id'),
  ]);
  if (error) throw error;
  if (blocksError) throw blocksError;
  if (!row) notFound();

  return (
    <>
      <Link href="/admin" className="admin-back">
        ← Content
      </Link>
      <h1>{row.title_vi}</h1>
      <p className="admin-muted">
        The card on the homepage, and the top of the story page. Give the page a headline to use the &quot;Ba Phải&quot; layout: text and photo side
        by side, with plain buttons.{' '}
        <a href={`/stories/${slug}`} target="_blank" rel="noopener noreferrer">
          View the story page
        </a>
      </p>
      <EditForm action={saveBusiness.bind(null, slug)}>
        <ImageField value={row.cover} crop={row.cover_crop} photos={photos} shapes={photoShapes.story} />

        <div className="admin-languages">
          {languages.map(({ code, name }) => (
            <fieldset key={code} lang={code}>
              <legend>{name}</legend>
              <label className="admin-field">
                <span>Title</span>
                <input name={`title_${code}`} defaultValue={row[`title_${code}`]} required />
              </label>
              <label className="admin-field">
                <span>Short text</span>
                <textarea name={`short_${code}`} defaultValue={row[`short_${code}`]} rows={4} />
              </label>
              <label className="admin-field">
                <span>Page headline (optional), e.g. &quot;Ba Phải.&quot; One line per row; *stars* for italics; **double stars** for a highlighted line such as the price</span>
                <textarea name={`headline_${code}`} defaultValue={row[`headline_${code}`] ?? ''} rows={2} />
              </label>
              <label className="admin-field">
                <span>Text under the headline (optional; the short text is used if empty). Lines starting with &quot;- &quot; become a list</span>
                <textarea name={`lead_${code}`} defaultValue={row[`lead_${code}`] ?? ''} rows={3} />
              </label>
              <label className="admin-field">
                <span>Main button at the top (optional; &quot;{code === 'vi' ? 'Nhận tư vấn' : 'Get advice'}&quot; if empty)</span>
                <input name={`cta_${code}`} defaultValue={row[`cta_${code}`] ?? ''} />
              </label>
            </fieldset>
          ))}
        </div>

        <div className="admin-row">
          <label className="admin-field">
            <span>Card colour</span>
            <select name="color" defaultValue={row.color}>
              {colors.map((color) => (
                <option key={color}>{color}</option>
              ))}
            </select>
          </label>
          <label className="admin-field">
            <span>Order</span>
            <input name="sort_order" type="number" min="0" max="999" step="1" defaultValue={row.sort_order} required />
          </label>
          <label className="admin-field">
            <span>Top of the page (with a headline)</span>
            <select name="hero_layout" defaultValue={row.hero_layout === 'wide' ? 'wide' : 'split'}>
              <option value="split">Photo beside the text</option>
              <option value="wide">Photo below the text</option>
            </select>
          </label>
          <label className="admin-field">
            <span>Main button link (optional; opens Zalo if empty)</span>
            <input name="cta_url" type="url" defaultValue={row.cta_url ?? ''} placeholder="https://…" />
          </label>
          <label className="admin-check">
            <input name="published" type="checkbox" defaultChecked={row.published} /> Show on the website
          </label>
        </div>
      </EditForm>

      <h2 id="story">Story page</h2>
      <p className="admin-muted">The blocks below the top of the page, in this order. New blocks start hidden.</p>
      <BlockList
        parent={`business:${slug}`}
        editBase={`/admin/businesses/${slug}/blocks`}
        types={blockTypeList}
        blocks={blocks.map((block) => ({
          id: block.id,
          visible: block.visible,
          typeName: blockTypes[block.type]?.name ?? block.type,
          summary: blockSummary(block),
        }))}
      />
    </>
  );
}
