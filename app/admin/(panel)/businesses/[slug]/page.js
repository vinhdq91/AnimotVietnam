import Link from 'next/link';
import { notFound } from 'next/navigation';
import BlockList from '../../../../../components/admin/BlockList';
import EditForm from '../../../../../components/admin/EditForm';
import ImageField from '../../../../../components/admin/ImageField';
import { requireUser } from '../../../../../lib/admin/auth';
import { blockRow, pageBlockGroups } from '../../../../../lib/admin/blocks';
import { colors, languages } from '../../../../../lib/admin/fields';
import { productPhotoShapes } from '../../../../../lib/crop';
import { listPhotos } from '../../../../../lib/admin/photos';
import { saveBusiness } from '../../../actions';

export default async function EditBusiness({ params, searchParams }) {
  const { slug } = await params;
  const { tab } = await searchParams;
  const sections = tab === 'sections';
  const { supabase } = await requireUser();

  const [{ data: row, error }, photos, { data: blocks, error: blocksError }, { data: order }] = await Promise.all([
    supabase.from('businesses').select('*').eq('slug', slug).maybeSingle(),
    listPhotos(supabase),
    supabase.from('story_blocks').select('*').eq('business_slug', slug).order('sort_order').order('id'),
    supabase.from('businesses').select('slug').eq('published', true).order('sort_order').order('slug'),
  ]);
  if (error) throw error;
  if (blocksError) throw blocksError;
  if (!row) notFound();

  const base = `/admin/businesses/${slug}`;
  const big = order?.[0]?.slug === slug;
  // As the big box, Brand Gifts shows "3 Phải" on the homepage instead of its photo
  const noHome = big && slug === 'brand-gifts' && blocks.some((block) => block.type === 'pillars' && block.visible);
  const frame = { big, noHome, headline: row.headline_vi, layout: row.hero_layout };
  const shapes = productPhotoShapes(frame);
  const cutoutShapes = productPhotoShapes({ ...frame, cutout: true });

  return (
    <>
      <Link href="/admin" className="admin-back">
        ← Pages
      </Link>
      <div className="admin-title">
        <h1>{row.title_vi}</h1>
        <a href={`/stories/${slug}`} target="_blank" rel="noopener noreferrer" className="admin-link">
          View this page ↗
        </a>
      </div>

      <nav className="admin-tabs" aria-label="Parts of this product">
        <Link href={base} aria-current={sections ? undefined : 'page'}>
          Photo and main texts
        </Link>
        <Link href={`${base}?tab=sections`} aria-current={sections ? 'page' : undefined}>
          Page sections ({blocks.filter((block) => block.visible).length})
        </Link>
      </nav>

      {sections ? (
        <>
          <p className="admin-muted">Everything below the top of the product page, in the order visitors see it. Click a section to edit it.</p>
          <BlockList parent={`business:${slug}`} editBase={`${base}/blocks`} groups={pageBlockGroups} blocks={blocks.map(blockRow)} />
        </>
      ) : (
        <EditForm action={saveBusiness.bind(null, slug)}>
          <section className="admin-section">
            <h2>Photo</h2>
            <p className="admin-muted">
              {noHome
                ? 'Shown at the top of the product page. The homepage box shows the numbered points of this page (“3 Phải”) instead of a photo.'
                : 'One photo, used in the homepage box and at the top of the product page.'}
            </p>
            <ImageField value={row.cover} crop={row.cover_crop} photos={photos} shapes={shapes} cutoutShapes={cutoutShapes} />
          </section>

          <section className="admin-section">
            <h2>Homepage box</h2>
            <div className="admin-languages">
              {languages.map(({ code, name }) => (
                <fieldset key={code} lang={code}>
                  <legend>{name}</legend>
                  <label className="admin-field">
                    <span>Product name</span>
                    <input name={`title_${code}`} defaultValue={row[`title_${code}`]} required />
                  </label>
                  <label className="admin-field">
                    <span>Short text</span>
                    <textarea name={`short_${code}`} defaultValue={row[`short_${code}`]} rows={3} />
                  </label>
                </fieldset>
              ))}
            </div>
          </section>

          <section className="admin-section">
            <h2>Top of the product page</h2>
            <details className="admin-help">
              <summary>How to make italics, a highlighted price or a list</summary>
              <ul>
                <li>
                  <code>*words*</code> shows <em>italics</em>
                </li>
                <li>
                  <code>**words**</code> is highlighted, like the price on the Photo Magnets page
                </li>
                <li>A new line in the box is a new line on the page</li>
                <li>
                  In the text, a line starting with <code>- </code> becomes a bullet
                </li>
              </ul>
            </details>
            <div className="admin-languages">
              {languages.map(({ code, name }) => (
                <fieldset key={code} lang={code}>
                  <legend>{name}</legend>
                  <label className="admin-field">
                    <span>Headline</span>
                    <textarea name={`headline_${code}`} defaultValue={row[`headline_${code}`] ?? ''} rows={2} />
                  </label>
                  <label className="admin-field">
                    <span>Text under the headline (empty = the short text)</span>
                    <textarea name={`lead_${code}`} defaultValue={row[`lead_${code}`] ?? ''} rows={5} />
                  </label>
                  <label className="admin-field">
                    <span>Button (empty = “{code === 'vi' ? 'Nhận tư vấn' : 'Get advice'}”)</span>
                    <input name={`cta_${code}`} defaultValue={row[`cta_${code}`] ?? ''} />
                  </label>
                </fieldset>
              ))}
            </div>
          </section>

          <details className="admin-section admin-more">
            <summary>More settings: button link, layout, colour</summary>
            <div className="admin-settings">
              <label className="admin-field">
                <span>Where the button goes (empty = contact or Zalo)</span>
                <input name="cta_url" type="url" defaultValue={row.cta_url ?? ''} placeholder="https://…" />
              </label>
              <label className="admin-field">
                <span>Photo at the top of the page</span>
                <select name="hero_layout" defaultValue={row.hero_layout === 'wide' ? 'wide' : 'split'}>
                  <option value="split">Beside the text</option>
                  <option value="wide">Wide, below the text</option>
                </select>
              </label>
              <label className="admin-field">
                <span>Accent colour (small details on the page)</span>
                <select name="color" defaultValue={row.color}>
                  {colors.map((color) => (
                    <option key={color}>{color}</option>
                  ))}
                </select>
              </label>
            </div>
          </details>

          <label className="admin-check">
            <input name="published" type="checkbox" defaultChecked={row.published} /> Show this product on the website
          </label>
        </EditForm>
      )}
    </>
  );
}
