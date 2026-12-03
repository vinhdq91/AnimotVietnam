import { notFound } from 'next/navigation';
import BlockEditor from '../../../../../../../components/admin/BlockEditor';
import { requireUser } from '../../../../../../../lib/admin/auth';

export default async function EditPostBlock({ params }) {
  const { id, blockId } = await params;
  const { supabase } = await requireUser();

  const { data: block, error } = await supabase
    .from('story_blocks')
    .select('*')
    .eq('id', blockId)
    .eq('post_id', id)
    .maybeSingle();
  if (error && error.code !== '22P02') throw error; // 22P02 = not a valid id
  if (!block) notFound();

  return <BlockEditor supabase={supabase} block={block} back={`/admin/journal/${id}`} backLabel="Post" />;
}
