import PhotoLibrary from '../../../../components/admin/PhotoLibrary';
import { requireUser } from '../../../../lib/admin/auth';
import { listPhotos, usedPhotos } from '../../../../lib/admin/photos';

export default async function PhotosPage() {
  const { supabase } = await requireUser();
  const [photos, used] = await Promise.all([listPhotos(supabase), usedPhotos(supabase)]);

  return (
    <>
      <h1>Photos</h1>
      <PhotoLibrary photos={photos.map((photo) => ({ ...photo, used: used.has(photo.url) }))} />
    </>
  );
}
