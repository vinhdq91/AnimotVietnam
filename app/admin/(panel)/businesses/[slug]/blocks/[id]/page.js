import { notFound } from 'next/navigation';
import BlockEditor from '../../../../../../../components/admin/BlockEditor';
import { requireUser } from '../../../../../../../lib/admin/auth';

export default async function EditStoryBlock({ params }) {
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

  return <BlockEditor supabase={supabase} block={block} back={`/admin/businesses/${slug}?tab=sections`} backLabel="Page sections" />;
}
