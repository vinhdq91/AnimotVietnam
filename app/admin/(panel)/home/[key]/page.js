import Link from 'next/link';
import { notFound } from 'next/navigation';
import ChapterFields from '../../../../../components/admin/ChapterFields';
import EditForm from '../../../../../components/admin/EditForm';
import ImageField from '../../../../../components/admin/ImageField';
import { requireUser } from '../../../../../lib/admin/auth';
import { getChapter } from '../../../../../lib/admin/fields';
import { listPhotos } from '../../../../../lib/admin/photos';
import { saveChapter } from '../../../actions';

export default async function EditChapter({ params }) {
  const { key } = await params;
  const { supabase } = await requireUser();
  const chapter = getChapter(key);
  if (!chapter) notFound();

  const [{ data: row, error }, photos] = await Promise.all([
    supabase.from('home_chapters').select('*').eq('key', key).maybeSingle(),
    chapter.image ? listPhotos(supabase) : [],
  ]);
  if (error) throw error;
  if (!row) notFound();

  return (
    <>
      <Link href="/admin" className="admin-back">
        ← Content
      </Link>
      <h1>{chapter.name}</h1>
      {chapter.note && <p className="admin-muted">{chapter.note}</p>}
      <EditForm action={saveChapter.bind(null, key)}>
        {chapter.image && <ImageField value={row.image} crop={row.image_crop} photos={photos} shapes={chapter.image} />}
        <ChapterFields chapter={chapter} row={row} />
      </EditForm>
    </>
  );
}
