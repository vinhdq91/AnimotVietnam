import Link from 'next/link';
import ChapterFields from './ChapterFields';
import EditForm from './EditForm';
import GalleryField from './GalleryField';
import ImageField from './ImageField';
import ValuesField from './ValuesField';
import { saveBlock } from '../../app/admin/actions';
import { blockSummary, blockTypes } from '../../lib/admin/blocks';
import { listPhotos } from '../../lib/admin/photos';

// The edit page of one block, for story pages and journal posts alike
export default async function BlockEditor({ supabase, block, back, backLabel }) {
  const def = blockTypes[block.type];
  const options = def.values === true ? {} : def.values || {};
  const isNew = !block.visible && !Object.keys(block.content_vi ?? {}).length; // shows on the page once it is saved
  const photos = def.image || def.gallery || (def.values && options.pictures !== false) ? await listPhotos(supabase) : [];

  return (
    <>
      <Link href={back} className="admin-back">
        ← {backLabel}
      </Link>
      <h1>{isNew ? `New: ${def.name}` : blockSummary(block)}</h1>
      <p className="admin-muted">
        {!isNew && <strong>{def.name}. </strong>}
        {def.note}
      </p>

      <EditForm action={saveBlock.bind(null, block.id)}>
        {def.image && <ImageField value={block.image} crop={block.image_crop} photos={photos} shapes={def.image} />}
        {def.gallery && <GalleryField value={block.gallery} photos={photos} />}
        {def.url && (
          <label className="admin-field">
            <span>{def.url.label}</span>
            <input name="url" type="url" defaultValue={block.url ?? ''} placeholder={def.url.hint} required={def.url.required} />
          </label>
        )}

        <ChapterFields chapter={def} row={block} />

        {def.values && (
          <ValuesField
            photos={photos}
            {...options}
            items={(block.content_vi?.items ?? []).map((item, i) => ({
              image: block.gallery?.[i] || '',
              title_vi: item?.title ?? '',
              text_vi: item?.text ?? '',
              note_vi: item?.note ?? '',
              link_vi: item?.link ?? '',
              url_vi: item?.url ?? '',
              title_en: block.content_en?.items?.[i]?.title ?? '',
              text_en: block.content_en?.items?.[i]?.text ?? '',
              note_en: block.content_en?.items?.[i]?.note ?? '',
              link_en: block.content_en?.items?.[i]?.link ?? '',
              url_en: block.content_en?.items?.[i]?.url ?? '',
            }))}
          />
        )}

        {def.fields.some((field) => field.advanced) && (
          <details className="admin-section admin-more">
            <summary>More settings: button at the top of the page</summary>
            <ChapterFields chapter={def} row={block} advanced />
          </details>
        )}

        <label className="admin-check">
          <input name="visible" type="checkbox" defaultChecked={block.visible || isNew} /> Show on the page
        </label>
      </EditForm>
    </>
  );
}
