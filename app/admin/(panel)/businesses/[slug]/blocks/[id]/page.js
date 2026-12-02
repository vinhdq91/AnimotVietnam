import Link from 'next/link';
import { notFound } from 'next/navigation';
import ChapterFields from '../../../../../../../components/admin/ChapterFields';
import EditForm from '../../../../../../../components/admin/EditForm';
import GalleryField from '../../../../../../../components/admin/GalleryField';
import ImageField from '../../../../../../../components/admin/ImageField';
import { requireUser } from '../../../../../../../lib/admin/auth';
import { blockTypes } from '../../../../../../../lib/admin/blocks';
import { listPhotos } from '../../../../../../../lib/admin/photos';
import { saveBlock } from '../../../../../actions';

export default async function EditBlock({ params }) {
  const { slug, id } = await params;
  const { supabase } = await requireUser();

  const { data: block, error } = await supabase
    .from('story_blocks')
    .select('*')
    .eq('id', id)
    .eq('business_slug', slug)
    .maybeSingle();
  if (error && error.code !== '22P02') throw error; // 22P02 = not a valid id
  if (!block) notFound();

  const def = blockTypes[block.type];
  const photos = def.image || def.gallery ? await listPhotos(supabase) : [];

  return (
    <>
      <Link href={`/admin/businesses/${slug}`} className="admin-back">
        ← Story page
      </Link>
      <h1>{def.name}</h1>
      {def.note && <p className="admin-muted">{def.note}</p>}

      <EditForm action={saveBlock.bind(null, block.id)}>
        <label className="admin-check">
          <input name="visible" type="checkbox" defaultChecked={block.visible} /> Show on the page
        </label>

        {def.image && <ImageField value={block.image} crop={block.image_crop} photos={photos} shapes={def.image} />}
        {def.gallery && <GalleryField value={block.gallery} photos={photos} />}
        {def.url && (
          <label className="admin-field">
            <span>{def.url.label}</span>
            <input name="url" type="url" defaultValue={block.url ?? ''} placeholder={def.url.hint} required={def.url.required} />
          </label>
        )}

        <ChapterFields chapter={def} row={block} />
      </EditForm>
    </>
  );
}
