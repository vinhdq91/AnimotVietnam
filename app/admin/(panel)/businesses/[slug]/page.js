import Link from 'next/link';
import { notFound } from 'next/navigation';
import EditForm from '../../../../../components/admin/EditForm';
import ImageField from '../../../../../components/admin/ImageField';
import { requireUser } from '../../../../../lib/admin/auth';
import { colors, languages } from '../../../../../lib/admin/fields';
import { photoShapes } from '../../../../../lib/crop';
import { listPhotos } from '../../../../../lib/admin/photos';
import { saveBusiness } from '../../../actions';

export default async function EditBusiness({ params }) {
  const { slug } = await params;
  const { supabase } = await requireUser();

  const [{ data: row, error }, photos] = await Promise.all([
    supabase.from('businesses').select('*').eq('slug', slug).maybeSingle(),
    listPhotos(supabase),
  ]);
  if (error) throw error;
  if (!row) notFound();

  return (
    <>
      <Link href="/admin" className="admin-back">
        ← Content
      </Link>
      <h1>{row.title_vi}</h1>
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
          <label className="admin-check">
            <input name="published" type="checkbox" defaultChecked={row.published} /> Show on the website
          </label>
        </div>
      </EditForm>
    </>
  );
}
